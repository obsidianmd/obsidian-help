---
permalink: android
aliases:
  - Android app
  - Obsidian til Android
---
Obsidian mobilappen til Android giver dig kraftfulde notetagningsfunktioner på din Android-enhed. Du kan downloade den fra [Google Play](https://play.google.com/store/apps/details?id=md.obsidian) eller som en [APK-fil](https://obsidian.md/download).
Den understøtter Android version 6.0 og nyere.

Denne side dækker Android-specifikke funktioner, herunder widgets, Quick Settings-fliser og genveje.

## Synkronisering

For at synkronisere dine noter på Android kan du læse guiden: [[Synkroniser dine noter på tværs af enheder]].

## Boksplacering

Når du starter Obsidian for første gang på Android, bliver du spurgt hvor du vil gemme dine data. Du kan vælge **enhedslager** (anbefalet) eller **app lager**.

### Enhedslager

Dine data bliver gemt på en delt placring på din enhed, hvis du vælger muligheden **enhedslager**. Det tillader at andre apps pg services kan tilgå din Obsidian boks, såsom tredjeparts [[Synkroniser dine noter på tværs af enheder|synkroniserings]] værktøjer.

Det er den anbefalede mulighed fordi den tilbyder bedre kompabilitet med synkronseringsværktøjer og sikrer at dine data er indtakte selvom du afinstallerer appen. Denne mulighed kræver dog yderligere tilladelser til at tilgå dine enheds filer.

På grund af begrænsninger på Android, vil Obsidian bede om tilladelse til at tilgå "alle filer" for at kunne fungere pålidelig. Google anbefaler dette selv for apps, der som Obsidian fungerer som "dokumenthåndterings apps". [Lær mere](https://developer.android.com/training/data-storage/manage-all-files).

Obsidian anvender kun denne tilladelse til at hjælpe dig med at tilgå dine data på din enhed. Dine data er ikke tilgændelig for os. For at lære mere om, hvordan du beskytter dine data og privatsikkerhed, kan du besøge vores [Sikkerhedsside](https://obsidian.md/security).

### App lager

Dine data bliver gemt i Obsidians private app lager, hvis du vælger muligheden **app lager**.

Dette er en god metode, hvis du ikke anvender nogle eksterne synkroniseringsværktøjer og foretrækker en strammere sikkerhed omkring dine noter.

Med denne metode kan du benytte [[Introduktion til Obsidian Sync|Obsidian Sync]] og tredjeparts synkroniseringsplugins, som er tilgængelige via [[Fællesskabsplugins|Fællesskabsplugins]], men du kan ikke anvende værktøjer som Syncthing, som kræver adgang til delt lager.

> [!warning] Hvis du afinstallerer Obsidian og har benyttet denne metode, vil dine noter blive slettet.
> Hvis du benytter **App lager** metoden, vil dine boksdata altså blive slettet, hvis du afinstallerer appen. Din Obsidian boks på andre enheden, vil ikke blive slettet.

## Widgets

Obsidian til Android tilbyder flere widget-muligheder til hurtigt at tilgå dine bokse og noter fra din startskærm. Tilgængelige widgets inkluderer:

- **Vis note** — Vis en note og dens indhold på din startskærm. Widgetten gengiver almindelig Markdown-formatering, skjuler frontmatter og begrænser til 500 linjer. Tryk på widgetten for at åbne den valgte note.
- **Ny note** — Opret en ny note i en boks.
- **Daglig note** — Åbn dagens daglige note.
- **Søg** — Åbn søgning i en boks.
- **Åbn Obsidian** — Start Obsidian-appen.

### Tilføj en widget

1. Tryk og hold på et tomt område på din startskærm.
2. Vælg **Widgets**.
3. Find Obsidian, og vælg den widget, du vil tilføje.

> [!note] Note
> Obsidian-widgets kan ændres i størrelse, og de er som standard 2x1. For at ændre størrelsen på en widget skal du trykke og holde på den og derefter trække i håndtagene.

Du kan tilføje flere widgets af samme type for at åbne forskellige noter eller køre forskellige søgninger.

### Tilpasning af widgets

For at konfigurere en widget skal du trykke og holde på den på din startskærm og derefter vælge **Rediger** eller **Konfigurer**.

> [!note] Note
> Når du vælger en boks, skal du vælge en fra listen eller vælge **Aktuelt åben boks** for at bruge den boks, der er åben, når du bruger widgetten.
>
> **Aktuelt åben boks** er tilgængelig for widgettene Ny note, Daglig note og Søg.
>
> ![[android-currently-open-vault-selection.png|400]]

Konfigurationsmuligheder for **Vis note**-widgetten:

![[android-view-note-configuration.png|400]]

Konfigurationsmuligheder for **Ny note**-widgetten:

![[android-new-note-configuration.png|400]]

Konfigurationsmuligheder for **Daglig note**-widgetten:

![[android-daily-note-configuration.png|400]]

Konfigurationsmuligheder for **Søg**-widgetten:

![[android-search-configuration.png|400]]

> [!note] Opgradering fra en tidligere version
> Widgets oprettet i en tidligere version kan vise **Tryk for at åbne Obsidian én gang for at opdatere**. Åbn Obsidian for at afslutte opdateringen af dem.

## Quick Settings-fliser

Kræver Android 7.0 eller nyere.

Tilføj en Obsidian Quick Settings-flise for hurtig adgang til appen fra dit notifikationspanel.

- **Åbn note** — Åbn en bestemt note.
- **Ny note** — Opret en ny note.
- **Daglig note** — Åbn dagens daglige note.
- **Søg** — Åbn søgning.
- **Åbn Obsidian** — Start Obsidian-appen.

> [!note] Note
> Du kan kun tilføje én Quick Settings-flise af hver type.

Fliserne bruger de samme indstillinger som de tilsvarende widgets. **Åbn note**-flisen inkluderer **Boks**, **Note** og **Åbn i**, men ikke visningsmuligheder for Vis note.

### Tilføj en flise

1. Åbn dit notifikationspanel, typisk ved at stryge ned fra din statuslinje. Du skal muligvis stryge en gang mere for at se flere muligheder.
2. Vælg **Rediger** i Quick Settings-fliserne.
3. Find en Obsidian-flise, og træk den til det ønskede sted.
4. For at konfigurere en flise skal du trykke og holde på den.

Fliserne Ny note, Daglig note og Søg virker, så snart du tilføjer dem. Når du trykker på en, kører den sin handling i stedet for at åbne konfigurationen, og bruger den aktuelt åbne boks, medmindre du har valgt en specifik boks. Hvis du fjerner en flise, ryddes dens indstillinger.

![[android-tiles.png|400]]

## App-genveje

Kræver Android 7.1 eller nyere.

Obsidian tilbyder app-genveje, som du kan tilgå på flere måder:

- Tryk og hold på Obsidian-appikonet.
- Træk en genvej til din startskærm.
- Søg efter Obsidian i din launcher.

Tilgængelige genveje:

- **Ny note** — Opret en ny note i din boks.
- **Administrer bokse** — Åbn boksværlgeren for at skifte boks.
- **I dag** — Åbn dagens daglige note. (Kræver kernepluginet Daglige noter)
- **Ny unik note** — Opret en ny unik note. (Kræver kernepluginet Unik noteopretter)

![[android-app-shortcuts.png|400]]

> [!note] Note
> Genveje i Obsidian 1.11 kan ikke konfigureres og vil blive opdateret i senere versioner med mere dynamiske muligheder tilpasset dine specifikke noter.
