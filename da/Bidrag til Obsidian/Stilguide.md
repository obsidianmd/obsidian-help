---
description: Denne side indeholder stil guiden til at skrive den engelske hjælpedokumentation.
publish: true
permalink: style-guide
aliases:
  - stil-guide
  - Stil guide
  - Bidrag til Obsidian/Stil guide
mobile: true
---
Obsidian-dokumentationen følger retningslinjerne for stil på denne side. Disse retningslinjer er baseret på branchens bedste praksis, især [Google developer documentation style guide](<https://developers.google.com/style>) og [Microsoft Style Guide](https://learn.microsoft.com/en-us/style-guide/). For tilfælde, der ikke er dækket nedenfor, se disse eksterne guider som sekundære referencer.

> [!tip]- Bidrag
> Det meste af dokumentationen fandtes, før denne stilguide blev skrevet.
>
> Hvis du finder brud på denne stilguide, så [opret en sag](https://github.com/obsidianmd/obsidian-docs/issues/new) og indsend en pull request til [obsidianmd/obsidian-docs](https://github.com/obsidianmd/obsidian-docs).

## Terminologi og grammatik

### Sprogstil

Til den engelske dokumentation anbefales det at benytte [Global English](https://docs.openedx.org/en/latest/documentors/references/doc_english_writing.html) for at gøre dokumentationen lettere at forstå for læsere i hele verden og for at hjælpe med [[#Oversættelser]]. Det indebærer:

- Undgå idiomer og kulturspecifikke udtryk
- Brug aktiv form og direkte sætningskonstruktion
- Foretræk simple, almindelige ord frem for kompleks terminologi
- Vær eksplicit frem for implicit
- Brug amerikansk stavemåde (fx 'organize' i stedet for 'organise').

### Termer

- Foretræk "keyboard shortcut" i stedet for "hotkey". Benyt "Hotkey", når det refererer til den specifikke funktion.
- Foretræk "the Obsidian app" på mobil og "the Obsidian application" på desktop.
- Foretræk "sync" eller "syncing" frem for "synchronise" eller "synchronising".
- Foretræk "search term" fremfor "search query".
- Foretræk "heading" frem for "header", når der refereres til en tekst, der introducerer et afsnit.
- Foretræk "maximum" over "max" og "minimum" over "min".

### Produktnavne

Obsidian-produktnavne starter med "Obsidian", fx "Obsidian Publish" og "Obsidian Sync".

Hvis et afsnit gentager et produktnavn for ofte, kan du bruge den korte form ved efterfølgende omtaler.

Fx:

_For at kunne tillade enhedsspecifik konfiguration, synkroniserer Obsidian Sync ikke sine egne indstillinger. Du skal derfor konfigurere Sync for hver af dine enheder._

### Brugerflade og interaktioner

- Benyt **fed** for at indikere tekst på knapper
- Foretræk "select" fremfor "tap" eller "click".
	- For mobilspecifikke instruktioner er "tap" acceptabelt, da "click" ikke er tilgængeligt for berøringsinteraktioner.
- Foretræk "sidebar" fremfor "side bar".
- Foretræk "perform" frem for "invoke" og "execute", når der refereres til kommandoer eller handlinger.

Når der refereres til flere interaktioner i brugerfladen efter hinanden, så benyt symbolet → (U+2192). Fx "**[[Indstillinger]] → Fællesskabsplugins**".

### Noter, filer og mapper

- Benyt "note", når der refereres til en Markdown-fil i boksen.
- Benyt "file", når der refereres til filer med andre filendelser end Markdown.
- Foretræk "note name" fremfor "note title".
- Benyt "active note" fremfor "current note".
- Benyt "folder" fremfor "directory".
- Benyt "file type" frem for "file format", medmindre der specifikt refereres til filindholdets dataformat.

Når der skiftes mellem noter, så benyt "open", hvis den note, du vil skifte til, er skjult, og "switch", hvis begge noter er åbne i hver sin rude.

### Referencedokumentation for indstillinger

Alle indstillinger i Obsidian bør dokumenteres ved brug af beskrivende tekst, når det er muligt. Undgå at dokumentere en specifik indstilling i Obsidian Hjælp, medmindre:

- Det kræver mere indgående viden om, hvordan og hvornår den anvendes.
- Den ofte bliver brugt forkert, eller der ofte bliver spurgt til den.
- Den _drastisk_ ændrer brugeroplevelsen.

Overvej at benytte en tip-callout, hvis du ønsker at henlede opmærksomheden på en specifik indstilling.

### Retningsbestemmelser

Brug bindestreg i engelske retningsudtryk, når de bruges som adjektiver. Undgå bindestreg, når retningen bruges som substantiv.

**Anbefalet:**

- Markér **[[Indstillinger]]** i nederste venstre hjørne ("in the bottom-left corner").
- Markér **[[Indstillinger]]** nederst til venstre ("in the bottom left").

**Ikke anbefalet:**

- Markér **[[Indstillinger]]** i nederste venstre hjørne ("in the bottom left corner").
- Markér **[[Indstillinger]]** nederst til venstre ("in the bottom-left").

Foretræk "upper-left" og "upper-right" i stedet for "top-left" og "top-right".

Angiv ikke en retning, når der refereres til indstillinger. Placeringen af knappen til indstillinger afhænger af enheden.

**Anbefalet:**

- Ud for **Vælg ekstern boks** skal du markere **Vælg**.

**Ikke anbefalet:**

- Til højre for **Vælg ekstern boks** skal du markere **Vælg**.

Når der beskrives vertikal retning i UI-elementer, brug "above" og "below" for rumlige relationer. Undgå "up" og "down", da de er tvetydige i forskellige sammenhænge.

**Anbefalet:**

- Søgefeltet vises over fillisten.
- Yderligere indstillinger er tilgængelige nedenfor.

**Ikke anbefalet:**

- Søgefeltet er oppe fra fillisten ("up from the file list").
- Flere indstillinger findes nede nedenfor ("down below").

### Instruktioner

Brug imperativer til navnene på guider, afsnitsoverskrifter og trin-for-trin instruktioner. Imperativformen er kortfattet og handlingsorienteret, hvilket gør det nemmere for brugere at følge instruktioner.

- Foretræk "Konfigurer" frem for "Konfiguration" ("Set up" frem for "Setting up")
- Foretræk "Flyt en fil" frem for "Flytning af en fil" ("Move a file" frem for "Moving a file")
- Foretræk "Importér dine noter" frem for "Import af dine noter" ("Import your notes" frem for "Importing your notes")

### Små og store bogstaver

Brug helst stort begyndelsesbogstav som i en sætning (*sentence case*) frem for stort begyndelsesbogstav i hvert hovedord (*title case*) i overskrifter, knapper og titler. Når der refereres til elementer i brugerfladen, skal store og små bogstaver altid svare til teksten i brugerfladen.

**Anbefalet:**

- Sådan gemmer Obsidian data ("How Obsidian stores data")

**Ikke anbefalet:**

- Sådan Gemmer Obsidian Data ("How Obsidian Stores Data")

### Eksempler

Foretræk realistiske eksempler frem for betydningsløse udtryk.

**Anbefalet:**

- `task:(call OR schedule)`

**Ikke anbefalet:**

- `task:(foo OR bar)`

### Tastaturnavne og tastaturgenveje

Når der refereres til tastaturtaster og genveje, brug ensartet notation.

**Individuelle tastaturnavne:**

Når der refereres til et tegn på tastaturet med navn, så tilføj tegnet i parentes lige efter navnet.

**Anbefalet:**

- Tryk på bindestregstasten (-) for at tilføje en streg.
- Brug spørgsmålstegnet (?) til at søge.

**Ikke anbefalet:**

- Tryk på bindestregstasten for at tilføje en streg.
- Brug ? til at søge.
- Sæt en `-` foran ordet.

**Tastaturgenveje:**

Formatér tastaturgenveje uden mellemrum omkring plustegnet. Når en genvej er forskellig mellem operativsystemer, angiv begge.

**Anbefalet:**

- Tryk på `Ctrl+Z` (Windows) eller `Command+Z` (macOS) for at fortryde.
- Tryk på `Escape` for at lukke dette vindue.
- Brug `Tab` til at skifte mellem felter.

**Ikke anbefalet:**

- Tryk på `Cmd+Z` for at fortryde.
- Tryk på `Ctrl + Z` (med mellemrum) for at fortryde.
- Tryk på `Ctrl/Cmd+Z` for at fortryde.

For genveje, der er identiske på alle platforme, behøver du ikke at angive operativsystemet. Hvis du er usikker på, om en genvej er forskellig mellem platforme, angiv operativsystemet for en sikkerheds skyld. Windows og Linux bruger typisk de samme genveje.

### Markdown

Benyt linjeskift mellem Markdown-blokke:

**Anbefalet:**

```md
# Heading 1

This is a section.

1. First item
2. Second item
3. Third item
```

**Ikke anbefalet:**

```md
# Heading 1
This is a section.
1. First item
2. Second item
3. Third item
```

**Tankestreger i lister:**

Brug tankestreger (—) til at adskille termer med fed skrift fra deres beskrivelser i punktlister. Brug ikke tankestreger i simple indrykkede punktlister med links.

**Anbefalet:**

- **Visningsmenu** — opret, rediger og skift mellem visninger.
- **Beregn værdier** — læg priser sammen, beregn totaler, eller udfør matematiske operationer.

**Ikke anbefalet:**

- [[Opret en base]] — Lær at oprette og indlejre en base.

### Billeder

Benyt "**bredde** x **højde** pixels" for at beskrive billed- eller skærmstørrelse.

**Eksempel:**

Anbefalet billedstørrelse: 1920 x 1080 pixels.

## Informationsstruktur

### Callouttyper

Brug callouts strategisk til at fremhæve bestemte typer information:

**Tip** (`[!tip]-`) - Praktiske råd eller bedste praksis, der forbedrer brugerens arbejdsgang. Brug dem til genveje, alternative fremgangsmåder eller nyttige oplysninger, som brugeren kan undvære. Disse callouts er foldet sammen fra start.

**Info** (`[!info]+`) - Yderligere kontekst, baggrundsinformation eller afklaringer. Brug dem, når oplysningerne letter forståelsen, men ikke er nødvendige for at udføre en opgave. Disse callouts er åbne fra start.

**Advarsel** (`[!warning]+`) - Vigtige forholdsregler, der forhindrer datatab, fejl eller utilsigtede konsekvenser. Brug sparsomt til reelt risikable situationer. Disse callouts bør aldrig være foldet sammen.

**Eksempel** (`[!example]-`) - Generelle sidebemærkninger eller supplerende detaljer. Brug dem til oplysninger uden for hovedemnet, som nogle brugere kan finde relevante. Disse callouts er foldet sammen fra start.

**Eksempler:**
```md
> [!tip]- Use keyboard shortcuts
> You can speed up your workflow by memorizing the most-used shortcuts.

> [!info]+ This is a paid addon
> This feature requires a paid subscription to use.

> [!warning]+ This action cannot be undone
> Deleting a vault is permanent. Consider exporting your notes first.

> [!example]- Advanced usage
> You can also configure this setting via the Graph menu.
```

### Lister og løbende tekst

Brug lister til at præsentere enkeltstående punkter, der ikke har en klar rækkefølge eller årsagssammenhæng. Brug løbende tekst og afsnit, når punkterne bygger på hinanden, kræver forklaring eller er lettere at følge i en sammenhængende fremstilling.

**Brug en liste til:**
- Et sæt urelaterede funktioner
- Installationskrav
- Konfigurationsmuligheder
- Fejlfindingstrin

**Brug løbende tekst til:**
- Forklaringer af hvordan noget fungerer
- Arbejdsgange med afhængigheder
- Overblik over begreber
- Vejledning, der kræver kontekst

### Tabeller

Brug tabeller til at sammenligne funktioner, versioner eller relaterede datapunkter, som er lettere at forstå, når de står ud for hinanden. Undgå tabeller til simple lister eller data i en enkelt kolonne.

**Godt eksempel:**

| Funktion | Mobil | Desktop |
|---------|--------|---------|
| Sync | Ja | Ja |
| Plugins | Nej | Ja |
| Temaer | Begrænset | Fuld |

### Krydsreferencer

Brug interne wikilinks (`[[Notenavn]]`) flittigt for at hjælpe brugere med at navigere mellem relaterede emner. Undgå dog at bruge for mange links:

- Link ikke den samme term flere gange på en enkelt side
- Link kun, når den refererede side giver betydelig ekstra kontekst
- Brug beskrivende linktekst, når det er nyttigt: `[[Notenavn#Sektion|beskrivende tekst]]`

**Eksempel:**

Første omtale: "Lær om [[Introduktion til Obsidian Sync|Obsidian Sync]] for at holde din boks opdateret på tværs af enheder."
Senere omtale: "Du kan konfigurere Sync for hver enhed separat."

### Platformspecifikt indhold

Når du dokumenterer funktioner, der er forskellige mellem platforme, brug sektionsoverskrifter til at organisere indholdet.

Brug `Desktop` og `Mobil` som underoverskrifter for at adskille platformspecifikke instruktioner eller funktioner.

**Anbefalet:**
```md
## Tilpasning af båndmenuen

### Desktop

I desktopversionen kan du tilpasse båndmenuen på følgende måde:

- Omarranger rækkefølgen af båndmenuhandlinger ved at trække og slippe ikonerne.
- For at skjule specifikke handlinger, højreklik på et tomt område og fjern markeringen af de handlinger, du vil skjule.

### Mobil

I mobilversionen kan du tilpasse båndmenuen via indstillinger:

1. Åbn **[[Indstillinger]]**.
2. Gå til **Brugerflade**.
3. Klik på **Konfiguration af båndmenu**.
```

> [!info]+ Hvornår skal der oprettes sektioner?
> Opret kun separate sektioner, hvis indholdet er væsentligt forskelligt. Hvis instruktionerne stort set er de samme med mindre variationer, så brug bemærkninger i teksten i stedet.

## Ikoner og billeder

Inkluder ikoner og billeder, når de gør det nemmere at forklare noget, der er svært at beskrive med ord, eller når du har brug for at vise vigtige dele af Obsidian-applikationen. Du kan gemme billeder i mappen `Attachments`.

- Billedet skal gøre den tilhørende tekst lettere at forstå.

 **Eksempel**: Når pluginet [[Ordtælling]] er aktiveret, opretter det et nyt element i statuslinjen nederst.
 
![[Style-guide-zoomed-example.png#interface|300]]

- Billeder skal være i `.png`- eller `.svg`-format.
- Hvis et billede ser for stort ud i en note, så gør det mindre uden for Obsidian, eller juster dets dimensioner som forklaret i [[Indlejr filer#Indlejr et billede i en note|afsnittet om at indlejre et billede i en note]].
- I sjældne tilfælde kan du placere særligt store eller komplekse billeder i en [[Bobler#Foldbare bobler|sammenfoldet callout]].
- Ved pop op-vinduer eller modale vinduer skal billedet vise hele Obsidian-applikationsvinduet.
 ![[Style-guide-modal-example.png#interface]]

### Ikoner

[Lucide](https://lucide.dev/icons/) og brugerdefinerede Obsidian-ikoner kan bruges sammen med detaljerede elementer for at vise en funktion visuelt.

**Eksempel:** I [[Filstifinder|stifinderen]] skal du markere **Ny mappe** ![[lucide-folder-plus.svg#icon]] for at oprette en mappe.

**Retningslinjer for ikoner**

- Gem ikoner i mappen `Attachments/icons`.
- Tilføj præfikset `lucide-` foran navnet på Lucide-ikonet.
- Tilføj præfikset `obsidian-icon-` foran navnet på Obsidian-ikonet.

**Eksempel:** Ikonet for at oprette en ny mappe bør hedde `lucide-folder-plus`.

- Brug SVG-versionen af de tilgængelige ikoner.
- Ikoner skal være `18` pixels brede, `18` pixels høje og have en stregbredde på `1.5`. Du kan justere disse indstillinger i SVG-filens data.

> [!info]- Justering af størrelse og stregbredde i et SVG billede
> ```html
> <svg xmlns="http://www.w3.org/2000/svg" width="WIDTH" height="HEIGHT" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="STROKE-WIDTH" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-layout-dashboard"><rect width="7" height="9" x="3" y="3" rx="1"/><rect width="7" height="5" x="14" y="3" rx="1"/><rect width="7" height="9" x="14" y="12" rx="1"/><rect width="7" height="5" x="3" y="16" rx="1"/></svg>
>```

- Brug `icon`-ankeret i indlejrede billeder til at justere afstanden omkring ikonet, så det flugter med den omgivende tekst.
- Sæt ikoner i parentes. ![[lucide-cog.svg#icon]]

**Eksempel**: `![[lucide-cog.svg#icon]]`

### Billedankre

Brug billedankre til at ændre udseendet af indlejrede billeder.

> [!warning] Advarsel om live-forhåndsvisning
> Ikonankre vises ikke korrekt i **live-forhåndsvisning.** Brug **læsevisning** til at kontrollere, at ankeret er anvendt.

**Ikon**

`![[lucide-menu.svg#icon]]`

Ikonankeret sikrer korrekt lodret justering af ikoner, der viser elementer i brugerfladen.

Det første menuikon bruger ankeret ![[lucide-menu.svg#icon]], mens det andet menuikon ( ![[lucide-menu.svg]] ) ikke gør det.

**Brugerflade**

`![[Vault picker.png#interface]]`

Ankeret `interface` tilføjer en dekorativ skygge omkring billedet. På det første billede er ankeret anvendt.
![[Vault picker.png#interface]]
På det andet billede er ankeret `interface` ikke anvendt.

![[Vault picker.png]]

**Disposition**

`![[Backlinks.png#outline]]`

Ankeret `outline` tilføjer en diskret kant omkring billedet. På det første billede er ankeret anvendt.

> [!tip] Læg mærke til nederste venstre del af billedet for at se forskellen.

![[Backlinks.png#outline]]

Det andet billede har ikke ankeret `outline`.

![[Backlinks.png]]

### Optimering

Billeder gør siden langsommere at indlæse og optager værdifuld lagerplads i [[Introduktion til Obsidian Publish|Udgiv]]. Optimering af billeder kan reducere filstørrelsen og samtidig bevare billedets visuelle kvalitet.

Både billeder og ikoner bør optimeres.

> [!info] Værktøjer til optimering af billeder
> Her er nogle anbefalede programmer til at reducere størrelsen på dine billeder.
> - **Windows:** [FileOptimizer](https://sourceforge.net/projects/nikkhokkho/)
> - **macOS:** [ImageOptim](https://imageoptim.com/)
> - **Linux/Unix** [Trimage](https://trimage.org)
>
> Vi anbefaler en optimeringsgrad på 65-75 %.

## Layout

### Ødelagte links

Før du indsender din pull request, skal du tjekke dokumentationen i den oversættelse, du arbejder på, for ødelagte links og rette dem. Links kan holde op med at virke over tid, så det hjælper med at bevare dokumentationens kvalitet, hvis du tjekker, at de virker.

Du kan tjekke for ødelagte links ved at anvende [[Fællesskabsplugins]] eller værktøjer i dit IDE.

### Beskrivelser

Denne dokumentation redigeres på GitHub og udgives online via [[Introduktion til Obsidian Publish|Obsidian Publish]], som omfatter [[Forhåndsvisning af links på sociale medier#Beskrivelse|beskrivelser]] til kort på sociale medier og andre [[SEO]]-elementer.

Hvis siden, du arbejder på, ikke har en `description`-[[Redigering og formatering/Egenskaber|egenskab]], så tilføj en. Beskrivelsen må højst være på 150 tegn og skal give et objektivt sammendrag af sidens indhold.

**God**: Lær at oprette skabeloner, der automatisk indfanger og organiserer metadata fra websider med Obsidian Web Clipper.
**Kan forbedres**: Lær, hvordan du opretter skabeloner, der automatisk indfanger og organiserer metadata fra websider med Obsidian Web Clipper.

### Fremgangsmåder

Når du skriver eller omskriver [[#Instruktioner]] til at udføre en handling i appen, skal du inkludere trin til både mobil- og desktopversionen.

Hvis du ikke har adgang til en mobil eller computer, så nævn det, når du indsender din pull request.

## Oversættelser

  Oversæt hele indholdet, når du færdiggør en oversættelse. Det omfatter blandt andet:

- Notenavne
- Mappenavne
- Aliasser
- Vedhæftningsnavne
- Alternativ linktekst
