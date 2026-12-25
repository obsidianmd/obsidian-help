---
permalink: keyboard
publish: true
mobile: true
description: 'Gebruik en pas de editorwerkbalk, het opmaaktoetsenbord en het Markdown Gamepad op mobiel aan.'
---
Op [[iOS en iPadOS|iOS]] en [[Android]] voegt Obsidian een werkbalk toe boven het systeemtoetsenbord, en twee toetsenborden voor het bewerken van Markdown:

- De [[#Editorwerkbalk|editorwerkbalk]] voegt links en bijlagen in en voert opdrachten uit.
- Het [[#Opmaaktoetsenbord|opmaaktoetsenbord]] maakt tekst op.
- Het [[#Markdown Gamepad]] verplaatst de cursor, selecteert tekst en bewerkt blokken en tabellen.

## Editorwerkbalk

De editorwerkbalk is de rij knoppen boven het toetsenbord. Veeg naar links of rechts op de werkbalk om meer knoppen te zien.

![[ios-editor-toolbar.png|386]]

Standaard heeft deze de volgende knoppen:

- ![[lucide-paperclip.svg#icon]] **Bijlage invoegen** voegt een bestand, tekening, scan of foto toe. Zie [[Bijlagen#Een bijlage toevoegen op mobiel|Een bijlage toevoegen op mobiel]].
- ![[lucide-command.svg#icon]] **Opdrachten** opent een doorzoekbare lijst met opdrachten.
- ![[lucide-link.svg#icon]] **Link invoegen** voegt een [[Interne koppelingen|interne link]] toe. Houd ingedrukt om in plaats daarvan een insluiting of externe link toe te voegen.
- ![[lucide-undo-2.svg#icon]] **Ongedaan maken** en ![[lucide-redo-2.svg#icon]] **Opnieuw uitvoeren** stappen terug en vooruit door je bewerkingen.
- ![[obsidian-icon-upper-lowercase.svg#icon]] **Opmaaktoetsenbord** opent het [[#Opmaaktoetsenbord|opmaaktoetsenbord]].
- ![[lucide-list-plus.svg#icon]] **Bloktoetsenbord** opent het [[#Markdown Gamepad]].
- **Contextafhankelijke opties** zijn afhankelijk van waar je cursor staat.

### Contextafhankelijke opties

De werkbalk voegt knoppen toe wanneer je cursor in een van deze blokken staat:

- **Lijst** — Spring in of verklein de inspringing van het item, verplaats het omhoog of omlaag, of wijzig het type lijst.
- **Tabel** — Voeg rijen en kolommen toe of verwijder ze, of verplaats een rij omhoog of omlaag.
- **Codeblok** — Kies de taal.
- **Kader** — Kies het type.

### De editorwerkbalk aanpassen

1. Open **[[Instellingen]] → Interface → Editorwerkbalk**.
2. Sleep een knop om deze te verplaatsen, of verwijder de knoppen die je niet gebruikt.
3. Selecteer **Een opdracht toevoegen...** om een knop voor een opdracht toe te voegen.

Om een standaardknop terug te brengen, selecteer je deze onder **Standaardinstellingen**. Om al je wijzigingen ongedaan te maken, selecteer je **Herstel standaard**.

### De opdrachtenlijst aanpassen

De knop **Opdrachten** toont eerst je gekozen opdrachten, gevolgd door de overige die je kunt uitvoeren. Om te kiezen welke eerst komen:

1. Open **[[Instellingen]] → Interface → Editoropdrachten**.
2. Onder **Opdrachten** sleep je opdrachten om ze te herordenen, of verwijder je de opdrachten die je niet gebruikt.
3. Om een bewerkingsopdracht toe te voegen, selecteer je deze onder **Meer opdrachten**. Om een andere opdracht toe te voegen, selecteer je **Een opdracht toevoegen...**.

## Toetsenborden wisselen

Het opmaaktoetsenbord en het Markdown Gamepad nemen de plaats in van het systeemtoetsenbord. Gebruik tijdens het bewerken van een notitie de knoppen in de editorwerkbalk:

- Selecteer ![[obsidian-icon-upper-lowercase.svg#icon]] om het opmaaktoetsenbord te openen.
- Selecteer ![[lucide-list-plus.svg#icon]] om het Markdown Gamepad te openen. In de instellingen heet deze knop **Bloktoetsenbord**.
- Veeg naar links of rechts op de toetsen om tussen de twee te wisselen. Op het Gamepad begin je de veegbeweging buiten de pads.
- Selecteer dezelfde knop nogmaals om terug te keren naar het systeemtoetsenbord.

Als je deze knoppen niet ziet, [[#De editorwerkbalk aanpassen|voeg ze dan weer toe aan de werkbalk]].

## Opmaaktoetsenbord

Selecteer tekst en selecteer vervolgens een toets om de tekst op te maken. Als er niets is geselecteerd, wordt de opmaak toegepast op het woord bij de cursor, of op de volgende tekst die je typt.

![[ios-formatting-keyboard.png|400]]

- **Koppen** — Maak van de regel een kop, of maak er weer hoofdtekst van.
- **Tekst** — Vet, cursief, doorhalen, code en markeren. Kies de markeerkleur met de toets ernaast.
- **Lijsten** — Ongenummerde, genummerde en takenlijsten. Spring een item in of verklein de inspringing.
- **Links** — Voeg een [[Interne koppelingen|interne link]] of externe link toe. Het systeemtoetsenbord verschijnt weer zodat je kunt typen.
- **Wiskunde en voetnoten** — Voeg inline wiskunde of een [[Basis opmaaksyntaxis#Voetnoten|voetnoot]] toe.

Selecteer een gemarkeerde toets nogmaals om die opmaak te verwijderen.

## Markdown Gamepad

Het Markdown Gamepad is ingedeeld als een gamecontroller, met een pad aan elke kant en toetsen ertussen.

![[ios-markdown-gamepad.png|400]]

- **Rechterpad** — Verplaats de cursor omhoog, omlaag, naar links of naar rechts. Houd een richting ingedrukt om te blijven bewegen.
- **Linkerpad** — Verplaats de regel omhoog of omlaag, en spring in of verklein de inspringing.
- **Middelste toetsen** — Maak van de regel een lijst of citaat, of voeg een [[Bijschriften|kader]], codeblok, wiskundeblok, insluiting of tabel in. Kies het kadertype of de codetaal met de toets ernaast.
- **Prullenbak** — Verwijder de alinea.
- **Selecteren** — Zet selectie aan of uit. Deze toets staat naast **Prullenbak**.

### Tekst selecteren

Wanneer selectie is ingeschakeld, veranderen de pads en toetsen:

![[ios-markdown-gamepad-select.png|400]]

- Het linkerpad verplaatst het begin van de selectie, en het rechterpad verplaatst het einde.
- De middelste toetsen knippen, kopiëren en plakken.
- **Blok selecteren** selecteert het blok bij de cursor. De toets verandert vervolgens in **Alles selecteren** voor de hele notitie, en daarna in **Alles deselecteren**. In een tabelcel wordt in plaats daarvan de tekst van de cel geselecteerd.
- **Prullenbak** verwijdert de geselecteerde tekst.

Selectie wordt ook uitgeschakeld wanneer je het toetsenbord sluit.

### Tabellen bewerken

Wanneer je cursor in een [[Geavanceerde opmaaksyntaxis#Tabellen|tabel]] staat, veranderen de toetsen in tabelbediening:

![[ios-markdown-gamepad-table.png|400]]

- **Linkerpad** — Verplaats de rij omhoog of omlaag, of de kolom naar links of rechts.
- **Middelste toetsen** — Voeg een rij of kolom toe, dupliceer of verwijder deze, en lijn een kolom links, gecentreerd of rechts uit. Selecteer de actieve uitlijning nogmaals om deze te resetten.
- **Prullenbak** — Verwijder de tabel.
