---
permalink: android
aliases:
  - Obsidian for Android
---
Obsidian-mobilappen for Android gir kraftige notatfunksjoner til Android-enheten din. Du kan laste den ned fra [Google Play](https://play.google.com/store/apps/details?id=md.obsidian) eller som en [APK-fil](https://obsidian.md/download).
Den støtter Android versjon 6.0 og nyere.

Denne siden dekker Android-spesifikke funksjoner, inkludert widgeter, hurtiginnstillingsfliser og snarveier.

## Sync

For å synkronisere notatene dine med Obsidian på Android, se [[Synkroniser notatene dine på tvers av enheter]].

## Hvelvplassering

Når du starter Obsidian på Android, blir du bedt om å velge hvor hvelv-dataene dine skal lagres. Du kan velge **enhetslagring** (anbefalt) eller **app-lagring**.

### Enhetslagring

Med alternativet **enhetslagring** lagres dataene dine på en delt plassering på enheten din. Dette gjør at Obsidian-hvelvet ditt kan nås av andre apper og tjenester, som tredjeparts [[Synkroniser notatene dine på tvers av enheter|synkroniserings]]-verktøy.

Dette er det anbefalte alternativet fordi det gir bedre kompatibilitet med synkroniseringsverktøy og sikrer at dataene dine bevares selv om du avinstallerer appen. Dette alternativet krever imidlertid ekstra tillatelser for å få tilgang til enhetens filer.

På grunn av begrensninger i Android vil Obsidian be om tilgang til «alle filer» for å fungere pålitelig. Google anbefaler dette for apper som Obsidian, som anses som «dokumenthåndteringsapper». [Les mer](https://developer.android.com/training/data-storage/manage-all-files).

Appen bruker kun denne tillatelsen for å hjelpe deg med å få tilgang til dataene dine på enheten din. Dataene dine er aldri tilgjengelige for oss. For å lære mer om hvordan vi beskytter dataene dine og sikrer personvernet ditt, besøk vår [sikkerhetsside](https://obsidian.md/security).

### App-lagring

Med alternativet **app-lagring** lagres dataene dine i Obsidians private app-lagring. Dette holder dataene dine isolert fra andre apper for ekstra personvern.

Dette er et godt alternativ hvis du ikke bruker eksterne synkroniseringsverktøy og foretrekker strengere sandkassing på app-nivå for notatene dine.

Med dette alternativet kan du bruke [[Introduksjon til Obsidian Sync|Obsidian Sync]] og tredjeparts synkroniseringsutvidelser tilgjengelige gjennom [[Community-utvidelser]], men du kan ikke bruke verktøy som Syncthing som er avhengige av delt lagring.

> [!warning] Avinstallering av Obsidian vil slette lokale notater hvis du bruker app-lagring
> Hvis du bruker alternativet **App-lagring** vil lokale hvelvdata bli slettet hvis du avinstallerer appen. Obsidian-hvelv-dataene dine på andre enheter vil ikke bli slettet.

## Widgeter

Obsidian for Android tilbyr flere widget-alternativer for rask tilgang til hvelvene og notatene dine fra startskjermen. Tilgjengelige widgeter inkluderer:

- **Vis notat** — Vis et notat og innholdet på startskjermen. Widgeten gjengir vanlig Markdown-formatering, skjuler startmetadata og begrenses til 500 linjer. Trykk på widgeten for å åpne det valgte notatet.
- **Nytt notat** — Opprett et nytt notat i et hvelv.
- **Daglig notat** — Åpne dagens daglige notat.
- **Søk** — Åpne søk i et hvelv.
- **Åpne Obsidian** — Start Obsidian-appen.

### Legge til en widget

1. Trykk og hold på et tomt område på startskjermen.
2. Velg **Widgeter**.
3. Finn Obsidian, og velg deretter widgeten du vil legge til.

> [!note] Merk
> Obsidian-widgeter kan endres i størrelse og har en standardstørrelse på 2x1. For å endre størrelsen på en widget, trykk og hold den, og dra deretter i håndtakene for størrelseendring.

Du kan legge til flere widgeter av samme type for å åpne forskjellige notater eller kjøre forskjellige søk.

### Tilpasse widgeter

For å konfigurere en widget, trykk og hold den på startskjermen, og velg deretter **Rediger** eller **Konfigurer**.

> [!note] Merk
> Når du velger et hvelv, velg ett fra listen, eller velg **Gjeldende åpent hvelv** for å bruke det hvelvet som er åpent når du bruker widgeten.
>
> **Gjeldende åpent hvelv** er tilgjengelig for widgetene Nytt notat, Daglig notat og Søk.
>
> ![[android-currently-open-vault-selection.png|400]]

Konfigurasjonsalternativer for **Vis notat**-widgeten:

![[android-view-note-configuration.png|400]]

Konfigurasjonsalternativer for **Nytt notat**-widgeten:

![[android-new-note-configuration.png|400]]

Konfigurasjonsalternativer for **Daglig notat**-widgeten:

![[android-daily-note-configuration.png|400]]

Konfigurasjonsalternativer for **Søk**-widgeten:

![[android-search-configuration.png|400]]

> [!note] Oppgradering fra en tidligere versjon
> Widgeter opprettet i en tidligere versjon kan vise **Trykk for å åpne Obsidian én gang for å oppdatere**. Åpne Obsidian for å fullføre oppdateringen av dem.

## Hurtiginnstillingsfliser

Krever Android 7.0 eller nyere.

Legg til en Obsidian-hurtiginnstillingsflis for rask tilgang til appen fra varslingspanelet.

- **Åpne notat** — Åpne et bestemt notat.
- **Nytt notat** — Opprett et nytt notat.
- **Daglig notat** — Åpne dagens daglige notat.
- **Søk** — Åpne søk.
- **Åpne Obsidian** — Start Obsidian-appen.

> [!note] Merk
> Du kan bare legge til én hurtiginnstillingsflis av hver type.

Flisene bruker de samme alternativene som de tilsvarende widgetene. **Åpne notat**-flisen inkluderer **Hvelv**, **Notat** og **Åpne i**, men ikke visningsalternativene for Vis notat.

### Legge til en flis

1. Åpne varslingspanelet, vanligvis ved å sveipe ned fra statuslinjen. Du må kanskje sveipe en gang til for å se flere alternativer.
2. Velg **Rediger** i hurtiginnstillingsflisene.
3. Finn en Obsidian-flis, og dra den dit du vil ha den.
4. For å konfigurere en flis, trykk og hold den.

Flisene Nytt notat, Daglig notat og Søk fungerer så snart du legger dem til. Å trykke på en kjører handlingen i stedet for å åpne konfigurasjonen, og bruker det gjeldende åpne hvelvet med mindre du har valgt et bestemt hvelv. Å fjerne en flis sletter innstillingene for den.

![[android-tiles.png|400]]

## App-snarveier

Krever Android 7.1 eller nyere.

Obsidian tilbyr app-snarveier som du kan nå på flere måter:

- Trykk og hold på Obsidian-app-ikonet.
- Dra en snarvei til startskjermen.
- Søk etter Obsidian i startprogrammet.

Tilgjengelige snarveier:

- **Nytt notat** — Opprett et nytt notat i hvelvet ditt.
- **Administrer hvelv** — Åpne hvelvvelgeren for å bytte hvelv.
- **I dag** — Åpne dagens daglige notat. (Krever kjerneutvidelsen Daglige notater)
- **Nytt unikt notat** — Opprett et nytt unikt notat. (Krever kjerneutvidelsen Unik notatoppretter)

![[android-app-shortcuts.png|400]]

> [!note] Merk
> Snarveier i Obsidian 1.11 er ikke konfigurerbare og vil bli overhalt i senere versjoner for å tilby mer dynamiske alternativer tilpasset dine spesifikke notater.
