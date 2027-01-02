---
permalink: import/bear
aliases:
  - Import fra Bear
  - Import af noter/Import fra Bear
cssclasses:
  - soft-embed
---
Obsidian gør det nemt at migrere dine noter fra Bear ved hjælp af [[Importér|Importer-pluginet]]. Dette vil konvertere dine Bear-data til holdbare Markdown-filer, som du kan bruge med Obsidian og mange andre applikationer.

## Eksportér dine data fra Bear

Obsidian kan bruge Bears backupformater `.bear2bk` eller `ApplicationData.zip`.

### iOS

1. Åbn Bear.
2. Gå til **Indstillinger** → **Avanceret** → **Del appdata**.
3. Vælg en placering til din backupfil.
4. Du skulle nu have én `ApplicationData.zip`-fil, der indeholder alle dine noter.

### macOS

1. Åbn Bear.
2. Gå til **Fil** → **Sikkerhedskopiér noter**.
3. Vælg en placering til din backupfil.
4. Klik på **Eksportér noter**.
5. Du skulle nu have én `.bear2bk`-fil, der indeholder alle dine noter.

## Importér dine Bear-data til Obsidian

Du skal bruge det officielle Obsidian [[Importér]]-plugin, som du kan [installere her](obsidian://show-plugin?id=obsidian-importer).

1. Åbn **[[Indstillinger]]**.
2. Gå til **Fællesskabsplugins** og [installér Importer](obsidian://show-plugin?id=obsidian-importer).
3. Aktivér Importer-pluginet.
4. Åbn Importer i Indstillinger eller via [[Fastgjorte kommandoer|kommandopaletten]].
5. Under **Filformat** vælg **Bear (.bear2bk, .zip)**.
6. Vælg placeringen af din Bear-backupfil.
7. Markér **Importér** for at gennemgå den genererede skabelon og forhåndsvise eksempler fra dine noter.
8. Markér **Importér** igen, og vent, indtil importen er fuldført.

## Skabeloner

Brug [[Importér skabeloner|Importer-skabeloner]] til at konfigurere præcis, hvordan dine Bear-data importeres.

![[Importér skabeloner#Variabler]]
