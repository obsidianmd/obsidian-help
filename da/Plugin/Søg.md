---
permalink: plugins/search
aliases:
  - plugins/søg
  - Plugins/Søg
publish: true
mobile: true
---
Søg er et [[Kerneplugins|kerneplugin]], der hjælper dig med at finde data i din Obsidian-boks ved at bruge søgetermer og operatorer til at indsnævre resultaterne.

Som standard kan du finde Søg i venstre sidepanel ![[lucide-search.svg#icon]]. Du kan også åbne Søg ved at trykke `Ctrl+Shift+F` (Windows/Linux) eller `Command+Shift+F` (macOS).

Brug [[Find og erstat]] for kun at søge i den aktive note.

- **Søg i den markerede tekst**: Hvis du markerer noget tekst i editoren og åbner Søg med genvejstasten, viser Søg søgeresultaterne for den markerede tekst.
- **Søg med senest benyttede søgetermer**: Åbn Søg med en tom søgeterm for at få vist de senest benyttede søgetermer. Klik på en af dem for at anvende søgetermen igen.

> [!info] Ekskluderede filer
> Filer, der matcher dine mønstre for [[Indstillinger#Ekskluderede filer|Ekskluderede filer]], vises ikke i søgeresultaterne.

## Søgetermer

En søgeterm er det ord eller den frase, du skriver i søgefeltet. Du kan lære at skrive effektive søgetermer, så du hurtigt kan finde det du søger efter selv i store bokse. Obsidian søger kun i indholdet af noter og Canvas-filer.

> [!tip]- Søgning efter stier og filnavne
> Som standard kan du kun søge efter stier og filnavne for noter og Canvas-filer. Brug operatoren `path` eller `file` for at søge efter stien eller filnavnet for en hvilken som helst fil i boksen.

Der vil blive søgt efter et match i hver fil for hvert ord i en søgeterm. For at søge efter en eksakt frase, skal du omslutte søgeordene med citationstegn, fx. `"star wars"`. Hvis du vil søge efter tekst i citationstegn i en eksakt frase, kan du _undvige_ citationstegnene ved at sætte en omvendt skråstreg (`\`) foran hvert citationstegn, fx. `"de sagde \"hej\" til hinanden"`.

Du kan kontrollere, om en søgning skal finde filer, der indeholder _alle_ ord i din søgeterm, eller filer, der indeholder _mindst ét_ af ordene:

- `møde arbejde` returnerer filer, der indeholder både `møde` og `arbejde`.
- `møde OR arbejde` returnerer filer, der indeholder enten `møde` eller `arbejde`.

Du kan endda kombinere de to måder i den samme søgeterm.

- `møde arbejde OR sammenkomst personlig` returnerer filer om arbejdsmøder og personlige sammenkomster.

Du kan benytte parenteser til at kontrollere hvert udtryks prioritet.

- `møde (arbejde OR sammenkomst) personlig` returnerer filer, der indeholder `møde`, `personlig` og enten `arbejde` eller `sammenkomst`.

For at udelukke eller negere et ord i søgeresultaterne kan du tilføje en bindestreg (`-`) foran det:

- `møde -arbejde` returnerer filer, som indeholder `møde`, men ikke `arbejde`.

Du kan udelukke flere udtryk:

- `møde -arbejde -sammenkomst` returnerer filer, der indeholder `møde`, men hverken `arbejde` eller `sammenkomst`.

Du kan udelukke en kombination af udtryk ved hjælp af parenteser:

- `møde -(arbejde sammenkomst)` returnerer filer, der indeholder `møde`, men ikke _både_ `arbejde` og `sammenkomst`.

For at filtrere resultaterne med operatorerne mindre end (`<`) og større end (`>`) skal du omslutte dem med kantede parenteser (`[]`) eller citationstegn (`""`):

- `møde [varighed:<5]` returnerer filer, hvor `møde` forekommer, og varigheden er mindre end 5.
- `møde [varighed:>5]` returnerer filer, hvor `møde` forekommer, og varigheden er større end 5.

> [!tip]- Forklar søgeord
> Hvis du vil fejlfinde en kompleks søgning, skal du vælge **Flere muligheder** ![[lucide-more-horizontal.svg#icon]] ved siden af søgefeltet og derefter vælge **Forklar søgeord**. På mobil finder du menuen ved siden af sidepanelets visningsskifter.

## Søgeoperatorer

Du kan anvende søgeoperatorer til at filtrere din søgning og derved foretage en mere præcis søgning.

Nogle operatorer tillader dig endda at indlejre søgetermer i parenteser, fx. `task:(opkald OR e-mail)`.

| Søgeoperator | Beskrivelse |
| --- | --- |
| `file:` | Søg efter tekst i filnavnet. Matcher enhver fil i boksen.<p/>Eksempel: `file:.jpg` eller `file:202209`. |
| `path:` | Søg efter tekst i filstien. Matcher enhver fil i boksen.<p/>Eksempel: `path:"Daglige noter/2022-07"`. |
| `content:` | Søg efter tekst i filindholdet.<p/>Eksempel: `content:"glad kat"`. |
| `match-case:` | Skeln mellem store og små bogstaver.<p/>Eksempel: `match-case:GladKat`. |
| `ignore-case:` | Ignorer store og små bogstaver.<p/>Eksempel: `ignore-case:ikea`. |
| `tag:` | Søg efter tag i filer.<p/>Eksempel: `tag:#arbejde`.<p/>Husk, at en søgning efter `tag:#arbejde` ikke giver resultater for `#mitjob/arbejde`.<br /><br />**Bemærk**: Da `tag:` ignorerer match i kodeblokke og i indhold, der ikke er Markdown, er søgningen ofte hurtigere og mere præcis end en almindelig fuldtekstsøgning efter `#arbejde`. |
| `line:` | Find filer, der indeholder mindst én linje, som matcher `x`.<p/>Eksempel: `line:(bland mel)`.<p/><br>**Bemærk:** `-line` negerer søgningen, så den finder filer, hvor ingen linjer matcher `x`. |
| `block:` | Søg efter tekst i samme blok.<p/>Eksempel: `block:(hund kat)`.<p/>**Bemærk**: Da `block:` kræver, at Søg fortolker Markdown-indholdet i hver fil, kan søgningen tage længere tid. |
| `section:` | Søg efter tekst i samme sektion (tekst mellem to overskrifter).<p/>Eksempel: `section:(hund kat)`. |
| `task:` | Søg efter tekst i en [[Grundlæggende formateringssyntaks#Opgavelister\|opgave]], blok for blok.<p/>Eksempel: `task:opkald`. |
| `task-todo:` | Søg efter tekst i en *uafsluttet* [[Grundlæggende formateringssyntaks#Opgavelister\|opgave]], blok for blok.<p/>Eksempel: `task-todo:opkald`. |
| `task-done:` | Søg efter tekst i en *afsluttet* [[Grundlæggende formateringssyntaks#Opgavelister\|opgave]], blok for blok.<p/>Eksempel: `task-done:opkald`. |

## Søg efter egenskaber

Du kan bruge data, der er gemt i [[Redigering og formatering/Egenskaber|Egenskaber]], i dine søgetermer.

Sæt kantede parenteser om et egenskabsnavn med syntaksen `[property]` for at finde filer med den egenskab:

- `[aliases]` returnerer filer, der indeholder egenskaben `aliases`

Brug kantede parenteser og et kolon med syntaksen `[property:value]` for at finde filer med den angivne egenskab og værdi:

- `[aliases:Name]` returnerer filer, hvor værdien af egenskaben `aliases` er `Name`

Brug `null` som værdi for at finde egenskaber uden en værdi:

- `[aliases:null]` returnerer filer, hvor egenskaben `aliases` findes, men ikke har nogen værdi

> [!info]+ Tomme værdier
> Operatoren `null` virker, når en egenskab er tom (f.eks. `aliases: `), men ikke når egenskaben indeholder tomme citationstegn (`""`) eller tomme kantede parenteser (`[]`).

Du kan bruge underforespørgsler i både egenskab og værdi, f.eks. parenteser til gruppering, operatoren `OR`, dobbelte citationstegn til eksakte match og regulære udtryk.

- `[status:Draft OR Published]` returnerer filer, hvor værdien af egenskaben `status` er `Draft` eller `Published`

## Skeln mellem store og små bogstaver

Som standard skelner søgningen ikke mellem store og små bogstaver. Hvis du vil finde tekst med samme brug af store og små bogstaver som i din søgeterm, skal du vælge **Skeln mellem store og små bogstaver** ![[obsidian-icon-upper-lowercase.svg#icon]] i søgefeltet. Du finder også indstillingen under **Flere muligheder** ![[lucide-more-horizontal.svg#icon]].

Du kan slå indstillingen til og fra. Når ikonet **Skeln mellem store og små bogstaver** er fremhævet, skelner søgningen mellem store og små bogstaver.

## Skift sorteringsrækkefølge for søgeresultater

1. Indtast en [[#Søgetermer|søgeterm]].
2. Vælg rullemenuen til højre under søgefeltet.
3. Vælg den ønskede sorteringsrækkefølge. Standarden er "Relevans".

Du kan vælge mellem:

- Relevans
- Filnavn (A til Å)
- Filnavn (Å til A)
- Sidst ændret (nyeste først)
- Sidst ændret (ældste først)
- Oprettet (nyeste først)
- Oprettet (ældste først)

## Kopiér søgeresultater

1. Indtast en [[#Søgetermer|søgeterm]].
2. Vælg ikonet med tre prikker ved siden af antallet af resultater under søgefeltet.
3. Vælg **Kopiér søgeresultater**.

## Brug af regulære udtryk

Et regulært udtryk er et sæt af tegn, som beskriver et tekstmønster. For at anvende regulære udtryk i dine søgetermer skal du omslutte udtrykket med skråstreger (`/`).

- `/\d{4}-\d{2}-\d{2}/` matcher en ISO 8601-dato, f.eks. 2022-01-01.

Du kan endda kombinere regulære udtryk med søgeoperatorer:

- `path:/\d{4}-\d{2}-\d{2}/` returnerer filer med en dato i filstien.

Du kan læse mere om at skrive regulære udtryk i FreeCodeCamps [praktiske guide til regulære udtryk](https://www.freecodecamp.org/news/practical-regex-guide-with-real-life-examples/) eller Mozillas [vejledning om regulære udtryk](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Regular_Expressions).

> [!info]+ Regulære udtryk i JavaScript
> Regulære udtryk findes i flere forskellige varianter, der kan se forskellige ud. Obsidian bruger JavaScript-varianten af regulære udtryk.

## Konfiguration af søgeindstillinger

For at konfigurere Søg skal du vælge **Flere muligheder** ![[lucide-more-horizontal.svg#icon]] ved siden af søgefeltet. På mobil finder du menuen ved siden af sidepanelets visningsskifter.

| Indstilling | Beskrivelse |
|-------------|-------------|
| **Skeln mellem store og små bogstaver** | Finder kun tekst med samme brug af store og små bogstaver som i søgetermen. |
| **Skjul resultater** | Skjuler den matchende tekst under hvert filnavn. |
| **Vis mere kontekst** | Viser mere tekst omkring hvert match. |
| **Forklar søgeord** | Forklarer din søgeterm i almindelig tekst. |
| **Sortér** | Ændrer [[#Skift sorteringsrækkefølge for søgeresultater\|rækkefølgen af søgeresultaterne]]. |

## Indlejr søgeresultater i en note

For at indlejre søgeresultater i en note skal du tilføje en `query`-kodeblok:

````
```query
indlejr OR søg
```
````

[[Introduktion til Obsidian Publish|Obsidian Publish]] understøtter ikke indlejrede [[Publish-begrænsninger#Søgning|søgeresultater]]. Brug kodeblokken ovenfor i din boks for at se et eksempel med faktiske søgeresultater.

![[search-query-rendered.png]]
