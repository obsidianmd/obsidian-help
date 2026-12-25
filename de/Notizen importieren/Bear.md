---
permalink: import/bear
cssclasses:
  - soft-embed
---
Obsidian ermöglicht es dir, deine Notizen mithilfe der [[Importprogramm|Importprogramm-Erweiterung]] einfach aus Bear zu migrieren. Dabei werden deine Bear-Daten in langlebige Markdown-Dateien konvertiert, die du mit Obsidian und vielen anderen Apps verwenden kannst.

## Daten aus Bear exportieren

Obsidian kann die Backup-Formate `.bear2bk` und `ApplicationData.zip` von Bear verwenden.

### iOS

1. Öffne Bear.
2. Gehe zu **Einstellungen** → **Erweitert** → **Anwendungsdaten teilen**.
3. Wähle einen Speicherort für deine Backup-Datei.
4. Du solltest nun eine `ApplicationData.zip`-Datei haben, die alle deine Notizen enthält.

### macOS

1. Öffne Bear.
2. Gehe zu **Datei** → **Notizen sichern**.
3. Wähle einen Speicherort für deine Backup-Datei.
4. Klicke auf **Notizen exportieren**.
5. Du solltest nun eine `.bear2bk`-Datei haben, die alle deine Notizen enthält.

## Bear-Daten in Obsidian importieren

Du benötigst die offizielle Obsidian-Erweiterung [[Importprogramm]], die du [hier installieren](obsidian://show-plugin?id=obsidian-importer) kannst.

1. Öffne die **[[Einstellungen]]**.
2. Gehe zu **Community-Erweiterungen** und [installiere das Importprogramm](obsidian://show-plugin?id=obsidian-importer).
3. Aktiviere die Erweiterung „Importprogramm“.
4. Öffne das Importprogramm in den Einstellungen oder über die [[Befehlspalette]].
5. Wähle unter **Dateiformat** die Option **Bear (.bear2bk, .zip)**.
6. Wähle den Speicherort deiner Bear-Backup-Datei aus.
7. Wähle **Importieren**, um die erstellte Vorlage zu prüfen und Beispiele aus deinen Notizen in der Vorschau anzusehen.
8. Wähle erneut **Importieren** und warte, bis der Import abgeschlossen ist.

## Vorlagen

Mit den [[Importer-Vorlagen]] kannst du genau festlegen, wie deine Bear-Daten importiert werden.

![[Importer-Vorlagen#Variablen]]
