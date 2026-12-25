---
permalink: plugins/quick-switcher
description: Hurtigveksler er en kjerneplugin som lar deg søke etter og åpne notater kun ved hjelp av tastaturet.
---
Hurtigåpner er en [[Kjerneutvidelser|kjerneutvidelse]] som lar deg søke etter og åpne notater kun ved hjelp av tastaturet.

## Åpne hurtigåpner

Det finnes flere måter å åpne hurtigåpneren på, når den er aktivert:
- Trykk `Ctrl+O` (eller `Cmd+O` på macOS) for å åpne hurtigåpneren;
- I verktøylinjen, klikk **Åpne hurtigåpner** ![[lucide-file-search.svg#icon]];
- På telefoner, når du ikke redigerer et notat, trykk på ![[lucide-search.svg#icon]] i [[Navigasjon#Navigasjonslinje|navigasjonslinjen]].

## Åpne et notat med hurtigåpneren

1. [[#Åpne hurtigåpner]].
2. Skriv for å søke etter et notat etter navn eller alias.
3. Naviger til notatet med piltastene.
4. Trykk `Enter` for å åpne det valgte notatet.

> [!info] Fuzzy matching
> Filforslag matcher bokstaver i rekkefølge, selv om du hopper over noen. For eksempel kan `dn` matche `Daglige notater`.

Hvis teksten ikke samsvarer med noen notater, kan du trykke `Enter` for å opprette et notat med det navnet. Selv om teksten samsvarer med ett eller flere lignende notater, kan du fortsatt opprette et notat med det eksakte navnet ved å trykke `Shift+Enter`.

Du kan åpne det valgte notatet i en ny fane ved å trykke `Ctrl+Enter` (eller `Cmd+Enter` på macOS).

> [!tip] Bytt mellom to notater
> Hvis søketermen er tom, viser hurtigåpneren de nyligste notatene. Bytt mellom to notater ved å åpne hurtigåpneren, trykke `Pil ned`, og deretter trykke `Enter`.


> [!info] Ekskluderte filer
> Filer som samsvarer med mønstrene for [[Innstillinger#Ekskluderte filer|Ekskluderte filer]] nedprioriteres i hurtigåpnerens resultater.

## Søk i en fils meny

Du kan utføre en handling på en fil, som å gi den nytt navn eller flytte den, uten å åpne den først.

1. [[#Åpne hurtigåpner]] og finn filen.
2. Trykk `Pil høyre` for å søke i filens meny. På iPhone med det [[Mobilapp#Native interface|native grensesnittet]], sveip til venstre på filen.
3. Skriv for å finne en handling, og velg den eller trykk `Enter`.

For å søke i menyen til den aktive filen, kjør **Hurtigåpner: Søk i menyen for gjeldende fil** fra [[Kommandovelger|kommandovelgeren]].
