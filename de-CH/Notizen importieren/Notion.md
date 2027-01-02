---
permalink: import/notion
cssclasses:
  - soft-embed
---
Obsidian ermöglicht es dir, deine Daten einfach von Notion zu migrieren, indem du die Erweiterung [[Importprogramm]] verwendest. Sie konvertiert deinen Notion-Workspace in langlebige Markdown-Dateien, die du offline mit Obsidian und vielen anderen Apps verwenden kannst.

Obsidian bietet zwei Möglichkeiten, deine Notion-Daten zu importieren:

1. **Notion-Konto (empfohlen)** verbindet sich direkt mit deinem Workspace und ermöglicht es, Datenbanken und Formeln zu bewahren, die in [[Einführung in Bases|Bases]] konvertiert werden. Erfordert ein Notion-Integrationstoken und eine Internetverbindung.
2. **Datei-Import** verwendet die `.zip`-Exportdateien von Notion. Bewahrt keine Datenbanken, erfordert aber kein API-Token und keine Internetverbindung.

## Importierte Seiten anpassen

Beide Importmethoden zeigen vor dem Import eine Vorschau an. Du kannst die generierte Vorlage bearbeiten oder eine Markdown-Vorlage aus deinem Vault auswählen. Einstellungen wie das Cover und die Eigenschaftsnamen der Datenbank aktualisieren die generierten Eigenschaften, die in der Vorschau angezeigt werden. Siehe [[Importer-Vorlagen]].

## Import von deinem Notion-Konto

### Ein Notion-API-Zugriffstoken erstellen

Um über die API auf deine Notion-Daten zuzugreifen, benötigst du ein Zugriffstoken. Dieser Schritt dauert etwa zwei Minuten.

Das Token ist eine lange Zeichenfolge aus Zahlen und Buchstaben, die typischerweise mit `ntn_...` beginnt und es dir ermöglicht, deine Daten von Notion herunterzuladen.

1. Melde dich in deinem [Notion Connections](https://app.notion.com/developers/connections)-Dashboard an.
2. Wähle **Neue Verbindung**.
	1. Gib deiner Verbindung einen Namen, z. B. «Personal». Jeder Name kann verwendet werden.
	2. Wähle **Zugriffstoken** als Authentifizierungsmethode.
	3. Wähle unter **Installierbar in** den Workspace aus, den du exportieren möchtest.

![[notion-integration.png#interface]]

3. Klicke auf **Verbindung erstellen**.
4. Im Tab **Konfiguration** ist dein API-Token im Feld **Zugriffstoken** zugänglich.
5. Wähle **Anzeigen** und dann **Kopieren**.
6. Speichere das Token an einem sicheren Ort wie deinem Passwort-Manager.

![[notion-token.png#interface]]

Als Nächstes gibst du deiner Verbindung Zugriff auf die Notion-Seiten und Datenbanken, die du importieren möchtest.

1. Gehe zum Tab **Inhaltszugriff** der Verbindung, die du gerade erstellt hast.
2. Füge die Seiten und Datenbanken hinzu, die du importieren möchtest.

![[notion-content.png#interface]]

Du kannst nun deine Daten mit dem Obsidian-Importprogramm konvertieren.

### Deine Notion-Daten über die API importieren

Du benötigst die offizielle Obsidian-Erweiterung [[Importprogramm]], die du [hier installieren](obsidian://show-plugin?id=obsidian-importer) kannst.

1. Öffne die **[[Einstellungen]]**.
2. Gehe zu **Community-Erweiterungen** und [installiere das Importprogramm](obsidian://show-plugin?id=obsidian-importer).
3. Aktiviere die Erweiterung Importprogramm.
4. Öffne das Importprogramm in den Einstellungen oder über die [[Befehlspalette]].
5. Wähle unter **Dateiformat** die Option **Notion (API)**.
6. Klicke unter **API-Token** auf **Verknüpfen...**, um ein neues Geheimnis hinzuzufügen. Gib als **ID** einen Namen wie `notion` ein, und füge als **Geheimnis** dein **Zugriffstoken** von Notion ein.
7. Klicke auf **Laden**, um die Datenbanken und Seiten auszuwählen, die du importieren möchtest.
8. Überprüfe und bearbeite die Import-Optionen.
9. Wähle **Importieren**, um die generierte Vorlage zu überprüfen und Vorschaubeispiele deiner Seiten anzuzeigen.
10. Wähle erneut **Importieren** und warte, bis der Import abgeschlossen ist.

### Einschränkungen

> [!info] API-Import ist neu
> Das Notion-API-Importprogramm ist neu. Aufgrund der Komplexität von Notion-Workspaces wurden möglicherweise einige Randfälle nicht berücksichtigt. Wenn du Probleme bei der Konvertierung feststellst, [reiche einen Fehlerbericht ein](https://github.com/obsidianmd/obsidian-importer/issues), damit wir es verbessern können.

Aufgrund von Notion-API-Ratenlimits kann der Import grosser Workspaces erhebliche Zeit in Anspruch nehmen. Bitte habe Geduld.

Aufgrund von Einschränkungen der Notion-API sind einige Daten nicht verfügbar oder können nicht konvertiert werden:

- Datenbankansichten ausser Boards werden nicht importiert, und Boards behalten ihre Filter, Sortierungen oder Untergruppen nicht bei.
- Bei einem Board, das nach einer Mehrfachauswahl-, Personen- oder Relationseigenschaft gruppiert ist, wird eine Karte mit mehreren Werten in eine einzelne Spalte für diese Wertekombination eingeordnet.
- [Verknüpfte Datenquellen](https://developers.notion.com/docs/working-with-databases#additional-types-of-databases) werden nicht importiert: *«Die API von Notion unterstützt derzeit keine verknüpften Datenquellen. Wenn du eine Datenbank mit deiner Integration teilst, stelle sicher, dass sie die ursprüngliche Datenquelle enthält!»*
- `People`-Funktionen: `name()` und `email()`
- `Text`-Funktionen: `style()` und `unstyle()`

Zusätzlich nimmt das Importprogramm folgende Änderungen vor:

- Seiten ohne Unterseiten oder Datenbanken werden als `[Dateiname].md` statt `[Dateiname]/[Dateiname].md` importiert.
- Datenbanken werden immer als Ordner mit dem Namen `[Datenbankname]` mit einer `[Datenbankname].base`-Datei darin dargestellt. Die Base enthält eine Tabellenansicht mit jeder Eigenschaft und, ab Obsidian 1.14, eine [[Kanban-Sicht|Kanban-Ansicht]] für jedes Notion-Board, gruppiert nach der gleichen Eigenschaft.

## Notion-Dateien importieren (.zip)

Der Datei-Import ist eine alternative Möglichkeit, deine Notion-Daten zu importieren. Diese Methode bewahrt keine Datenbanken, erfordert aber kein API-Token und keine Internetverbindung.

### Deine Daten aus Notion exportieren

Um deine Daten für den Import vorzubereiten, musst du deinen gesamten Workspace mit dem HTML-Exportformat von Notion exportieren. Wir empfehlen, nicht den Markdown-Export von Notion zu verwenden, da dieser wichtige Daten auslässt. Du musst Administratorzugriff auf den Notion-Workspace haben, um alle Workspace-Inhalte exportieren zu können.

1. Gehe zu **Einstellungen** oben in der Notion-Seitenleiste.
2. Wähle unter **Workspace** die Option **Allgemein**.
3. Suche und wähle **Alle Workspace-Inhalte exportieren**.
4. Wähle unter **Exportformat** die Option **HTML**.
5. Wähle **Alles einschliessen**.
6. Aktiviere **Ordner für Unterseiten erstellen**.
7. Du erhältst eine `.zip`-Datei per E-Mail oder direkt im Browser.

![[notion-export.png#interface]]

![[notion-export-2.png#interface]]

### Deine Notion-.zip-Datei importieren

Du benötigst die offizielle Obsidian-Erweiterung [[Importprogramm]], die du [hier installieren](obsidian://show-plugin?id=obsidian-importer) kannst.

1. Öffne die **[[Einstellungen]]**.
2. Gehe zu **Community-Erweiterungen** und [installiere das Importprogramm](obsidian://show-plugin?id=obsidian-importer).
3. Aktiviere die Erweiterung Importprogramm.
4. Öffne das Importprogramm in den Einstellungen oder über die [[Befehlspalette]].
5. Wähle unter **Dateiformat** die Option **Notion (.zip)**.
6. Wähle die `.zip`-Datei mit den Notion-Dateien, die du importieren möchtest. *Es wird empfohlen, alle deine Notion-Daten auf einmal zu importieren, damit interne Links korrekt zugeordnet werden können.*
7. Wähle _optional_ einen Ordner für den Import. Deine Notion-Seiten und Datenbanken werden in diesem Ordner abgelegt.
8. Aktiviere **Übergeordnete Seiten in Unterordnern speichern**, um die Notion-Struktur beizubehalten. *Beachte, dass du in Notion Inhalte in Ordner schreiben kannst – das ist in Obsidian nicht möglich und diese Seiten werden als Unterseite im Ordner hinzugefügt.*
9. Wähle **Importieren**, um die generierte Vorlage zu überprüfen und Vorschaubeispiele deiner Seiten anzuzeigen.
10. Wähle erneut **Importieren** und warte, bis der Import abgeschlossen ist.

### Fehlerbehebung

Wenn du beim Import aus Notion auf Probleme stösst:

- Stelle sicher, dass du in Notion **HTML** als Exportformat verwendest, **nicht Markdown**.
- Wenn Obsidian während des Imports einzufrieren scheint, deaktiviere Community-Erweiterungen und versuche es erneut.

Auf ein anderes Problem gestossen? Durchsuche [das Importprogramm-Repository](https://github.com/obsidianmd/obsidian-importer/issues), um zu sehen, ob andere es ebenfalls erlebt haben.

#### Grosse Workspaces importieren

Wenn du einen Workspace mit mehreren Gigabyte an Daten importierst, kann der Export von Notion verschachtelte `.zip`-Dateien enthalten. In diesem Fall siehst du möglicherweise eine Import-Fehlermeldung, die in etwa so aussieht:

```
Import failed {id}.zip/{id}-Part-1.zip undefined.
```

Wenn du diesen Fehler siehst, kannst du die Datei von Notion entpacken und dann die verschachtelten `Export-{id}-Part-1.zip`-Dateien importieren.

## Vorlagen

Verwende [[Importer-Vorlagen]], um vollständig zu konfigurieren, wie deine Notion-Daten importiert werden.

![[Importer-Vorlagen#Variablen]]
