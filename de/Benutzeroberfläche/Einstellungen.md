---
permalink: settings
publish: true
mobile: true
description: 'Erfahre, wie du Obsidian über die Einstellungen-Oberfläche anpassen kannst.'
---
Die Einstellungen ermöglichen es dir, dein Obsidian-Erlebnis anzupassen. Konfiguriere allgemeine Optionen, Editor-Einstellungen, die Darstellung, Tastenkürzel und verwalte sowohl integrierte als auch Community-Erweiterungen.

## Einstellungen öffnen

### Desktop

Wähle in der [[Seitenleiste#Nicht sichtbare Seitenleisten öffnen|Seitenleiste]] **[[Einstellungen]]** ![[lucide-cog.svg#icon]] aus. Du kannst die Einstellungen auch über die [[Befehlspalette]] öffnen.

### Mobil

Wähle in der Seitenleiste **[[Einstellungen]]** ![[lucide-cog.svg#icon]] aus. Die Einstellungen öffnen sich als Overlay über der App.

## Aufbau der Einstellungen

Die Einstellungen sind in folgende Kategorien unterteilt:

- **Optionen** — Grundlegende Anwendungseinstellungen einschließlich [[#Allgemein]], [[#Editor]], [[#Dateien & Links]], [[#Darstellung]], [[#Oberfläche]] und [[#Tastenkürzel]].
- **[[Obsidian-Erweiterungen|Integrierte Erweiterungen]]** — Integrierte Erweiterungen, die mit Obsidian mitgeliefert werden.
- **[[Community-Erweiterungen]]** — Erweiterungen von Drittanbietern, die aus der Community installiert werden.

## Allgemein

Die Seite „Allgemein“ enthält Versionsinformationen, Aktualisierungseinstellungen, Spracheinstellungen und Kontoverwaltung.

### Version und Aktualisierungen

Sieh dir deine aktuelle Obsidian-Version und Installationsprogramm-Version oben auf der Seite an. Wähle **Nach Aktualisierungen suchen**, um manuell nach neuen Versionen zu suchen, oder wähle **[Änderungsprotokoll lesen](<https://obsidian.md/changelog/>)**, um die Versionshinweise anzuzeigen.

**Automatische Aktualisierungen**

Wenn aktiviert, sucht Obsidian automatisch nach neuen Versionen und benachrichtigt dich, wenn Aktualisierungen verfügbar sind.

**Vorabversionen erhalten**

Automatisch auf die neuesten [[Vorabversionen]] aktualisieren. Diese Versionen enthalten neue Funktionen, können aber weniger stabil sein.

> [!info]+ Catalyst-Lizenz erforderlich
> Diese Option ist nur für Benutzer mit einer [[Catalyst-Lizenz]] verfügbar.

### Sprache

Wähle deine bevorzugte Sprache für die Obsidian-Oberfläche. Wähle **[[Übersetzungen|Erfahre, wie du eine neue Sprache zu Obsidian hinzufügen kannst]]**, um eine Übersetzung beizutragen.

### Hilfe

Wähle **[[Startseite|Öffnen]]**, um auf Hilferessourcen zuzugreifen, einschließlich Dokumentation, Community-Foren und Anleitungen zur Fehlerbehebung.

### Nutzerkonto

Verwalte dein Obsidian-Konto und deine Lizenzen.

**Dein Nutzerkonto**

Zeige deine Kontoinformationen an, einschließlich Benutzername und E-Mail. Wähle **[Verwalten](https://obsidian.md/account)**, um auf die Kontoeinstellungen zuzugreifen, oder wähle **Abmelden**, um dich in der App abzumelden.

**Catalyst-Lizenz**

Zeige den Status deiner Catalyst-Lizenz an. Wenn du eine aktive [[Catalyst-Lizenz]] besitzt, wird deine Lizenzstufe hier angezeigt.

**Kommerzielle Lizenz**

Wenn du [Obsidian bei der Arbeit](<https://obsidian.md/blog/free-for-work/>) unterstützt, wähle **Aktivieren**, um einen kommerziellen Lizenzschlüssel einzugeben, oder wähle **[Erwerben](https://obsidian.md/account/commercial)**, um eine Lizenz zu kaufen. Wähle **[[Kommerzielle Lizenz|Erfahre mehr]]** für Informationen über kommerzielle Lizenzen.

### Formate

Wähle, wie Datum und Uhrzeit in der App angezeigt werden, etwa in [[Eigenschaften|Datumseigenschaften]].

- **Datumsformat** — Legt fest, wie Datumsangaben angezeigt werden. Standardmäßig richten sie sich nach den Regionseinstellungen deines Systems.
- **Erster Wochentag** — Legt fest, mit welchem Tag die Woche in Kalendern beginnt. Nur auf dem Desktop verfügbar, da Mobilgeräte die Datumsauswahl des Systems verwenden.
- **24-Stunden-Format** — Zeigt Uhrzeiten als `14:00` anstelle von `2:00 PM` an.
- **Ziffern** — Legt fest, welche Ziffern in den Namen von Tagesnotizen, in Vorlagen und in anderen formatierten Datumsangaben verwendet werden. Diese Einstellung wird angezeigt, wenn deine Sprache eigene Ziffern verwendet, etwa Arabisch oder Bengalisch.

### Erweitert

#### Benachrichtigen, wenn der Startvorgang ungewöhnlich lange dauert

Wenn aktiviert, zeigt Obsidian eine Benachrichtigung an, wenn der Start ungewöhnlich langsam ist. Die Benachrichtigung enthält Diagnoseinformationen darüber, was die Verzögerung verursacht. Wähle das Timer-Symbol ![[lucide-timer.svg#icon]] neben dieser Einstellung, um [[Hilfe und Support#Startzeit überprüfen|deine Startzeit zu überprüfen]].

#### Hardware-Beschleunigung

Aktiviert die Hardware-Beschleunigung, um Obsidian durch deine GPU flüssiger darzustellen. Wenn du dies deaktivierst, kann die App-Leistung erheblich beeinträchtigt werden, aber es kann einige seltene Probleme lösen.

## Editor

Die Editor-Seite enthält Einstellungen dafür, wie du Notizen anzeigst und bearbeitest.

### Neue Tabs immer fokussieren

Beim Öffnen eines Links in einem neuen Tab sofort zu diesem wechseln.

### Standard-Ansicht für neue Tabs

Die Standardansicht, in der ein neuer Markdown-Datei-Tab geöffnet wird. Die Optionen umfassen:

- **Lesen** — Zeigt die Notiz ohne Markdown-Syntax an. Siehe [[Ansichten und Bearbeitungsmodus#Lesemodus|Leseansicht]].
- **Bearbeiten** — Formatiert Markdown während der Eingabe. Siehe [[Ansichten und Bearbeitungsmodus#Live-Vorschau|Live-Vorschau]].
- **Quellcode** — Zeigt die gesamte Markdown-Syntax an. Siehe [[Ansichten und Bearbeitungsmodus#Quellcode-Ansicht|Quellcode-Ansicht]].

### Bearbeitungsmodus in Statusleiste anzeigen

Zeigt den Umschalter für den Bearbeitungsmodus in der [[Statusleiste]] an.

### Anzeige

#### Titel in Notiz

Zeigt den Dateinamen als bearbeitbaren Titel inline mit dem Dateiinhalt an. Der Inline-Titel fungiert als Überschrift innerhalb von Obsidian, fügt aber keine Überschrift zu deiner Notiz hinzu.

#### Lesbare Zeilenlänge

Begrenzt die maximale Zeilenlänge. Es passt weniger Inhalt auf den Bildschirm, dafür sind lange Absätze besser lesbar.

#### Strenge Zeilenumbrüche

Die Markdown-Spezifikation ignoriert einzelne [[Grundlegende Formatierungssyntax#Zeilenumbrüche|Zeilenumbrüche]] im Lesemodus. Schalte dies aus, um einzelne Zeilenumbrüche sichtbar zu machen.

#### Eigenschaften im Dokument

Wähle, wie [[Eigenschaften]] oben in Notizen angezeigt werden. Wähle **Quellcode**, um Eigenschaften als rohes YAML anzuzeigen.

#### Überschriften einklappen

[[Falten|Klappe]] alle Inhalte unter einer Überschrift ein, indem du das Einklappen-Symbol daneben auswählst.

### Zeileneinzug einklappen

[[Falten|Klappe]] Teile einer Einrückung ein, wie zum Beispiel Listen, indem du das Einklappen-Symbol auswählst.

#### Zeilennummern

Zeigt Zeilennummern im Steg an.

#### Einrück-Hilfen

Zeigt vertikale Linien für eine visuelle Hilfe zum Einrücken zwischen Listeneinträgen an.

#### Schreib- und Leserichtung (RTL)

Ändert die Laufrichtung von Text in Notizen nach RTL (von rechts nach links).

#### Automatische Klammerpaare

Setzt automatisch Klammer- und Anführungszeichen-Paare.

#### Automatische Markdown-Vervollständigung

Setzt automatisch Symbol-Paare für Fett- und Kursivschrift, Code und mehr.

#### Intelligente Listen

Setzt automatisch den Einzug und ordnet Listeneinträge richtig an.

#### Tabs verwenden

Verwendet Tabs zum Einrücken beim Drücken der Tab-Taste. Schalte dies aus, um mit 4 Leerzeichen einzurücken.

#### Eingefügtes HTML in Markdown konvertieren

Konvertiert HTML beim Einfügen und bei Drag-and-Drop von Webseiten automatisch in Markdown.

Verwende `Strg/Cmd+Umschalt+V`, um HTML ohne Konvertierung einzufügen.

### Verhalten

#### Rechtschreibprüfung

Schaltet die Rechtschreibprüfung ein. Wähle das Zahnrad-Symbol, um gespeicherte Einträge aus dem benutzerdefinierten Wörterbuch zu entfernen.

#### Rechtschreibprüfung - Sprachen

**Windows und Linux:**

Wähle die Sprachen aus, für die die Rechtschreibprüfung aktiv sein soll. Wähle das Plus-Symbol (+), um Sprachen hinzuzufügen. Um eine Sprache zu entfernen, wähle das X daneben.

**macOS:**

Die native Rechtschreibprüfung erkennt automatisch die vom Betriebssystem verwendete Sprache.

#### Sichtbare Einzugsbreite

Anzahl der Leerzeichen, mit der ein Tabulatorzeichen dargestellt wird.

### Erweitert

#### Vim-Tastenbelegung

Verwendet beim Bearbeiten die Vim-Tastenbelegung.

## Dateien & Links

Die Seite „Dateien & Links“ enthält Einstellungen für die Dateiverwaltung, Links und das Vault-Verhalten.

### Standardordner für neue Notizen

Speichert neue Notizen an diesem Ort. Die Optionen umfassen:

- **Vault-Hauptordner** — Notizen werden im Stammverzeichnis deines Vaults erstellt.
- **Aktueller Ordner (bei geöffneter Notiz)** — Notizen werden im selben Ordner wie die aktuell aktive Notiz erstellt.
- **Eigenen Ordner unten festlegen** — Notizen werden in einem bestimmten Ordner erstellt, den du auswählst.

Diese Einstellung gilt nicht, wenn ein [[Interne Links|interner Link]] einen Ordnerpfad enthält. Zum Beispiel erstellt `[[Projekte/Drei Bewegungsgesetze]]` die Notiz im Ordner `Projekte` relativ zum Vault-Stammverzeichnis.

### Standardvorlage für neue Notizen

Wähle eine Notiz, deren Inhalt in jede neue leere Notiz übernommen wird, die du beispielsweise über **Neue Notiz**, den Dateiexplorer, Canvas oder einen Link zu einer noch nicht vorhandenen Notiz erstellst. [[Tägliche Notizen|Tagesnotizen]] und [[Eindeutige Notizen|eindeutige Notizen]] verwenden eigene Vorlagen.

### Standardordner für neue Anhänge

Wo neu hinzugefügte [[Anhänge]] abgelegt werden. Die Optionen umfassen:

- **Vault-Hauptordner** — Anhänge werden im Stammverzeichnis deines Vaults abgelegt.
- **Eigenen Ordner unten festlegen** — Anhänge werden in einem bestimmten Ordner abgelegt, den du auswählst.
- **Aktueller Ordner (bei geöffneter Notiz)** — Anhänge werden im selben Ordner wie die aktuell aktive Notiz abgelegt.
- **Unterordner des aktuellen Ordners** — Anhänge werden in einem Unterordner innerhalb des Ordners der aktuellen Notiz abgelegt.

### Links

#### Link-Format

Welches Format beim automatischen Generieren von [[Interne Links|internen Links]] eingefügt wird. Die Optionen umfassen:

- **Wenn möglich: kürzester Pfad** — Verwendet den kürzesten eindeutigen Pfad zur verlinkten Datei.
- **Relativer Pfad zur Datei** — Verwendet einen Pfad relativ zur aktuellen Datei.
- **Absoluter Pfad im Vault** — Verwendet den vollständigen Pfad vom Vault-Stammverzeichnis.

#### Interne Links automatisch aktualisieren

Wenn aktiviert, aktualisiert Obsidian interne Links automatisch, wenn du eine Datei umbenennst. Schalte dies aus, um nach dem Umbenennen aufgefordert zu werden, Links zu aktualisieren.

#### Wiki-Links verwenden

Generiert automatisch Wiki-Links für `[[Links]]` und `![[Bilder]]` anstelle von Markdown-Links und -Bildern. Deaktiviere diese Option, um stattdessen Markdown-Links zu generieren.

#### Alle Dateitypen zeigen

Zeigt Dateien mit allen Endungen, selbst wenn Obsidian diese Dateien nicht nativ öffnen kann, damit du sie verlinken und im Dateiexplorer sowie in der Schnellauswahl sehen kannst.

### Papierkorb

#### Löschen bestätigen

Fragt vor dem Löschen einer Datei nach.

#### Gelöschte Dateien

Was soll mit gelöschten Dateien geschehen? Die Optionen umfassen:

- **In Papierkorb (System) verschieben** — Dateien werden in den Papierkorb deines Betriebssystems verschoben.
- **In Obsidian-Papierkorb verschieben** — Dateien werden in den Ordner `.trash` in deinem Vault verschoben.
- **Endgültig löschen** — Dateien werden dauerhaft gelöscht und können nicht wiederhergestellt werden.

### Erweitert

#### Ignorierte Dateien

Ignorierte Dateien werden in der [[Suchen|Suche]], der [[Graph-Ansicht]] und bei nicht verlinkten Erwähnungen ([[Rückverweise]] und [[Ausgehende Links]]) ausgeblendet und sind in der [[Schnellauswahl]] und in Link-Vorschlägen weniger auffällig. Wähle **Verwalten**, um ignorierte Dateien zu konfigurieren.

#### Konfigurationsordner überschreiben

Verwende einen anderen [[Konfigurationsordner]] als den Standard. Muss mit einem Punkt beginnen.

#### URI-Callbacks erlauben

Aktiviert die Verwendung von x-callback-url über x-success oder x-error bei der Verarbeitung von [[Obsidian URI|Obsidian-URIs]].

#### Vault-Cache neu aufbauen

Baut den [[Wie Obsidian Daten speichert#Metadaten-Cache|Metadaten-Cache]] des Vaults neu auf. Das erneute Aufbauen des Cache kann je nach Größe des Vaults einige Sekunden bis Minuten beanspruchen. Wähle **Neu aufbauen**, um den Vorgang zu starten.

## Darstellung

Die Darstellungs-Seite enthält Einstellungen zur Anpassung des Erscheinungsbilds von Obsidian.

### Farbschema

Wähle das Standard-Farbschema für Obsidian. Die Optionen umfassen:

- **Systemeinstellung verwenden** — Passt sich dem hellen oder dunklen Modus deines Betriebssystems an.
- **Hell** — Verwendet den hellen Modus.
- **Dunkel** — Verwendet den dunklen Modus.

### Akzentfarbe

Wähle eine Akzentfarbe, die in der gesamten Anwendung verwendet werden soll. Wähle die Farbauswahl oder das Zurücksetzen-Symbol zur Anpassung.

### Thema

Verwalte installierte [[Themen]] und durchsuche Community-Themen. Wähle **Verwalten**, um Themen anzuzeigen und zu installieren. Das Dropdown-Menü zeigt dein aktuell aktives Thema. Das Ordner-Symbol ![[lucide-folder-open.svg#icon]] öffnet den Themen-Ordner in deinem [[Konfigurationsordner]].

### Installierte Community-Themen

Zeigt die Anzahl der installierten Community-Themen an.

### Schriftart und -größe

#### Schriftart Oberfläche

Wähle die Schriftart für die Bedienoberfläche. Wähle **Verwalten**, um eine benutzerdefinierte Schriftart auszuwählen oder einen Schriftartnamen einzugeben.

#### Text-Schriftart

Wähle eine Schriftart für die Bearbeitungs- und Leseansicht. Wähle **Verwalten**, um eine benutzerdefinierte Schriftart auszuwählen oder einen Schriftartnamen einzugeben.

#### Monospace-Schriftart

Wähle eine Schriftart für Quelltext-Blöcke und Frontmatter. Wähle **Verwalten**, um eine benutzerdefinierte Schriftart auszuwählen oder einen Schriftartnamen einzugeben.

#### Schriftgröße

Schriftgröße in Pixeln für die Bearbeitungs- und Leseansicht. Wähle **−** oder **+**, um sie zu ändern.

Die Schriftgröße wird auf jedem Gerät separat gespeichert und nicht über [[Einführung in Obsidian Sync|Obsidian Sync]] synchronisiert. Auf Mobilgeräten richtet sich die Größe von Text und Oberflächenelementen zusätzlich nach der im System eingestellten Textgröße, einschließlich der Textgrößen für Bedienungshilfen.

#### Schnellanpassung der Schriftgröße

Passe die Schriftgröße mit `Strg+Scrollen` (Windows/Linux) oder `Cmd+Scrollen` (macOS) oder mit der Pinch-Zoom-Geste des Trackpads an. Du kannst auch **Schrift vergrößern** und **Schrift verkleinern** in der [[Befehlspalette]] verwenden oder ihnen [[Tastenkürzel]] zuweisen.

### Erweitert

#### Benutzerdefiniertes App-Symbol

Weise der Anwendung ein eigenes Symbol zu. Wähle **Auswählen**, um eine Symboldatei auszuwählen (`.icns`, `.ico`, `.png` oder `.svg`). Erfahre mehr über [[Darstellung#Benutzerdefiniertes App-Symbol|benutzerdefinierte App-Symbole]].

#### Transparenzeffekt

Aktiviert den Durchschein-Effekt, um ein Gefühl von Tiefe zu erzeugen. Am effektivsten im dunklen Modus. Wird von Linux nicht unterstützt.

> [!info]+ Nur macOS
> Diese Funktion ist hauptsächlich für macOS konzipiert. Erfahre mehr über [[Darstellung#Transparenz|Transparenz]].

### CSS-Bausteine

Verwalte und zeige [[CSS-Bausteine]] an, die in deinem Vault gespeichert sind. CSS-Bausteine werden in `/vault/.obsidian/snippets/` gespeichert. Wähle das Aktualisieren-Symbol, um CSS-Bausteine neu zu laden, oder das Ordner-Symbol ![[lucide-folder-open.svg#icon]], um den Ordner für CSS-Bausteine zu öffnen.

## Oberfläche

Die Seite „Oberfläche“ enthält Einstellungen für die Bereiche der App rund um deine Notizen.

### Zeige Tab-Titelleiste

Zeigt die Titelleiste am oberen Rand jedes Tabs an.

### Werkzeugleiste anzeigen

Vertikale Werkzeugleiste am Rand des Fensters anzeigen. In neuen Vaults ist die Werkzeugleiste ausgeblendet. Erfahre mehr über die [[Menüband|Werkzeugleiste]].

### Werkzeugleiste

Konfiguriere, welche Befehle in der Werkzeugleiste erscheinen sollen. Auf dem Desktop wird diese Einstellung angezeigt, wenn **Werkzeugleiste anzeigen** aktiviert ist. Auf Mobilgeräten wird sie auf Tablets sowie auf Smartphones mit deaktivierter **Nativer Benutzeroberfläche** angezeigt.

> [!info]+ Mobile Werkzeugleisten-Konfiguration
> Auf Mobilgeräten funktioniert die Anpassung der Werkzeugleiste anders. Siehe [[Menüband#Mobil|Werkzeugleisten-Anpassung auf Mobilgeräten]] für Details.

### Mobil

#### Native Benutzeroberfläche

Verwendet die Schaltflächen, Menüs und Dialoge deines Systems. Auf Smartphones ab iOS 26 oder Android 12 standardmäßig aktiviert. Erfahre mehr über die [[Mobile App#Native Benutzeroberfläche|native Benutzeroberfläche]].

#### Vollbild

Oberflächenelemente beim Lesen automatisch ausblenden. Nur auf Smartphones verfügbar.

#### Schwebende Navigation

Navigationsschaltflächen schweben über dem Inhalt, statt verankert zu sein. Bei aktivierter nativer Benutzeroberfläche schweben sie immer, daher wird diese Einstellung ausgeblendet.

#### Navigation

Wähle die Schaltflächen am unteren Bildschirmrand aus. Auf Smartphones mit aktivierter **Nativer Benutzeroberfläche** verfügbar, außer bei iPhone Duo. Erfahre, wie du die [[Navigation#Navigationsleiste|Navigationsleiste anpasst]].

#### Editor-Symbolleiste

Wähle die Schaltflächen oberhalb der Tastatur aus. Erfahre, wie du die [[Tastatur#Editor-Symbolleiste anpassen|Editor-Symbolleiste anpasst]].

#### Editorbefehle

Wähle die Befehle aus, die in der Editor-Symbolleiste unter **Befehle** zuerst aufgeführt werden. Erfahre, wie du die [[Tastatur#Befehlsliste anpassen|Befehlsliste anpasst]].

#### Befehl beim Herunterziehen

Wähle den Befehl aus, der ausgeführt wird, wenn du vom oberen Bildschirmrand nach unten ziehst. Erfahre mehr über den [[Mobile App#Herunterzieh-Befehl|Befehl beim Herunterziehen]].

### Erweitert

#### Vergrößerungsstufe

Wähle eine Vergrößerungsstufe für die gesamte Anwendung. Passe sie mit dem Schieberegler an.

#### Native Menüs

Die Menüs in der gesamten App entsprechen denen deines Betriebssystems. Das gewählte Thema hat darauf keinen Einfluss.

#### Stil des Obsidian-Fensters

Legt den Titelleisten-Stil für alle Obsidian-Fenster fest. Neustart der Anwendung erforderlich. Die Optionen umfassen:

- **Obsidian** — Verwendet den benutzerdefinierten Fensterrahmen von Obsidian.
- **Nativ** — Verwendet den Standard-Fensterrahmen deines Betriebssystems.
- **Versteckter Rahmen** — Blendet die Titelleiste vollständig aus.

#### Einstellungen in neuem Fenster öffnen

Öffnet die Einstellungen in einem eigenen Fenster, statt sie in die App einzubetten.

## Tastenkürzel

Die Seite [[Tastenkürzel]] ermöglicht es dir, [[Bearbeitungskürzel|Tastenkürzel]] für Befehle in Obsidian anzuzeigen, festzulegen und anzupassen.

Verwende die Suchleiste, um Befehle zu filtern, und wähle das Filter-Symbol, um nur Befehle mit zugewiesenen Tastenkürzeln anzuzeigen. Um ein Tastenkürzel hinzuzufügen, wähle das Plus-Symbol (+) neben einem Befehl. Um ein Tastenkürzel zu entfernen, wähle das X-Symbol neben der Tastenkombination.

## Integrierte Erweiterungen

[[Obsidian-Erweiterungen|Integrierte Erweiterungen]] sind integrierte Erweiterungen, die mit Obsidian mitgeliefert werden. Jede Erweiterung fügt der App spezifische Funktionalität hinzu.

Um eine integrierte Erweiterung zu aktivieren oder zu deaktivieren, wähle den Schalter neben dem Erweiterungsnamen. Wähle das Plus-Symbol ![[lucide-plus-circle.svg#icon]], um die [[Tastenkürzel]] für die Erweiterung anzuzeigen. Wähle das Einstellungen-Symbol ![[lucide-settings.svg#icon]], um die Einstellungsseite der Erweiterung zu öffnen.

Verwende die Suchleiste, um Erweiterungen nach Namen zu filtern.

## Community-Erweiterungen

[[Community-Erweiterungen]] sind externe Erweiterungen, die von der Obsidian-Community erstellt wurden. Durchsuche und installiere Erweiterungen, indem du **Wählen** auswählst.

### Eingeschränkter Modus

Der [[Plugin-Sicherheit#Eingeschränkter Modus|Eingeschränkte Modus]] deaktiviert aus Sicherheitsgründen alle Community-Erweiterungen. Wähle **Einschalten und neu laden**, um den eingeschränkten Modus zu aktivieren.

### Installierte Erweiterungen

Zeigt die Anzahl der installierten Community-Erweiterungen an. Wähle **Nach Aktualisierungen suchen**, um nach Erweiterungs-Aktualisierungen zu suchen.

### Installierte Erweiterungen

Zeige und verwalte deine installierten Community-Erweiterungen. Verwende die Suchleiste, um Erweiterungen nach Namen zu filtern. Jede Erweiterung hat Symbole für Einstellungen, Tastenkürzel, Finanzierung, Deinstallation und einen Schalter zum Aktivieren oder Deaktivieren.
