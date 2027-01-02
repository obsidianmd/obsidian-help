---
permalink: import/apple-notes
aliases:
  - Import fra Apple Notes
  - Import af noter/Import fra Apple Notes
cssclasses:
  - soft-embed
---
Obsidian gør det nemt at migrere dine noter fra Apple Notes ved hjælp af [[Importér|Importer-pluginet]]. Dette vil konvertere dine Apple Notes-data til holdbare Markdown-filer, som du kan bruge med Obsidian og mange andre applikationer.

I øjeblikket understøtter Importer kun migrering fra Apple Notes på macOS. Det er endnu ikke tilgængeligt på iOS.

## Importér Apple Notes-data til Obsidian

Du skal bruge det officielle Obsidian [[Importér]]-plugin, som du kan [installere her](obsidian://show-plugin?id=obsidian-importer).

1. Åbn **[[Indstillinger]]**.
2. Gå til **Fællesskabsplugins** og [installér Importer](obsidian://show-plugin?id=obsidian-importer).
3. Aktivér Importer-pluginet.
4. Åbn Importer i Indstillinger eller via [[Fastgjorte kommandoer]].
5. Under **Filformat** vælg **Apple Notes**.
6. Klik **Importér**.
7. Klik **Åbn** på den popup, der vises med titlen `Select the "group.com.apple.notes" folder to allow Obsidian to read Apple Notes data`.
8. Gennemgå den genererede skabelon, og forhåndsvis eksempler fra dine noter.
9. Klik **Importér**, og vent til importen er fuldført.

## Tilpas importerede noter

Før importen begynder, viser Importer en forhåndsvisning baseret på dit valg i Apple Notes. Du kan redigere den genererede skabelon, egenskaberne og notens navn eller vælge en Markdown-skabelon fra din boks. Se [[Importér skabeloner]].

## Understøttet indhold

Obsidian Importer-pluginet understøtter stort set alle Apple Notes-indholdstyper. Dette inkluderer tabeller, billeder, tegninger, scanninger, PDF'er og links introduceret i iOS 17.

> [!Warning]
> Adgangskodebeskyttede noter er krypteret af Apple, så de skal låses op, før de importeres. Eventuelle låste noter vil blive sprunget over.

### Scanninger

Apple gemmer scanninger i en række formater afhængigt af, hvordan de blev oprettet. For at bevare de originale data betyder det, at de eksporteres forskelligt.

* Scanninger oprettet eller vist på ældre versioner af macOS eller iOS vil blive eksporteret som en serie ubeskårede billeder.
* Scanninger oprettet eller vist på nyere versioner af macOS eller iOS vil normalt blive eksporteret som beskårede billeder.
* Scanninger, der er blevet redigeret med funktionerne introduceret i iOS 17, vil normalt blive eksporteret som PDF'er.

## Skabeloner

Brug [[Importér skabeloner|Importer-skabeloner]] til at konfigurere alle aspekter af, hvordan dine Apple Notes-data importeres.

![[Importér skabeloner#Variabler]]

Apple Notes stiller desuden følgende variabel til rådighed.

| Variabel       | Beskrivelse                  |
| -------------- | ---------------------------- |
| `{{isPinned}}` | Om noten er fastgjort.        |
