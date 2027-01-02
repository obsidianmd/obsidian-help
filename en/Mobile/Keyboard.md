---
aliases:
  - Markdown Gamepad
  - Gamepad
  - Block keyboard
description: Use and customize the editor toolbar, formatting keyboard, and Markdown Gamepad on mobile.
mobile: true
permalink: keyboard
publish: true
---

On [[iOS and iPadOS|iOS]] and [[Android]], Obsidian adds a toolbar above the system keyboard, and two keyboards for editing Markdown:

- The [[#Editor toolbar|editor toolbar]] inserts links and attachments, and runs commands.
- The [[#Formatting keyboard|formatting keyboard]] styles text.
- The [[#Markdown Gamepad]] moves the cursor, selects text, and edits blocks and tables.

## Editor toolbar

The editor toolbar is the row of buttons above the keyboard. Swipe left or right on the toolbar to see more buttons.

![[ios-editor-toolbar.png|386]]

By default, it has these buttons:

- ![[lucide-paperclip.svg#icon]] **Insert attachment** adds a file, drawing, scan, or photo. See [[Attachments#Add an attachment on mobile|Add an attachment on mobile]].
- ![[lucide-command.svg#icon]] **Commands** opens a searchable list of commands.
- ![[lucide-link.svg#icon]] **Add link** adds an [[Internal links|internal link]]. Press and hold it to add an embed or an external link instead.
- ![[lucide-undo-2.svg#icon]] **Undo** and ![[lucide-redo-2.svg#icon]] **Redo** step back and forward through your edits.
- ![[obsidian-icon-upper-lowercase.svg#icon]] **Formatting keyboard** opens the [[#Formatting keyboard|formatting keyboard]].
- ![[lucide-list-plus.svg#icon]] **Block keyboard** opens the [[#Markdown Gamepad]].
- **Contextual options** depend on where your cursor is.

### Contextual options

The toolbar adds buttons when your cursor is in one of these blocks:

- **List** — Indent or unindent the item, move it up or down, or change the type of list.
- **Table** — Add or delete rows and columns, or move a row up or down.
- **Code block** — Choose the language.
- **Callout** — Choose the type.

### Customize the editor toolbar

1. Open **[[Settings]] → Interface → Editor toolbar**.
2. Drag a button to move it, or remove the ones you don't use.
3. Select **Add a command...** to add a button for a command.

To bring back a default button, select it under **Defaults**. To undo all your changes, select **Restore default**.

### Customize the command list

The **Commands** button lists your chosen commands first, followed by the others you can run. To choose which come first:

1. Open **[[Settings]] → Interface → Editor commands**.
2. Under **Commands**, drag commands to reorder them, or remove the ones you don't use.
3. To add an editing command, select it under **More commands**. To add any other command, select **Add a command...**.

## Switch keyboards

The formatting keyboard and the Markdown Gamepad take the place of the system keyboard. While editing a note, use the buttons in the editor toolbar:

- Select ![[obsidian-icon-upper-lowercase.svg#icon]] to open the formatting keyboard.
- Select ![[lucide-list-plus.svg#icon]] to open the Markdown Gamepad. In settings, this button is named **Block keyboard**.
- Swipe left or right on the keys to move between the two. On the Gamepad, start the swipe outside the pads.
- Select the same button again to return to the system keyboard.

If you don't see these buttons, [[#Customize the editor toolbar|add them back to the toolbar]].

## Formatting keyboard

Select text, and then select a key to format it. If nothing is selected, the format applies to the word at the cursor, or to the next text you type.

![[ios-formatting-keyboard.png|400]]

- **Headings** — Turn the line into a heading, or back into body text.
- **Text** — Bold, italic, strikethrough, code, and highlight. Choose the highlight color with the key next to it.
- **Lists** — Bullet, numbered, and task lists. Indent or unindent an item.
- **Links** — Add an [[Internal links|internal link]] or external link. The system keyboard comes back so you can type.
- **Math and footnotes** — Add inline math or a [[Basic formatting syntax#Footnotes|footnote]].

Select a highlighted key again to remove that format.

## Markdown Gamepad

The Markdown Gamepad is laid out like a game controller, with a pad on each side and keys in between.

![[ios-markdown-gamepad.png|400]]

- **Right pad** — Move the cursor up, down, left, or right. Hold a direction to keep moving.
- **Left pad** — Move the line up or down, and indent or unindent it.
- **Middle keys** — Turn the line into a list or quote, or insert a [[Callouts|callout]], code block, math block, embed, or table. Choose the callout type or code language with the key next to it.
- **Trash** — Delete the paragraph.
- **Select** — Turn selection on or off. This key is next to **Trash**.

### Select text

When selection is on, the pads and keys change:

![[ios-markdown-gamepad-select.png|400]]

- The left pad moves the start of the selection, and the right pad moves the end.
- The middle keys cut, copy, and paste.
- **Select block** selects the block at the cursor. The key then changes to **Select all** for the whole note, and then to **Deselect all**. In a table cell, it selects the cell's text instead.
- **Trash** deletes the selected text.

Selection also turns off when you close the keyboard.

### Edit tables

When your cursor is in a [[Advanced formatting syntax#Tables|table]], the keys change to table controls:

![[ios-markdown-gamepad-table.png|400]]

- **Left pad** — Move the row up or down, or the column left or right.
- **Middle keys** — Add, duplicate, or delete a row or column, and align a column left, center, or right. Select the active alignment again to reset it.
- **Trash** — Delete the table.
