---
permalink: import/notion
cssclasses:
  - soft-embed
---
Obsidian lar deg enkelt migrere dataene dine fra Notion ved hjelp av [[Importer|Importer-tillegget]]. Dette konverterer Notion-arbeidsområdet ditt til holdbare Markdown-filer som du kan bruke frakoblet med Obsidian og mange andre apper.

Obsidian tilbyr to måter å importere Notion-dataene dine på:

1. **Notion-konto (anbefalt)** kobler direkte til arbeidsområdet ditt og lar deg bevare databaser og formler som konverteres til [[Introduksjon til Bases|Bases]]. Krever et Notion-integrasjonstoken og internettforbindelse.
2. **Filimport** bruker Notions `.zip`-eksportfiler. Bevarer ikke databaser, men krever ikke et API-token eller internettforbindelse.

## Tilpass importerte sider

Begge importmetodene viser en forhåndsvisning før importen begynner. Du kan redigere den genererte malen eller velge en Markdown-mal fra hvelvet ditt. Innstillinger som Fyll og databaseegenskapsnavn oppdaterer de genererte egenskapene som vises i forhåndsvisningen. Se [[Importer-maler]].

## Importer fra Notion-kontoen din

### Opprett et Notion API-tilgangstoken

For å få tilgang til Notion-dataene dine via API-et trenger du et tilgangstoken. Dette trinnet tar omtrent to minutter å fullføre.

Tokenet er en lang streng med tall og bokstaver som vanligvis starter med `ntn_...`. Det lar deg laste ned dataene dine fra Notion.

1. Logg inn på dashbordet for [Notion-tilkoblinger](https://app.notion.com/developers/connections).
2. Velg **Ny tilkobling**.
	1. Gi tilkoblingen din et navn, f.eks. «Personlig». Hvilket som helst navn kan brukes.
	2. Velg **Tilgangstoken** som autentiseringsmetode.
	3. Under **Kan installeres i** velger du arbeidsområdet du vil eksportere.

![[notion-integration.png#interface]]

3. Klikk **Opprett tilkobling**.
4. I fanen **Konfigurasjon** er API-tokenet ditt tilgjengelig i feltet **Tilgangstoken**.
5. Velg **Vis** og deretter **Kopier**.
6. Lagre tokenet på et trygt sted, som passordbehandleren din.

![[notion-token.png#interface]]

Gi deretter tilkoblingen din tilgang til Notion-sidene og databasene du vil importere.

1. Gå til fanen **Innholdstilgang** for tilkoblingen du nettopp opprettet.
2. Legg til sidene og databasene du vil importere.

![[notion-content.png#interface]]

Du kan nå konvertere dataene dine med Obsidian Importer.

### Importer Notion-dataene dine via API

Du trenger det offisielle Obsidian [[Importer]]-tillegget, som du kan [installere her](obsidian://show-plugin?id=obsidian-importer).

1. Åpne **[[Innstillinger]]**.
2. Gå til **Brukertillegg** og [installer Importer](obsidian://show-plugin?id=obsidian-importer).
3. Aktiver Importer-tillegget.
4. Åpne Importer i Innstillinger eller via [[Kommandovelger|kommandovelgeren]].
5. Under **Filformat** velger du **Notion (API)**
6. Under **API-token** klikker du **Koble...** for å legge til en ny hemmelighet. For **ID** gir du den et navn som `notion`, og for **Hemmelighet** limer du inn ditt **Tilgangstoken** fra Notion.
7. Klikk **Last inn** for å velge databasene og sidene du vil importere.
8. Gjennomgå og rediger importalternativene.
9. Velg **Importer** for å gjennomgå den genererte malen og forhåndsvise eksempler fra sidene dine.
10. Velg **Importer** igjen og vent til importen er fullført.

### Begrensninger

> [!info] API-import er nytt
> Notion API-importøren er ny. På grunn av kompleksiteten til Notion-arbeidsområder kan noen spesialtilfeller ikke ha blitt tatt hensyn til. Hvis du støter på problemer med konverteringen, [send inn en feilrapport](https://github.com/obsidianmd/obsidian-importer/issues) slik at vi kan forbedre den.

På grunn av Notion API-hastighetsbegrensninger kan import av store arbeidsområder ta betydelig tid. Vennligst vær tålmodig.

På grunn av begrensninger i Notion API-et er noen data ikke tilgjengelige eller kan ikke konverteres:

- Databasevisninger annet enn tavler importeres ikke, og tavler beholder ikke filtrene, sorteringene eller undergruppene sine.
- På en tavle gruppert etter en flervalgs-, person- eller relasjonsegenskap, plasseres et kort med flere verdier i én enkelt kolonne for den kombinasjonen av verdier.
- [Koblede datakilder](https://developers.notion.com/docs/working-with-databases#additional-types-of-databases) importeres ikke: *«Notions API støtter foreløpig ikke koblede datakilder. Når du deler en database med integrasjonen din, må du sørge for at databasen inneholder den opprinnelige datakilden!»*
- `People`-funksjoner: `name()` og `email()`
- `Text`-funksjoner: `style()` og `unstyle()`

I tillegg vil Importer gjøre følgende endringer:

- Sider uten undersider eller databaser importeres som `[filnavn].md` i stedet for `[filnavn]/[filnavn].md`.
- Databaser representeres alltid som mapper kalt `[databasenavn]` med en `[databasenavn].base`-fil inni. Basen har en tabellvisning med alle egenskaper og, i Obsidian 1.14 og senere, en [[Kanban-visning]] for hver Notion-tavle, gruppert etter samme egenskap.

## Importer Notion-filer (.zip)

Filimport er en alternativ måte å importere Notion-dataene dine på. Denne metoden bevarer ikke databaser, men krever ikke et API-token eller internettforbindelse.

### Eksporter dataene dine fra Notion

For å klargjøre dataene dine for import, må du eksportere hele arbeidsområdet ditt ved å bruke Notions HTML-eksportformat. Vi anbefaler at du ikke bruker Notions Markdown-eksport da den utelater viktige data. Du må ha administratortilgang til Notion-arbeidsområdet for å eksportere alt innhold i arbeidsområdet.

1. Gå til **Innstillinger** øverst i Notion-sidefeltet.
2. Under **Arbeidsområde** velger du **Generelt**.
3. Finn og velg **Eksporter alt innhold i arbeidsområdet**.
4. Under **Eksportformat** velger du **HTML**.
5. Velg **Inkluder alt**.
6. Aktiver **Opprett mapper for undersider**.
7. Du vil motta en `.zip`-fil via e-post eller direkte i nettleseren.

![[notion-export.png#interface]]

![[notion-export-2.png#interface]]

### Importer Notion .zip-filen din

Du trenger det offisielle Obsidian [[Importer]]-tillegget, som du kan [installere her](obsidian://show-plugin?id=obsidian-importer).

1. Åpne **[[Innstillinger]]**.
2. Gå til **Brukertillegg** og [installer Importer](obsidian://show-plugin?id=obsidian-importer).
3. Aktiver Importer-tillegget.
4. Åpne Importer i Innstillinger eller via [[Kommandovelger|kommandovelgeren]].
5. Under **Filformat** velger du **Notion (.zip)**
6. Velg `.zip`-filen med Notion-filer du vil importere. *Det anbefales å importere alt fra Notion på én gang slik at interne lenker kan sammenkobles riktig.*
7. _Valgfritt_, velg en mappe for importen. Notion-sidene og databasene dine vil bli nestet inne i denne mappen.
8. Aktiver **Lagre overordnede sider i undermapper** for å beholde Notion-strukturen. *Merk at du kan skrive innhold i mapper i Notion. Dette er ikke mulig i Obsidian, så hver av disse sidene legges til som en underside i mappen.*
9. Velg **Importer** for å gjennomgå den genererte malen og forhåndsvise eksempler fra sidene dine.
10. Velg **Importer** igjen og vent til importen er fullført.

### Feilsøking

Hvis du støter på problemer under import fra Notion:

- Sørg for at du bruker **HTML** som eksportformat i Notion, **ikke Markdown**.
- Hvis Obsidian ser ut til å fryse under import, deaktiver brukertillegg og prøv igjen.

Støter du på noe annet? Søk i [Importer-repositoriet](https://github.com/obsidianmd/obsidian-importer/issues) for å se om andre har opplevd det samme.

#### Import av store arbeidsområder

Hvis du importerer et arbeidsområde med flere gigabyte med data, kan eksporten fra Notion inneholde nestede `.zip`-filer. I dette tilfellet kan du se en feilmelding ved import som ser omtrent slik ut:

```
Import failed {id}.zip/{id}-Part-1.zip undefined.
```

Hvis du ser denne feilen, kan du pakke ut filen fra Notion, og deretter importere de nestede `Export-{id}-Part-1.zip`-filene.

## Maler

Bruk [[Importer-maler|Importer-maler]] for å konfigurere nøyaktig hvordan Notion-dataene dine importeres.

![[Importer-maler#Variabler]]
