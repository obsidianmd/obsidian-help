---
permalink: android
aliases:
  - Android app
  - Obsidian til Android
---
Obsidian mobilappen til Android giver dig kraftfulde notetagningsfunktioner på din Android-enhed. Du kan downloade den fra [Google Play](https://play.google.com/store/apps/details?id=md.obsidian) eller som en [APK-fil](https://obsidian.md/download).
Den understøtter Android version 6.0 og nyere.

Denne side dækker Android-specifikke funktioner, herunder muligheder for placering af bokse, Quick Settings-fliser og app-genveje. Se også [[Widgets]] og [[Hurtig indfangning]].

## Synkronisering

Se [[Synkroniser dine noter på tværs af enheder]] for at synkronisere dine noter med Obsidian på Android.

## Placering af boks

Når du starter Obsidian på Android, bliver du spurgt, hvor du vil gemme dine boksdata. Du kan vælge **enhedslager** (anbefalet) eller **app-lager**.

### Enhedslager

Dine data bliver gemt på en delt placering på din enhed, hvis du vælger muligheden **enhedslager**. Det gør det muligt for andre apps og tjenester at tilgå din Obsidian-boks, såsom tredjepartsværktøjer til [[Synkroniser dine noter på tværs af enheder|synkronisering]].

Det er den anbefalede mulighed, fordi den tilbyder bedre kompatibilitet med synkroniseringsværktøjer og sikrer, at dine data bevares, selvom du afinstallerer appen. Denne mulighed kræver dog yderligere tilladelser til at tilgå din enheds filer.

På grund af begrænsninger på Android vil Obsidian bede om adgang til "Alle filer" for at kunne fungere pålideligt. Google anbefaler dette for apps som Obsidian, der betragtes som "dokumenthåndteringsapps". [Få mere at vide](https://developer.android.com/training/data-storage/manage-all-files).

Obsidian anvender kun denne tilladelse til at hjælpe dig med at tilgå dine data på din enhed. Vi har aldrig adgang til dine data. Besøg vores [Sikkerhedsside](https://obsidian.md/security) for at få mere at vide om, hvordan vi beskytter dine data og dit privatliv.

### App-lager

Dine data bliver gemt i Obsidians private app-lager, hvis du vælger muligheden **app-lager**. Det holder dine data adskilt fra andre apps for at beskytte dit privatliv bedre.

Dette er en god mulighed, hvis du ikke anvender eksterne synkroniseringsværktøjer og foretrækker, at dine noter holdes mere adskilt fra andre apps.

Med denne metode kan du benytte [[Introduktion til Obsidian Sync|Obsidian Sync]] og tredjeparts synkroniseringsplugins, som er tilgængelige via [[Fællesskabsplugins]], men du kan ikke anvende værktøjer som Syncthing, som kræver adgang til delt lager.

> [!warning] Hvis du afinstallerer Obsidian, slettes dine lokale noter, hvis du bruger app-lager
> Hvis du vælger **App-lager**, bliver dine lokale boksdata slettet, hvis du afinstallerer appen. Dine Obsidian-boksdata på andre enheder bliver ikke slettet.

## Quick Settings-fliser

Kræver Android 7.0 eller nyere.

Tilføj en Obsidian Quick Settings-flise for hurtig adgang til appen fra dit notifikationspanel.

- **Hurtig indfangning 1–4** — Åbn [[Hurtig indfangning]] med en konfigureret placering eller type til indfangning.
- **Åbn note** — Åbn en bestemt note.
- **Ny note** — Opret en ny note.
- **Daglig note** — Åbn dagens daglige note.
- **Søg** — Åbn søgning.
- **Åbn Obsidian** — Start Obsidian-appen.

> [!note] Note
> Du kan kun tilføje én Quick Settings-flise af hver type.

Fliserne bruger de samme indstillinger som de tilsvarende widgets. **Åbn note**-flisen inkluderer **Boks**, **Note** og **Åbn i**, men ikke visningsindstillingerne for Vis note.

### Tilføj en flise

1. Åbn dit notifikationspanel, typisk ved at stryge ned fra din statuslinje. Du skal muligvis stryge en gang mere for at se flere muligheder.
2. Markér **Rediger** i Quick Settings-fliserne.
3. Find en Obsidian-flise, og træk den til det ønskede sted.
4. For at konfigurere en flise skal du trykke og holde på den.

Fliserne Ny note, Daglig note og Søg virker, så snart du tilføjer dem. Når du trykker på en, kører den sin handling i stedet for at åbne konfigurationen, og bruger den aktuelt åbne boks, medmindre du har valgt en specifik boks. Hvis du fjerner en flise, ryddes dens indstillinger.

![[android-tiles.png|400]]

## App-genveje

Kræver Android 7.1 eller nyere.

Obsidian tilbyder app-genveje, som du kan tilgå på flere måder:

- Tryk og hold på Obsidian-appikonet.
- Træk en genvej til din startskærm.
- Søg efter Obsidian i din appstarter.

Tilgængelige genveje:

- **Ny note** — Opret en ny note i din boks.
- **Administrer bokse** — Åbn boksvælgeren for at skifte boks.
- **I dag** — Åbn dagens daglige note. (Kræver kernepluginet Daglige noter)
- **Ny unik note** — Opret en ny unik note. (Kræver kernepluginet Unik noteopretter)

![[android-app-shortcuts.png|400]]

> [!note] Note
> Genveje i Obsidian 1.11 kan ikke konfigureres og vil blive lavet om i senere versioner for at tilbyde mere dynamiske muligheder tilpasset dine specifikke noter.
