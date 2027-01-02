---
permalink: import/roam
cssclasses:
  - soft-embed
---
Obsidian lar deg enkelt migrere notatene dine fra Roam Research ved hjelp av [[Importer|Importer-tillegget]]. Dette vil konvertere Roam-dataene dine til holdbare Markdown-filer som du kan bruke med Obsidian og mange andre apper.

## Eksporter dataene dine fra Roam Research

1. I Roam Research, klikk på **Flere handlinger** ( `•••` ) i øvre høyre hjørne, og velg deretter **Eksporter alle**.
   
   ![[Roam-exporting.png#interface]]
2. Under **Eksportformat**, velg "JSON", og velg deretter **Eksporter alle** for å laste ned et arkiv med notatene dine.

## Importer Roam Research-dataene dine til Obsidian

Du trenger det offisielle Obsidian-tillegget [[Importer]], som du kan [installere her](obsidian://show-plugin?id=obsidian-importer).

1. Åpne **[[Innstillinger]]**.
2. Gå til **Brukertillegg** og [installer Importer](obsidian://show-plugin?id=obsidian-importer).
3. Aktiver Importer-tillegget.
4. Åpne Importer i Innstillinger eller ved hjelp av [[Kommandovelger|kommandovelgeren]].
5. Under **Filformat** velg **Roam Research (.json).**
6. Velg plasseringen til `.json`-filen din.
7. Under **Utdatamappe**, velg hvor filene dine skal importeres.
8. Hvis du også vil importere vedlegg, slå på **Last ned alle vedlegg**.
9. Velg **Importer** for å se gjennom den genererte malen og forhåndsvise eksempler fra sidene dine.
10. Velg **Importer** igjen og vent til importen er fullført.

![[Roam-Importer-importing.png]]

## Maler

Bruk [[Importer-maler|Importer-maler]] for å konfigurere nøyaktig hvordan Roam Research-dataene dine importeres.

![[Importer-maler#Variabler]]
