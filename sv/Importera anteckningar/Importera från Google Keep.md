---
permalink: import/google-keep
cssclasses:
  - soft-embed
---
Obsidian låter dig enkelt migrera dina anteckningar från Google Keep med hjälp av [[Importerare|Importerare-tillägget]]. Detta konverterar dina Google Keep-data till beständiga Markdown-filer som du kan använda med Obsidian och många andra appar.

## Exportera dina data från Google Keep

1. Gå till [Google Takeout](https://takeout.google.com/settings/takeout) och logga in på ditt Google-konto.
2. Klicka på **Avmarkera alla** i det övre högra hörnet.
3. Rulla ner och välj **Keep** från listan.
4. Rulla ner till botten av sidan och klicka på **Nästa steg**.
5. På nästa skärm klickar du på knappen **Skapa export**.
6. Ladda ner `.zip`-filen när den är tillgänglig.

## Importera dina Google Keep-data till Obsidian

Du behöver det officiella Obsidian-tillägget [[Importerare]], som du kan [installera här](obsidian://show-plugin?id=obsidian-importer).

1. Öppna **[[Inställningar]]**.
2. Gå till **Användartillägg** och [installera Importerare](obsidian://show-plugin?id=obsidian-importer).
3. Aktivera Importerare-tillägget.
4. Öppna Importerare i Inställningar eller via [[Kommandopalett|kommandopaletten]].
5. Under **Filformat** välj **Google Keep (.zip).**
6. Välj platsen för din `.zip`-fil.
7. Välj **Importera** för att granska den genererade mallen och förhandsgranska exempel från dina anteckningar.
8. Välj **Importera** igen och vänta tills importen är klar.

## Begränsningar

- Alla checklistor importeras som toppnivåobjekt eftersom Google Keep inte exporterar information om indrag.
- Påminnelser och användartilldelningar på anteckningar importeras inte eftersom dessa funktioner inte stöds av Obsidian.


## Mallar

Använd [[Mallar för Importer|mallar för Importer]] för att helt konfigurera hur dina Google Keep-data importeras.

![[Mallar för Importer#Variabler]]

Google Keep tillhandahåller dessutom variabler för originaltexten, listor, etiketter, bilagor, färger, delningsuppgifter, uppgifter, annoteringar och anteckningens tillstånd.

| Variabel          | Beskrivning                                            |
| ----------------- | ------------------------------------------------------ |
| `{{isArchived}}`  | Om anteckningen är arkiverad.                          |
| `{{isPinned}}`    | Om anteckningen är fäst.                               |
| `{{isTrashed}}`   | Om anteckningen ligger i papperskorgen.                |
| `{{color}}`       | Namnet på färgen i Google Keep.                        |
| `{{labels}}`      | En array med etikettposter.                            |
| `{{sharees}}`     | En array med personer som anteckningen delades med.    |
| `{{annotations}}` | En array med poster för länkannoteringar.               |

Den ursprungliga titeln i Google Keep är tillgänglig som `{{source.title}}`. Den gemensamma variabeln `{{title}}` innehåller den importerade anteckningens titel.
