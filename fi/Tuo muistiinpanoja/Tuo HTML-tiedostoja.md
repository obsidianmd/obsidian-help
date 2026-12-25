---
permalink: import/html
cssclasses:
  - soft-embed
---
Obsidian mahdollistaa yksittäisten HTML-tiedostojen ja kokonaisia HTML-tiedostoja sisältävien kansioiden tuomisen helposti virallisen [[Tuontityökalu|Tuontityökalu-lisäosan]] avulla. Tämä on hyödyllistä, jos haluat tallentaa kokonaisia verkkosivustoja [[Obsidian Flavored Markdown|Markdown]]-muotoon tai jos haluat tuoda tietoja työkalusta, joka vie HTML-muotoon.

Jos tuot muistiinpanoja tietystä sovelluksesta, voit ensin tarkistaa [[Tuontityökalu|Tuontityökalu-lisäosan]] tukemien sovellusten luettelosta, onko sovellukselle oma muunnin, joka säilyttää siirrettävät tiedot paremmin.

## Tuo HTML-tietoja Obsidianiin

Tarvitset virallisen Obsidianin [[Tuontityökalu]]-lisäosan, jonka voit [asentaa täältä](obsidian://show-plugin?id=obsidian-importer).

1. Avaa **[[Asetukset]]**.
2. Siirry kohtaan **Yhteisön lisäosat** ja [asenna Tuontityökalu](obsidian://show-plugin?id=obsidian-importer).
3. Ota Tuontityökalu-lisäosa käyttöön.
4. Avaa Tuontityökalu asetuksista tai [[Komentovalikko|komentovalikon]] kautta.
5. Valitse kohdasta **Tiedostomuoto** vaihtoehto **HTML (.html).**
6. Valitse HTML-tiedostojesi tai -kansioidesi sijainti.
7. Valitse **Tuo**, niin voit tarkistaa luodun mallineen ja esikatsella esimerkkejä tiedostoistasi.
8. Valitse uudelleen **Tuo** ja odota, kunnes tuonti on valmis.

### Tuontiasetukset

- **Liitteiden kokorajoitus**: Ohita liitteet, jotka ovat suurempia kuin määritetty koko.
- **Kuvien vähimmäiskoko**: Ohita kuvat, joiden leveys tai korkeus on pienempi kuin määritetty koko. Tätä voi käyttää kuvakkeiden ja logojen ohittamiseen.

## Mallineet

[[Tuontimallineet|Tuontimallineilla]] voit määrittää tarkasti, miten tietosi tuodaan.

![[Tuontimallineet#Muuttujat]]

Lisäksi HTML-tuonnissa on käytettävissä monia samoja muuttujia kuin [[Johdanto Obsidian Web Clipperiin|Obsidian Web Clipperissä]]:

| Muuttuja | Kuvaus |
| --- | --- |
| `{{author}}` | Sivun tekijä. |
| `{{contentHtml}}` | Sivulta poimittu sisältö HTML-muodossa. |
| `{{description}}` | Sivun kuvaus tai ote. |
| `{{domain}}` | Sivun verkkotunnus. |
| `{{favicon}}` | Sivustokuvakkeen URL-osoite. |
| `{{fullHtml}}` | Koko sivun käsittelemätön HTML. |
| `{{image}}` | Sosiaalisessa mediassa jaettaessa käytettävän kuvan URL-osoite. |
| `{{language}}` | Sivun kieli. |
| `{{published}}` | Julkaisupäivä, jonka voi muotoilla `date`-suodattimella. |
| `{{site}}` | Sivuston nimi tai julkaisija. |
| `{{url}}` | Tuodusta asiakirjasta löytyvä lähteen URL-osoite, jos se on saatavilla. |
| `{{words}}` | Sanamäärä. |
