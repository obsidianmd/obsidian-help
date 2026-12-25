---
permalink: plugins/quick-switcher
description: Snabbväxlare är ett kärnplugin som låter dig söka efter och öppna anteckningar med enbart tangentbordet.
---
Snabbväxlare är ett [[Kärntillägg|grundtillägg]] som låter dig söka efter och öppna anteckningar med enbart tangentbordet.

## Öppna snabbväxlaren

Det finns flera sätt att öppna snabbväxlaren när den är aktiverad:
- Tryck `Ctrl+O` (eller `Cmd+O` på macOS) för att öppna snabbväxlaren;
- På skrivbordet, välj **Fil** → **Öppna snabbt...** i appmenyn;
- På telefoner, när du inte redigerar en anteckning, välj ![[lucide-search.svg#icon]] i [[Navigering#Navigeringsfält|navigeringsfältet]].

## Öppna en anteckning med snabbväxlaren

1. [[#Öppna snabbväxlaren]].
2. Skriv för att söka efter en anteckning efter namn eller alias.
3. Navigera till anteckningen med piltangenterna.
4. Tryck `Enter` för att öppna den valda anteckningen.

> [!info] Ungefärlig matchning
> Filförslag matchar bokstäver i ordning, även om du hoppar över några. Till exempel kan `da` matcha `Dagliga anteckningar`.

Om texten inte matchar några anteckningar kan du trycka `Enter` för att skapa en anteckning med det namnet. Även om texten matchar en eller flera liknande anteckningar kan du fortfarande skapa en anteckning med det exakta namnet genom att trycka `Shift+Enter`.

Du kan öppna den valda anteckningen i en ny flik genom att trycka `Ctrl+Enter` (eller `Cmd+Enter` på macOS).

> [!tip] Växla mellan två anteckningar
> Om söktermen är tom visar snabbväxlaren de senaste anteckningarna. Växla mellan två anteckningar genom att öppna snabbväxlaren, trycka på `Ned`-pilen och sedan trycka `Enter`.


> [!info] Exkluderade filer
> Filer som matchar dina [[Inställningar#Exkluderade filer|Exkluderade filer]]-mönster nedprioriteras i snabbväxlarens resultat.

## Sök i en fils meny

Du kan köra en åtgärd på en fil, som att byta namn eller flytta den, utan att öppna den först.

1. [[#Öppna snabbväxlaren]] och hitta filen.
2. Tryck på `Höger`-pilen för att söka i filens meny. På iPhone med [[Mobilapp#Systemets gränssnitt|systemets gränssnitt]], svep åt vänster på filen.
3. Skriv för att hitta en åtgärd och välj den sedan eller tryck `Enter`.

För att söka i den aktiva filens meny, kör **Snabbväxlare: Sök i den aktuella filens meny** från [[Kommandopalett|kommandopaletten]].
