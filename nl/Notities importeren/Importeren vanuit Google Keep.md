---
permalink: import/google-keep
cssclasses:
  - soft-embed
---
Met Obsidian kun je eenvoudig je notities migreren vanuit Google Keep met behulp van de [[Importeren|Importer-plug-in]]. Hiermee worden je Google Keep-gegevens omgezet naar duurzame Markdown-bestanden die je kunt gebruiken met Obsidian en vele andere apps.

## Exporteer je gegevens vanuit Google Keep

1. Ga naar [Google Takeout](https://takeout.google.com/settings/takeout) en log in op je Google-account.
2. Klik op **Alles deselecteren** in de rechterbovenhoek.
3. Scroll naar beneden en selecteer **Bewaren** uit de lijst.
4. Scroll naar de onderkant van de pagina en klik op **Volgende stap**.
5. Klik op het volgende scherm op de knop **Export aanmaken**.
6. Download het `.zip`-bestand zodra het beschikbaar is.

## Importeer je Google Keep-gegevens in Obsidian

Je hebt de officiële Obsidian [[Importeren]]-plug-in nodig, die je [hier kunt installeren](obsidian://show-plugin?id=obsidian-importer).

1. Open **[[Instellingen]]**.
2. Ga naar **Communityplug-ins** en [installeer Importer](obsidian://show-plugin?id=obsidian-importer).
3. Activeer de Importer-plug-in.
4. Open Importer in Instellingen of via het [[Opdrachtenpaneel]].
5. Kies onder **Bestandsformaat** de optie **Google Keep (.zip).**
6. Selecteer de locatie van je `.zip`-bestand.
7. Klik op **Importeren** om het gegenereerde sjabloon te bekijken en voorbeelden uit je notities te zien.
8. Klik opnieuw op **Importeren** en wacht tot het importeren is voltooid.

## Beperkingen

- Alle checklists worden geïmporteerd als items op het hoogste niveau, omdat Google Keep geen inspringinformatie exporteert.
- Herinneringen en gebruikerstoewijzingen bij notities worden niet geïmporteerd, omdat deze functies niet worden ondersteund door Obsidian.

## Sjablonen

Gebruik [[Importeur-sjablonen]] om volledig te configureren hoe je Google Keep-gegevens worden geïmporteerd.

![[Importeur-sjablonen#Variabelen]]

Daarnaast biedt Google Keep variabelen voor de oorspronkelijke tekst, lijsten, labels, bijlagen, kleuren, gegevens over delen, taken, annotaties en de status van de notitie.

| Variabele         | Beschrijving                                      |
| ----------------- | ------------------------------------------------- |
| `{{isArchived}}`  | Of de notitie is gearchiveerd.                     |
| `{{isPinned}}`    | Of de notitie is vastgemaakt.                      |
| `{{isTrashed}}`   | Of de notitie in de prullenbak staat.              |
| `{{color}}`       | Kleurnaam in Google Keep.                         |
| `{{labels}}`      | Array met labelrecords.                           |
| `{{sharees}}`     | Array met personen met wie de notitie is gedeeld. |
| `{{annotations}}` | Array met records van linkannotaties.             |

De oorspronkelijke titel in Google Keep is beschikbaar als `{{source.title}}`. De gedeelde variabele `{{title}}` bevat de titel van de geïmporteerde notitie.
