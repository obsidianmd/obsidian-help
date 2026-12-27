---
permalink: import/apple-notes
cssclasses:
  - soft-embed
---
Obsidian mahdollistaa muistiinpanojen siirtämisen helposti Apple Notesista käyttämällä [[Tuontityökalu|Tuontityökalua]]. Tämä muuntaa Apple Notes -tietosi kestäviksi Markdown-tiedostoiksi, joita voit käyttää Obsidianin ja monien muiden sovellusten kanssa.

Tällä hetkellä Tuontityökalu tukee Apple Notesista siirtämistä vain macOS:llä. Se ei ole vielä saatavilla iOS:llä.

## Apple Notes -tietojen tuominen Obsidianiin

Tarvitset virallisen Obsidianin [[Tuontityökalu]]-lisäosan, jonka voit [asentaa täältä](obsidian://show-plugin?id=obsidian-importer).

1. Avaa **[[Asetukset]]**.
2. Siirry kohtaan **Yhteisön lisäosat** ja [asenna Tuontityökalu](obsidian://show-plugin?id=obsidian-importer).
3. Ota Tuontityökalu käyttöön.
4. Avaa Tuontityökalu asetuksista tai [[Komentovalikko|komentovalikosta]].
5. Valitse **Tiedostomuoto**-kohdasta **Apple Notes**.
6. Valitse **Tuo**.
7. Valitse **Avaa** ponnahdusikkunassa, jonka otsikko on `Select the "group.com.apple.notes" folder to allow Obsidian to read Apple Notes data`.
8. Tarkista luotu malline ja esikatsele esimerkkejä muistiinpanoistasi.
9. Valitse **Tuo** ja odota, kunnes tuonti on valmis.

## Tuotujen muistiinpanojen mukauttaminen

Ennen tuonnin aloittamista Tuontityökalu näyttää valitsemiesi Apple Notes -muistiinpanojen pohjalta luodun esikatselun. Voit muokata luotua mallinetta, määreitä ja muistiinpanon nimeä tai valita Markdown-mallineen holvistasi. Katso [[Tuontimallineet]].

## Tuettu sisältö

Obsidianin Tuontityökalu tukee käytännössä kaikkia Apple Notesin sisältötyyppejä. Näihin kuuluvat taulukot, kuvat, piirrokset, skannaukset, PDF-tiedostot sekä iOS 17:ssä esitellyt linkit.

> [!Warning]
> Salasanalla suojatut muistiinpanot ovat Applen salaamia, joten ne on avattava ennen tuontia. Kaikki lukitut muistiinpanot ohitetaan.

### Skannaukset

Apple tallentaa skannaukset useissa eri muodoissa riippuen siitä, miten ne on luotu. Alkuperäisen datan säilyttämiseksi ne viedään eri tavoin.

* Vanhemmilla macOS- tai iOS-versioilla luodut tai katsellut skannaukset viedään sarjana rajaamattomia kuvia.
* Uudemmilla macOS- tai iOS-versioilla luodut tai katsellut skannaukset viedään yleensä rajattuina kuvina.
* Skannaukset, joita on muokattu iOS 17:ssä esitellyillä ominaisuuksilla, viedään yleensä PDF-tiedostoina.

## Mallineet

[[Tuontimallineet|Tuontimallineilla]] voit määrittää tarkasti, miten Apple Notes -tietosi tuodaan.

![[Tuontimallineet#Muuttujat]]

Lisäksi Apple Notes tarjoaa seuraavan muuttujan.

| Muuttuja       | Kuvaus                        |
| -------------- | ----------------------------- |
| `{{isPinned}}` | Onko muistiinpano kiinnitetty. |
