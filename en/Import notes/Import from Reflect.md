---
description: Learn how to export your notes from Reflect and import them into Obsidian using the Importer plugin.
permalink: import/reflect
cssclasses:
  - soft-embed
---
Obsidian lets you easily migrate your notes from Reflect using the [[Importer|Importer plugin]]. This converts your Reflect data to durable Markdown files you can use with Obsidian and many other apps.

## Export your data from Reflect

1. In Reflect, open **Preferences** (`Command+,` on macOS, `Ctrl+,` on Windows).
2. Select the graph you want to export in the sidebar.
3. Under **Export your notes**, select **Reflect JSON** as the format.
4. Select **Export notes** to download a `.json` file with all your notes.

   ![[Reflect-exporting.png#interface]]

> [!info]+
> The export includes all notes in the selected graph. Individual note export isn't supported.

## Import your Reflect data into Obsidian

You will need the official Obsidian [[Importer]] plugin, which you can [install here](obsidian://show-plugin?id=obsidian-importer).

1. Open **[[Settings]]**.
2. Go to **Community plugins** and [install Importer](obsidian://show-plugin?id=obsidian-importer).
3. Enable the Importer plugin.
4. Open Importer in Settings or using the [[Command palette]].
5. Under **File format**, select **Reflect (.json)**.
6. Select the location of your `.json` file.
7. Under **Output folder**, choose where your notes should import and review the import options:
   - **Download all attachments**: Downloads images and files linked in your Reflect notes to your vault's attachments folder _(off by default)_. You can turn this on later and re-import in **Update** mode to download remote attachments for unchanged notes.
   - **Move tags to a property**: Lists Reflect tags in the note's `tags` property instead of keeping inline `#tags` _(on by default)_. Tag-only lines and trailing metadata tags are removed from the note body, while tags inside sentences stay as plain text without `#`.
8. Select **Import** to review the generated template and preview examples from your notes.
9. Select **Import** again and wait for the import to finish.

> [!tip]- Daily notes
> If you have the [[Daily notes]] core plugin enabled, your Reflect daily notes are imported using your configured daily note date format, including nested date folders such as `YYYY/MM/YYYY-MM-DD`. Otherwise, daily notes default to `YYYY-MM-DD`.

## Supported content

The following content types are converted from Reflect to Markdown:

- Headings, paragraphs, and horizontal rules
- Bullet lists, ordered lists (including custom starting numbers), and task lists
- Backlinks (`[[note name]]`), including aliases and safe Markdown fallback links
- Tags (moved to [[Properties]] by default, or kept inline)
- Images and file attachments (linked remotely by default, or downloaded locally when **Download all attachments** is enabled)
- Code blocks (with language syntax)
- Blockquotes
- Embeds (YouTube and other iframes)
- Bold, italic, strikethrough, underline, inline code, and links
- Note creation and modification timestamps, with incremental re-import tracking via the `reflect-id` property

## Templates

Use [[Importer templates|Importer templates]] to fully configure how your Reflect data is imported.

![[Importer templates#Variables]]

Additionally, Reflect provides the following variables:

| Variable              | Description                                                                                  |
| --------------------- | -------------------------------------------------------------------------------------------- |
| `{{subject}}`         | Original Reflect note name, even on daily notes where `{{title}}` uses the daily note date.  |
| `{{dailyAt}}`         | Daily note date (for example, `2025-01-15`), or empty for non-daily notes.                   |
| `{{isDaily}}`         | Whether the note is a Reflect daily note.                                                    |
| `{{editedAt}}`        | Last edited timestamp from Reflect, if available.                                            |
| `{{backlinkedCount}}` | Number of backlinks recorded by Reflect for the note.                                        |
