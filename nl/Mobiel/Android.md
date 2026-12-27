---
permalink: android
aliases:
  - Obsidian voor Android
---
De mobiele Obsidian-app voor Android brengt krachtige mogelijkheden voor het maken van notities naar je Android-apparaat. Je kunt deze downloaden via [Google Play](https://play.google.com/store/apps/details?id=md.obsidian) of als een [APK-bestand](https://obsidian.md/download).
De app ondersteunt Android versie 6.0 en hoger.

Deze pagina behandelt Android-specifieke functies, waaronder opties voor kluisopslag, tegels voor Snelle instellingen en app-snelkoppelingen. Zie ook [[Widgets]] en [[Snel vastleggen]].

## Synchronisatie

Om je notities te synchroniseren met Obsidian op Android, zie [[Notities synchroniseren tussen apparaten]].

## Kluislocatie

Wanneer je Obsidian op Android start, wordt je gevraagd waar je kluisgegevens opgeslagen moeten worden. Je kunt kiezen voor **apparaatopslag** (aanbevolen) of **appopslag**.

### Apparaatopslag

Met de optie **apparaatopslag** worden je gegevens opgeslagen op een gedeelde locatie op je apparaat. Hierdoor kan je Obsidian-kluis worden benaderd door andere apps en diensten, zoals synchronisatietools van derden ([[Notities synchroniseren tussen apparaten|synchronisatie]]).

Dit is de aanbevolen optie omdat deze betere compatibiliteit biedt met synchronisatietools en ervoor zorgt dat je gegevens behouden blijven, zelfs als je de app verwijdert. Deze optie vereist echter extra machtigingen om toegang te krijgen tot de bestanden op je apparaat.

Vanwege beperkingen in Android vraagt Obsidian om toegang tot "Alle bestanden" om betrouwbaar te functioneren. Google raadt dit aan voor apps zoals Obsidian die worden beschouwd als "documentbeheer-apps". [Meer informatie](https://developer.android.com/training/data-storage/manage-all-files).

De app gebruikt deze machtiging alleen om je te helpen bij het benaderen van je gegevens op je apparaat. Je gegevens zijn nooit toegankelijk voor ons. Bezoek onze [Beveiligingspagina](https://obsidian.md/security) voor meer informatie over hoe we je gegevens beschermen en je privacy waarborgen.

### Appopslag

Met de optie **appopslag** worden je gegevens opgeslagen in de privé-appopslag van Obsidian. Dit houdt je gegevens geïsoleerd van andere apps voor extra privacy.

Dit is een goede optie als je geen externe synchronisatietools gebruikt en de voorkeur geeft aan striktere sandboxing op app-niveau voor je notities.

Met deze optie kun je [[Introductie tot Obsidian Sync|Obsidian Sync]] en synchronisatie-plug-ins van derden gebruiken die beschikbaar zijn via [[Communityplug-ins]], maar je kunt geen tools zoals Syncthing gebruiken die afhankelijk zijn van gedeelde opslag.

> [!warning] Het verwijderen van Obsidian wist je lokale notities als je appopslag gebruikt
> Als je de optie **Appopslag** gebruikt, worden je lokale kluisgegevens verwijderd wanneer je de app verwijdert. Je Obsidian-kluisgegevens op andere apparaten worden niet verwijderd.

## Tegels voor Snelle instellingen

Vereist Android 7.0 of hoger.

Voeg een Obsidian-tegel voor Snelle instellingen toe voor snelle toegang tot de app vanuit je meldingenscherm.

- **Snel vastleggen 1–4** — Open [[Snel vastleggen]] met een ingestelde vastleglocatie of een ingesteld vastlegtype.
- **Notitie openen** — Open een specifieke notitie.
- **Nieuwe notitie** — Maak een nieuwe notitie aan.
- **Dagnotitie** — Open de dagnotitie van vandaag.
- **Zoeken** — Open zoeken.
- **Obsidian openen** — Start de Obsidian-app.

> [!note] Opmerking
> Je kunt slechts één tegel voor Snelle instellingen van elk type toevoegen.

Tegels gebruiken dezelfde opties als de bijbehorende widgets. De tegel **Notitie openen** bevat **Kluis**, **Notitie** en **Openen in**, maar niet de weergaveopties van Notitie bekijken.

### Een tegel toevoegen

1. Open je meldingenscherm, meestal door omlaag te vegen vanaf je statusbalk. Mogelijk moet je nog een keer vegen om meer opties te zien.
2. Selecteer **Bewerken** bij de tegels voor Snelle instellingen.
3. Zoek een Obsidian-tegel en sleep deze naar de gewenste positie.
4. Om een tegel te configureren, tik je erop en houd je deze ingedrukt.

De tegels Nieuwe notitie, Dagnotitie en Zoeken werken zodra je ze toevoegt. Als je erop tikt, wordt de actie uitgevoerd in plaats van de configuratie te openen, waarbij de momenteel geopende kluis wordt gebruikt tenzij je een specifieke kluis hebt gekozen. Het verwijderen van een tegel wist de instellingen ervan.

![[android-tiles.png|400]]

## App-snelkoppelingen

Vereist Android 7.1 of hoger.

Obsidian biedt app-snelkoppelingen die op verschillende manieren toegankelijk zijn:

- Tik op het icoon van de Obsidian-app en houd het ingedrukt.
- Sleep een snelkoppeling naar je startscherm.
- Zoek naar Obsidian in je launcher.

Beschikbare snelkoppelingen:

- **Nieuwe notitie** — Maak een nieuwe notitie aan in je kluis.
- **Kluizen beheren** — Open de kluiskiezer om van kluis te wisselen.
- **Vandaag** — Open de dagnotitie van vandaag. (Vereist de kernplug-in Dagnotities)
- **Nieuwe unieke notitie** — Maak een nieuwe unieke notitie aan. (Vereist de kernplug-in Uniekenotitiesmaker)

![[android-app-shortcuts.png|400]]

> [!note] Opmerking
> Snelkoppelingen in Obsidian 1.11 zijn niet configureerbaar en zullen in latere versies worden herzien om meer dynamische opties te bieden die zijn afgestemd op je specifieke notities.
