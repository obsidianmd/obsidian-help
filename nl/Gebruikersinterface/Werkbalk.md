---
permalink: ribbon
publish: true
mobile: true
description: 'Leer hoe je het lint gebruikt, een ruimte voor veelgebruikte opdrachten in Obsidian, en hoe je het kunt aanpassen op desktop en mobiel.'
---
Het lint fungeert als een ruimte voor veelgebruikte opdrachten binnen Obsidian.

Op de desktop bevindt het zich in de [[Zijbalk#Verborgen zijbalken openen|linkerzijbalk]] en blijft zichtbaar, zelfs wanneer de linkerzijbalk gesloten is. Nieuwe kluizen verbergen het lint op de desktop. Om het in te schakelen, zie [[#Het lint weergeven]].

Op tablets bevindt het zich aan de linkerkant, net als op de desktop, wanneer **Lint tonen** is ingeschakeld. Telefoons hebben standaard geen lint. Voer de acties uit via het [[Opdrachtenpaneel]], of voeg ze toe aan de [[Navigatie#Navigatiebalk|navigatiebalk]].

## Acties

Elke actie wordt weergegeven door een icoon in het lint. Door over deze iconen te zweven wordt een tooltip weergegeven, terwijl het selecteren ervan de bijbehorende actie activeert. Op mobiel kun je op deze iconen tikken om ze te activeren.

Wanneer het lint verborgen is, kun je de meeste acties uitvoeren via het [[Opdrachtenpaneel]]. De kluiswisselaar, help en [[Instellingen]] bevinden zich in het [[Kluizen beheren|Kluisprofiel]] onderaan de linkerzijbalk.

## Het lint aanpassen

Je aangepaste lintindeling wordt onthouden tussen sessies. Deze wordt gesynchroniseerd met andere apparaten en de mobiele app wanneer app-instellingen (in de bestanden `workspace.json` en `workspace-mobile.json`) worden gesynchroniseerd.

### Desktop

Op de desktopversie kun je het lint als volgt aanpassen:

- Wijzig de volgorde van acties in het lint door de iconen te slepen en neer te zetten.
- Om specifieke acties te verbergen, klik je met de rechtermuisknop op een lege ruimte in het lint en vink je de acties uit die je wilt verbergen.

#### Het lint verbergen

Je kunt het lint op de volgende manieren verbergen:

- Klik met de rechtermuisknop op het lint en selecteer **Lint verbergen**.
- Selecteer in het app-menu **Weergave** → **Lint**.
- Open **[[Instellingen]]** → **Interface** en schakel **Lint tonen** uit.

#### Het lint weergeven

Om het lint aan de linkerkant van het venster weer te geven, gebruik je een van de volgende opties:

- Selecteer in het app-menu **Weergave** → **Lint**.
- Klik met de rechtermuisknop op de schakelaar van de linkerzijbalk ![[obsidian-icon-side-bar-left.svg#icon]] en selecteer **Lint**.
- Open **[[Instellingen]]** → **Interface** en schakel **Lint tonen** in.

> [!tip] Aangepaste CSS
> Als je een communitythema of aangepaste CSS gebruikt, zorg er dan voor dat deze het lint niet verbergt via aangepaste stijlregels.

### Mobiel

> [!note] Systeeminterface
> Op telefoons verschijnen deze instellingen alleen wanneer de [[Mobiele app#Systeeminterface|systeeminterface]] uitgeschakeld is. Om het lintmenu te openen, selecteer je **Menu openen** ![[lucide-menu.svg#icon]] aan het einde van de navigatiebalk.

In de mobiele versie van Obsidian kun je acties voor snelle toegang uitvoeren, items herschikken en het lintmenu aanpassen. Volg deze stappen om deze aanpassingen te openen:

1. Open de **[[Instellingen]]** van Obsidian ![[lucide-cog.svg#icon]].
2. Selecteer **Interface**.
3. Selecteer **Configuratie van lintmenu**.

#### Snelle toegang

Standaard is de optie voor snelle toegang ingesteld op "Open lintmenu" bij een *korte druk*. Als je een andere optie kiest als snelle toegang:

- De geselecteerde optie wordt geactiveerd met een *korte druk*.
- De toegang tot het lintmenu verandert naar een *lange druk*.

> [!info] De opties voor snelle toegang zijn afhankelijk van de Obsidian-instellingen en kernplug-ins die je hebt ingeschakeld.

#### Herschikken en zichtbaarheid

Om de volgorde van items in het lintmenu te wijzigen, houd je de knop **slepen en neerzetten** ![[lucide-menu.svg#icon]] ingedrukt en verplaats je het geselecteerde item omhoog of omlaag.

Je kunt items in het lintmenu tonen of verbergen met de rode knop **Verwijderen** ![[lucide-minus-circle.svg#icon]] of de groene knop **Toevoegen** ![[lucide-plus-circle.svg#icon]] om hun zichtbaarheid in te stellen.

 ![[ribbon-rearrange-visibility.jpeg#interface]]
