---
permalink: plugins/search
publish: true
mobile: true
description: 'Die Suche ist eine Obsidian-Erweiterung, die dir hilft, Daten in deinem Obsidian-Vault mithilfe von Suchbegriffen und Operatoren zu finden und Ergebnisse einzugrenzen.'
---
Die Suche ist eine [[Obsidian-Erweiterungen|integrierte Erweiterung]], die dir hilft, Daten in deinem Obsidian-Vault mithilfe von Suchbegriffen und Operatoren zu finden und Ergebnisse einzugrenzen.

Standardmässig findest du die Suche in der linken Seitenleiste ![[lucide-search.svg#icon]]. Du kannst die Suche auch mit `Ctrl+Shift+F` (Windows/Linux) oder `Befehl+Shift+F` (macOS) öffnen.

Um nur in der aktiven Notiz zu suchen, verwende [[Suche und Ersetze|Suchen und ersetzen]].

- **Ausgewählten Text suchen**: Wenn du Text im Editor markierst und die Suche mit dem Tastenkürzel öffnest, zeigt die Suche dir die Suchergebnisse für den markierten Text an.
- **Letzte Suchbegriffe durchsuchen**: Öffne die Suche mit einem leeren Suchbegriff, um die letzten Suchbegriffe aufzulisten. Klicke auf einen davon, um den Suchbegriff erneut zu verwenden.

> [!info] Ignorierte Dateien
> Dateien, die deinen [[Einstellungen#Ignorierte Dateien|Ignorierte Dateien]]-Mustern entsprechen, erscheinen nicht in den Suchergebnissen.

## Suchbegriffe

Ein Suchbegriff ist das Wort oder die Phrase, die du in das Suchfeld eingibst. Zu lernen, wie man Suchbegriffe effektiv formuliert, kann dir helfen, schnell zu finden, was du suchst, selbst in grossen Vaults. Obsidian durchsucht nur den Inhalt von Notizen und Canvas-Dateien.

> [!tip]- Pfade und Dateinamen durchsuchen
> Standardmässig kannst du nur die Pfade und Dateinamen von Notizen und Canvas-Dateien durchsuchen. Um nach einem Pfad oder Dateinamen einer beliebigen Datei im Vault zu suchen, verwende den Operator `path` oder `file`.

Jedes Wort im Suchbegriff wird unabhängig innerhalb jeder Datei abgeglichen. Um nach einer exakten Phrase zu suchen, umgib sie mit Anführungszeichen, zum Beispiel `"star wars"`. Um innerhalb einer exakten Phrase nach Text in Anführungszeichen zu suchen, kannst du die Anführungszeichen _escapen_, indem du einen Backslash (`\`) vor das Anführungszeichen setzt, zum Beispiel `"they said \"hello\" to each other"`.

Du kannst steuern, ob Dateien zurückgegeben werden, die _alle_ Wörter deines Suchbegriffs enthalten, oder _eines_ der Wörter:

- `meeting work` gibt Dateien zurück, die sowohl `meeting` als auch `work` enthalten.
- `meeting OR work` gibt Dateien zurück, die entweder `meeting` oder `work` enthalten.

Du kannst beides im selben Suchbegriff kombinieren.

- `meeting work OR meetup personal` gibt Dateien für Arbeitsbesprechungen und persönliche Treffen zurück.

Du kannst Klammern verwenden, um die Priorität jedes Ausdrucks zu steuern.

- `meeting (work OR meetup) personal` gibt Dateien zurück, die `meeting`, `personal` und entweder `work` oder `meetup` enthalten.

Um ein Wort aus den Suchergebnissen auszuschliessen oder zu negieren, setze einen Bindestrich (`-`) davor:

- `meeting -work` gibt Dateien zurück, die `meeting` enthalten, aber nicht `work`.

Du kannst mehrere Ausdrücke ausschliessen:

- `meeting -work -meetup` gibt Dateien zurück, die `meeting` enthalten, aber nicht `work` oder `meetup`.

Du kannst eine Kombination von Ausdrücken mit Klammern ausschliessen:

- `meeting -(work meetup)` gibt Dateien zurück, die `meeting` enthalten, aber nicht _sowohl_ `work` als auch `meetup`.

Um Ergebnisse mit den Operatoren kleiner als (`<`) und grösser als (`>`) zu filtern, umgib sie mit eckigen Klammern (`[]`) oder Anführungszeichen (`""`):

- `meeting [duration:<5]` gibt Dateien zurück, die das Wort `meeting` enthalten und deren Dauer kleiner als 5 ist.
- `meeting [duration:>5]` gibt Dateien zurück, die das Wort `meeting` enthalten und deren Dauer grösser als 5 ist.

> [!tip]- Suchbegriff erklären
> Um eine komplexe Suche zu überprüfen, wähle **Weitere Optionen** ![[lucide-more-horizontal.svg#icon]] neben dem Suchfeld und dann **Suchbegriff erklären**. Auf Mobilgeräten befindet sich das Menü neben der Schnellauswahl für Ansichten in der Seitenleiste.

## Suchoperatoren

Suchoperatoren ermöglichen feiner abgestimmte Suchbegriffe, um deine Ergebnisse noch weiter zu filtern.

Einige Operatoren erlauben es sogar, einen verschachtelten Suchbegriff in Klammern hinzuzufügen, zum Beispiel: `task:(call OR email)`.

| Suchoperator    | Beschreibung                                                                                                                                                                                                                                                                                                             |
| --------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `file:`         | Text im Dateinamen suchen. Findet jede Datei im Vault.<p/>Beispiel: `file:.jpg` oder `file:202209`.                                                                                                                                                                                                                     |
| `path:`         | Text im Dateipfad suchen. Findet jede Datei im Vault.<p/>Beispiel: `path:"Daily notes/2022-07"`.                                                                                                                                                                                                                        |
| `content:`      | Text im Dateiinhalt suchen.<p/>Beispiel: `content:"happy cat"`.                                                                                                                                                                                                                                                          |
| `match-case:`   | Gross-/Kleinschreibung beachten.<p/>Beispiel: `match-case:HappyCat`.                                                                                                                                                                                                                                                     |
| `ignore-case:`  | Gross-/Kleinschreibung ignorieren.<p/>Beispiel: `ignore-case:ikea`.                                                                                                                                                                                                                                                      |
| `tag:`          | Tag in Datei suchen.<p/>Beispiel: `tag:#work`.<p/>Beachte, dass die Suche nach `tag:#work` keine Ergebnisse für `#myjob/work` liefert.<br /><br />**Hinweis**: Da `tag:` Übereinstimmungen in Quelltext-Blöcken und in Nicht-Markdown-Inhalten ignoriert, ist es oft schneller und genauer als eine normale Volltextsuche nach `#work`. |
| `line:`         | Dateien finden, die mindestens eine Zeile enthalten, die mit `x` übereinstimmt.<p/>Beispiel: `line:(mix flour)`.<p/><br>**Hinweis:** Die Verwendung von `-line` negiert die Suche, d. h. es werden Dateien gefunden, in denen keine Zeile mit `x` übereinstimmt.                                                         |
| `block:`        | Übereinstimmungen im selben Block finden.<p/>Beispiel: `block:(dog cat)`.<p/>**Hinweis**: Da `block:` erfordert, dass die Suche den Markdown-Inhalt in jeder Datei parst, kann die Suche länger dauern. |
| `section:`      | Übereinstimmungen im selben Abschnitt finden (Text zwischen zwei Überschriften).<p/>Beispiel: `section:(dog cat)`.                                                                                                                                                                                                       |
| `task:`         | Übereinstimmungen in einer [[Grundlegende Formatierungssyntax#Aufgabenlisten\|Aufgabe]] auf Block-für-Block-Basis finden.<p/>Beispiel: `task:call`.                                                                                                                                                                       |
| `task-todo:`    | Übereinstimmungen in einer *unerledigten* [[Grundlegende Formatierungssyntax#Aufgabenlisten\|Aufgabe]] auf Block-für-Block-Basis finden.<p/>Beispiel: `task-todo:call`.                                                                                                                                                   |
| `task-done:`    | Übereinstimmungen in einer *erledigten* [[Grundlegende Formatierungssyntax#Aufgabenlisten\|Aufgabe]] auf Block-für-Block-Basis finden.<p/>Beispiel: `task-done:call`.                                                                                                                                                     |

## Eigenschaften durchsuchen

Du kannst in [[Eigenschaften]] gespeicherte Daten in deinen Suchbegriffen verwenden.

Verwende eckige Klammern um einen Eigenschaftsnamen `[property]`, um Dateien mit dieser Eigenschaft zurückzugeben:

- `[aliases]` gibt Dateien zurück, die die Eigenschaft `aliases` enthalten

Verwende eckige Klammern und einen Doppelpunkt `[property:value]`, um Dateien mit dieser Eigenschaft und diesem Wert zurückzugeben:

- `[aliases:Name]` gibt Dateien zurück, bei denen der Wert der Eigenschaft `aliases` `Name` ist

Verwende `null` als Wert, um Eigenschaften ohne Wert zu finden:

- `[aliases:null]` gibt Dateien zurück, bei denen die Eigenschaft `aliases` existiert, aber keinen Wert hat

> [!info]+ Leere Werte
> Der `null`-Operator funktioniert, wenn eine Eigenschaft leer ist (z. B. `aliases: `), aber nicht, wenn die Eigenschaft leere Anführungszeichen (`""`) oder leere Klammern (`[]`) enthält.

Sowohl Eigenschaft als auch Wert erlauben Unterabfragen, wie Klammern zur Gruppierung, den `OR`-Operator, doppelte Anführungszeichen für exakte Übereinstimmung und Regex.

- `[status:Draft OR Published]` gibt Dateien zurück, bei denen der Wert der Eigenschaft `status` `Draft` oder `Published` ist

## Gross-/Kleinschreibung ändern

Standardmässig sind Suchbegriffe nicht gross-/kleinschreibungsabhängig. Wenn du nach der exakten Schreibweise deines Suchbegriffs suchen möchtest, wähle **Grossschreibung beachten** ![[obsidian-icon-upper-lowercase.svg#icon]] im Suchfeld. Du findest diese Einstellung auch unter **Weitere Optionen** ![[lucide-more-horizontal.svg#icon]].

Diese Einstellung kann umgeschaltet werden. Wenn das Symbol **Grossschreibung beachten** hervorgehoben ist, führst du derzeit eine Suche mit Berücksichtigung der Gross-/Kleinschreibung durch.

## Sortierreihenfolge der Ergebnisse ändern

1. Gib einen [[#Suchbegriffe|Suchbegriff]] ein.
2. Wähle unter dem Suchfeld das Dropdown-Menü auf der rechten Seite.
3. Wähle die gewünschte Sortierreihenfolge. Standard ist «Relevanz».

Die folgenden Optionen sind verfügbar:

- Relevanz
- Dateiname (A - Z)
- Dateiname (Z - A)
- Letzte Bearbeitung (neu - alt)
- Letzte Bearbeitung (alt - neu)
- Erstellungszeitpunkt (neu - alt)
- Erstellungszeitpunkt (alt - neu)

## Suchergebnisse kopieren

1. Gib einen [[#Suchbegriffe|Suchbegriff]] ein.
2. Wähle unter dem Suchfeld das Drei-Punkte-Symbol neben der Anzahl der Ergebnisse.
3. Wähle **Suchergebnisse kopieren**.

## Reguläre Ausdrücke verwenden

Ein regulärer Ausdruck ist eine Reihe von Zeichen, die ein Textmuster beschreiben. Um reguläre Ausdrücke in deinem Suchbegriff zu verwenden, umgib den Ausdruck mit Schrägstrichen (`/`).

- `/\d{4}-\d{2}-\d{2}/` entspricht einem ISO 8601-Datum, wie 2022-01-01.

Du kannst reguläre Ausdrücke sogar mit Suchoperatoren kombinieren:

- `path:/\d{4}-\d{2}-\d{2}/` gibt Dateien mit einem Datum im Dateipfad zurück.

Weitere Informationen zum Schreiben regulärer Ausdrücke findest du in FreeCodeCamps [Praktischem Regex-Leitfaden](https://www.freecodecamp.org/news/practical-regex-guide-with-real-life-examples/) oder Mozillas [Reguläre Ausdrücke](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Regular_Expressions).

> [!info]+ Reguläre Ausdrücke im JavaScript-Stil
> Reguläre Ausdrücke gibt es in verschiedenen Varianten, die unterschiedlich aussehen können. Obsidian verwendet reguläre Ausdrücke im JavaScript-Stil.

## Sucheinstellungen konfigurieren

Um die Suche zu konfigurieren, wähle **Weitere Optionen** ![[lucide-more-horizontal.svg#icon]] neben dem Suchfeld. Auf Mobilgeräten befindet sich das Menü neben der Schnellauswahl für Ansichten in der Seitenleiste.

| Einstellung                 | Beschreibung                                                                 |
|-----------------------------|------------------------------------------------------------------------------|
| **Grossschreibung beachten** | Findet nur Text mit derselben Gross-/Kleinschreibung.                          |
| **Ergebnisse einklappen**   | Blendet den übereinstimmenden Text unter jedem Dateinamen aus.                |
| **Mehr Kontext anzeigen**   | Zeigt mehr Text um jede Übereinstimmung herum an.                             |
| **Suchbegriff erklären**    | Erklärt deinen Suchbegriff in reinem Text.                                    |
| **Sortieren**               | Ändert die [[#Sortierreihenfolge der Ergebnisse ändern\|Reihenfolge der Ergebnisse]]. |

## Suchergebnisse in eine Notiz einbetten

Um Suchergebnisse in eine Notiz einzubetten, füge einen `query`-Quelltext-Block hinzu:

````
```query
embed OR search
```
````

[[Einführung in Obsidian Publish|Obsidian Publish]] unterstützt keine eingebetteten [[Publish-Einschränkungen#Suche|Suchergebnisse]]. Um ein live gerendertes Beispiel zu sehen, verwende den obigen Quelltext-Block in deinem Vault.

![[search-query-rendered.png]]
