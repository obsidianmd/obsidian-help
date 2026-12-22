---
permalink: mobile/quick-capture
description: Save notes to your vault from your phone's Lock Screen or Home Screen without waiting for your vault to load.
---

Quick capture lets you save notes to your vault from your phone's Lock Screen or Home Screen without waiting for your vault to load. Depending on the capture location you select, Quick capture can create a new note or add to an existing note.

## iOS

> [!note] Note
> Quick capture requires Obsidian 1.14 or later and iOS or iPadOS 26 or later.

![[ios-quick-capture-view.png|400]]

To capture text:

1. Add the **Quick Capture** widget to your Lock Screen, Control Center, or Home Screen.
2. Tap the widget to open Quick capture.
3. Enter your text.
4. To change where the text will be saved, tap the capture location at the top of the screen and select another location.
5. Tap the checkmark to save the text.

**Note**: If Live Activities are enabled, the quick capture note also appears on the Lock Screen and, on supported iPhone models, in the Dynamic Island. Tap the bar or Live Activity to continue editing.

![[ios-quick-capture-live-activity.png|400]]

### Voice Capture

Voice Capture lets you record a voice note with Quick capture. Obsidian transcribes what you say as you speak, and can save the recording to your vault alongside the transcript.

To capture a voice note:

1. Open Quick capture, then tap the microphone button in the bottom-left corner. Recording starts right away.
2. Speak your note. The transcript appears in the text area as you talk, and you can edit it at any time.
3. Tap the recording button at the bottom of the screen to pause, and tap it again to resume.
4. Tap the checkmark to save the transcript and recording to the selected capture location.

![[ios-voice-capture.png|400]]

You can also start recording directly from a widget. When customizing a Quick capture widget, choose an action from the **Voice Capture** section.

Recording continues if you minimize Quick capture or lock your device. While recording, the Lock Screen and Dynamic Island show the live transcript and a timer. Tap the timer to pause or resume recording.

![[ios-voice-capture-live-activity.png|400]]

#### Voice Capture settings

To change Voice Capture settings, tap the gear icon at the top of the screen while in Voice Capture.

- **Language**: The language used for transcription. See [[#Supported languages]]. Select **None** to turn off transcription and record audio only.
- **Microphone**: The microphone used for recording, such as the built-in microphone or a connected headset.
- **Save Audio File**: Whether to save the recording to your vault.
- **Audio from Other Apps**: What happens to music or other audio that's playing when you record: **Keep Playing**, **Lower Volume**, or **Pause**. Changes apply from your next recording.

#### Supported languages

Voice Capture can transcribe speech in the following languages. Some devices support fewer languages, and available languages may change with iOS updates. If your language isn't available, you can still record audio without a transcript.

- Bangla
- Cantonese
- Chinese
- English
- French
- German
- Gujarati
- Hindi
- Italian
- Japanese
- Kannada
- Kashmiri
- Korean
- Maithili
- Malayalam
- Marathi
- Nepali
- Odia
- Portuguese
- Punjabi
- Spanish
- Tamil
- Telugu
- Urdu

### Capture locations

Capture locations determine where Quick capture saves your text. A capture location can:

- Create a new note in a selected folder, with an optional template and custom note name.
- Append or prepend the text to your daily note.
- Append or prepend the text to a bookmarked note.
- Append or prepend the text to another note you select.

To create a capture location:
1. Open Quick capture.
2. Tap the capture location at the top of the screen.
3. Tap the plus (+) button.
4. Select a behavior and configure any optional settings.
5. Tap **Save**.

You can also use **Open Note after Capture** to choose whether Obsidian opens the destination note after saving the capture.

![[ios-quick-capture-locations.png|400]]

![[ios-quick-capture-config.png|400]]

### Quick capture templates

You can apply a template to format the captured text. Quick capture templates support the following placeholders:

| Placeholder | Description |
| --- | --- |
| `{{content}}` | Captured text |
| `{{date}}` | Current date |
| `{{time}}` | Current time |
| `{{latitude}}` | Current latitude |
| `{{longitude}}` | Current longitude |
| `{{shortAddress}}` | Short form of the current address |
| `{{fullAddress}}` | Full current address |
| `{{googleMapsLink}}` | Google Maps link to the current location |
| `{{appleMapsLink}}` | Apple Maps link to the current location |
| `{{openStreetMapLink}}` | OpenStreetMap link to the current location |

To configure a Quick capture widget for a specific capture location, use the steps in [[Widgets#iOS#Customizing widgets|Customizing widgets]]. Home Screen widgets can display multiple capture locations.

![[ios-quick-capture-widget.png|400]]

## Android

> [!note] Note
> Quick capture requires Obsidian 1.16 or later and Android 8.0 or later. Live transcription in Voice Capture requires Android 13 or later.

![[android-quick-capture-view.png|400]]

To capture text:

1. Add the **Quick capture** widget to your home screen, or add one of the **Quick capture** [[Obsidian for Android#Quick Settings tiles|Quick Settings tiles]] (**Quick capture 1** through **Quick capture 4**) to your notification shade.
2. Tap the widget or Quick Settings tile to open Quick capture.
3. Enter your text.
4. To change where the text will be saved, tap the capture location at the top of the screen and select another location.
5. Tap the checkmark to save the text.

To minimize Quick capture without losing your draft, tap the down arrow in the top-left corner or press Back. Your draft is restored the next time you open Quick capture. Tap the close (**×**) button to discard it.

### Voice Capture

Voice Capture lets you record a voice note with Quick capture. On Android 13 and later, Obsidian transcribes what you say as you speak, and can save the recording to your vault alongside the transcript. On earlier Android versions, Voice Capture records audio without a transcript.

To capture a voice note:

1. Open Quick capture, then tap the microphone button in the bottom-left corner. Recording starts right away.
2. Speak your note. On Android 13 and later, the transcript appears in the text area as you talk, and you can edit it at any time.
3. Tap the recording timer at the bottom of the screen to pause, and tap it again to resume.
4. Tap the checkmark to save the transcript and recording to the selected capture location.

![[android-voice-capture.png|400]]

You can also start recording directly from a widget or Quick Settings tile by selecting **Voice Capture** when configuring a capture location or standalone capture action.

Recording continues if you minimize Quick capture or lock your device. If notifications are enabled, an ongoing notification in the notification shade shows the recording timer with **Pause** and **Resume** controls. Tap the notification to return to Quick capture.

#### Voice Capture settings

To change Voice Capture settings, tap the gear icon at the top of the screen while in Voice Capture.

- **Recording controls**: Appears when notifications are disabled, linking to system settings so you can enable the recording timer and pause controls in the notification shade.
- **Language** *(Android 13 and later)*: The language used for transcription. Select **Auto** to use your device language, **None** to turn off transcription and record audio only, or choose a specific language. Languages are grouped into **On this device**, **Available for offline use** (downloadable for offline transcription), and **Online only** (audio is sent to your device's speech service).
- **Microphone**: The microphone used for recording, such as **Automatic**, **Phone microphone**, a wired headset, Bluetooth device, or USB microphone.
- **Save audio file** *(Android 13 and later)*: Whether to save the recording to your vault alongside the transcript.
- **Audio from other apps**: What happens to music or other audio that's playing when you record: **Keep playing**, **Lower volume**, or **Pause**. Changes apply from your next recording.

### Capture locations

Capture locations determine where Quick capture saves your text. A capture location can:

- **New note**: Create a new note in a selected folder, with an optional template and an automatic or custom note title (with an optional date prefix).
- **Add to daily note**: Insert the text into today's daily note at the top, at the bottom, or under a specific heading.
- **Bookmarked note**: Insert the text into a bookmarked note at the top, at the bottom, or under a specific heading.
- **Add to note**: Insert the text into another note you select at the top, at the bottom, or under a specific heading.

To create a capture location:

1. Open Quick capture.
2. Tap the capture location at the top of the screen.
3. Tap the plus (**+**) button.
4. Enter a name, choose a vault, select a behavior, and configure any optional settings.
5. Tap **Save**.

You can also toggle **Open note after capture** to choose whether Obsidian opens the destination note after saving the capture.

![[android-quick-capture-locations.png|400]]

![[android-quick-capture-config.png|400]]

### Quick capture templates

You can apply a template to format the captured text. Quick capture templates on Android support the following placeholders:

| Placeholder | Description |
| --- | --- |
| `{{content}}` | Captured text |
| `{{date}}` | Current date (or `{{date:FORMAT}}` for a custom format) |
| `{{time}}` | Current time (or `{{time:FORMAT}}` for a custom format) |
| `{{latitude}}` | Current latitude |
| `{{longitude}}` | Current longitude |
| `{{googleMapsLink}}` | Google Maps link to the current location |
| `{{appleMapsLink}}` | Apple Maps link to the current location |
| `{{openStreetMapLink}}` | OpenStreetMap link to the current location |

Templates that use location placeholders require location permission.

### Quick capture widgets and tiles

The **Quick capture** home screen widget can display multiple capture locations as well as standalone **Text Capture** and **Voice Capture** buttons. When configuring the widget (see [[Widgets#Android#Customizing widgets|Customizing widgets]]), you can add, reorder, or remove items and toggle **Show Obsidian tile**.

![[android-quick-capture-widget.png|400]]

You can also add up to four configurable **Quick capture** Quick Settings tiles (**Quick capture 1** through **Quick capture 4**) to your notification shade. Touch and hold a tile to choose a capture location or capture type.
