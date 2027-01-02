---
permalink: import/apple-journal
cssclasses:
  - soft-embed
---
Obsidian mahdollistaa päiväkirjamerkintöjesi helpon siirtämisen Apple Journalista [[Tuontityökalu|Tuontityökalu-lisäosan]] avulla. Tämä muuntaa päiväkirjasi kestäviksi Markdown-tiedostoiksi, joita voit käyttää Obsidianin ja monien muiden sovellusten kanssa.

## Vie tiedot Apple Journalista

### iPhonella
Noudata ohjeita kohdassa [Merkintöjen tulostaminen ja vieminen iPhonen Journalissa](https://support.apple.com/guide/iphone/print-and-export-entries-iph4cad323fe/ios#iph1edf66806):

1. Avaa Journal-sovellus iPhonessasi.
2. Valitse päiväkirja tai napauta Kaikki merkinnät.
3. Napauta Lisää-painiketta näytön yläreunassa.
4. Napauta Vie ja valitse sitten Vie.
5. Valitse sijainti ja napauta sitten Valittu-painiketta.

### Macilla (Tahoe)
Noudata ohjeita kohdassa [Merkintöjen tulostaminen ja vieminen Macin Journalissa](https://support.apple.com/guide/journal/print-and-export-entries-dev883fc2329/mac#devc24a8f09a):

1. Avaa Journal-sovellus Macillasi.
2. Valitse Arkisto > Vie ja valitse sitten Vie.

## Tuo Apple Journal -tiedot Obsidianiin

Tarvitset virallisen Obsidianin [[Tuontityökalu]]-lisäosan, jonka voit [asentaa täältä](obsidian://show-plugin?id=obsidian-importer).

1. Avaa **[[Asetukset]]**.
2. Siirry kohtaan **Yhteisön lisäosat** ja [asenna Tuontityökalu](obsidian://show-plugin?id=obsidian-importer).
3. Ota Tuontityökalu-lisäosa käyttöön.
4. Avaa Tuontityökalu asetuksista tai [[Komentovalikko|komentovalikon]] kautta.
5. Valitse kohdassa **Tiedostomuoto** vaihtoehto **Apple Journal (HTML Export)**.
6. Valitse kohdassa **Tuotavat tiedostot** viedyn datan sisältävä kansio, yleensä _AppleJournalEntries_, tai yksittäiset tiedostot _Entries_-kansiosta.
7. Tarkista ja muokkaa muita tuontiasetuksia.
8. Valitse **Tuo**, niin voit tarkistaa luodun mallineen ja esikatsella esimerkkejä merkinnöistäsi.
9. Valitse **Tuo** uudelleen ja odota, kunnes tuonti on valmis.

## Mallineet

[[Tuontimallineet|Tuontimallineiden]] avulla voit määrittää tarkasti, miten Apple Journal -tietosi tuodaan.

![[Tuontimallineet#Muuttujat]]

Kun **Lisää metatiedot YAML-otsakkeeseen** on käytössä, Apple Journalin metatiedot muunnetaan [[Määreet|määreiksi]]. Merkinnästä riippuen niihin voivat kuulua `state-of-mind`, `contact`, `location`, `motion-activity`, `third-party-media` ja `workout-route`.

Käytä näitä metatietoja `properties`-muuttujan avulla. Esimerkiksi `{{properties.location}}` antaa sijainnin ja `{{properties["state-of-mind"]}}` mielialan.
