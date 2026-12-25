import fs from "fs";
import os from "os";
import path from "path";
import { spawn } from "child_process";

export type LLMProvider = "openai" | "anthropic" | "codex";

export interface LLMConfig {
  provider: LLMProvider;
  apiEndpoint: string;
  apiKey: string;
  model: string;
  delayMs?: number;
}

interface LLMConfigFile {
  provider?: string;
  apiEndpoint?: string;
  apiKey?: string;
  model?: string;
  delayMs?: number;
}

const SCRIPTS_DIR = import.meta.dirname;

const DEFAULT_MODELS: Record<LLMProvider, string> = {
  openai: "gpt-6.2-sol",
  anthropic: "claude-opus-4-6",
  codex: "gpt-6.2-sol",
};

const DEFAULT_ENDPOINTS: Record<"openai" | "anthropic", string> = {
  openai: "https://api.openai.com/v1/responses",
  anthropic: "https://api.anthropic.com/v1/messages",
};

let envLoaded = false;

function loadDotEnv(): void {
  if (envLoaded) return;
  envLoaded = true;
  const envPath = path.resolve(SCRIPTS_DIR, "../.env");
  if (!fs.existsSync(envPath)) return;
  for (const line of fs.readFileSync(envPath, "utf8").split("\n")) {
    const m = line.match(/^([^#=]+)=(.*)$/);
    if (!m) continue;
    const key = m[1].trim();
    if (key && !process.env[key]) process.env[key] = m[2].trim();
  }
}

function nonEmpty(value: string | undefined): string | undefined {
  const trimmed = value?.trim();
  return trimmed ? trimmed : undefined;
}

function env(name: string): string | undefined {
  return nonEmpty(process.env[name]);
}

function parseProvider(value: string): LLMProvider {
  if (value === "openai" || value === "anthropic" || value === "codex") return value;
  throw new Error(`Unknown LLM provider: ${value}`);
}

export function loadLLMConfig(): LLMConfig | null {
  loadDotEnv();
  const configPath = path.join(SCRIPTS_DIR, "llm-config.json");
  const file: LLMConfigFile = fs.existsSync(configPath)
    ? JSON.parse(fs.readFileSync(configPath, "utf8"))
    : {};

  const envProvider = env("LLM_PROVIDER");
  const rawFileProvider = nonEmpty(file.provider);
  const fileApiKey = nonEmpty(file.apiKey);
  const openaiKey = env("OPENAI_API_KEY");
  const anthropicKey = env("ANTHROPIC_API_KEY");

  // Config files without a provider were written for Anthropic.
  const fileProvider = parseProvider(rawFileProvider ?? "anthropic");

  const provider = envProvider || rawFileProvider
    ? parseProvider(envProvider ?? rawFileProvider!)
    : openaiKey ? "openai" : "anthropic";

  const useFileSettings = fileProvider === provider;
  const apiKey = provider === "codex"
    ? ""
    : (provider === "openai" ? openaiKey : anthropicKey) ?? (useFileSettings ? fileApiKey : undefined) ?? "";

  if (provider !== "codex" && !apiKey) return null;

  const model = env("LLM_MODEL")
    ?? (useFileSettings ? nonEmpty(file.model) : undefined)
    ?? DEFAULT_MODELS[provider];

  const apiEndpoint = provider === "codex"
    ? ""
    : env("LLM_API_ENDPOINT")
      ?? (useFileSettings ? nonEmpty(file.apiEndpoint) : undefined)
      ?? DEFAULT_ENDPOINTS[provider];

  return {
    provider,
    apiEndpoint,
    apiKey,
    model,
    delayMs: file.delayMs,
  };
}

async function callOpenAI(
  config: LLMConfig,
  system: string,
  user: string,
  maxTokens: number,
): Promise<string> {
  const res = await fetch(config.apiEndpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${config.apiKey}`,
    },
    body: JSON.stringify({
      model: config.model,
      instructions: system,
      input: user,
      reasoning: { effort: "low" },
      max_output_tokens: maxTokens,
    }),
  });
  if (!res.ok) throw new Error(`OpenAI API error ${res.status}: ${await res.text()}`);

  const data = await res.json() as {
    status?: string;
    incomplete_details?: { reason?: string } | null;
    output?: Array<{
      type: string;
      content?: Array<{ type: string; text?: string }>;
    }>;
  };

  if (data.status !== "completed") {
    const reason = data.incomplete_details?.reason ? ` (${data.incomplete_details.reason})` : "";
    throw new Error(`OpenAI response not completed: status=${data.status ?? "unknown"}${reason}`);
  }

  const text = (data.output ?? [])
    .filter(item => item.type === "message")
    .flatMap(item => item.content ?? [])
    .filter(part => part.type === "output_text" && typeof part.text === "string")
    .map(part => part.text!)
    .join("");

  if (!text) throw new Error("OpenAI response contained no output_text");
  return text;
}

async function callAnthropic(
  config: LLMConfig,
  system: string,
  user: string,
  maxTokens: number,
): Promise<string> {
  const res = await fetch(config.apiEndpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": config.apiKey,
      "anthropic-version": "2023-06-01",
    },
    body: JSON.stringify({
      model: config.model,
      max_tokens: maxTokens,
      system,
      messages: [{ role: "user", content: user }],
    }),
  });
  if (!res.ok) throw new Error(`Anthropic API error ${res.status}: ${await res.text()}`);

  const data = await res.json() as {
    stop_reason?: string;
    content?: Array<{ type?: string; text?: string }>;
  };

  if (data.stop_reason === "max_tokens") {
    throw new Error(`Anthropic response truncated (stop_reason=max_tokens, limit=${maxTokens})`);
  }

  const text = (data.content ?? [])
    .filter(part => (!part.type || part.type === "text") && typeof part.text === "string")
    .map(part => part.text!)
    .join("");

  if (!text) throw new Error("Anthropic response contained no text");
  return text;
}

async function callCodex(config: LLMConfig, system: string, user: string): Promise<string> {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "obsidian-help-codex-"));
  const outFile = path.join(tmpDir, "output.txt");
  const prompt = [
    system,
    "Everything you need is included below. Do not run commands or read files. Reply with only the requested output.",
    "",
    user,
  ].join("\n");

  try {
    const { code, stderr } = await new Promise<{ code: number | null; stderr: string }>((resolve, reject) => {
      const child = spawn(
        "codex",
        [
          "exec",
          "-m", config.model,
          "-c", "model_reasoning_effort=low",
          "-s", "read-only",
          "--skip-git-repo-check",
          "--ephemeral",
          "-C", tmpDir,
          "-o", outFile,
          "-",
        ],
        { stdio: ["pipe", "ignore", "pipe"] },
      );

      let stderr = "";
      child.stderr.on("data", chunk => { stderr += String(chunk); });
      child.on("error", reject);
      child.on("close", code => resolve({ code, stderr }));

      // Ignore EPIPE when codex exits before reading stdin so close reports the real error.
      child.stdin.on("error", () => {});
      child.stdin.end(prompt, "utf8");
    });

    const tail = stderr.trim().slice(-2000);
    if (code !== 0) {
      throw new Error(`codex exited with code ${code}${tail ? `: ${tail}` : ""}`);
    }

    const output = fs.existsSync(outFile) ? fs.readFileSync(outFile, "utf8") : "";
    if (!output.trim()) {
      throw new Error(`codex produced empty output${tail ? `: ${tail}` : ""}`);
    }
    return output;
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
}

export async function callLLM(
  config: LLMConfig,
  system: string,
  user: string,
  maxTokens = 32768,
): Promise<string> {
  if (config.provider === "openai") return callOpenAI(config, system, user, maxTokens);
  if (config.provider === "anthropic") return callAnthropic(config, system, user, maxTokens);
  return callCodex(config, system, user);
}

export function isOutOfCredit(err: unknown): boolean {
  const msg = (err instanceof Error ? err.message : String(err)).toLowerCase();
  return (
    msg.includes("credit balance is too low") ||
    msg.includes("insufficient_quota") ||
    msg.includes("usage limit")
  );
}
