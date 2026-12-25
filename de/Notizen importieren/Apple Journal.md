---
permalink: import/apple-journal
cssclasses:
  - soft-embed
---
Obsidian ermöglicht es dir, deine Tagebucheinträge aus Apple Journal mithilfe der [[Importprogramm|Importprogramm-Erweiterung]] einfach zu migrieren. Dabei werden deine Tagebücher in langlebige Markdown-Dateien konvertiert, die du mit Obsidian und vielen anderen Apps verwenden kannst.

## Daten aus Apple Journal exportieren

### Auf dem iPhone
Folge den Anweisungen unter [Einträge in „Tagebuch“ auf dem iPhone drucken und exportieren](https://support.apple.com/guide/iphone/print-and-export-entries-iph4cad323fe/ios#iph1edf66806):

1. Öffne die Tagebuch-App auf deinem iPhone.
2. Wähle ein Tagebuch oder tippe auf „Alle Einträge“.
3. Tippe oben auf dem Bildschirm auf die Taste „Mehr“.
4. Tippe auf „Exportieren“ und wähle dann „Exportieren“.
5. Wähle einen Speicherort und tippe dann auf die Taste „Ausgewählt“.

### Auf dem Mac (Tahoe)
Folge den Anweisungen unter [Einträge in „Tagebuch“ auf dem Mac drucken und exportieren](https://support.apple.com/guide/journal/print-and-export-entries-dev883fc2329/mac#devc24a8f09a):

1. Öffne die Tagebuch-App auf deinem Mac.
2. Gehe zu Ablage > Exportieren und wähle dann „Exportieren“.

## Apple Journal-Daten in Obsidian importieren

Du benötigst die offizielle Obsidian-Erweiterung [[Importprogramm]], die du [hier installieren](obsidian://show-plugin?id=obsidian-importer) kannst.

1. Öffne die **[[Einstellungen]]**.
2. Gehe zu **Community-Erweiterungen** und [installiere das Importprogramm](obsidian://show-plugin?id=obsidian-importer).
3. Aktiviere die Importprogramm-Erweiterung.
4. Öffne das Importprogramm in den Einstellungen oder über die [[Befehlspalette]].
5. Wähle unter **Dateiformat** die Option **Apple Journal (HTML Export)**.
6. Wähle unter **Zu importierende Dateien** den Ordner mit den exportierten Daten aus, normalerweise _AppleJournalEntries_, oder einzelne Dateien aus _Entries_.
7. Überprüfe und bearbeite die weiteren Importoptionen.
8. Wähle **Importieren**, um die erzeugte Vorlage zu überprüfen und Beispiele aus deinen Einträgen in der Vorschau anzusehen.
9. Wähle erneut **Importieren** und warte, bis der Import abgeschlossen ist.

## Vorlagen

Mit den [[Importer-Vorlagen]] kannst du vollständig konfigurieren, wie deine Apple Journal-Daten importiert werden.

![[Importer-Vorlagen#Variablen]]

Wenn **Metadaten als Frontmatter hinzufügen** aktiviert ist, werden die Metadaten von Apple Journal in [[Eigenschaften]] umgewandelt. Je nach Eintrag können dazu `state-of-mind`, `contact`, `location`, `motion-activity`, `third-party-media` und `workout-route` gehören.

Verwende die Variable `properties`, um auf diese Metadaten zuzugreifen. Verwende zum Beispiel `{{properties.location}}` für einen Ort oder `{{properties["state-of-mind"]}}` für eine Stimmung.
