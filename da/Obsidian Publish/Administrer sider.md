---
permalink: publish/sites
aliases:
  - Administration af websteder
  - Obsidian Publish/Administration af websteder
---
Denne side forklarer, hvordan du administrerer [[Introduktion til Obsidian Publish|Obsidian Publish]]-websteder.

Et websted er en samling noter, som er hostet af Obsidian Publish og tilgængelig på internettet, enten gennem en Obsidian Publish-adresse eller et [[Brugerdefinerede domæner|brugerdefineret domæne]].

## Opret et nyt websted

> [!note] Antallet af websteder, du kan have på samme tid, er bestemt af dit Obsidian Publish-abonnement. Undersøg først, om dit abonnement tillader det, før du opretter et nyt websted.

1. Åbn [[Fastgjorte kommandoer|kommandopaletten]], og kør **Udgiv: Udgiv ændringer...**.
2. Klik på **Skift websted** ![[lucide-repeat.svg#icon]], hvis du allerede har et websted.
3. Skriv den sti, som du ønsker for dit websted, i **Websteds-ID**. For eksempel er et websted med ID'et `my-amazing-site` tilgængeligt på publish.obsidian.md/my-amazing-site.
4. Klik **Opret**.

## Slet et eksisterende websted

> [!note] Noter forbliver i din boks, selv efter at du har slettet et websted.

1. Åbn [[Fastgjorte kommandoer|kommandopaletten]], og kør **Udgiv: Udgiv ændringer...**.
2. Klik på **Skift websted** ![[lucide-repeat.svg#icon]].
3. Klik på **Slet websted** ![[lucide-x.svg#icon]] til højre for det websted, som du vil slette.
4. Klik på **Slet** for at bekræfte.

## Skift mellem websteder

1. Åbn [[Fastgjorte kommandoer|kommandopaletten]], og kør **Udgiv: Udgiv ændringer...**.
2. Klik på **Skift websted** ![[lucide-repeat.svg#icon]].
3. Klik på **Vælg** til højre for det websted, du vil skifte til.

## Skift ID for et websted

1. Åbn [[Fastgjorte kommandoer|kommandopaletten]], og kør **Udgiv: Udgiv ændringer...**.
2. Klik på **Skift websted** ![[lucide-repeat.svg#icon]].
3. Klik på **Rediger websteds-ID** ![[lucide-edit-3.svg#icon]] til højre for det websted, du vil redigere.
4. I **Websteds-ID** skriver du det nye ID for dit websted.
5. Klik på **Skift**.

## Vis indstillinger for et websted

1. Åbn [[Fastgjorte kommandoer|kommandopaletten]], og kør **Udgiv: Udgiv ændringer...**.
2. Klik på **Ændr webstedsindstillinger** ![[lucide-cog.svg#icon]] i dialogboksen **Udgiv ændringer**.

## Webstedsindstillinger

### Generelt

| Indstilling | Type | Beskrivelse |
| --- | --- | --- |
| Webstedsnavn | Indtastningsfelt | Det offentlige navn og den offentlige titel på dit Obsidian Publish-websted. |
| Startsidefil | Indtastningsfelt | Placeringen af den Markdown-fil, du vil bruge som startside. |
| Logo | Indtastningsfelt | Det billede, du vil bruge som banner på dit websted. Billedet skal [[Udgiv dit indhold#Udgiv noter\|udgives]]. |
| Webstedssamarbejde | Knap | Angiv, hvilke andre brugere der skal have adgang til at redigere dine udgivne noter. Brugerne skal have en Obsidian-konto. |
| Brugerdefineret domæne | Knap | [[Brugerdefinerede domæner]] |
| Bloker søgemaskineindeksering | Til/fra | Tilføj en `robots.txt`-fil for at forhindre søgemaskiner, der respekterer filen, i at gennemgå dit websted. |

### Udseende

| Indstilling | Type | Beskrivelse |
| --- | --- | --- |
| Tema | Rullemenu | Vælg, hvordan temaet vises på dit websted: **Lys**, **Mørk** eller **Tilpas til system**. |
| Skift mellem lys/mørk | Til/fra | Giv brugerne mulighed for at skifte mellem **Lys** og **Mørk** med en knap på dit websted. |

## Læseoplevelse

| Indstilling | Type | Beskrivelse |
| --- | --- | --- |
| Vis forhåndsvisning ved hover | Til/fra | Aktivér eller deaktiver sideforhåndsvisning, når markøren holdes over et aktivt, internt link. |
| Skjul sidetitel | Til/fra | Aktivér eller deaktiver visning af titlen i indholdet af en udgivet note. |
| Læsbar linjelængde | Til/fra | Aktivér eller deaktiver læsbar linjelængde på dit websted. |
| Følg Markdown-linjeskift | Til/fra | Aktivér eller deaktiver visning af enkelte linjeskift på dit websted. |
| Stablede sider | Til/fra | Aktivér eller deaktiver [[Faner#Stabl fanegrupper\|stablede faner]] på dit websted. |

### Komponenter

| Indstilling | Type | Beskrivelse |
| --- | --- | --- |
| Vis navigation | Til/fra | Aktivér eller deaktiver visningen [[Filstifinder]] på dit udgivne websted. |
| Tilpas navigation | Knap | [[Tilpas dit websted#Tilpas navigation\|Tilpas]] rækkefølgen, dine filer vises i, hvis **Vis navigation** er slået til. |
| Vis søgefelt | Til/fra | Aktivér eller deaktiver et søgefelt på dit websted. |
| Vis grafvisning | Til/fra | Aktivér eller deaktiver grafvisningen i højre sidepanel på dit websted. |
| Vis indholdsfortegnelse | Til/fra | Aktivér eller deaktiver visningen [[Disposition\|Indholdsfortegnelse]] på dit websted. |
| Vis tilbagelinks | Til/fra | Aktivér eller deaktiver [[Tilbagelinks]] på dit websted. |

### Andre webstedsindstillinger

| Indstilling | Type | Beskrivelse |
| --- | --- | --- |
| Adgangskoder | Knap | [[Sikkerhed og privatliv#Add a site password\|Angiv en adgangskode]] for at begrænse adgangen til hele dit websted. |
| Google Analytics-sporingskode | Indtastningsfelt | **Kun for URL'er med et brugerdefineret domæne**. Indsæt Google Analytics-sporingskoden for dit websted her. |
