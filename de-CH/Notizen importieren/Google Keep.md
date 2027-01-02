---
permalink: import/google-keep
cssclasses:
  - soft-embed
---
Obsidian ermöglicht es dir, deine Notizen mithilfe der [[Importprogramm|Importprogramm-Erweiterung]] einfach von Google Keep zu migrieren. Dabei werden deine Google Keep-Daten in langlebige Markdown-Dateien konvertiert, die du mit Obsidian und vielen anderen Apps verwenden kannst.

## Deine Daten aus Google Keep exportieren

1. Gehe zu [Google Takeout](https://takeout.google.com/settings/takeout) und melde dich bei deinem Google-Konto an.
2. Klicke oben rechts auf **Auswahl aufheben**.
3. Scrolle nach unten und wähle **Keep** aus der Liste.
4. Scrolle zum Ende der Seite und klicke auf **Nächster Schritt**.
5. Klicke auf dem nächsten Bildschirm auf die Schaltfläche **Export erstellen**.
6. Lade die `.zip`-Datei herunter, sobald sie verfügbar ist.

## Deine Google Keep-Daten in Obsidian importieren

Du benötigst die offizielle Obsidian-Erweiterung [[Importprogramm]], die du [hier installieren](obsidian://show-plugin?id=obsidian-importer) kannst.

1. Öffne die **[[Einstellungen]]**.
2. Gehe zu **Community-Erweiterungen** und [installiere das Importprogramm](obsidian://show-plugin?id=obsidian-importer).
3. Aktiviere die Importprogramm-Erweiterung.
4. Öffne das Importprogramm in den Einstellungen oder über die [[Befehlspalette]].
5. Wähle unter **Dateiformat** die Option **Google Keep (.zip)**.
6. Wähle den Speicherort deiner `.zip`-Datei.
7. Klicke auf **Importieren**, um die erstellte Vorlage zu prüfen und eine Vorschau mit Beispielen aus deinen Notizen zu sehen.
8. Klicke erneut auf **Importieren** und warte, bis der Import abgeschlossen ist.

## Einschränkungen

- Alle Checklisten werden als Elemente der obersten Ebene importiert, da Google Keep keine Einrückungsinformationen exportiert.
- Erinnerungen und Benutzerzuweisungen in Notizen werden nicht importiert, da diese Funktionen von Obsidian nicht unterstützt werden.


## Vorlagen

Mit [[Importer-Vorlagen]] kannst du vollständig konfigurieren, wie deine Google Keep-Daten importiert werden.

![[Importer-Vorlagen#Variablen]]

Zusätzlich stellt Google Keep Variablen für den ursprünglichen Text, Listen, Labels, Anhänge, Farben, Freigabedaten, Aufgaben, Anmerkungen und den Status der Notiz bereit.

| Variable          | Beschreibung                                               |
| ----------------- | ---------------------------------------------------------- |
| `{{isArchived}}`  | Gibt an, ob die Notiz archiviert ist.                      |
| `{{isPinned}}`    | Gibt an, ob die Notiz angepinnt ist.                        |
| `{{isTrashed}}`   | Gibt an, ob sich die Notiz im Papierkorb befindet.          |
| `{{color}}`       | Name der Farbe in Google Keep.                             |
| `{{labels}}`      | Array mit Label-Einträgen.                                 |
| `{{sharees}}`     | Array mit Personen, für die die Notiz freigegeben wurde.   |
| `{{annotations}}` | Array mit Einträgen zu Link-Anmerkungen.                   |

Der ursprüngliche Titel aus Google Keep ist als `{{source.title}}` verfügbar. Die gemeinsame Variable `{{title}}` enthält den importierten Notiztitel.
