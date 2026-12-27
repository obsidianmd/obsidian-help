---
permalink: import/apple-journal
cssclasses:
  - soft-embed
---
Obsidian lar deg enkelt migrere journaloppføringene dine fra Apple Journal ved hjelp av [[Importer|Importer-tillegget]]. Dette konverterer journalene dine til holdbare Markdown-filer som du kan bruke med Obsidian og mange andre apper.

## Eksporter dataene dine fra Apple Journal

### På iPhone
Følg instruksjonene for [Skriv ut og eksporter oppføringer i Journal på iPhone](https://support.apple.com/guide/iphone/print-and-export-entries-iph4cad323fe/ios#iph1edf66806):

1. Gå til Journal-appen på iPhonen din.
2. Velg en journal eller trykk på Alle oppføringer.
3. Trykk på Mer-knappen øverst på skjermen.
4. Trykk på Eksporter, og velg deretter Eksporter.
5. Velg en plassering, og trykk deretter på Valgt-knappen.

### På Mac (Tahoe)
Følg instruksjonene for [Skriv ut og eksporter oppføringer i Journal på Mac](https://support.apple.com/guide/journal/print-and-export-entries-dev883fc2329/mac#devc24a8f09a):

1. Gå til Journal-appen på Macen din.
2. Gå til Fil > Eksporter, og velg deretter Eksporter.

## Importer Apple Journal-data til Obsidian

Du trenger det offisielle [[Importer]]-tillegget for Obsidian, som du kan [installere her](obsidian://show-plugin?id=obsidian-importer).

1. Åpne **[[Innstillinger]]**.
2. Gå til **Brukertillegg** og [installer Importer](obsidian://show-plugin?id=obsidian-importer).
3. Aktiver Importer-tillegget.
4. Åpne Importer i Innstillinger eller via [[Kommandovelger|kommandovelgeren]].
5. Under **Filformat**, velg **Apple Journal (HTML Export)**.
6. I **Filer som skal importeres**, velg mappen med eksporterte data, vanligvis _AppleJournalEntries_, eller individuelle filer fra _Entries_.
7. Gjennomgå og rediger de andre importalternativene.
8. Velg **Importer** for å gjennomgå den genererte malen og forhåndsvise eksempler fra oppføringene dine.
9. Velg **Importer** igjen og vent til importen er fullført.

## Maler

Bruk [[Importer-maler]] for å konfigurere alle detaljer om hvordan Apple Journal-dataene dine importeres.

![[Importer-maler#Variabler]]

Når **Legg til metadata som frontmatter** er aktivert, konverteres metadata fra Apple Journal til [[Egenskaper|egenskaper]]. Avhengig av oppføringen kan disse omfatte `state-of-mind`, `contact`, `location`, `motion-activity`, `third-party-media` og `workout-route`.

Bruk variabelen `properties` for å få tilgang til disse metadataene. Bruk for eksempel `{{properties.location}}` for en plassering eller `{{properties["state-of-mind"]}}` for en sinnstilstand.
