---
permalink: import/roam
cssclasses:
  - soft-embed
---
Obsidian låter dig enkelt migrera dina anteckningar från Roam Research med hjälp av [[Importerare|Importerare-tillägget]]. Detta konverterar dina Roam-data till hållbara Markdown-filer som du kan använda med Obsidian och många andra appar.

## Exportera dina data från Roam Research

1. I Roam Research, klicka på **Fler åtgärder** ( `•••` ) i det övre högra hörnet och välj sedan **Exportera alla**.
   
   ![[Roam-exporting.png#interface]]
2. Under **Exportformat**, välj "JSON" och klicka sedan på **Exportera alla** för att ladda ner ett arkiv med dina anteckningar.

## Importera dina Roam Research-data till Obsidian

Du behöver det officiella Obsidian-tillägget [[Importerare]], som du kan [installera här](obsidian://show-plugin?id=obsidian-importer).

1. Öppna **[[Inställningar]]**.
2. Gå till **Användartillägg** och [installera Importerare](obsidian://show-plugin?id=obsidian-importer).
3. Aktivera Importerare-tillägget.
4. Öppna Importerare i Inställningar eller via [[Kommandopalett|kommandopaletten]].
5. Under **Filformat** välj **Roam Research (.json).**
6. Välj platsen för din `.json`-fil.
7. Under **Utdatamapp**, välj var dina filer ska importeras.
8. Om du också vill importera bilagor, aktivera **Ladda ner alla bilagor**.
9. Klicka på **Importera** för att granska den genererade mallen och förhandsgranska exempel från dina sidor.
10. Klicka på **Importera** igen och vänta tills importen är klar.

![[Roam-Importer-importing.png]]

## Mallar

Använd [[Mallar för Importer|mallar för Importer]] för att helt konfigurera hur dina Roam Research-data importeras.

![[Mallar för Importer#Variabler]]
