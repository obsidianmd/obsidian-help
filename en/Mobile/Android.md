---
permalink: android
aliases:
  - Android
  - Obsidian/Android app
---

The Obsidian mobile app for Android brings powerful note-taking capabilities to your Android device. You can download it from [Google Play](https://play.google.com/store/apps/details?id=md.obsidian) or as an [APK file](https://obsidian.md/download).
It supports Android versions 6.0 and above.

This page covers Android-specific features including vault storage options, Quick Settings tiles, and app shortcuts. See also [[Widgets]] and [[Quick capture]].

## Sync

To sync your notes with Obsidian on Android see [[Sync your notes across devices]].

## Vault location

When you launch Obsidian on Android, you'll be asked to choose where your vault data should be stored. You can choose **device storage** (recommended) or **app storage**.

### Device storage

With the **device storage** option, your data is stored in a shared location on your device. This allows your Obsidian vault to be accessed by other apps and services, such as third-party [[Sync your notes across devices|sync]] tools.

This is the recommended option because it offers better compatibility with sync tools and ensures your data persists even if you uninstall the app. However, this option requires additional permissions to access your device's files.

Due to limitations with Android, Obsidian will request "All files" access to function reliably. Google recommends this for apps like Obsidian which are considered "document management apps". [Learn more](https://developer.android.com/training/data-storage/manage-all-files).

The app only uses this permission to help you access your data on your device. Your data is never accessible to us. To learn more about how we protect your data and ensure your privacy, visit our [Security page](https://obsidian.md/security).

### App storage

With the **app storage** option, your data is stored in Obsidian’s private app storage. This keeps your data isolated from other apps for added privacy.

This is a good option if you're not using any external sync tools and prefer tighter app-level sandboxing for your notes.

With this option you can use [[Introduction to Obsidian Sync|Obsidian Sync]] and third-party syncing plugins available through [[Community plugins]], but you cannot use tools like Syncthing that rely on shared storage.

> [!warning] Uninstalling Obsidian will delete your local notes if you are using app storage
> If you use the **App storage** option your local vault data will be deleted if you uninstall the app. Your Obsidian vault data on other devices will not be deleted.

## Quick Settings tiles

Requires Android 7.0 or higher.

Add an Obsidian Quick Settings tile for fast access to the app from your notification shade.

- **Quick capture 1–4** — Open [[Quick capture]] using a configured capture location or capture type.
- **Open note** — Open a specific note.
- **New note** — Create a new note.
- **Daily note** — Open today's daily note.
- **Search** — Open search.
- **Open Obsidian** — Launch the Obsidian app.

> [!note] Note
> You can add only one Quick Settings tile of each type.

Tiles use the same options as the matching widgets. The **Open note** tile includes **Vault**, **Note**, and **Open in**, but not the View note display options.

### Add a tile

1. Open your notification shade, typically by swiping down from your status bar. You may need to swipe again to see more options.
2. Select **Edit** in the Quick Settings tiles.
3. Find an Obsidian tile, then drag it to where you want it.
4. To configure a tile, touch and hold it.

The New note, Daily note, and Search tiles work as soon as you add them. Tapping one runs its action instead of opening its configuration, using the currently open vault unless you chose a specific vault. Removing a tile clears its settings.

![[android-tiles.png|400]]

## App shortcuts

Requires Android 7.1 or higher.

Obsidian provides app shortcuts that you can access in several ways:

- Touch and hold the Obsidian app icon.
- Drag a shortcut to your home screen.
- Search for Obsidian in your launcher.

Available shortcuts:

- **New note** — Create a new note in your vault.
- **Manage vaults** — Open the vault chooser to switch vaults.
- **Today** — Open today's daily note. (Requires Daily Notes core plugin)
- **New unique note** — Create a new unique note. (Requires Unique Note Creator core plugin)

![[android-app-shortcuts.png|400]]

> [!note] Note
> Shortcuts in Obsidian 1.11 are not configurable and will be overhauled in later versions to offer more dynamic options tailored to your specific notes.
