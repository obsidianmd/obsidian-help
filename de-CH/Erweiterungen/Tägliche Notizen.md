---
permalink: plugins/daily-notes
---
Tagesnotizen ist eine [[Obsidian-Erweiterungen|integrierte Erweiterung]], die eine Notiz basierend auf dem heutigen Datum öffnet oder erstellt, falls sie noch nicht existiert. Verwende Tagesnotizen, um Tagebücher, Aufgabenlisten oder tägliche Protokolle für Dinge zu erstellen, die du im Laufe des Tages entdeckt hast.

Um die heutige Tagesnotiz zu öffnen, kannst du entweder:

- **Heutige Tagesnotiz öffnen** über die [[Befehlspalette]] ausführen.
- Für den Befehl **Heutige Tagesnotiz öffnen** ein [[Tastenkürzel#Ein Tastenkürzel festlegen|Tastenkürzel verwenden]].

Standardmässig erstellt Obsidian eine neue leere Notiz, die nach dem heutigen Datum im Format YYYY-MM-DD benannt ist.

> [!tip] Wenn du deine Tagesnotizen lieber in einem separaten Ordner aufbewahren möchtest, kannst du den <u>Speicherort für neue eindeutige Notizen</u> in den Erweiterungs-Einstellungen festlegen, um zu ändern, wo Obsidian neue Tagesnotizen erstellt.

> [!example]- Automatische Unterordner
> Du kannst deine Tagesnotizen mithilfe der **Datumsformat**-Funktion automatisch in Ordner organisieren.
> 
> Wenn du beispielsweise das Datumsformat auf `YYYY/MMMM/YYYY-MMM-DD` einstellst, werden deine Notizen als `2023/January/2023-Jan-01` erstellt.
> 
> Weitere Formatierungsoptionen findest du auf der Dokumentationsseite von [momentJS](https://momentjs.com/docs/#/displaying/format/).

## Eine Tagesnotiz aus einer Vorlage erstellen

Wenn deine Tagesnotizen die gleiche Struktur haben, kannst du eine [[Vorlagen|Vorlage]] verwenden, um beim Erstellen vordefinierte Inhalte zu deinen Tagesnotizen hinzuzufügen.

1. Erstelle eine neue Notiz mit dem Namen «Tägliche Vorlage» mit dem folgenden Text (oder was auch immer für dich sinnvoll ist!):

   ```md
   # {{date:YYYY-MM-DD}}

   ## Aufgaben

   - [ ]
   ```

2. Öffne die **[[Einstellungen]]**.
3. Klicke in der Seitenleiste unter **Erweiterungs-Einstellungen** auf **Tagesnotizen**.
4. Wähle im Textfeld neben **Speicherort der Vorlagendatei** die Notiz «Tägliche Vorlage» aus.

Obsidian verwendet die Vorlage beim nächsten Erstellen einer neuen Tagesnotiz.

## Tagesnotizen und Eigenschaften

Wenn die Erweiterung «Tagesnotizen» aktiviert ist und eine Datumseigenschaft in einer beliebigen Notiz vorhanden ist, versucht Obsidian automatisch, einen Link zur Tagesnotiz für diesen bestimmten Tag zu generieren. Wenn beispielsweise eine Notiz mit dem Titel `beispiel.md` eine Datumseigenschaft wie `2023-01-01` enthält, wird dieses Datum im Abschnitt [[Ansichten und Bearbeitungsmodus#Live-Vorschau|Live-Vorschau]] in einen klickbaren Link umgewandelt.

![[daily-notes-and-date-properties.png#interface|300]]
^daily-notes-date
