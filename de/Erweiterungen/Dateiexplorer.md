---
permalink: plugins/file-explorer
publish: true
mobile: true
description: 'Dateiexplorer ist eine integrierte Erweiterung, mit der du Dateien und Ordner in deinem Vault verwalten kannst.'
---
Der Dateiexplorer ist eine [[Obsidian-Erweiterungen|integrierte Erweiterung]], mit der du Dateien und Ordner in deinem Vault verwalten kannst. Du kannst Notizen und andere [[Akzeptierte Dateiformate]] in deinem Vault durchsuchen und viele gängige Dateioperationen ausführen:

- Dateien und Ordner erstellen, löschen und umbenennen.
- Dateien und Ordner per Drag and Drop verschieben.
- Das [[#Das Kontextmenü verwenden|Kontextmenü]] verwenden, um auf alle verfügbaren Operationen zuzugreifen.

> [!tip]- Dateien per Drag and Drop verschieben
> Du kannst eine Datei aus dem Dateiexplorer in deine Notiz ziehen, um einen Link dazu zu erstellen, oder eine Datei in einen Ordner im Dateiexplorer ziehen, um sie zu kopieren.

## Eine neue Notiz erstellen

Um eine neue Notiz am Standardordner für neue Notizen zu erstellen:

1. Wähle **Neue Notiz** ![[lucide-pen-line.svg#icon]] oben im Dateiexplorer.
2. Gib den Namen der Notiz ein und drücke dann `Enter`.

> [!tip]- Standardordner ändern
> Du kannst den Standardordner für neue Notizen unter **[[Einstellungen]] → [[Einstellungen#Dateien & Links|Dateien & Links]] → [[Einstellungen#Standardordner für neue Notizen|Standardordner für neue Notizen]]** ändern.

Um eine neue Notiz in einem bestimmten Ordner zu erstellen:

1. Klicke mit der rechten Maustaste auf den Ordner und wähle dann **Neue Notiz**.
2. Gib den Namen der Notiz ein und drücke dann `Enter`.

## Einen neuen Ordner erstellen

Um einen neuen Ordner im Stammverzeichnis deines Vaults zu erstellen:

1. Wähle **Neuer Ordner** ![[lucide-folder-plus.svg#icon]] oben im Dateiexplorer.
2. Gib den Namen des Ordners ein und drücke dann `Enter`.

Um einen Unterordner zu erstellen:

1. Klicke mit der rechten Maustaste auf den Ordner, in dem du den Unterordner erstellen möchtest, und wähle dann **Neuer Ordner**.
2. Gib den Namen des Ordners ein und drücke dann `Enter`.

## Sortierreihenfolge ändern

Um die Sortierreihenfolge deiner Dateien zu ändern:

1.  Wähle **Sortierreihenfolge ändern** ![[lucide-arrow-up-narrow-wide.svg#icon]] oben im Dateiexplorer.
2. Wähle aus, wie du deine Dateien sortieren möchtest. Du kannst in aufsteigender oder absteigender Reihenfolge nach Dateiname, Änderungsdatum oder Erstellungsdatum sortieren.

## Aktive Datei automatisch anzeigen

Wenn du eine Notiz öffnest, kann der Dateiexplorer automatisch zu dieser Notiz scrollen und sie im Ordnerbaum hervorheben. Das hilft dir, den Überblick zu behalten, wo sich deine aktive Notiz innerhalb deines Vaults befindet.

Um die automatische Anzeige umzuschalten:

- Wähle **Aktive Datei automatisch anzeigen** ![[lucide-gallery-vertical.svg#icon]] oben im Dateiexplorer.

Wenn aktiviert, folgt der Dateiexplorer automatisch der aktiven Notiz und zeigt sie an.

## Alle Ordner ausklappen oder einklappen

Du kannst alle Ordner im Dateiexplorer auf einmal ausklappen oder einklappen.

Um alle Ordner auszuklappen:

- Wähle **Alle ausklappen** ![[lucide-chevrons-up-down.svg#icon]] oben im Dateiexplorer.

Um alle Ordner einzuklappen:

- Wähle **Alle einklappen** ![[lucide-chevrons-down-up.svg#icon]] oben im Dateiexplorer.

## Eine Datei oder einen Ordner löschen

1. Klicke mit der rechten Maustaste auf die Datei, die du löschen möchtest, und wähle dann **Löschen**.
2. Wenn du aufgefordert wirst zu bestätigen, dass du die Datei löschen möchtest, wähle **Löschen**.

Weitere Informationen findest du unter [[Notizen verwalten#Eine Notiz löschen|Eine Notiz löschen]].

## Eine Datei oder einen Ordner umbenennen

1. Klicke mit der rechten Maustaste auf die Datei, die du umbenennen möchtest, und wähle dann **Umbenennen**.
2. Gib den neuen Namen ein und drücke dann `Enter`.

Weitere Informationen findest du unter [[Notizen verwalten#Eine Notiz umbenennen|Eine Notiz umbenennen]].

## Eine Datei oder einen Ordner verschieben

Um eine Datei oder einen Ordner zu verschieben, kannst du Drag and Drop oder das Kontextmenü verwenden.

**Drag and Drop:**

- Ziehe eine Datei oder einen Ordner in den Ordner, in den du sie/ihn verschieben möchtest.
- Mit `Alt-Klick` (Windows/Linux) oder `Opt-Klick` (macOS) kannst du mehrere einzelne Dateien auswählen und sie in einen anderen Ordner ziehen. Wenn sie alle in einer Reihe stehen, kannst du `Umschalt-Klick` verwenden.

**Kontextmenü:**

1. Klicke mit der rechten Maustaste auf eine Datei und wähle dann **Datei verschieben nach...**.
2. Suche nach dem Namen des Ordners, in den du die Datei verschieben möchtest, und wähle ihn aus der Liste aus.

## Das Kontextmenü verwenden

Das Kontextmenü listet die verfügbaren Aktionen für eine Datei oder einen Ordner auf. Viele der Datei-Einträge erscheinen auch im [[Weitere Optionen Menü|Menü für weitere Optionen]].

### Desktop

Klicke mit der rechten Maustaste auf eine Datei oder einen Ordner im Dateiexplorer.

**Dateien**

- **In neuem Tab öffnen** und **Rechts davon öffnen** öffnen die Datei in einem neuen Tab oder in einem Bereich auf der rechten Seite.
- **In neuem Fenster öffnen** öffnet die Datei in einem eigenen Fenster. Siehe [[Pop-out-Fenster]].
- **Duplizieren** erstellt eine Kopie der Datei.
- **Datei verschieben nach...** verschiebt die Datei in einen anderen Ordner. Siehe [[#Eine Datei oder einen Ordner verschieben]].
- **Lesezeichen setzen...** fügt die Datei zu deinen Lesezeichen hinzu. Dafür wird die Lesezeichen-Erweiterung benötigt. Siehe [[Lesezeichen#Ein Lesezeichen hinzufügen]].
- **Datei zusammenführen mit …** kombiniert die Notiz mit einer anderen. Dafür wird die Notizen-Werkbank-Erweiterung benötigt. Siehe [[Notizen-Werkbank#Notizen zusammenführen]].
- **Aktive Datei veröffentlichen** veröffentlicht die Notiz auf deiner Website. Dafür wird Obsidian Publish benötigt. Siehe [[Einführung in Obsidian Publish|Publish]].
- **Pfad kopieren** kopiert den Speicherort der Datei als Obsidian-URL, vom Vault-Ordner oder vom Systemstamm.
- **Versionsverlauf öffnen** zeigt frühere Versionen der Datei. Dafür wird ein aktives Obsidian Sync-Abo benötigt. Siehe [[Versionsgeschichte|Versionsverlauf]].
- **Mit Standard-Anwendung öffnen** öffnet die Datei in der Anwendung, die dein Computer für diesen Dateityp verwendet.
- **Im Dateisystem anzeigen** zeigt die Datei in deinem Dateimanager. Auf macOS lautet der Eintrag **Im Finder anzeigen**. Unter Windows und Linux lautet er **Im Ordner anzeigen**.
- **Umbenennen...** ändert den Dateinamen. Siehe [[#Eine Datei oder einen Ordner umbenennen]].
- **Löschen** löscht die Datei. Siehe [[#Eine Datei oder einen Ordner löschen]].

**Ordner**

- **Neue Notiz** und **Neuer Ordner** erstellen eine Notiz oder einen Ordner innerhalb des Ordners. Siehe [[#Eine neue Notiz erstellen]] und [[#Einen neuen Ordner erstellen]].
- **Neuer Canvas** erstellt einen Canvas im Ordner. Siehe [[Canvas]].
- **Neue Base** erstellt eine Base im Ordner. Siehe [[Einführung in Bases]].
- **Duplizieren** erstellt eine Kopie des Ordners.
- **Ordner verschieben nach...** verschiebt den Ordner in einen anderen Ordner.
- **Im Ordner suchen** durchsucht nur die Dateien im Ordner. Siehe [[Suchen|Suche]].
- **Lesezeichen setzen...** fügt den Ordner zu deinen Lesezeichen hinzu.
- **Pfad kopieren** kopiert den Speicherort des Ordners vom Vault-Ordner oder vom Systemstamm.
- **Im Dateisystem anzeigen** zeigt den Ordner in deinem Dateimanager und lautet genauso wie bei Dateien.
- **Umbenennen...** und **Löschen** ändern den Ordnernamen oder löschen den Ordner.

### Mobil

Halte einen Ordner im Dateiexplorer gedrückt. Das Menü enthält dieselben Einträge wie das Desktop-Ordnermenü, außer **Lesezeichen setzen...** und **Im Dateisystem anzeigen**.
