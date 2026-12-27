---
permalink: import/google-keep
cssclasses:
  - soft-embed
---
Obsidian lar deg enkelt migrere notatene dine fra Google Keep ved hjelp av [[Importer|Importer-tillegget]]. Dette vil konvertere Google Keep-dataene dine til holdbare Markdown-filer som du kan bruke med Obsidian og mange andre apper.

## Eksporter dataene dine fra Google Keep

1. Gå til [Google Takeout](https://takeout.google.com/settings/takeout) og logg inn på Google-kontoen din.
2. Klikk **Opphev valg av alle** øverst i høyre hjørne.
3. Rull ned og velg **Keep** fra listen.
4. Rull ned til bunnen av siden og klikk **Neste trinn**.
5. På neste skjerm klikker du på **Opprett eksport**-knappen.
6. Last ned `.zip`-filen når den er tilgjengelig.

## Importer Google Keep-dataene dine til Obsidian

Du trenger det offisielle [[Importer]]-tillegget for Obsidian, som du kan [installere her](obsidian://show-plugin?id=obsidian-importer).

1. Åpne **[[Innstillinger]]**.
2. Gå til **Brukertillegg** og [installer Importer](obsidian://show-plugin?id=obsidian-importer).
3. Aktiver Importer-tillegget.
4. Åpne Importer i Innstillinger eller via [[Kommandovelger]].
5. Under **Filformat** velger du **Google Keep (.zip).**
6. Velg plasseringen til `.zip`-filen din.
7. Velg **Importer** for å se gjennom den genererte malen og forhåndsvise eksempler fra notatene dine.
8. Velg **Importer** på nytt og vent til importen er fullført.

## Begrensninger

- Alle sjekklister vil importeres som toppnivåelementer fordi Google Keep ikke eksporterer innrykksinformasjon.
- Påminnelser og brukertilordninger på notater vil ikke bli importert fordi disse funksjonene ikke støttes av Obsidian.

## Maler

Bruk [[Importer-maler]] for å konfigurere hvordan Google Keep-dataene dine importeres.

![[Importer-maler#Variabler]]

Google Keep har også variabler for den opprinnelige teksten, lister, etiketter, vedlegg, farger, delingsdata, oppgaver, merknader og notatets tilstand.

| Variabel          | Beskrivelse                                    |
| ----------------- | ---------------------------------------------- |
| `{{isArchived}}`  | Om notatet er arkivert.                        |
| `{{isPinned}}`    | Om notatet er festet.                          |
| `{{isTrashed}}`   | Om notatet ligger i papirkurven.               |
| `{{color}}`       | Navnet på fargen i Google Keep.                |
| `{{labels}}`      | En liste over etikettoppføringer.              |
| `{{sharees}}`     | En liste over personer notatet ble delt med.  |
| `{{annotations}}` | En liste over oppføringer for lenkemerknader.  |

Den opprinnelige tittelen fra Google Keep er tilgjengelig som `{{source.title}}`. Den felles variabelen `{{title}}` inneholder tittelen på det importerte notatet.
