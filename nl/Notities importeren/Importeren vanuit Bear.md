---
permalink: import/bear
cssclasses:
  - soft-embed
---
Met Obsidian kun je eenvoudig je notities migreren vanuit Bear met behulp van de [[Importeren|Importer-plug-in]]. Hiermee worden je Bear-gegevens geconverteerd naar duurzame Markdown-bestanden, die je kunt gebruiken met Obsidian en veel andere apps.

## Je gegevens exporteren vanuit Bear

Obsidian kan de back-upnotaties `.bear2bk` en `ApplicationData.zip` van Bear gebruiken.

### iOS

1. Open Bear.
2. Ga naar **Instellingen** → **Geavanceerd** → **Applicatiegegevens delen**.
3. Kies een locatie voor je back-upbestand.
4. Je zou nu één `ApplicationData.zip`-bestand moeten hebben dat al je notities bevat.

### macOS

1. Open Bear.
2. Ga naar **Bestand** → **Maak back-up van notities**.
3. Kies een locatie voor je back-upbestand.
4. Klik op **Exporteer notities**.
5. Je zou nu één `.bear2bk`-bestand moeten hebben dat al je notities bevat.

## Je Bear-gegevens importeren in Obsidian

Je hebt de officiële Obsidian [[Importeren]]-plug-in nodig, die je [hier kunt installeren](obsidian://show-plugin?id=obsidian-importer).

1. Open **[[Instellingen]]**.
2. Ga naar **Communityplug-ins** en [installeer Importer](obsidian://show-plugin?id=obsidian-importer).
3. Schakel de Importer-plug-in in.
4. Open Importer in Instellingen of via het [[Opdrachtenpaneel]].
5. Kies onder **Bestandsopmaak** de optie **Bear (.bear2bk, .zip)**.
6. Selecteer de locatie van je Bear-back-upbestand.
7. Selecteer **Importeren** om het gegenereerde sjabloon te bekijken en voorbeelden uit je notities te zien.
8. Selecteer opnieuw **Importeren** en wacht tot het importeren is voltooid.

## Sjablonen

Gebruik [[Importeur-sjablonen]] om volledig in te stellen hoe je Bear-gegevens worden geïmporteerd.

![[Importeur-sjablonen#Variabelen]]
