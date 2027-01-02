---
permalink: import/html
aliases:
  - Import af HTML filer
  - Import af noter/Import af HTML filer
cssclasses:
  - soft-embed
---
Obsidian giver dig mulighed for nemt at importere individuelle HTML-filer og hele mapper med HTML-filer ved hjælp af det officielle [[Importér|Importer-plugin]]. Dette er nyttigt, hvis du vil gemme hele hjemmesider i [[Obsidian Flavored Markdown|Markdown]]-format, eller hvis du vil importere data fra et værktøj, der eksporterer til HTML.

Hvis du importerer noter fra en specifik applikation, vil du måske først gennemgå listen over applikationer understøttet af [[Importér|Importer-plugin]] for at kontrollere, om der er en specifik konvertering, der bedre kan bevare de data, du migrerer.

## Importér HTML-data til Obsidian

Du skal bruge det officielle Obsidian [[Importér]]-plugin, som du kan [installere her](obsidian://show-plugin?id=obsidian-importer).

1. Åbn **[[Indstillinger]]**.
2. Gå til **Fællesskabsplugins** og [installér Importer](obsidian://show-plugin?id=obsidian-importer).
3. Aktivér Importer-pluginnet.
4. Åbn Importer i Indstillinger eller ved hjælp af [[Fastgjorte kommandoer|kommandopaletten]].
5. Under **Filformat** vælg **HTML (.html).**
6. Vælg placeringen af dine HTML-filer eller mapper.
7. Vælg **Importér** for at gennemgå den genererede skabelon og forhåndsvise eksempler fra dine filer.
8. Vælg **Importér** igen og vent, til importen er fuldført.

### Importér indstillinger

- **Grænse for vedhæftningsstørrelse**: Spring over import af vedhæftninger, der er større end den angivne størrelse.
- **Minimum billedstørrelse**: Spring over import af billeder, der er mindre end den angivne størrelse i en af dimensionerne. Kan bruges til at springe ikoner og logoer over.

## Skabeloner

Brug [[Importér skabeloner|Importer-skabeloner]] til at konfigurere fuldt ud, hvordan dine data importeres.

![[Importér skabeloner#Variables]]

Derudover tilbyder HTML-import mange af de samme variabler som [[Introduktion til Obsidian Web Clipper|Web Clipper]]:

| Variabel | Beskrivelse |
| --- | --- |
| `{{author}}` | Forfatter af siden. |
| `{{contentHtml}}` | Udtrukket sideindhold i HTML-format. |
| `{{description}}` | Sidebeskrivelse eller uddrag. |
| `{{domain}}` | Sidens domæne. |
| `{{favicon}}` | Favicon-URL. |
| `{{fullHtml}}` | Ubehandlet HTML for hele siden. |
| `{{image}}` | URL til billede til social deling. |
| `{{language}}` | Sidens sprog. |
| `{{published}}` | Udgivelsesdato, som kan formateres med `date`-filteret. |
| `{{site}}` | Sidenavn eller udgiver. |
| `{{url}}` | Kilde-URL fundet i det importerede dokument, når tilgængelig. |
| `{{words}}` | Ordantal. |
