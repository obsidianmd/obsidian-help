---
permalink: plugins/quick-switcher
aliases:
  - plugins/hurtigskifter
  - Hurtigskifter
  - Plugins/Hurtigskifter
---
Hurtigskifteren er et [[Kerneplugins|kerneplugin]], der lader dig søge og åbne noter ved brug af kun tastaturet.

## Åbn Hurtigskifter

Der er flere måder at åbne Hurtigskifteren på, når den er aktiveret:
- Tryk på `Ctrl+O` (eller `Cmd+O` på macOS) for at åbne Hurtigskifteren;
- På desktop, vælg **Filer** → **Åbn hurtigt...** i appmenuen;
- På telefoner, når du ikke redigerer en note, tryk på ![[lucide-search.svg#icon]] i [[Navigation#Navigationslinje|navigationslinjen]].

## Åbn en note med Hurtigskifteren

1. [[#Åbn Hurtigskifter]].
2. Skriv for at søge efter en note ved navn eller alias.
3. Naviger til noten med piletasterne.
4. Tryk `Retur` for at åbne den valgte note.

> [!info] Fuzzy matching
> Filforslag matcher bogstaver i rækkefølge, selv hvis du springer nogle over. For eksempel kan `dn` matche `Daglige noter`.

Hvis teksten du skriver ikke matcher nogle noter, kan du trykke `Retur` for at oprette en note med det navn. Selv hvis teksten matcher en eller flere lignende noter, kan du stadig oprette en note med det navn ved at trykke `Shift+Enter`.

Du kan åbne den valgte note i en ny fane ved at trykke `Ctrl+Enter` (eller `Cmd+Enter` på macOS).

> [!tip] Skift mellem to noter
> Hvis søgefeltet er tomt, vil Hurtigskifteren vise de senest redigerede noter. Skift hurtigt mellem de to senest redigerede noter ved at åbne Hurtigskifteren, trykke på ned på piletasten og trykke `Retur`.


> [!info] Ekskluderede filer
> Filer, der matcher dine [[Indstillinger#Ekskluderede filer|Ekskluderede filer]]-mønstre, nedprioriteres i Hurtigskifterens resultater.

## Søg i en fils menu

Du kan køre en handling på en fil, f.eks. omdøbe eller flytte den, uden at åbne den først.

1. [[#Åbn Hurtigskifter]] og find filen.
2. Tryk på `Højre` piletast for at søge i filens menu. På iPhone med den [[Mobilapp#Native interface|native grænseflade]], stryg til venstre på filen.
3. Skriv for at finde en handling, og vælg den derefter, eller tryk `Retur`.

For at søge i den aktive fils menu, kør **Hurtigskifter: Søg i den aktuelle fils menu** fra [[Kommandopalet|kommandopaletten]].
