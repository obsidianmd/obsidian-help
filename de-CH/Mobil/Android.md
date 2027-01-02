---
permalink: android
aliases:
  - Obsidian für Android
---
Die mobile Obsidian-App für Android bringt leistungsstarke Notizfunktionen auf dein Android-Gerät. Du kannst sie von [Google Play](https://play.google.com/store/apps/details?id=md.obsidian) oder als [APK-Datei](https://obsidian.md/download) herunterladen.
Sie unterstützt Android-Versionen ab 6.0.

Diese Seite behandelt Android-spezifische Funktionen, darunter Speicheroptionen für Vaults, Quick-Settings-Kacheln und App-Shortcuts. Siehe auch [[Widgets]] und [[Schnellerfassung]].

## Sync

Um deine Notizen mit Obsidian auf Android zu synchronisieren, siehe [[Notizen geräteübergreifend synchronisieren]].

## Speicherort des Vaults

Wenn du Obsidian auf Android startest, wirst du gefragt, wo deine Vault-Daten gespeichert werden sollen. Du kannst **Gerätespeicher** (empfohlen) oder **App-Speicher** wählen.

### Gerätespeicher

Mit der Option **Gerätespeicher** werden deine Daten an einem gemeinsam genutzten Speicherort auf deinem Gerät gespeichert. Dadurch kann dein Obsidian-Vault von anderen Apps und Diensten aufgerufen werden, wie z. B. Drittanbieter-[[Notizen geräteübergreifend synchronisieren|Synchronisierungs]]-Tools.

Dies ist die empfohlene Option, da sie eine bessere Kompatibilität mit Synchronisierungs-Tools bietet und sicherstellt, dass deine Daten auch nach der Deinstallation der App erhalten bleiben. Allerdings erfordert diese Option zusätzliche Berechtigungen, um auf die Dateien deines Geräts zuzugreifen.

Aufgrund von Einschränkungen bei Android wird Obsidian die Berechtigung «Alle Dateien» anfordern, um zuverlässig zu funktionieren. Google empfiehlt dies für Apps wie Obsidian, die als «Dokumentenverwaltungs-Apps» gelten. [Erfahre mehr](https://developer.android.com/training/data-storage/manage-all-files).

Die App verwendet diese Berechtigung ausschliesslich, um dir den Zugriff auf deine Daten auf deinem Gerät zu ermöglichen. Deine Daten sind für uns niemals zugänglich. Um mehr darüber zu erfahren, wie wir deine Daten schützen und deine Privatsphäre gewährleisten, besuche unsere [Sicherheitsseite](https://obsidian.md/security).

### App-Speicher

Mit der Option **App-Speicher** werden deine Daten im privaten App-Speicher von Obsidian gespeichert. Dadurch werden deine Daten für zusätzlichen Datenschutz von anderen Apps isoliert.

Dies ist eine gute Option, wenn du keine externen Synchronisierungs-Tools verwendest und eine strengere Sandboxing-Isolation auf App-Ebene für deine Notizen bevorzugst.

Mit dieser Option kannst du [[Einführung in Obsidian Sync|Obsidian Sync]] und Drittanbieter-Synchronisierungs-Erweiterungen verwenden, die über [[Community-Erweiterungen]] verfügbar sind, aber du kannst keine Tools wie Syncthing verwenden, die auf gemeinsam genutzten Speicher angewiesen sind.

> [!warning] Das Deinstallieren von Obsidian löscht deine lokalen Notizen, wenn du den App-Speicher verwendest
> Wenn du die Option **App-Speicher** verwendest, werden deine lokalen Vault-Daten gelöscht, wenn du die App deinstallierst. Deine Obsidian-Vault-Daten auf anderen Geräten werden nicht gelöscht.

## Quick-Settings-Kacheln

Erfordert Android 7.0 oder höher.

Füge eine Obsidian-Quick-Settings-Kachel hinzu, um schnell über deine Benachrichtigungsleiste auf die App zuzugreifen.

- **Schnellerfassung 1–4** — Die [[Schnellerfassung]] mit einem konfigurierten Erfassungsort oder Erfassungstyp öffnen.
- **Notiz öffnen** — Eine bestimmte Notiz öffnen.
- **Neue Notiz** — Eine neue Notiz erstellen.
- **Tagesnotiz** — Heutige Tagesnotiz öffnen.
- **Suche** — Die Suche öffnen.
- **Obsidian öffnen** — Die Obsidian-App starten.

> [!note] Hinweis
> Du kannst nur eine Quick-Settings-Kachel jedes Typs hinzufügen.

Kacheln verwenden dieselben Optionen wie die entsprechenden Widgets. Die Kachel **Notiz öffnen** enthält **Vault**, **Notiz** und **Öffnen in**, aber nicht die Ansichtsoptionen von «Notiz anzeigen».

### Kachel hinzufügen

1. Öffne deine Benachrichtigungsleiste, typischerweise durch Wischen von der Statusleiste nach unten. Möglicherweise musst du ein weiteres Mal wischen, um weitere Optionen zu sehen.
2. Wähle **Bearbeiten** bei den Quick-Settings-Kacheln.
3. Suche eine Obsidian-Kachel und ziehe sie an die gewünschte Position.
4. Um eine Kachel zu konfigurieren, berühre und halte sie.

Die Kacheln «Neue Notiz», «Tagesnotiz» und «Suche» funktionieren sofort nach dem Hinzufügen. Beim Antippen wird die Aktion ausgeführt, anstatt die Konfiguration zu öffnen – dabei wird der aktuell geöffnete Vault verwendet, sofern du keinen bestimmten Vault ausgewählt hast. Beim Entfernen einer Kachel werden ihre Einstellungen gelöscht.

![[android-tiles.png|400]]

## App-Shortcuts

Erfordert Android 7.1 oder höher.

Obsidian bietet App-Shortcuts, die auf verschiedene Weisen aufgerufen werden können:

- Berühre und halte das Obsidian-App-Symbol.
- Ziehe einen Shortcut auf deinen Startbildschirm.
- Suche in deinem Launcher nach Obsidian.

Verfügbare Shortcuts:

- **Neue Notiz** — Eine neue Notiz in deinem Vault erstellen.
- **Vaults verwalten** — Die Vault-Auswahl öffnen, um zwischen Vaults zu wechseln.
- **Heute** — Heutige Tagesnotiz öffnen. (Erfordert die integrierte Erweiterung «Tagesnotizen»)
- **Neue eindeutige Notiz** — Eine neue eindeutige Notiz erstellen. (Erfordert die integrierte Erweiterung «Eindeutige Notizen»)

![[android-app-shortcuts.png|400]]

> [!note] Hinweis
> Shortcuts in Obsidian 1.11 sind nicht konfigurierbar und werden in späteren Versionen überarbeitet, um dynamischere Optionen anzubieten, die auf deine spezifischen Notizen zugeschnitten sind.
