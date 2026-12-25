---
permalink: import/google-keep
aliases:
  - Import fra Google Keep
  - Import af noter/Import fra Google Keep
cssclasses:
  - soft-embed
---
Obsidian gør det nemt at migrere dine noter fra Google Keep ved hjælp af [[Importér|Importer-pluginnet]]. Dette vil konvertere dine Google Keep-data til holdbare Markdown-filer, som du kan bruge med Obsidian og mange andre applikationer.

## Eksportér dine data fra Google Keep

1. Gå til [Google Takeout](https://takeout.google.com/settings/takeout) og log ind på din Google-konto.
2. Klik på **Fravælg alle** i øverste højre hjørne.
3. Rul ned og vælg **Keep** fra listen.
4. Rul ned til bunden af siden og klik på **Næste trin**.
5. På den næste skærm skal du klikke på knappen **Opret eksport**.
6. Hent `.zip`-filen, når den er tilgængelig.

## Importér dine Google Keep-data til Obsidian

Du skal bruge det officielle Obsidian [[Importér]]-plugin, som du kan [installere her](obsidian://show-plugin?id=obsidian-importer).

1. Åbn **[[Indstillinger]]**.
2. Gå til **Fællesskabsplugins** og [installér Importer](obsidian://show-plugin?id=obsidian-importer).
3. Aktivér Importer-pluginnet.
4. Åbn Importér i Indstillinger eller via [[Fastgjorte kommandoer|kommandopaletten]].
5. Under **Filformat** vælg **Google Keep (.zip).**
6. Vælg placeringen af din `.zip`-fil.
7. Vælg **Importér** for at gennemgå den genererede skabelon og se eksempler fra dine noter.
8. Vælg **Importér** igen, og vent, indtil importen er fuldført.

## Begrænsninger

- Alle tjeklister vil blive importeret som elementer på øverste niveau, fordi Google Keep ikke eksporterer indrykningsinformation.
- Påmindelser og brugertildelinger på noter vil ikke blive importeret, fordi disse funktioner ikke understøttes af Obsidian.


## Skabeloner

Brug [[Importér skabeloner|Importér-skabeloner]] til at konfigurere alle aspekter af, hvordan dine Google Keep-data importeres.

![[Importér skabeloner#Variabler]]

Google Keep stiller desuden variabler til rådighed for den oprindelige tekst, lister, etiketter, vedhæftninger, farver, delingsoplysninger, opgaver, annoteringer og notens tilstand.

| Variabel          | Beskrivelse                                     |
| ----------------- | ----------------------------------------------- |
| `{{isArchived}}`  | Om noten er arkiveret.                          |
| `{{isPinned}}`    | Om noten er fastgjort.                          |
| `{{isTrashed}}`   | Om noten ligger i papirkurven.                  |
| `{{color}}`       | Navnet på farven i Google Keep.                 |
| `{{labels}}`      | Array med etiketposter.                         |
| `{{sharees}}`     | Array med personer, som noten blev delt med.    |
| `{{annotations}}` | Array med poster for linkannoteringer.          |

Den oprindelige titel fra Google Keep er tilgængelig som `{{source.title}}`. Den fælles variabel `{{title}}` indeholder den importerede notes titel.
