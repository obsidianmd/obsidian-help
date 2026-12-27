---
permalink: import/apple-notes
cssclasses:
  - soft-embed
---
Obsidian låter dig enkelt migrera dina anteckningar från Apple Notes med hjälp av [[Importerare|Importerare-tillägget]]. Detta konverterar dina Apple Notes-data till hållbara Markdown-filer som du kan använda med Obsidian och många andra appar.

För närvarande stöder Importerare bara migrering från Apple Notes på macOS. Det är inte tillgängligt på iOS ännu.

## Importera Apple Notes-data till Obsidian

Du behöver det officiella Obsidian-tillägget [[Importerare]], som du kan [installera här](obsidian://show-plugin?id=obsidian-importer).

1. Öppna **[[Inställningar]]**.
2. Gå till **Användartillägg** och [installera Importerare](obsidian://show-plugin?id=obsidian-importer).
3. Aktivera Importerare-tillägget.
4. Öppna Importerare i Inställningar eller via [[Kommandopalett|kommandopaletten]].
5. Under **Filformat** välj **Apple Notes**.
6. Klicka på **Importera**.
7. Klicka på **Öppna** i popupen som visas med titeln `Select the "group.com.apple.notes" folder to allow Obsidian to read Apple Notes data`.
8. Granska den genererade mallen och förhandsgranska exempel från dina anteckningar.
9. Klicka på **Importera** och vänta tills importen är klar.

## Anpassa importerade anteckningar

Innan importen börjar visar Importerare en förhandsgranskning som genereras från ditt urval i Apple Notes. Du kan redigera den genererade mallen, egenskaperna och anteckningens namn, eller välja en Markdown-mall från ditt valv. Se [[Mallar för Importer]].

## Innehåll som stöds

Obsidians Importerare-tillägg stöder i princip alla innehållstyper i Apple Notes. Detta inkluderar tabeller, bilder, teckningar, skanningar, PDF:er och länkar som introducerades i iOS 17.

> [!Warning]
> Lösenordsskyddade anteckningar krypteras av Apple och måste därför låsas upp innan de importeras. Låsta anteckningar kommer att hoppas över.

### Skanningar

Apple lagrar skanningar i olika format beroende på hur de skapades. För att bevara originaldata innebär detta att de exporteras på olika sätt.

* Skanningar som skapats eller visats på äldre versioner av macOS eller iOS exporteras som en serie obeskurna bilder.
* Skanningar som skapats eller visats på nyare versioner av macOS eller iOS exporteras vanligtvis som beskurna bilder.
* Skanningar som har redigerats med funktionerna som introducerades i iOS 17 exporteras vanligtvis som PDF:er.

## Mallar

Använd [[Mallar för Importer]] för att konfigurera exakt hur dina Apple Notes-data importeras.

![[Mallar för Importer#Variabler]]

Apple Notes tillhandahåller dessutom följande variabel.

| Variabel       | Beskrivning                   |
| -------------- | ----------------------------- |
| `{{isPinned}}` | Om anteckningen är fäst.      |
