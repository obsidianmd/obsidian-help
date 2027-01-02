---
permalink: connectors
aliases:
  - skills
cover: Attachments/Connectors cover.jpg
cssclasses: null
description: Connectez Obsidian à des agents IA pour qu'ils puissent travailler avec votre coffre-fort et les formats de fichiers Obsidian.
---
Les connecteurs vous permettent de donner facilement accès à Obsidian à des agents, tout en conservant la propriété totale de vos données. Les connecteurs Obsidian sont disponibles pour des applications telles que Claude, ChatGPT, Antigravity, Cursor, GitHub Copilot, Grok Bot, Hermes, Kiro, Muse, OpenClaw, OpenCode, et [bien d'autres](https://agentskills.io/clients).

Cela signifie que vos agents peuvent apprendre à :

- Rédiger des notes en [[Obsidian Flavored Markdown]], avec des [[Liens internes|liens wiki]], des intégrations, des encadrés et des [[Propriétés|propriétés]].
- Créer et modifier des fichiers [[Introduction aux Bases|Bases]] et [[Canvas|Canvas]].
- Rechercher, lire et gérer des notes dans l'application en cours d'exécution avec [[Obsidian CLI]].
- Synchroniser et publier des coffres sans l'application de bureau grâce à [[Obsidian Headless]].

Les connecteurs Obsidian et les compétences open source sont disponibles sur [obsidianmd/obsidian-skills](https://github.com/obsidianmd/obsidian-skills).

## Installer

Vous trouverez les connecteurs Obsidian en effectuant une recherche dans le marketplace ou le répertoire de plugins de l'application de votre agent. Vous pouvez également envoyer à votre agent un lien vers cette page.

### Claude

Ajoutez [Obsidian](https://claude.ai/customize/plugins/id/a38fa062-ebd3-48e0-9a0a-1875a6e94ad5%40anthropic-plugin-directory) depuis le répertoire officiel des plugins Claude.

Pour le CLI Claude Code, utilisez :

```shell
claude plugin marketplace add obsidianmd/obsidian-skills
claude plugin install obsidian@obsidian-skills
```

Pour obtenir de nouvelles compétences par la suite, exécutez `claude plugin update obsidian@obsidian-skills`.

### ChatGPT

Ajoutez [Obsidian](https://chatgpt.com/plugins/plugins_6aee4fde227881919d61b034b1c31096) depuis le répertoire de plugins ChatGPT. Le module fonctionne dans ChatGPT, Codex et Dots.

### Antigravity

Installez [Obsidian](https://antigravity.google/docs/marketplace/?plugin=obsidian#browse-marketplace-plugins) depuis le Antigravity Marketplace, ou exécutez :

```shell
agy plugin install obsidian@antigravity-plugins-partners
```

### Grok Bot

Ouvrez [Obsidian pour Grok Bot](https://x.ai/bot/plugin/88871845) et sélectionnez **Ajouter à Grok Bot**.

### Muse

Demandez à Muse d'installer les compétences depuis https://github.com/obsidianmd/obsidian-skills.

Muse fonctionne dans le cloud de Meta, donc la compétence `obsidian-cli` ne fonctionne pas dans cet environnement. Si vous utilisez Obsidian Headless dans Muse, vous vous connectez et synchronisez votre coffre dans le cloud de Meta.

### Cursor

Installez [Obsidian](https://cursor.com/marketplace/obsidian) depuis le Cursor Marketplace.

### Hermes Agent

Installez [Obsidian](https://hermes-agent.nousresearch.com/marketplace/obsidian) depuis le Hermes Marketplace, ou exécutez :

```shell
hermes plugins install obsidian
```

### Kiro

```shell
kiro-cli powers install obsidian
```

### OpenClaw

Installez [Obsidian](https://clawhub.ai/obsidian/plugins/obsidian) depuis ClawHub, ou exécutez :

```shell
openclaw plugins install @obsidian/obsidian
```

### GitHub Copilot, OpenCode et autres agents

Installez avec [npx skills](https://github.com/vercel-labs/skills), qui vous demande dans quels agents effectuer l'installation :

```shell
npx skills add https://github.com/obsidianmd/obsidian-skills
```

Pour installer manuellement, copiez les dossiers de `plugins/obsidian/skills/` dans le dossier de compétences de votre agent, par exemple `~/.copilot/skills/` pour GitHub Copilot.

## Compétences incluses

| Compétence          | Description                                                                                                                   |
| ------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| `obsidian-markdown` | Créer et modifier des notes en [[Obsidian Flavored Markdown]].                                                                |
| `obsidian-bases`    | Créer et modifier des [[Syntaxe des Bases\|Bases]] avec des vues, des filtres, des formules et des résumés.                   |
| `json-canvas`       | Créer et modifier des fichiers [[Canvas]] au format [JSON Canvas](https://jsoncanvas.org/).                                   |
| `obsidian-cli`      | Interagir avec votre coffre via [[Obsidian CLI]], y compris le développement de modules et de thèmes.                         |
| `obsidian-headless` | Synchroniser et publier des coffres en ligne de commande avec [[Obsidian Headless]].                                          |
| `defuddle`          | Extraire du Markdown propre à partir de pages web avec [Defuddle](https://github.com/kepano/defuddle).                        |
| `knap`              | Générer des modèles Markdown à partir de données JSON ou CSV avec [Knap](https://github.com/obsidianmd/knap).                 |

## Prérequis

La compétence `obsidian-cli` nécessite que l'application de bureau Obsidian soit en cours d'exécution avec [[Obsidian CLI#Installer Obsidian CLI|Obsidian CLI activé]], ainsi qu'un agent capable d'exécuter des commandes sur votre ordinateur.

Les compétences Markdown, Bases et Canvas ne font que décrire des formats de fichiers, elles fonctionnent donc dans tout agent capable de lire et d'écrire des fichiers dans votre coffre.

Defuddle, Knap et Obsidian Headless sont des outils séparés qui ne sont pas fournis avec les compétences. Lorsqu'un outil est manquant, la compétence demande confirmation avant de l'installer depuis npm.

## Confidentialité

Les connecteurs Obsidian n'envoient rien par eux-mêmes. Lorsqu'un agent les utilise, les notes qu'il lit font partie de la conversation et sont traitées par le modèle d'IA que vous utilisez. Consultez la politique de confidentialité de votre agent avant de le diriger vers un coffre contenant des notes sensibles.
