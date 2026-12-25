---
permalink: import/bear
cssclasses:
  - soft-embed
---
Obsidian lar deg enkelt migrere notatene dine fra Bear ved hjelp av [[Importer|Importer-tillegget]]. Dette vil konvertere Bear-dataene dine til holdbare Markdown-filer som du kan bruke med Obsidian og mange andre apper.

## Eksporter dataene dine fra Bear

Obsidian kan bruke Bears sikkerhetskopieringsformater `.bear2bk` eller `ApplicationData.zip`.

### iOS

1. Åpne Bear.
2. Gå til **Innstillinger** → **Avansert** → **Del appdata**.
3. Velg en plassering for sikkerhetskopifilen.
4. Du skal nå ha én `ApplicationData.zip`-fil som inneholder alle notatene dine.

### macOS

1. Åpne Bear.
2. Gå til **Fil** → **Sikkerhetskopier notater**.
3. Velg en plassering for sikkerhetskopifilen.
4. Klikk **Eksporter notater**.
5. Du skal nå ha én `.bear2bk`-fil som inneholder alle notatene dine.

## Importer Bear-dataene dine til Obsidian

Du trenger det offisielle Obsidian-tillegget [[Importer]], som du kan [installere her](obsidian://show-plugin?id=obsidian-importer).

1. Åpne **[[Innstillinger]]**.
2. Gå til **Brukertillegg** og [installer Importer](obsidian://show-plugin?id=obsidian-importer).
3. Aktiver Importer-tillegget.
4. Åpne Importer i Innstillinger eller ved hjelp av [[Kommandovelger|kommandovelgeren]].
5. Under **Filformat** velger du **Bear (.bear2bk, .zip)**.
6. Velg plasseringen til Bear-sikkerhetskopifilen din.
7. Velg **Importer** for å se gjennom den genererte malen og forhåndsvise eksempler fra notatene dine.
8. Velg **Importer** igjen og vent til importen er fullført.

## Maler

Bruk [[Importer-maler|Importer-maler]] for å konfigurere i detalj hvordan Bear-dataene dine importeres.

![[Importer-maler#Variabler]]
