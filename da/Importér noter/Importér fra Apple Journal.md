---
permalink: import/apple-journal
cssclasses:
  - soft-embed
---
Obsidian gør det nemt at migrere dine dagbogsindlæg fra Apple Journal ved hjælp af [[Importér|Importer-plugin'et]]. Dette konverterer dine dagbøger til holdbare Markdown-filer, som du kan bruge med Obsidian og mange andre applikationer.

## Eksportér dine data fra Apple Journal

### På iPhone
Følg instruktionerne for [Udskriv og eksportér indlæg i Journal på iPhone](https://support.apple.com/guide/iphone/print-and-export-entries-iph4cad323fe/ios#iph1edf66806):

1. Gå til Journal-applikationen på din iPhone.
2. Vælg en dagbog, eller tryk på Alle indlæg.
3. Tryk på Mere-knappen øverst på skærmen.
4. Tryk på Eksportér, og vælg derefter Eksportér.
5. Vælg en placering, og tryk derefter på knappen Valgt.

### På Mac (Tahoe)
Følg instruktionerne for [Udskriv og eksportér indlæg i Journal på Mac](https://support.apple.com/guide/journal/print-and-export-entries-dev883fc2329/mac#devc24a8f09a):

1. Gå til Journal-applikationen på din Mac.
2. Gå til Arkiv > Eksportér, og vælg derefter Eksportér.

## Importér Apple Journal-data til Obsidian

Du skal bruge det officielle Obsidian [[Importér]]-plugin, som du kan [installere her](obsidian://show-plugin?id=obsidian-importer).

1. Åbn **[[Indstillinger]]**.
2. Gå til **Fællesskabsplugins** og [installér Importer](obsidian://show-plugin?id=obsidian-importer).
3. Aktivér Importer-plugin'et.
4. Åbn Importer i Indstillinger eller via [[Fastgjorte kommandoer|kommandopaletten]].
5. Under **Filformat**, vælg **Apple Journal (HTML Export)**.
6. Under **Filer til import**, vælg mappen med eksporterede data, normalt _AppleJournalEntries_, eller individuelle filer fra _Entries_.
7. Gennemgå og rediger de øvrige importindstillinger.
8. Vælg **Importér** for at gennemgå den genererede skabelon og forhåndsvise eksempler fra dine indlæg.
9. Vælg **Importér** igen, og vent, til importen er fuldført.

## Skabeloner

Brug [[Importér skabeloner|importskabeloner]] til at konfigurere præcis, hvordan dine Apple Journal-data importeres.

![[Importér skabeloner#Variabler]]

Når **Tilføj metadata som frontmatter** er aktiveret, konverteres metadata fra Apple Journal til [[Redigering og formatering/Egenskaber|egenskaber]]. Afhængigt af indlægget kan de omfatte `state-of-mind`, `contact`, `location`, `motion-activity`, `third-party-media` og `workout-route`.

Brug variablen `properties` til at tilgå disse metadata. Brug for eksempel `{{properties.location}}` til en placering eller `{{properties["state-of-mind"]}}` til en sindstilstand.
