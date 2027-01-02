#!/usr/bin/env tsx
/**
 * apply-diff-locale.ts
 * Usage: npx tsx scripts/apply-diff-locale.ts <locale> [--from <git-ref>] [--dry-run]
 *
 * Propagates content-level EN changes to a locale.
 *
 * Pure removals (callouts, headings, paragraphs) are applied structurally
 * without calling the LLM. Additions and mixed changes use the LLM.
 *
 * --from <ref>   compare against this git ref (default: HEAD = uncommitted changes);
 *                tracks unfinished pages in scripts/pending/<locale>.json to resume on retry
 * --dry-run      preview which files would be changed without writing
 *
 * Complement to sync-locale (which handles file additions/deletions).
 * Run after sync-locale in the pipeline.
 */

import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { execFileSync } from "child_process";
import { loadLLMConfig, callLLM, isOutOfCredit } from "./llm.ts";

const ROOT = path.resolve(import.meta.dirname, "..");
const SCRIPTS_DIR = import.meta.dirname;

// ─── Args ─────────────────────────────────────────────────────────────────────

const cliArgs = process.argv.slice(2);
const locale = cliArgs[0];
const dryRun = cliArgs.includes("--dry-run");
const fromArgIdx = cliArgs.indexOf("--from");
const fromRef = fromArgIdx !== -1 ? cliArgs[fromArgIdx + 1] : null; // null = uncommitted changes

if (!locale) {
  console.error("Usage: npx tsx scripts/apply-diff-locale.ts <locale> [--from <git-ref>] [--dry-run]");
  process.exit(1);
}

const enDir = path.join(ROOT, "en");
const localeDir = path.join(ROOT, locale);
const pendingPath = path.join(SCRIPTS_DIR, "pending", `${locale}.json`);

if (!fs.existsSync(localeDir)) {
  console.error(`Locale directory not found: ${localeDir}`);
  process.exit(1);
}

// ─── LLM ─────────────────────────────────────────────────────────────────────

const LANGUAGE_NAMES: Record<string, string> = {
  fr: "French", de: "German", "de-CH": "Swiss Standard German", es: "Spanish", it: "Italian", ja: "Japanese",
  ko: "Korean", "pt-br": "Brazilian Portuguese", ru: "Russian", zh: "Chinese",
  ar: "Arabic", da: "Danish", vi: "Vietnamese", km: "Khmer", id: "Indonesian",
};

// ─── Glossary ─────────────────────────────────────────────────────────────────

const CLIPPER_LOCALE_MAP: Record<string, string> = { zh: "zh_CN", "pt-br": "pt_BR", "de-CH": "de" };

const glossaryCache = new Map<string, Array<{ display: string; match: string; value: string }>>();

/**
 * Load glossary terms for the given locale that appear in content.
 * Returns empty string if repos are absent.
 */
function loadGlossary(langCode: string, content: string): string {
  let entries = glossaryCache.get(langCode);
  if (!entries) {
    entries = [];
    const seen = new Set<string>();

    // --- obsidian-translations/terms.txt ---
    const termsPath = path.resolve(ROOT, "../obsidian-translations/terms.txt");
    if (fs.existsSync(termsPath)) {
      const descriptions: Record<string, string> = {};
      const primary: Record<string, string> = {};
      let section = "";
      for (const line of fs.readFileSync(termsPath, "utf8").split("\n")) {
        const trimmed = line.trim();
        if (trimmed.startsWith("[") && trimmed.endsWith("]")) { section = trimmed.slice(1, -1); continue; }
        const eq = trimmed.indexOf("=");
        if (eq === -1) continue;
        const k = trimmed.slice(0, eq), v = trimmed.slice(eq + 1);
        if (section === "description") descriptions[k] = v;
        else if (section === langCode && v) primary[k] = v;
      }
      for (const [k, v] of Object.entries(primary)) {
        const desc = descriptions[k] ? ` (${descriptions[k]})` : "";
        const match = k.toLowerCase();
        seen.add(match);
        entries.push({ display: `${k}${desc}`, match, value: v });
      }
    }

    // --- obsidian-translations/translations/<lang>.txt ---
    const translationsFile = path.resolve(ROOT, `../obsidian-translations/translations/${langCode}.txt`);
    if (fs.existsSync(translationsFile)) {
      let original = "";
      for (const line of fs.readFileSync(translationsFile, "utf8").split("\n")) {
        const trimmed = line.trim();
        if (trimmed.startsWith("[") && trimmed.endsWith("]")) { original = ""; continue; }
        const eq = trimmed.indexOf("=");
        if (eq === -1) continue;
        const k = trimmed.slice(0, eq), v = trimmed.slice(eq + 1);
        if (k === "original") { original = v; }
        else if (k === "translation" && v && original) {
          const match = original.toLowerCase();
          if (!seen.has(match)) {
            seen.add(match);
            entries.push({ display: match, match, value: v });
          }
        }
      }
    }

    // --- obsidian-clipper/src/_locales/<lang>/messages.json ---
    const clipperCode = CLIPPER_LOCALE_MAP[langCode] ?? langCode;
    const clipperEn = path.resolve(ROOT, "../obsidian-clipper/src/_locales/en/messages.json");
    const clipperLang = path.resolve(ROOT, `../obsidian-clipper/src/_locales/${clipperCode}/messages.json`);
    if (fs.existsSync(clipperEn) && fs.existsSync(clipperLang)) {
      const en = JSON.parse(fs.readFileSync(clipperEn, "utf8")) as Record<string, { message: string }>;
      const loc = JSON.parse(fs.readFileSync(clipperLang, "utf8")) as Record<string, { message: string }>;
      for (const [key, { message: enMsg }] of Object.entries(en)) {
        const locMsg = loc[key]?.message;
        const match = enMsg.toLowerCase();
        if (locMsg && locMsg !== enMsg && !seen.has(match)) {
          seen.add(match);
          entries.push({ display: match, match, value: locMsg });
        }
      }
    }

    glossaryCache.set(langCode, entries);
  }

  const lower = content.toLowerCase();
  return entries
    .filter(e => e.match.length > 0 && lower.includes(e.match))
    .map(e => `${e.display} = ${e.value}`)
    .join("\n");
}

// ─── Pending state ────────────────────────────────────────────────────────────

function loadPending(): Record<string, string> {
  if (!fs.existsSync(pendingPath)) return {};
  return JSON.parse(fs.readFileSync(pendingPath, "utf8")) as Record<string, string>;
}

function savePending(pending: Record<string, string>) {
  if (dryRun || !fromRef) return;
  const keys = Object.keys(pending).sort();
  if (keys.length === 0) {
    if (fs.existsSync(pendingPath)) fs.unlinkSync(pendingPath);
    return;
  }
  const sorted: Record<string, string> = {};
  for (const k of keys) sorted[k] = pending[k];
  fs.mkdirSync(path.dirname(pendingPath), { recursive: true });
  fs.writeFileSync(pendingPath, JSON.stringify(sorted, null, 2) + "\n", "utf8");
}

// ─── Git helpers ──────────────────────────────────────────────────────────────

function resolveRef(ref: string): string {
  return execFileSync("git", ["rev-parse", ref], { cwd: ROOT, encoding: "utf8" }).trim();
}

function getGitDiff(ref: string, enRelPath?: string): string {
  const target = enRelPath ? `en/${enRelPath}` : "en/";
  return execFileSync("git", ["diff", ref, "--", target], { cwd: ROOT, encoding: "utf8" });
}

function getOldEnContent(ref: string, enRelPath: string): string | null {
  try {
    return execFileSync("git", ["show", `${ref}:en/${enRelPath}`], { cwd: ROOT, encoding: "utf8", stdio: "pipe" });
  } catch {
    return null; // file didn't exist at that ref (new file — handled by sync-locale)
  }
}

// ─── Git diff parsing ─────────────────────────────────────────────────────────

interface HunkLine { type: "context" | "removed" | "added"; content: string; }

interface FileDiff {
  enRelPath: string;     // path relative to en/
  oldRelPath: string;    // path at `from`
  from: string;
  hunks: HunkLine[][];
  isPureRemoval: boolean;
}

function parseGitDiff(diff: string, from: string): FileDiff[] {
  const result: FileDiff[] = [];
  const lines = diff.split("\n");
  let i = 0;

  while (i < lines.length) {
    if (!lines[i].startsWith("diff --git ")) { i++; continue; }

    // Scan file header for the "--- a/en/..." line
    // Note: git appends a trailing tab when the filename contains spaces
    let enRelPath: string | null = null;
    while (i < lines.length && !lines[i].startsWith("@@ ")) {
      const m = lines[i].match(/^--- a\/en\/(.+\.md)\s*$/);
      if (m) enRelPath = m[1];
      i++;
    }

    if (!enRelPath) continue;

    const hunks: HunkLine[][] = [];

    // Parse all hunks for this file
    while (i < lines.length && !lines[i].startsWith("diff --git ")) {
      if (!lines[i].startsWith("@@ ")) { i++; continue; }
      i++; // skip hunk header

      const hunk: HunkLine[] = [];
      while (i < lines.length && !lines[i].startsWith("@@ ") && !lines[i].startsWith("diff --git ")) {
        const line = lines[i];
        if (line.startsWith("-")) {
          hunk.push({ type: "removed", content: line.slice(1) });
        } else if (line.startsWith("+")) {
          hunk.push({ type: "added", content: line.slice(1) });
        } else if (line.startsWith(" ")) {
          hunk.push({ type: "context", content: line.slice(1) });
        }
        // else: skip ("\ No newline at end of file", etc.)
        i++;
      }

      if (hunk.some(l => l.type !== "context")) hunks.push(hunk);
    }

    if (hunks.length === 0) continue;
    const isPureRemoval = hunks.every(h => h.every(l => l.type !== "added"));
    result.push({ enRelPath, oldRelPath: enRelPath, from, hunks, isPureRemoval });
  }

  return result;
}

// ─── Moved pages ──────────────────────────────────────────────────────────────

const permalinksByRef = new Map<string, Map<string, string>>();

/** permalink → path relative to en/ for every EN page at a git ref */
function getPermalinksAtRef(ref: string): Map<string, string> {
  let map = permalinksByRef.get(ref);
  if (!map) {
    map = new Map();
    const out = execFileSync("git", ["grep", "-z", "^permalink:", ref, "--", "en/*.md"], { cwd: ROOT, encoding: "utf8" });
    const seen = new Set<string>();
    for (const line of out.split("\n")) {
      const [file, match] = line.split("\0");
      if (!match || seen.has(file)) continue;
      seen.add(file);
      const permalink = match.slice("permalink:".length).trim().replace(/^(["'])(.*)\1$/, "$2");
      map.set(permalink, file.slice(`${ref}:en/`.length));
    }
    permalinksByRef.set(ref, map);
  }
  return map;
}

function getPermalink(enRelPath: string): string | undefined {
  return matter(fs.readFileSync(path.join(enDir, enRelPath), "utf8")).data?.permalink;
}

/** The change to one page since a ref, or null if it's new or its text is the same */
function getPageDiff(ref: string, enRelPath: string): FileDiff | null {
  if (getOldEnContent(ref, enRelPath) !== null) {
    return parseGitDiff(getGitDiff(ref, enRelPath), ref)[0] ?? null;
  }
  const oldRelPath = getPermalinksAtRef(ref).get(getPermalink(enRelPath) ?? "");
  if (!oldRelPath) return null;
  const before = matter(getOldEnContent(ref, oldRelPath) ?? "").content.trim();
  const after = matter(fs.readFileSync(path.join(enDir, enRelPath), "utf8")).content.trim();
  if (before === after) return null;
  return { enRelPath, oldRelPath, from: ref, hunks: [], isPureRemoval: false };
}

/** Pages at a path that didn't exist at the ref: new path → old path */
function getMovedPages(ref: string): Map<string, string> {
  const added = execFileSync(
    "git", ["diff", "--name-only", "--no-renames", "--diff-filter=A", "-z", ref, "--", "en/*.md"],
    { cwd: ROOT, encoding: "utf8" },
  ).split("\0").filter(Boolean);
  const moved = new Map<string, string>();
  for (const file of added) {
    const enRelPath = file.slice("en/".length);
    const oldRelPath = getPermalinksAtRef(ref).get(getPermalink(enRelPath) ?? "");
    if (oldRelPath) moved.set(enRelPath, oldRelPath);
  }
  return moved;
}

/** Where a page that was at a path at one of the refs is now, or null if it was deleted */
function getCurrentPath(refs: string[], enRelPath: string): string | null {
  if (fs.existsSync(path.join(enDir, enRelPath))) return enRelPath;
  for (const ref of refs) {
    for (const [newPath, oldPath] of getMovedPages(ref)) {
      if (oldPath === enRelPath) return newPath;
    }
  }
  return null;
}

// ─── Structural removal ───────────────────────────────────────────────────────

/**
 * Extract contiguous removed segments from a hunk.
 * Each segment includes the removed lines and the context lines that follow.
 */
function extractRemovedSegments(hunk: HunkLine[]): { removed: string[]; contextAfter: string[] }[] {
  const segments: { removed: string[]; contextAfter: string[] }[] = [];
  let i = 0;

  while (i < hunk.length) {
    if (hunk[i].type !== "removed") { i++; continue; }

    const removed: string[] = [];
    while (i < hunk.length && hunk[i].type === "removed") {
      removed.push(hunk[i].content);
      i++;
    }

    const contextAfter: string[] = [];
    let j = i;
    while (j < hunk.length && hunk[j].type === "context") {
      contextAfter.push(hunk[j].content);
      j++;
    }

    segments.push({ removed, contextAfter });
  }

  return segments;
}

/** If lines contain a callout opener, return the callout type (e.g. "warning"). */
function detectCalloutType(lines: string[]): string | null {
  for (const line of lines) {
    const m = line.match(/^>\s*\[!([^\]\s-]+)/);
    if (m) return m[1].toLowerCase();
  }
  return null;
}

/**
 * Remove a callout of the given type from locale content.
 * Uses contextAfterEN (first structural anchor after the removal) to
 * disambiguate when multiple callouts of the same type exist.
 * Returns updated content, or null if the callout wasn't found.
 */
function removeCallout(content: string, calloutType: string, contextAfterEN: string[]): string | null {
  const lines = content.split("\n");

  const candidates: number[] = [];
  for (let i = 0; i < lines.length; i++) {
    const m = lines[i].match(/^>\s*\[!([^\]\s-]+)/);
    if (m && m[1].toLowerCase() === calloutType) candidates.push(i);
  }

  if (candidates.length === 0) return null;

  let startIdx = candidates[0];

  if (candidates.length > 1) {
    // Disambiguate: find the callout followed by the same structural anchor as in EN.
    // The first non-blank context line after the EN removal tells us what comes next.
    const afterAnchor = contextAfterEN.find(l => l.trim() !== "");
    if (afterAnchor) {
      const headingMatch = afterAnchor.match(/^(#{1,6})\s/);
      if (headingMatch) {
        const headingRe = new RegExp(`^${headingMatch[1]}\\s`);
        const disambiguated = candidates.find(ci => {
          let end = ci + 1;
          while (end < lines.length && lines[end].startsWith(">")) end++;
          while (end < lines.length && lines[end].trim() === "") end++;
          return end < lines.length && headingRe.test(lines[end]);
        });
        if (disambiguated !== undefined) startIdx = disambiguated;
      }
    }
  }

  // Find end of callout block: all consecutive lines starting with ">"
  let endIdx = startIdx + 1;
  while (endIdx < lines.length && lines[endIdx].startsWith(">")) endIdx++;

  const before = lines.slice(0, startIdx);
  let after = lines.slice(endIdx);

  // Remove the blank separator line that follows the callout block
  if (after.length > 0 && after[0].trim() === "") after = after.slice(1);

  return [...before, ...after].join("\n");
}

/**
 * Remove a heading and its following content from locale content.
 * Matches by heading level; uses contextAfterEN to pick the right heading
 * when multiple headings of the same level exist.
 * Returns updated content, or null if not found.
 */
function removeHeadingSection(content: string, headingLines: string[], contextAfterEN: string[]): string | null {
  // Determine heading level from first heading line
  const levelMatch = headingLines[0].match(/^(#{1,6})\s/);
  if (!levelMatch) return null;
  const level = levelMatch[1];
  const headingRe = new RegExp(`^${level}\\s`);

  const lines = content.split("\n");
  const candidates: number[] = [];
  for (let i = 0; i < lines.length; i++) {
    if (headingRe.test(lines[i])) candidates.push(i);
  }

  if (candidates.length === 0) return null;

  let startIdx = candidates[0];

  if (candidates.length > 1) {
    // Disambiguate by the structural anchor that follows the removed section in EN
    const afterAnchor = contextAfterEN.find(l => l.trim() !== "");
    if (afterAnchor) {
      const nextHeadingMatch = afterAnchor.match(/^(#{1,6})\s/);
      if (nextHeadingMatch) {
        const nextRe = new RegExp(`^${nextHeadingMatch[1]}\\s`);
        const disambiguated = candidates.find(ci => {
          // Find next heading at same or higher level after this candidate
          let end = ci + 1;
          while (end < lines.length && !headingRe.test(lines[end])) end++;
          return end < lines.length && nextRe.test(lines[end]);
        });
        if (disambiguated !== undefined) startIdx = disambiguated;
      }
    }
  }

  // Find the end of this heading's section: the next heading at same or higher level,
  // or end of file. "Higher level" means fewer #s (e.g. ## ends a ### section).
  const sectionEndRe = new RegExp(`^#{1,${level.length}}\\s`);
  let endIdx = startIdx + 1;
  while (endIdx < lines.length && !sectionEndRe.test(lines[endIdx])) endIdx++;

  const before = lines.slice(0, startIdx);
  const after = lines.slice(endIdx);

  // Trim a trailing blank line from before if present
  while (before.length > 0 && before[before.length - 1].trim() === "") before.pop();
  // Add a single blank line if before is non-empty and after is non-empty
  const separator = before.length > 0 && after.length > 0 && after[0].trim() !== "" ? [""] : [];

  return [...before, ...separator, ...after].join("\n");
}

/**
 * Try to apply all pure-removal hunks structurally (no LLM).
 * Returns updated content, or null if any removal can't be handled.
 */
function tryStructuralRemovals(localeContent: string, hunks: HunkLine[][]): string | null {
  let current = localeContent;

  for (const hunk of hunks) {
    const segments = extractRemovedSegments(hunk);

    for (const { removed, contextAfter } of segments) {
      // Skip blank-only removals (bare blank lines)
      const nonBlank = removed.filter(l => l.trim() !== "");
      if (nonBlank.length === 0) continue;

      // Callout block?
      const calloutType = detectCalloutType(removed);
      if (calloutType) {
        const updated = removeCallout(current, calloutType, contextAfter);
        if (updated === null) return null;
        current = updated;
        continue;
      }

      // Heading (+ section)?
      if (nonBlank[0].match(/^#{1,6}\s/)) {
        const updated = removeHeadingSection(current, nonBlank, contextAfter);
        if (updated === null) return null;
        current = updated;
        continue;
      }

      // Can't handle structurally — fall back to LLM
      return null;
    }
  }

  return current;
}

// ─── filenames.txt ───────────────────────────────────────────────────────────

/** Build a map of lowercased EN basename → locale basename from filenames.txt */
function buildEnToLocaleBasename(): Map<string, string> {
  const p = path.join(localeDir, "filenames.txt");
  if (!fs.existsSync(p)) return new Map();
  const map = new Map<string, string>();
  let sectionType: "file" | "folder" | null = null;
  let original = "";
  let translation = "";
  function flush() {
    if (sectionType === "file" && original && translation && translation !== original) {
      map.set(original.toLowerCase(), translation);
    }
    original = "";
    translation = "";
  }
  for (const line of fs.readFileSync(p, "utf8").split("\n")) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith(";")) continue;
    if (trimmed.startsWith("[") && trimmed.endsWith("]")) {
      flush();
      const name = trimmed.slice(1, -1);
      sectionType = name.startsWith("file.") ? "file" : name.startsWith("folder.") ? "folder" : null;
      continue;
    }
    const eq = trimmed.indexOf("=");
    if (eq === -1 || sectionType !== "file") continue;
    const k = trimmed.slice(0, eq);
    const v = trimmed.slice(eq + 1);
    if (k === "original") original = v;
    else if (k === "translation") translation = v;
  }
  flush();
  return map;
}

/** Rewrite [[EN filename]] → [[locale filename]] in content, including escaped pipes in tables */
function fixFilenameLinks(content: string, enToLocale: Map<string, string>): string {
  if (enToLocale.size === 0) return content;
  return content.replace(/(!?\[\[)([^\]#|]+)(#[^\]|\\]+)?((?:\\\||[|])[^\]]+)?(\]\])/g, (match, open, target, anchor, display, close) => {
    const trimmedTarget = target.trim();
    const lastSlash = trimmedTarget.lastIndexOf("/");
    const prefix = lastSlash >= 0 ? trimmedTarget.slice(0, lastSlash + 1) : "";
    const basename = lastSlash >= 0 ? trimmedTarget.slice(lastSlash + 1) : trimmedTarget;
    const localeBasename = enToLocale.get(basename.toLowerCase());
    if (!localeBasename) return match;
    return `${open}${prefix}${localeBasename}${anchor ?? ""}${display ?? ""}${close}`;
  });
}

// ─── Locale file index ────────────────────────────────────────────────────────

/** permalink → { absPath, parsed } for every translated .md file in the locale */
interface LocaleEntry { absPath: string; parsed: matter.GrayMatterFile<string>; }

function buildLocaleIndex(): Map<string, LocaleEntry> {
  const index = new Map<string, LocaleEntry>();
  function walk(dir: string) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        walk(full);
      } else if (entry.isFile() && entry.name.endsWith(".md")) {
        const raw = fs.readFileSync(full, "utf8");
        const parsed = matter(raw);
        const permalink = parsed.data?.permalink;
        if (permalink) index.set(permalink as string, { absPath: full, parsed });
      }
    }
  }
  walk(localeDir);
  return index;
}

// ─── Main ─────────────────────────────────────────────────────────────────────

async function main() {
  const fromSha = fromRef ? resolveRef(fromRef) : null;
  const baseRef = fromSha ?? "HEAD";
  const pending = fromSha ? loadPending() : {};

  const diffOutput = getGitDiff(baseRef);
  const byPath = new Map<string, FileDiff>();
  for (const d of parseGitDiff(diffOutput, baseRef)) {
    byPath.set(d.enRelPath, d);
  }
  for (const [enRelPath, oldRelPath] of getMovedPages(baseRef)) {
    byPath.delete(oldRelPath);
    const d = getPageDiff(baseRef, enRelPath);
    if (d) byPath.set(enRelPath, d);
  }

  if (fromSha) {
    for (const [pendingRelPath, sha] of Object.entries(pending)) {
      const enRelPath = getCurrentPath([baseRef, sha], pendingRelPath);
      if (enRelPath !== pendingRelPath) delete pending[pendingRelPath];
      if (!enRelPath) {
        byPath.delete(pendingRelPath);
        continue;
      }
      // Pending diff starts earlier than --from, so it covers both changes.
      const d = getPageDiff(sha, enRelPath);
      if (!d) {
        delete pending[enRelPath];
        byPath.delete(enRelPath);
        continue;
      }
      byPath.set(enRelPath, d);
    }
  }

  const fileDiffs = [...byPath.values()];
  if (fromSha) {
    // Save all pages upfront so a killed run loses nothing.
    for (const d of fileDiffs) pending[d.enRelPath] = d.from;
    savePending(pending);
  }

  if (fileDiffs.length === 0) {
    console.log(diffOutput.trim() ? "No relevant EN .md changes found." : "No EN changes detected.");
    return;
  }

  console.log(`Applying EN diff to ${locale}/ (dry-run: ${dryRun})\n`);

  const llmConfig = loadLLMConfig();
  const localeIndex = buildLocaleIndex();
  const enToLocale = buildEnToLocaleBasename();
  let applied = 0;
  let skipped = 0;
  let failed = 0;

  const settle = (enRelPath: string) => {
    if (!fromSha || dryRun) return;
    delete pending[enRelPath];
    savePending(pending);
  };

  for (let i = 0; i < fileDiffs.length; i++) {
    const fileDiff = fileDiffs[i];
    const enAbsPath = path.join(enDir, fileDiff.enRelPath);

    let enParsed: matter.GrayMatterFile<string>;
    try {
      enParsed = matter(fs.readFileSync(enAbsPath, "utf8"));
    } catch {
      // Deleted files are handled by sync-locale
      console.log(`  SKIP  en/${fileDiff.enRelPath} (deleted — run sync-locale)`);
      settle(fileDiff.enRelPath);
      skipped++;
      continue;
    }

    const permalink = enParsed.data?.permalink as string | undefined;
    if (!permalink) {
      console.log(`  SKIP  en/${fileDiff.enRelPath} (no permalink)`);
      settle(fileDiff.enRelPath);
      skipped++;
      continue;
    }

    const localeEntry = localeIndex.get(permalink);
    if (!localeEntry) {
      console.log(`  SKIP  en/${fileDiff.enRelPath} (no locale file for permalink: ${permalink})`);
      settle(fileDiff.enRelPath);
      skipped++;
      continue;
    }

    const { absPath: localeAbsPath, parsed: localeParsed } = localeEntry;
    const localeRelPath = path.relative(localeDir, localeAbsPath);

    // Skip stubs — translate-locale handles them
    if (localeParsed.data?.localized === false) {
      console.log(`  SKIP  ${localeRelPath} (untranslated stub — run translate-locale)`);
      settle(fileDiff.enRelPath);
      skipped++;
      continue;
    }

    // ── Pure removal: try structural path ────────────────────────────────────

    if (fileDiff.isPureRemoval) {
      const updated = tryStructuralRemovals(localeParsed.content, fileDiff.hunks);

      if (updated !== null) {
        if (updated === localeParsed.content) {
          console.log(`  UNCHANGED  ${localeRelPath} (nothing to remove)`);
          skipped++;
        } else {
          console.log(`  REMOVE  ${localeRelPath}`);
          if (!dryRun) {
            fs.writeFileSync(localeAbsPath, matter.stringify(updated, localeParsed.data, { lineWidth: -1 } as any), "utf8");
          }
          applied++;
        }
        settle(fileDiff.enRelPath);
        continue;
      }

      // Structural match failed — fall through to LLM
      console.log(`  REMOVE  ${localeRelPath} (structural match failed — using LLM)`);
    } else {
      console.log(`  UPDATE  ${localeRelPath} (LLM)`);
    }

    // ── LLM path ─────────────────────────────────────────────────────────────

    if (!llmConfig) {
      console.log(`    SKIP (no LLM configured: set OPENAI_API_KEY, ANTHROPIC_API_KEY, LLM_PROVIDER=codex, or scripts/llm-config.json)`);
      skipped++;
      continue;
    }

    if (dryRun) {
      applied++;
      continue;
    }

    try {
      const oldRaw = getOldEnContent(fileDiff.from, fileDiff.oldRelPath);
      if (!oldRaw) {
        console.log(`    SKIP (file not in ref — new file, run sync-locale + translate-locale)`);
        settle(fileDiff.enRelPath);
        skipped++;
        continue;
      }

      const oldEnContent = matter(oldRaw).content;
      const langName = LANGUAGE_NAMES[locale] ?? locale;
      const glossary = loadGlossary(locale, oldEnContent + "\n" + enParsed.content);

      const systemPrompt = [
        `You are applying a content change from an updated English source to an existing ${langName} translation of Obsidian Help documentation.`,
        `Apply the equivalent of the English change to the ${langName} content. Only change what corresponds to the English diff. Preserve all other translated content exactly.`,
        `- For removals: identify and remove the equivalent ${langName} passage`,
        `- For additions: translate the new English content and insert it at the correct position`,
        `- For modifications: update the corresponding ${langName} passage`,
        `- If the change is already reflected in the ${langName} content, return the content unchanged`,
        `Your response must be ONLY the raw markdown content — no frontmatter, no code fences, no commentary, no explanation. Do not describe what you did. Output the content and nothing else.`,
        glossary ? `\nGLOSSARY (use these translations for Obsidian UI terms):\n${glossary}` : "",
      ].filter(Boolean).join("\n");

      const userMessage = [
        "ENGLISH BEFORE:",
        oldEnContent.trim(),
        "",
        "ENGLISH AFTER:",
        enParsed.content.trim(),
        "",
        `CURRENT ${langName.toUpperCase()} CONTENT:`,
        localeParsed.content.trim(),
        "",
        `Apply the equivalent changes to the ${langName} content.`,
      ].join("\n");

      const rawContent = await callLLM(llmConfig, systemPrompt, userMessage, 32768);
      const updatedContent = fixFilenameLinks(rawContent, enToLocale);
      fs.writeFileSync(
        localeAbsPath,
        matter.stringify(updatedContent.trim() + "\n", localeParsed.data, { lineWidth: -1 } as any),
        "utf8",
      );
      settle(fileDiff.enRelPath);
      console.log(`    ✓ updated`);
      applied++;

      if (applied + skipped < fileDiffs.length) {
        await new Promise(r => setTimeout(r, llmConfig.delayMs ?? 1000));
      }
    } catch (err) {
      console.error(`    ERROR: ${err}`);
      skipped++;
      failed++;
      if (isOutOfCredit(err)) {
        const remaining = fromSha ? Object.keys(pending).length : fileDiffs.length - i;
        console.error(`\nStopping: out of LLM credit or usage limit reached (${remaining} page(s) left)`);
        process.exitCode = 1;
        break;
      }
    }
  }

  console.log(`\n--- Summary ---`);
  console.log(`  Applied:  ${applied}`);
  console.log(`  Skipped:  ${skipped}`);
  if (dryRun) console.log("\n[DRY RUN] No files were written.");
  if (failed > 0) {
    console.error(`\n${failed} file(s) failed to translate`);
    process.exitCode = 1;
  }
}

main().catch(err => { console.error(err); process.exit(1); });
