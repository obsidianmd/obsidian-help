---
permalink: connectors
aliases:
  - skills
cover: Attachments/Connectors cover.jpg
cssclasses: null
description: Anslut Obsidian till AI-agenter så att de kan arbeta med ditt valv och Obsidians filformat.
---
Connectors låter dig enkelt ge agenter tillgång till Obsidian, samtidigt som du behåller fullständig äganderätt över dina data. Obsidian Connectors finns tillgängliga för appar inklusive Claude, ChatGPT, Antigravity, Cursor, GitHub Copilot, Grok Bot, Hermes, Kiro, Muse, OpenClaw, OpenCode och [många fler](https://agentskills.io/clients).

Det innebär att dina agenter kan lära sig att:

- Skriva anteckningar i [[Obsidian Flavored Markdown]], med [[Interna länkar|wikilänkar]], inbäddningar, notiser och [[Egenskaper|egenskaper]].
- Skapa och redigera [[Introduktion till baser|Bases]]- och [[Canvas]]-filer.
- Söka, läsa och hantera anteckningar i den körande appen med [[Obsidian CLI]].
- Synkronisera och publicera valv utan skrivbordsappen med [[Obsidian Headless]].

Obsidian Connectors och färdigheter med öppen källkod finns tillgängliga på [obsidianmd/obsidian-skills](https://github.com/obsidianmd/obsidian-skills).

## Installera

Du hittar Obsidian Connectors genom att söka i marknadsplatsen eller tilläggskatalogen i din agents app. Du kan också skicka din agent en länk till denna sida.

### Claude

Lägg till [Obsidian](https://claude.ai/customize/plugins/id/a38fa062-ebd3-48e0-9a0a-1875a6e94ad5%40anthropic-plugin-directory) från den officiella Claude-tilläggskatalogen.

För Claude Code CLI, använd:

```shell
claude plugin marketplace add obsidianmd/obsidian-skills
claude plugin install obsidian@obsidian-skills
```

För att hämta nya färdigheter senare, kör `claude plugin update obsidian@obsidian-skills`.

### ChatGPT

Lägg till [Obsidian](https://chatgpt.com/plugins/plugins_6aee4fde227881919d61b034b1c31096) från ChatGPT-tilläggskatalogen. Tillägget fungerar i ChatGPT, Codex och Dots.

### Antigravity

Installera [Obsidian](https://antigravity.google/docs/marketplace/?plugin=obsidian#browse-marketplace-plugins) från Antigravity Marketplace, eller kör:

```shell
agy plugin install obsidian@antigravity-plugins-partners
```

### Grok Bot

Öppna [Obsidian for Grok Bot](https://x.ai/bot/plugin/88871845) och välj **Add to Grok Bot**.

### Muse

Be Muse att installera färdigheterna från https://github.com/obsidianmd/obsidian-skills.

Muse körs i Metas moln, så färdigheten `obsidian-cli` fungerar inte där. Om du använder Obsidian Headless i Muse loggar du in och synkroniserar ditt valv i Metas moln.

### Cursor

Installera [Obsidian](https://cursor.com/marketplace/obsidian) från Cursor Marketplace.

### Hermes Agent

Installera [Obsidian](https://hermes-agent.nousresearch.com/marketplace/obsidian) från Hermes Marketplace, eller kör:

```shell
hermes plugins install obsidian
```

### Kiro

```shell
kiro-cli powers install obsidian
```

### OpenClaw

Installera [Obsidian](https://clawhub.ai/obsidian/plugins/obsidian) från ClawHub, eller kör:

```shell
openclaw plugins install @obsidian/obsidian
```

### GitHub Copilot, OpenCode och andra agenter

Installera med [npx skills](https://github.com/vercel-labs/skills), som frågar vilka agenter som ska installeras till:

```shell
npx skills add https://github.com/obsidianmd/obsidian-skills
```

För att installera manuellt, kopiera mapparna i `plugins/obsidian/skills/` till din agents färdighetsmapp, t.ex. `~/.copilot/skills/` för GitHub Copilot.

## Inkluderade färdigheter

| Färdighet           | Vad den gör                                                                                                                   |
| ------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| `obsidian-markdown` | Skapa och redigera [[Obsidian Flavored Markdown]]-anteckningar.                                                               |
| `obsidian-bases`    | Skapa och redigera [[Baser-syntax\|Bases]] med vyer, filter, formler och sammanfattningar.                                    |
| `json-canvas`       | Skapa och redigera [[Canvas]]-filer med formatet [JSON Canvas](https://jsoncanvas.org/).                                      |
| `obsidian-cli`      | Interagera med ditt valv via [[Obsidian CLI]], inklusive tilläggs- och temautveckling.                                        |
| `obsidian-headless` | Synkronisera och publicera valv från kommandoraden med [[Obsidian Headless]].                                                 |
| `defuddle`          | Extrahera ren Markdown från webbsidor med [Defuddle](https://github.com/kepano/defuddle).                                    |
| `knap`              | Rendera Markdown-mallar från JSON- eller CSV-data med [Knap](https://github.com/obsidianmd/knap).                            |

## Krav

Färdigheten `obsidian-cli` kräver att Obsidian-skrivbordsappen körs med [[Obsidian CLI#Installera Obsidian CLI|Obsidian CLI aktiverat]], och en agent som kan köra kommandon på din dator.

Färdigheterna för Markdown, Bases och Canvas beskriver bara filformat, så de fungerar i vilken agent som helst som kan läsa och skriva filer i ditt valv.

Defuddle, Knap och Obsidian Headless är separata verktyg som inte medföljer färdigheterna. När ett verktyg saknas frågar färdigheten innan den installerar det från npm.

## Integritet

Obsidian Connectors skickar ingenting på egen hand. När en agent använder dem blir anteckningarna den läser en del av konversationen och bearbetas av den AI-modell du använder. Granska din agents integritetspolicy innan du pekar den mot ett valv med känsliga anteckningar.
