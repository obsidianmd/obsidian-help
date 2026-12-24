---
aliases:
  - How to/Manage attachments
permalink: attachments
---
You can import [[Accepted file formats]], or _attachments_, to your vault, such as images, audio files, or PDFs. Attachments are regular files that you can access using your file system. Attachments can be [[Embed files|embedded]].

## Add an attachment

You can add attachments to your vault in multiple ways. Only [[Accepted file formats]] can be added.

> [!todo]- Copy and paste attachments
> You can paste attachments directly into your notes. Obsidian creates a file with the pasted content in the default attachment location and [[Embed files|embeds]] it in the note.

> [!todo]- Drag and drop attachments
> If you drag a file from your file system into an open editor, Obsidian copies the file to the default attachment location and [[Embed files|embeds]] it in the note.

 > [!todo]- Download attachments to vault folder
 > You can download an attachment directly to your vault, for example if you  [[Import notes#More formats|import from your browser]], or from other apps that saves files directly to your file system.

## Add an attachment on mobile

While editing a note, select **Insert attachment** ![[lucide-paperclip.svg#icon]] in the [[Keyboard#Editor toolbar|editor toolbar]], and then choose what to add:

- **Files** — Choose files from your device.
- **Drawing** — Sketch with a pen, marker, and eraser. On Android, needs version 7 or later.
- **Scan** — Scan paper documents with your camera. On Android, needs Google Play services.
- **Camera** — Take a photo.
- **Photos** — Choose one or more photos from your library.

Obsidian saves the file to your default attachment location and embeds it in the note.

### Draw

Drawings are saved as images. Obsidian adds `#invert` to the embed, so black ink stays readable in dark mode. See [[Embed files#Invert an image in dark mode|Invert an image in dark mode]].

### Scan a document

After you scan the pages, choose **Save as PDF** to keep them in one file, or **Save as images** to save each page separately.

## Change default attachment location

By default, attachments are added to the root of your vault.

You can change the default attachment location under **[[Settings]] → Files and links → Default location for new attachments**.

- **Vault folder** adds the attachment to the root of your vault.
- **In the folder specified below** adds the attachment to a specified folder.
- **Same folder as current file** adds the attachment to the same folder as the note you added it to.
- **In subfolder under current folder** adds attachments to a specified folder next to the note you added the attachment to. If it doesn't exist, Obsidian creates it when you add an attachment.
