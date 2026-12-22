---
permalink: share-sheet
description: Erfasse Inhalte von Webseiten und anderen Apps in deinem Obsidian-Vault mithilfe des Teilen-Dialogs.
---
Das Teilen-Menü von Obsidian ermöglicht es dir, Inhalte von Webseiten zu erfassen. Es funktioniert auch mit Apps wie YouTube und anderen sozialen Netzwerken.

## iOS

> [!note]
> - Das native Teilen-Menü ist auf iOS und iPadOS 18 und höher verfügbar.
> - Die in diesem Abschnitt beschriebenen Funktionen des Teilen-Menüs erfordern Obsidian 1.13.0 oder neuer.

Verwende das Teilen-Menü, um schnell Inhalte aus einer anderen App an Obsidian zu senden:

1. Tippe in einer anderen App auf die **Teilen**-Schaltfläche.
2. Wähle **Obsidian** aus.
3. Wähle einen Speicherort aus.
4. Überprüfe oder bearbeite den erfassten Inhalt.
5. Tippe auf **Speichern**.

![[ios-share-sheet-extension.png#phone|300]]

### Speicherorte

Speicherorte ermöglichen es dir, vor dem Speichern zu entscheiden, wohin der geteilte Inhalt gehen soll.

Speicherorte können erfassen in:

- **Neue Notiz** — Erstelle eine neue Notiz in einem Vault oder Ordner.
- **Tägliche Notiz** — Hänge Inhalte an die heutige Tägliche Notiz an oder stelle sie voran.
- **Als Lesezeichen gesetzte Notiz** — Hänge Inhalte an eine als Lesezeichen gesetzte Notiz an oder stelle sie voran.
- **Notiz** — Wähle eine bestehende Notiz in deinem Vault aus.
- **Neues Lesezeichen** — Speichere eine geteilte URL als Obsidian-Lesezeichen.

![[ios-share-sheet-locations.png#phone|300]]

### Speicherorte anpassen

Du kannst Speicherorte für häufige Arbeitsabläufe erstellen, z. B. Artikel in einem Posteingang speichern, Zitate an deine Tägliche Notiz anhängen oder Links zu Lesezeichen hinzufügen.

So passt du Speicherorte an:

1. Öffne Obsidian über das iOS-Teilen-Menü.
2. Tippe auf den aktuellen Speicherort in der Symbolleiste.
3. Tippe auf die **+**-Schaltfläche, um einen neuen Speicherort zu erstellen, oder wähle einen bestehenden Speicherort zum Bearbeiten aus.
4. Wähle den Vault, das Verhalten und optionale Einstellungen.

Je nach `Verhalten`-Typ kannst du Optionen konfigurieren wie:

- Ordner
- Vorlage
- Lesezeichen-Gruppe
- Anhängen- oder Voranstellen-Position
- Ob geteilte Links **Volltext** oder nur die **URL** erfassen

![[ios-share-sheet-add-location.png#phone|300]]

### Eine Vorlage beim Teilen verwenden

Du kannst beim Teilen von Inhalten über das Teilen-Menü eine Vorlage verwenden. Vorlagen ermöglichen es dir, erfasste Webinhalte mit Details wie Seitentitel, Autor, Quellwebsite und Veröffentlichungsdatum zu formatieren.

So richtest du einen Speicherort mit einer Vorlage ein:

1. Öffne Obsidian über das iOS-Teilen-Menü.
2. Tippe auf den aktuellen Speicherort in der Symbolleiste.
3. Tippe auf die **+**-Schaltfläche, um einen neuen Speicherort zu erstellen.
4. Gib einen Namen für den Speicherort ein.
5. Wähle einen Vault aus.
6. Setze **Verhalten** auf **Neue Notiz**.
7. Tippe im Abschnitt **Optional** auf **Vorlage**.
8. Wähle eine Notiz aus deinem Vault als Vorlage aus.
9. Tippe auf **Speichern**, um den Speicherort zu speichern.

![[ios-share-sheet-set-template.png#phone|300]]

Wenn du einen Link über diesen Speicherort teilst, wendet Obsidian zuerst die Vorlage an und fügt dann den geteilten Inhalt hinzu.

Unterstützte Vorlagen-Platzhalter:

| Platzhalter | Beschreibung |
| --- | --- |
| `{{author}}` | Autor des Artikels |
| `{{description}}` | Beschreibung oder Zusammenfassung des Artikels |
| `{{domain}}` | Domainname der Website |
| `{{favicon}}` | URL des Website-Favicons |
| `{{image}}` | URL des Hauptbilds des Artikels |
| `{{published}}` | Veröffentlichungsdatum des Artikels im Standard-Datumsformat |
| `{{published: YYYY-MM-DD}}` | Veröffentlichungsdatum in einem benutzerdefinierten Datumsformat |
| `{{site}}` | Name der Website |
| `{{title}}` | Titel des Artikels |
| `{{url}}` | Artikel-URL |
| `{{wordCount}}` | Gesamtanzahl der Wörter im extrahierten Inhalt |

Du kannst auch Standard-Vorlagen-Platzhalter für Datum und Uhrzeit verwenden:

| Platzhalter | Beschreibung |
| --- | --- |
| `{{date}}` | Aktuelles Datum |
| `{{date: YYYY-MM-DD}}` | Aktuelles Datum in einem benutzerdefinierten Format |
| `{{time}}` | Aktuelle Uhrzeit |
| `{{time: HH:mm}}` | Aktuelle Uhrzeit in einem benutzerdefinierten Format |
