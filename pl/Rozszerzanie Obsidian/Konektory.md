---
permalink: connectors
aliases:
  - skills
cover: Attachments/Connectors cover.jpg
cssclasses: null
description: 'Połącz Obsidian z agentami AI, aby mogli pracować z twoim sejfem i formatami plików Obsidian.'
---
Konektory pozwalają łatwo dać agentom dostęp do Obsidian, a ty zachowujesz pełną własność swoich danych. Konektory Obsidian są dostępne dla aplikacji takich jak Claude, ChatGPT, Antigravity, Cursor, GitHub Copilot, Grok Bot, Hermes, Kiro, Muse, OpenClaw, OpenCode i [wielu innych](https://agentskills.io/clients).

Oznacza to, że twoi agenci mogą nauczyć się:

- Pisać notatki w [[Obsidian Flavored Markdown]], z [[Łącza wewnętrzne|odnośnikami wiki]], osadzeniami, blokami informacyjnymi i [[Atrybuty|atrybutami]].
- Tworzyć i edytować [[Wprowadzenie do baz danych|bazy danych]] i [[Tablica|tablice]].
- Wyszukiwać i odczytywać notatki oraz zarządzać nimi w uruchomionej aplikacji za pomocą [[Obsidian CLI]].
- Synchronizować i publikować sejfy bez aplikacji desktopowej za pomocą [[Obsidian Headless]].

Konektory Obsidian i umiejętności o otwartym kodzie są dostępne na [obsidianmd/obsidian-skills](https://github.com/obsidianmd/obsidian-skills).

## Instalacja

Konektory Obsidian znajdziesz w sklepie lub katalogu wtyczek w aplikacji swojego agenta. Możesz też wysłać agentowi łącze do tej strony.

### Claude

Dodaj [Obsidian](https://claude.ai/customize/plugins/id/a38fa062-ebd3-48e0-9a0a-1875a6e94ad5%40anthropic-plugin-directory) z oficjalnego katalogu wtyczek Claude.

W Claude Code CLI użyj:

```shell
claude plugin marketplace add obsidianmd/obsidian-skills
claude plugin install obsidian@obsidian-skills
```

Aby później uzyskać nowe umiejętności, uruchom `claude plugin update obsidian@obsidian-skills`.

### ChatGPT

Dodaj [Obsidian](https://chatgpt.com/plugins/plugins_6aee4fde227881919d61b034b1c31096) z katalogu wtyczek ChatGPT. Wtyczka działa w ChatGPT, Codex i Dots.

### Antigravity

Zainstaluj [Obsidian](https://antigravity.google/docs/marketplace/?plugin=obsidian#browse-marketplace-plugins) z Antigravity Marketplace lub uruchom:

```shell
agy plugin install obsidian@antigravity-plugins-partners
```

### Grok Bot

Otwórz [Obsidian for Grok Bot](https://x.ai/bot/plugin/88871845) i wybierz **Add to Grok Bot**.

### Muse

Poproś Muse o zainstalowanie umiejętności z https://github.com/obsidianmd/obsidian-skills.

Muse działa w chmurze Meta, więc umiejętność `obsidian-cli` tam nie działa. Jeśli używasz Obsidian Headless w Muse, logujesz się i synchronizujesz swój sejf w chmurze Meta.

### Cursor

Zainstaluj [Obsidian](https://cursor.com/marketplace/obsidian) z Cursor Marketplace.

### Hermes Agent

Zainstaluj [Obsidian](https://hermes-agent.nousresearch.com/marketplace/obsidian) z Hermes Marketplace lub uruchom:

```shell
hermes plugins install obsidian
```

### Kiro

```shell
kiro-cli powers install obsidian
```

### OpenClaw

Zainstaluj [Obsidian](https://clawhub.ai/obsidian/plugins/obsidian) z ClawHub lub uruchom:

```shell
openclaw plugins install @obsidian/obsidian
```

### GitHub Copilot, OpenCode i inni agenci

Zainstaluj za pomocą [npx skills](https://github.com/vercel-labs/skills). Narzędzie zapyta, w których agentach zainstalować umiejętności:

```shell
npx skills add https://github.com/obsidianmd/obsidian-skills
```

Aby zainstalować ręcznie, skopiuj foldery z `plugins/obsidian/skills/` do folderu umiejętności swojego agenta, np. `~/.copilot/skills/` dla GitHub Copilot.

## Dołączone umiejętności

| Umiejętność         | Co robi                                                                                                                       |
| ------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| `obsidian-markdown` | Tworzenie i edycja notatek w [[Obsidian Flavored Markdown]].                                                                  |
| `obsidian-bases`    | Tworzenie i edycja [[Składnia baz danych\|baz danych]] z widokami, filtrami, formułami i podsumowaniami.                         |
| `json-canvas`       | Tworzenie i edycja [[Tablica\|tablic]] w formacie [JSON Canvas](https://jsoncanvas.org/).                                      |
| `obsidian-cli`      | Interakcja z sejfem przez [[Obsidian CLI]], w tym tworzenie wtyczek i motywów.                                                |
| `obsidian-headless` | Synchronizacja i publikowanie sejfów z wiersza poleceń za pomocą [[Obsidian Headless]].                                       |
| `defuddle`          | Wyodrębnianie czystego Markdown ze stron internetowych za pomocą [Defuddle](https://github.com/kepano/defuddle).              |
| `knap`              | Renderowanie szablonów Markdown z danych JSON lub CSV za pomocą [Knap](https://github.com/obsidianmd/knap).                   |

## Wymagania

Umiejętność `obsidian-cli` wymaga uruchomionej aplikacji desktopowej Obsidian z [[Obsidian CLI#Instalacja Obsidian CLI|włączonym Obsidian CLI]] oraz agenta, który może uruchamiać polecenia na twoim komputerze.

Umiejętności dotyczące Markdown, baz danych i tablic opisują jedynie formaty plików, więc działają w każdym agencie, który może odczytywać i zapisywać pliki w twoim sejfie.

Defuddle, Knap i Obsidian Headless to osobne narzędzia, które nie są dołączone do umiejętności. Gdy któregoś brakuje, umiejętność pyta przed zainstalowaniem go z npm.

## Prywatność

Konektory Obsidian same z siebie niczego nie wysyłają. Gdy agent z nich korzysta, odczytane notatki stają się częścią konwersacji i są przetwarzane przez używany model AI. Zapoznaj się z polityką prywatności swojego agenta, zanim dasz mu dostęp do sejfu z wrażliwymi notatkami.
