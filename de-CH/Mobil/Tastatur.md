---
permalink: keyboard
publish: true
mobile: true
description: 'Verwenden und Anpassen der Editor-Symbolleiste, der Formatierungstastatur und des Markdown-Gamepads auf Mobilgeräten.'
---
Auf [[iOS und iPadOS|iOS]] und [[Android]] fügt Obsidian eine Symbolleiste über der Systemtastatur hinzu sowie zwei Tastaturen zum Bearbeiten von Markdown:

- Die [[#Editor-Symbolleiste]] fügt Links und Anhänge ein und führt Befehle aus.
- Die [[#Formatierungstastatur]] formatiert Text.
- Das [[#Markdown-Gamepad]] bewegt den Cursor, markiert Text und bearbeitet Blöcke und Tabellen.

## Editor-Symbolleiste

Die Editor-Symbolleiste ist die Reihe von Schaltflächen über der Tastatur. Wische nach links oder rechts auf der Symbolleiste, um weitere Schaltflächen zu sehen.

![[ios-editor-toolbar.png|386]]

Standardmässig enthält sie diese Schaltflächen:

- ![[lucide-paperclip.svg#icon]] **Anhang hinzufügen** fügt eine Datei, Zeichnung, einen Scan oder ein Foto hinzu. Siehe [[Anhänge#Einen Anhang auf Mobilgeräten hinzufügen|Anhang auf Mobilgeräten hinzufügen]].
- ![[lucide-command.svg#icon]] **Befehle** öffnet eine durchsuchbare Liste von Befehlen.
- ![[lucide-link.svg#icon]] **Link hinzufügen** fügt einen [[Interne Links|internen Link]] hinzu. Halte die Schaltfläche gedrückt, um stattdessen eine Einbettung oder einen externen Link hinzuzufügen.
- ![[lucide-undo-2.svg#icon]] **Rückgängig** und ![[lucide-redo-2.svg#icon]] **Wiederholen** navigieren durch deine Bearbeitungen vor und zurück.
- ![[obsidian-icon-upper-lowercase.svg#icon]] **Formatierungstastatur** öffnet die [[#Formatierungstastatur]].
- ![[lucide-list-plus.svg#icon]] **Blocktastatur** öffnet das [[#Markdown-Gamepad]].
- **Kontextabhängige Optionen** hängen davon ab, wo sich dein Cursor befindet.

### Kontextabhängige Optionen

Die Symbolleiste fügt Schaltflächen hinzu, wenn sich dein Cursor in einem dieser Blöcke befindet:

- **Liste** — Element einrücken oder Einzug verringern, nach oben oder unten verschieben oder den Listentyp ändern.
- **Tabelle** — Zeilen und Spalten hinzufügen oder löschen oder eine Zeile nach oben oder unten verschieben.
- **Quelltext-Block** — Sprache auswählen.
- **Callout** — Typ auswählen.

### Editor-Symbolleiste anpassen

1. Öffne **[[Einstellungen]] → Oberfläche → Editor-Symbolleiste**.
2. Ziehe eine Schaltfläche, um sie zu verschieben, oder entferne die, die du nicht verwendest.
3. Wähle **Befehl hinzufügen...**, um eine Schaltfläche für einen Befehl hinzuzufügen.

Um eine Standard-Schaltfläche wiederherzustellen, wähle sie unter **Standardeinstellungen** aus. Um alle Änderungen rückgängig zu machen, wähle **Standard wiederherstellen**.

### Befehlsliste anpassen

Die Schaltfläche **Befehle** listet zuerst deine ausgewählten Befehle auf, gefolgt von den anderen verfügbaren. Um festzulegen, welche zuerst erscheinen:

1. Öffne **[[Einstellungen]] → Oberfläche → Editorbefehle**.
2. Ziehe unter **Befehle** die Einträge, um sie neu zu ordnen, oder entferne die, die du nicht verwendest.
3. Um einen Bearbeitungsbefehl hinzuzufügen, wähle ihn unter **Weitere Befehle** aus. Um einen beliebigen anderen Befehl hinzuzufügen, wähle **Befehl hinzufügen...**.

## Tastaturen wechseln

Die Formatierungstastatur und das Markdown-Gamepad ersetzen die Systemtastatur. Verwende beim Bearbeiten einer Notiz die Schaltflächen in der Editor-Symbolleiste:

- Wähle ![[obsidian-icon-upper-lowercase.svg#icon]], um die Formatierungstastatur zu öffnen.
- Wähle ![[lucide-list-plus.svg#icon]], um das Markdown-Gamepad zu öffnen. In den Einstellungen heisst diese Schaltfläche **Blocktastatur**.
- Wische nach links oder rechts auf den Tasten, um zwischen den beiden zu wechseln. Auf dem Gamepad beginne das Wischen ausserhalb der Steuerkreuze.
- Wähle dieselbe Schaltfläche erneut, um zur Systemtastatur zurückzukehren.

Wenn du diese Schaltflächen nicht siehst, [[#Editor-Symbolleiste anpassen|füge sie wieder zur Symbolleiste hinzu]].

## Formatierungstastatur

Markiere Text und wähle dann eine Taste, um ihn zu formatieren. Wenn nichts markiert ist, wird die Formatierung auf das Wort am Cursor oder auf den nächsten eingegebenen Text angewendet.

![[ios-formatting-keyboard.png|400]]

- **Überschriften** — Wandelt die Zeile in eine Überschrift um oder zurück in Fliesstext.
- **Text** — Fett, kursiv, durchgestrichen, Quelltext und Hervorhebung. Wähle die Hervorhebungsfarbe mit der Taste daneben.
- **Listen** — Aufzählung, nummerierte und Aufgabenlisten. Element einrücken oder Einzug verringern.
- **Links** — Füge einen [[Interne Links|internen Link]] oder externen Link hinzu. Die Systemtastatur erscheint wieder, damit du tippen kannst.
- **Mathe und Fussnoten** — Füge Inline-Mathe oder eine [[Grundlegende Formatierungssyntax#Fussnoten|Fussnote]] hinzu.

Wähle eine hervorgehobene Taste erneut, um die Formatierung zu entfernen.

## Markdown-Gamepad

Das Markdown-Gamepad ist wie ein Gamecontroller aufgebaut, mit einem Steuerkreuz auf jeder Seite und Tasten dazwischen.

![[ios-markdown-gamepad.png|400]]

- **Rechtes Steuerkreuz** — Bewege den Cursor nach oben, unten, links oder rechts. Halte eine Richtung gedrückt, um weiterzubewegen.
- **Linkes Steuerkreuz** — Verschiebe die Zeile nach oben oder unten und rücke sie ein oder verringere den Einzug.
- **Mittlere Tasten** — Wandle die Zeile in eine Liste oder ein Zitat um oder füge einen [[Hinweisblöcke|Callout]], Quelltext-Block, Mathe-Block, eine Einbettung oder Tabelle ein. Wähle den Callout-Typ oder die Quelltext-Sprache mit der Taste daneben.
- **Papierkorb** — Löscht den Absatz.
- **Auswählen** — Schaltet die Auswahl ein oder aus. Diese Taste befindet sich neben **Papierkorb**.

### Text auswählen

Wenn die Auswahl aktiv ist, ändern sich die Steuerkreuze und Tasten:

![[ios-markdown-gamepad-select.png|400]]

- Das linke Steuerkreuz bewegt den Anfang der Auswahl und das rechte Steuerkreuz das Ende.
- Die mittleren Tasten schneiden aus, kopieren und fügen ein.
- **Block auswählen** markiert den Block am Cursor. Die Taste ändert sich dann zu **Alles auswählen** für die gesamte Notiz und danach zu **Auswahl aufheben**. In einer Tabellenzelle wird stattdessen der Text der Zelle markiert.
- **Papierkorb** löscht den ausgewählten Text.

Die Auswahl wird auch deaktiviert, wenn du die Tastatur schliesst.

### Tabellen bearbeiten

Wenn sich dein Cursor in einer [[Erweiterte Formatierungssyntax#Tabellen|Tabelle]] befindet, ändern sich die Tasten zu Tabellen-Bedienelementen:

![[ios-markdown-gamepad-table.png|400]]

- **Linkes Steuerkreuz** — Verschiebe die Zeile nach oben oder unten oder die Spalte nach links oder rechts.
- **Mittlere Tasten** — Füge eine Zeile oder Spalte hinzu, dupliziere oder lösche sie, und richte eine Spalte linksbündig, zentriert oder rechtsbündig aus. Wähle die aktive Ausrichtung erneut, um sie zurückzusetzen.
- **Papierkorb** — Löscht die Tabelle.
