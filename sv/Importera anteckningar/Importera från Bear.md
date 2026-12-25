---
permalink: import/bear
cssclasses:
  - soft-embed
---
Obsidian låter dig enkelt migrera dina anteckningar från Bear med hjälp av [[Importerare|Importerare-tillägget]]. Detta konverterar dina Bear-data till hållbara Markdown-filer som du kan använda med Obsidian och många andra appar.

## Exportera dina data från Bear

Obsidian kan använda Bears säkerhetskopieringsformat `.bear2bk` eller `ApplicationData.zip`.

### iOS

1. Öppna Bear.
2. Gå till **Inställningar** → **Avancerat** → **Dela programdata**.
3. Välj en plats för din säkerhetskopia.
4. Du bör nu ha en `ApplicationData.zip`-fil som innehåller alla dina anteckningar.

### macOS

1. Öppna Bear.
2. Gå till **Fil** → **Säkerhetskopiera anteckningar**.
3. Välj en plats för din säkerhetskopia.
4. Klicka på **Exportera anteckningar**.
5. Du bör nu ha en `.bear2bk`-fil som innehåller alla dina anteckningar.

## Importera dina Bear-data till Obsidian

Du behöver det officiella Obsidian-tillägget [[Importerare]], som du kan [installera här](obsidian://show-plugin?id=obsidian-importer).

1. Öppna **[[Inställningar]]**.
2. Gå till **Användartillägg** och [installera Importerare](obsidian://show-plugin?id=obsidian-importer).
3. Aktivera Importerare-tillägget.
4. Öppna Importerare i Inställningar eller via [[Kommandopalett|kommandopaletten]].
5. Under **Filformat** välj **Bear (.bear2bk, .zip)**.
6. Välj platsen för din Bear-säkerhetskopia.
7. Välj **Importera** för att granska den genererade mallen och förhandsgranska exempel från dina anteckningar.
8. Välj **Importera** igen och vänta tills importen är klar.

## Mallar

Använd [[Mallar för Importer]] för att helt konfigurera hur dina Bear-data importeras.

![[Mallar för Importer#Variabler]]
