---
description: Quick switcher is a core plugin that lets you search and open notes using only your keyboard.
permalink: plugins/quick-switcher
---
Quick switcher is a [[Core plugins|core plugin]] that lets you search and open notes using only your keyboard.

## Open Quick switcher

There are several ways to open Quick Switcher, when it's enabled:
- Press `Ctrl+O` (or `Cmd+O` on macOS) to open the Quick switcher;
- On desktop, select **File** → **Open Quickly...** in the app menu;
- On phones, when you're not editing a note, select ![[lucide-search.svg#icon]] in the [[Navigation#Navigation bar|navigation bar]].

## Open a note with Quick switcher

1. [[#Open Quick switcher]].
2. Type to search for a note by name or alias.
3. Navigate to the note using the arrow keys.
4. Press `Enter` to open the selected note.

> [!info] Fuzzy matching
> File suggestions match letters in order, even if you skip some. For example, `dn` can match `Daily notes`.

If the text doesn't match any notes, you can press `Enter` to create a note with that name. Even if the text matches one or more similar notes, you can still create a note with the exact name by pressing `Shift+Enter`.

You can open the selected note in a new tab by pressing `Ctrl+Enter` (or `Cmd+Enter` on macOS).

> [!tip] Toggle between two notes
> If the search term is empty, the Quick switcher shows the most recent notes. Toggle between two notes by opening the Quick switcher, pressing the `Down` arrow, and then pressing `Enter`.


> [!info] Excluded files
> Files matching your [[Settings#Excluded files|Excluded files]] patterns are deprioritized in Quick switcher results.

## Search a file's menu

You can run an action on a file, such as renaming or moving it, without opening it first.

1. [[#Open Quick switcher]] and find the file.
2. Press the `Right` arrow to search the file's menu. On iPhone with the [[Mobile app#Native interface|native interface]], swipe left on the file.
3. Type to find an action, and then select it or press `Enter`.

To search the menu of the active file, run **Quick switcher: Search current file menu** from the [[Command palette]].
