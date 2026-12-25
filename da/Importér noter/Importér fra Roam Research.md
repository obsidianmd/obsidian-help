---
permalink: import/roam
aliases:
  - Import fra Roam Research
  - Import af noter/Import fra Roam Research
cssclasses:
  - soft-embed
---
Obsidian gør det nemt at migrere dine noter fra Roam Research ved hjælp af [[Importér|Importer-pluginet]]. Dette vil konvertere dine Roam-data til holdbare Markdown-filer, som du kan bruge med Obsidian og mange andre applikationer.

## Eksportér dine data fra Roam Research

1. I Roam Research, klik på **Flere handlinger** ( `•••` ) i øverste højre hjørne, og vælg derefter **Eksportér alle**.
   
   ![[Roam-exporting.png#interface]]
2. Under **Eksportformat**, vælg "JSON", og vælg derefter **Eksportér alle** for at hente et arkiv med dine noter.

## Importér dine Roam Research-data til Obsidian

Du skal bruge det officielle Obsidian [[Importér]]-plugin, som du kan [installere her](obsidian://show-plugin?id=obsidian-importer).

1. Åbn **[[Indstillinger]]**.
2. Gå til **Fællesskabsplugins** og [installér Importer](obsidian://show-plugin?id=obsidian-importer).
3. Aktivér Importer-pluginet.
4. Åbn Importer i Indstillinger eller via [[Fastgjorte kommandoer|kommandopaletten]].
5. Under **Filformat** vælg **Roam Research (.json).**
6. Vælg placeringen af din `.json`-fil.
7. Under **Outputmappe**, vælg hvor dine filer skal importeres.
8. Hvis du også vil importere vedhæftninger, slå **Hent alle vedhæftninger** til.
9. Vælg **Importér** for at gennemgå den genererede skabelon og forhåndsvise eksempler fra dine sider.
10. Vælg **Importér** igen, og vent, til importen er fuldført.

![[Roam-Importer-importing.png]]

## Skabeloner

Brug [[Importér skabeloner|Importer-skabeloner]] til at konfigurere præcis, hvordan dine Roam Research-data importeres.

![[Importér skabeloner#Variabler]]
