---
permalink: import/evernote
cssclasses:
  - soft-embed
---
Met Obsidian kun je eenvoudig je notities migreren vanuit Evernote met behulp van de [[Importeren|plug-in Importeren]]. Dit converteert je Evernote-gegevens naar duurzame Markdown-bestanden die je kunt gebruiken met Obsidian en veel andere apps.

## Je gegevens exporteren vanuit Evernote

Obsidian gebruikt het Evernote-exportformaat `.enex`-bestanden.

Je kunt de instructies van Evernote voor het exporteren van je gegevens vinden [op de website van Evernote](https://help.evernote.com/hc/en-us/articles/209005557-Export-notes-and-notebooks-as-ENEX-or-HTML). Met deze methode kun je volledige notitieboeken exporteren in de desktopclient.

1. Ga naar het scherm Notitieboeken.
2. Klik op **Meer acties** ( `•••` ) en kies **Notitieboek exporteren...**
3. Selecteer **ENEX** als bestandsformaat.
3. Kies een locatie voor je geëxporteerde `.enex`-bestand.

## Je Evernote-gegevens importeren in Obsidian

Je hebt de officiële Obsidian [[Importeren]]-plug-in nodig, die je [hier kunt installeren](obsidian://show-plugin?id=obsidian-importer).

1. Open **[[Instellingen]]**.
2. Ga naar **Communityplug-ins** en [installeer de plug-in Importeren](obsidian://show-plugin?id=obsidian-importer).
3. Activeer de plug-in Importeren.
4. Open de plug-in Importeren via Instellingen of het [[Opdrachtenpaneel]].
5. Kies onder **Bestandsformaat** de optie **Evernote (.enex)**.
6. Selecteer de locatie van je Evernote-back-upbestand.
7. Selecteer **Importeren** om het gegenereerde sjabloon te controleren en voorbeelden uit je notities te bekijken.
8. Selecteer opnieuw **Importeren** en wacht tot het importeren is voltooid.

## Importopties

### Labelhiërarchie behouden

De Evernote-export behoudt de labelhiërarchie niet. Om je labelhiërarchie te behouden, kun je niveaus samenvoegen tot één label met "/" als scheidingsteken. Stel bijvoorbeeld dat je de volgende labelstructuur hebt:

```
ParentTag
    ChildTag
```

Zo behoud je de relatie tussen labels in Obsidian:

1. Klik met de rechtermuisknop op de ChildTag.
2. Selecteer "Naam wijzigen."
3. Hernoem het naar `ParentTag/ChildTag`.

### Notitieboekstapels verwerken

Aangezien je maar één notitieboek per keer kunt exporteren, bevat het standaardexportbestand geen informatie over notitieboekstapels. De plug-in Importeren kan echter patronen in de enex-bestandsnaam herkennen om notitieboekstapels opnieuw als mappen aan te maken.

Stel dat je een notitieboek hebt met de naam ```NotitieboekA``` in een stapel genaamd ```Stapel1```, dan kun je een notitieboekstapel opnieuw aanmaken door het enex-bestand te hernoemen naar ```Stapel1@@@NotitieboekA```.

Dit resulteert erin dat de geconverteerde notities worden gegenereerd in de map Stapel1/NotitieboekA.

## Sjablonen

Gebruik [[Importeur-sjablonen]] om volledig te configureren hoe je Evernote-gegevens worden geïmporteerd.

![[Importeur-sjablonen#Variabelen]]
