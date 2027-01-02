---
permalink: import/apple-notes
cssclasses:
  - soft-embed
---
Obsidian lar deg enkelt migrere notatene dine fra Apple Notes ved hjelp av [[Importer|Importer-tillegget]]. Dette konverterer Apple Notes-dataene dine til varige Markdown-filer som du kan bruke med Obsidian og mange andre apper.

For øyeblikket støtter Importer kun migrering fra Apple Notes på macOS. Det er ikke tilgjengelig på iOS ennå.

## Importer Apple Notes-data til Obsidian

Du trenger det offisielle Obsidian [[Importer]]-tillegget, som du kan [installere her](obsidian://show-plugin?id=obsidian-importer).

1. Åpne **[[Innstillinger]]**.
2. Gå til **Brukertillegg** og [installer Importer](obsidian://show-plugin?id=obsidian-importer).
3. Aktiver Importer-tillegget.
4. Åpne Importer i Innstillinger eller via [[Kommandovelger|kommandovelgeren]].
5. Under **Filformat** velg **Apple Notes**.
6. Velg **Importer**.
7. Velg **Åpne** på popup-vinduet som vises med tittelen `Select the "group.com.apple.notes" folder to allow Obsidian to read Apple Notes data`.
8. Gå gjennom malen som er generert, og forhåndsvis eksempler fra notatene dine.
9. Velg **Importer** og vent til importen er fullført.

## Tilpass importerte notater

Før importen starter, viser Importer en forhåndsvisning basert på utvalget ditt i Apple Notes. Du kan redigere malen som er generert, egenskapene og notatnavnet, eller velge en Markdown-mal fra hvelvet ditt. Se [[Importer-maler]].

## Støttet innhold

Obsidian Importer-tillegget støtter så godt som alle innholdstyper i Apple Notes. Dette inkluderer tabeller, bilder, tegninger, skanninger, PDF-er og lenker introdusert i iOS 17.

> [!Warning]
> Passordbeskyttede notater er kryptert av Apple, og må derfor låses opp før du importerer dem. Eventuelle låste notater vil bli hoppet over.

### Skanninger

Apple lagrer skanninger i en rekke formater avhengig av hvordan de ble opprettet. For å bevare de originale dataene betyr dette at de vil bli eksportert på forskjellige måter.

* Skanninger opprettet eller vist på eldre versjoner av macOS eller iOS vil bli eksportert som en serie ubeskårede bilder.
* Skanninger opprettet eller vist på nyere versjoner av macOS eller iOS vil vanligvis bli eksportert som beskårede bilder.
* Skanninger som har blitt redigert med funksjonene introdusert i iOS 17 vil vanligvis bli eksportert som PDF-er.

## Maler

Bruk [[Importer-maler|Importer-maler]] for å konfigurere nøyaktig hvordan Apple Notes-dataene dine importeres.

![[Importer-maler#Variabler]]

Apple Notes har i tillegg følgende variabel.

| Variabel       | Beskrivelse               |
| -------------- | ------------------------- |
| `{{isPinned}}` | Om notatet er festet.     |
