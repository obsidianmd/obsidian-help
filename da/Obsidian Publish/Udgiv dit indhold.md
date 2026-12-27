---
permalink: publish/publish
publish: true
mobile: true
aliases:
  - Publicer og håndter udgivelser af noter
  - Obsidian Publish/Publicer og håndter udgivelser af noter
---
Denne side forklarer, hvordan du administrerer dit udgivne indhold. Se [[Tilpas dit websted]] for at lære, hvordan du tilpasser webstedets udseende.

## Forudsætninger

- En Obsidian-konto. Hvis du ikke har en, kan du [tilmelde dig nu](https://obsidian.md/auth?returnto=%2Faccount%2Fpublish#signup).
- Et aktivt Obsidian Publish-abonnement. Hvis du ikke har et, kan du tegne et fra [din kontooversigt](https://obsidian.md/account/publish).
- Kernepluginet **Udgiv** er [[Opsæt Obsidian Publish#Aktivér Obsidian Publish|aktiveret]].
- Der er oprettet et [[Administrer sider#Opret et nyt websted|Obsidian Publish-websted]].

## Udgiv noter

1. Åbn [[Fastgjorte kommandoer|kommandopaletten]], og kør **Udgiv: Udgiv ændringer...**.
2. Markér **NY** i dialogboksen **Udgiv ændringer** for at se alle de noter, som du ikke har udgivet endnu.
3. Markér de noter, som du vil udgive.
4. Markér **Udgiv**.

## Fjern udgivne noter på dit websted

Noter forbliver i din lokale boks, selv efter at du har fjernet dem fra dit websted.

1. Åbn [[Fastgjorte kommandoer|kommandopaletten]], og kør **Udgiv: Udgiv ændringer...**.
2. Markér **UÆNDRET** i dialogboksen **Udgiv ændringer** for at se alle de noter, som du har udgivet.
3. Markér de noter, som du ikke vil have udgivet mere.
4. Markér **Udgiv**.

## Opdater en udgivet note

1. Åbn [[Fastgjorte kommandoer|kommandopaletten]], og kør **Udgiv: Udgiv ændringer...**.
2. Markér **ÆNDRET** i dialogboksen **Udgiv ændringer** for at se alle de noter, som er blevet ændret siden sidste udgivelse.
3. Markér de noter, som du vil have opdateret.
4. Markér **Udgiv**.

> [!hint] Omdøbte eller fjernede noter og billeder slettes fra Obsidian Publish i dette trin. Du skal selv markere afkrydsningsfeltet for at slette disse data, da det af sikkerhedshensyn ikke markeres automatisk.

## Udgiv linkede data

Når du udgiver noter med links til andre noter eller indlejrede billeder, kan der opstå brudte links, hvis det linkede indhold ikke også udgives. **Obsidian Publish** hjælper med at undgå dette ved automatisk at markere de medier, der linkes til fra de noter, du allerede har valgt.

Markér **Tilføj linkede** i dialogboksen **Udgiv ændringer** for at inkludere alle linkede noter.

Gennemgå det opdaterede udvalg, inden du udgiver, så du sikrer dig, at det ikke indeholder data, som du ikke er klar til at udgive endnu.

> [!tip] Funktionen **Tilføj linkede** tager højde for de ekskluderinger, der er angivet under [[#Ignorer data]].

## Vælg automatisk data til udgivelse

Angiv `publish: true` i notens [[Redigering og formatering/Egenskaber|Egenskaber]] for automatisk at medtage den til udgivelse som en ny eller ændret note.

Du kan også automatisk vælge noter og linkede billeder i bestemte mapper ved at tilføje mapperne som **Inkluderede** mapper:

1. Åbn [[Fastgjorte kommandoer|kommandopaletten]], og kør **Udgiv: Udgiv ændringer...**.
2. Markér ikonet **Administrer udgivelsesfiltre** ![[lucide-filter.svg#icon]].
3. Markér **Administrer** under **Inkluderede mapper**.
4. Vælg de mapper, du vil inkludere, fra listen med forslag.
5. Mappen føjes til listen over inkluderede mapper.
6. Markér **Færdig**, når du er færdig.

### Ignorer data

Du kan ignorere en note i Obsidian Publish ved at angive `publish: false` i notens [[Redigering og formatering/Egenskaber|Egenskaber]]. Derved vil noten ikke længere dukke op i listen over noter, som kan udgives.

Du kan også automatisk ignorere noter og billeder i bestemte mapper ved at tilføje mapperne som **Ekskluderede** mapper:

1. Åbn [[Fastgjorte kommandoer|kommandopaletten]], og kør **Udgiv: Udgiv ændringer...**.
2. Markér ikonet **Administrer udgivelsesfiltre** ![[lucide-filter.svg#icon]].
3. Markér **Administrer** under **Ekskluderede mapper**.
4. Vælg de mapper, du vil ekskludere, fra listen med forslag.
5. Mappen føjes til listen over ekskluderede mapper.
6. Markér **Færdig**, når du er færdig.

> [!note] `publish: true` har forrang over ekskluderede mapper
> Hvis en fil har `publish: true`, udgives den stadig, selv om den ligger i en ekskluderet mappe eller er omfattet af et ekskluderet filter. Det skyldes, at `publish: true` styrer udgivelsen på filniveau.
