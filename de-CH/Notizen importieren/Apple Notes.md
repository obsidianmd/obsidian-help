---
permalink: import/apple-notes
cssclasses:
  - soft-embed
---
Obsidian ermöglicht es dir, deine Notizen einfach von Apple Notes zu migrieren, indem du die [[Importprogramm|Importprogramm-Erweiterung]] verwendest. Diese konvertiert deine Apple Notes-Daten in langlebige Markdown-Dateien, die du mit Obsidian und vielen anderen Apps verwenden kannst.

Derzeit unterstützt das Importprogramm nur die Migration von Apple Notes unter macOS. Es ist auf iOS noch nicht verfügbar.

## Apple Notes-Daten in Obsidian importieren

Du benötigst die offizielle Obsidian-Erweiterung [[Importprogramm]], die du [hier installieren](obsidian://show-plugin?id=obsidian-importer) kannst.

1. Öffne die **[[Einstellungen]]**.
2. Gehe zu **Community-Erweiterungen** und [installiere das Importprogramm](obsidian://show-plugin?id=obsidian-importer).
3. Aktiviere die Importprogramm-Erweiterung.
4. Öffne das Importprogramm in den Einstellungen oder über die [[Befehlspalette]].
5. Wähle unter **Dateiformat** die Option **Apple Notes**.
6. Klicke auf **Importieren**.
7. Klicke im erscheinenden Popup mit dem Titel `Select the "group.com.apple.notes" folder to allow Obsidian to read Apple Notes data` auf **Öffnen**.
8. Prüfe die generierte Vorlage und sieh dir Beispiele aus deinen Notizen in der Vorschau an.
9. Klicke auf **Importieren** und warte, bis der Import abgeschlossen ist.

## Importierte Notizen anpassen

Vor dem Import zeigt das Importprogramm eine Vorschau auf Grundlage deiner Auswahl in Apple Notes. Du kannst die generierte Vorlage, die Eigenschaften und den Namen der Notiz bearbeiten oder eine Markdown-Vorlage aus deinem Vault auswählen. Siehe [[Importer-Vorlagen]].

## Unterstützte Inhalte

Die Obsidian-Erweiterung Importprogramm unterstützt praktisch alle Apple Notes-Inhaltstypen. Dazu gehören Tabellen, Bilder, Zeichnungen, Scans, PDFs und Links, die in iOS 17 eingeführt wurden.

> [!Warning]
> Passwortgeschützte Notizen sind von Apple verschlüsselt und müssen vor dem Import entsperrt werden. Gesperrte Notizen werden übersprungen.

### Scans

Apple speichert Scans in verschiedenen Formaten, je nachdem, wie sie erstellt wurden. Um die Originaldaten zu erhalten, werden sie unterschiedlich exportiert.

* Scans, die auf älteren Versionen von macOS oder iOS erstellt oder angesehen wurden, werden als eine Reihe von unbeschnittenen Bildern exportiert.
* Scans, die auf neueren Versionen von macOS oder iOS erstellt oder angesehen wurden, werden in der Regel als beschnittene Bilder exportiert.
* Scans, die mit den in iOS 17 eingeführten Funktionen bearbeitet wurden, werden in der Regel als PDFs exportiert.

## Vorlagen

Verwende [[Importer-Vorlagen|Importer-Vorlagen]], um vollständig zu konfigurieren, wie deine Apple Notes-Daten importiert werden.

![[Importer-Vorlagen#Variablen]]

Für Apple Notes steht zusätzlich die folgende Variable zur Verfügung.

| Variable       | Beschreibung                   |
| -------------- | ------------------------------ |
| `{{isPinned}}` | Ob die Notiz angeheftet ist.   |
