---
permalink: publish/security
aliases:
  - Obsidian Publish/Sikkerhed og privatliv
---
Du vælger selv hvilke noter, som du vil udgive med [[Introduktion til Obsidian Publish|Obsidian Publish]]. Resten af dine noter forbliver sikre i din boks.

Kun noter, du vælger at udgive, sendes til Obsidians servere, og alle noter, du fjerner fra udgivelse, bliver fjernet fra webstedet.

## Adgangskodebeskyttelse

Du kan begrænse adgangen til dit websted ved at tilføje en adgangskode. Besøgende bliver bedt om at indtaste adgangskoden, når de forsøger at få adgang til webstedet. Hvis du senere fjerner adgangskoden, bliver hele webstedet igen offentligt tilgængeligt.

> [!warning] Individuel adgangskodebeskyttelse af udgivne noter understøttes i øjeblikket ikke.

### Tilføj en adgangskode til dit websted

1. Åbn [[Fastgjorte kommandoer|kommandopaletten]], og kør **Udgiv: Udgiv ændringer...**.
2. Klik på **Ændr webstedsindstillinger** ![[lucide-cog.svg#icon]] i dialogboksen **Udgiv ændringer**.
3. Klik på **Administrer** ved siden af **Adgangskoder** under **Andre webstedsindstillinger**.
4. Klik på **Ny adgangskode**.
5. Indtast en adgangskode til dit websted i feltet **Adgangskode**.
6. (Valgfrit) Indtast et kaldenavn for adgangskoden i feltet **Kaldenavn**, f.eks. navnet på den person, som du vil give adgang til webstedet.
7. Klik på **Tilføj denne adgangskode**.

### Fjern en adgangskode fra dit websted

1. Åbn [[Fastgjorte kommandoer|kommandopaletten]], og kør **Udgiv: Udgiv ændringer...**.
2. Klik på **Ændr webstedsindstillinger** ![[lucide-cog.svg#icon]] i dialogboksen **Udgiv ændringer**.
3. Klik på **Administrer** ved siden af **Adgangskoder** under **Andre webstedsindstillinger**.
5. Klik på krydsikonet ved siden af den adgangskode, som du vil slette.

## Dataindsamling
### Besøgsdata

Som standard indsamler Obsidian Publish **ikke** besøgsdata, gemmer cookies eller behandler personoplysninger. Du kan dog tilføje webanalyse eller logge andre brugerdata ved at [[Tilpas dit websted|tilpasse dit websted]].

Som ejer af webstedet er du ansvarlig for at overholde GDPR og reglerne om beskyttelse af personoplysninger i din region. Det omfatter at oprette dit eget informationsbanner, som kan implementeres ved hjælp af publish.js, og at tilføje en side med en privatlivspolitik på dit websted.

## Adgang

Obsidian har en aftale med [Cloudflare](https://www.cloudflare.com) om hosting af vores Obsidian Publish-websteder. Serverne er placeret i San Francisco, Californien.

### Administrer adgangen til Obsidian Publish på dit netværk

For at styre adgangen til Obsidian Publish på dit netværk skal du administrere følgende domæner:

- Frontend: `publish.obsidian.md`
- Backend: `publish-main.obsidian.md`

Back-end-tjenesterne bruger desuden følgende underdomæner: `publish-xx.obsidian.md`, hvor `xx` er et tal i intervallet `1 - 100`.

> [!tip] Hvis din firewall understøtter det, anbefaler vi at føje `publish-*.obsidian.md` til listen over tilladte domæner, så nye underdomæner automatisk tillades, efterhånden som vi tilføjer dem.
