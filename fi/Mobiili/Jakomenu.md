---
permalink: share-sheet
description: Tallenna sisältöä verkkosivuilta ja muista sovelluksista Obsidian-holviisi käyttämällä jakovalikkoa.
---
Obsidianin jakomenu mahdollistaa sisällön tallentamisen verkkosivuilta. Se toimii myös sovellusten kuten YouTuben ja muiden sosiaalisten verkostojen kanssa.

## iOS

> [!note]
> - Natiivi jakomenu on saatavilla iOS- ja iPadOS 18 -versiossa ja uudemmissa.
> - Tässä osiossa kuvatut jakomenun ominaisuudet vaativat Obsidianin version 1.13.0 tai uudemman.

Käytä jakomenua lähettääksesi nopeasti sisältöä toisesta sovelluksesta Obsidianiin:

1. Toisessa sovelluksessa napauta **Jaa**-painiketta.
2. Valitse **Obsidian**.
3. Valitse sijainti.
4. Tarkista tai muokkaa tallennettua sisältöä.
5. Napauta **Tallenna**.

![[ios-share-sheet-extension.png#phone|300]]

### Sijainnit

Sijaintien avulla voit päättää, mihin jaettu sisältö sijoitetaan ennen tallentamista.

Sijainnit voivat tallentaa:

- **Uusi muistiinpano** — Luo uusi muistiinpano holviin tai kansioon.
- **Päivän muistiinpano** — Lisää sisältö tämän päivän muistiinpanon alkuun tai loppuun.
- **Kirjanmerkitty muistiinpano** — Lisää sisältö kirjanmerkityn muistiinpanon alkuun tai loppuun.
- **Muistiinpano** — Valitse olemassa oleva muistiinpano holvistasi.
- **Uusi kirjanmerkki** — Tallenna jaettu URL-osoite Obsidianin kirjanmerkkeihin.

![[ios-share-sheet-locations.png#phone|300]]

### Sijaintien mukauttaminen

Voit luoda sijainteja yleisille työnkuluille, kuten artikkelien tallentaminen saapuneet-kansioon, lainausten lisääminen päivän muistiinpanoon tai linkkien lisääminen kirjanmerkkeihin.

Sijaintien mukauttaminen:

1. Avaa Obsidian iOS:n jakomenusta.
2. Napauta nykyistä sijaintia työkaluriviltä.
3. Napauta **+**-painiketta luodaksesi uuden sijainnin tai valitse olemassa oleva sijainti muokattavaksi.
4. Valitse holvi, toiminto ja valinnaiset asetukset.

`Toiminnot`-tyypistä riippuen voit määrittää asetuksia kuten:

- Kansio
- Pohjatiedosto
- Kirjanmerkkiryhmä
- Lisäys alkuun tai loppuun
- Tallennetaanko jaetuista linkeistä **Koko teksti** vai pelkkä **URL**

![[ios-share-sheet-add-location.png#phone|300]]

### Pohjatiedoston käyttäminen jaettaessa

Voit käyttää pohjatiedostoa jaettaessa sisältöä jakomenusta. Pohjatiedostot mahdollistavat tallennetun verkkosisällön muotoilun tiedoilla kuten sivun otsikko, tekijä, lähdesivusto ja julkaisupäivämäärä.

Sijainnin määrittäminen pohjatiedostolla:

1. Avaa Obsidian iOS:n jakomenusta.
2. Napauta nykyistä sijaintia työkaluriviltä.
3. Napauta **+**-painiketta luodaksesi uuden sijainnin.
4. Anna sijainnille nimi.
5. Valitse holvi.
6. Aseta **Toiminnot**-kohdaksi **Uusi muistiinpano**.
7. Napauta **Valinnainen**-osiossa **Pohjatiedosto**.
8. Valitse muistiinpano holvistasi käytettäväksi pohjatiedostona.
9. Napauta **Tallenna** tallentaaksesi sijainnin.

![[ios-share-sheet-set-template.png#phone|300]]

Kun jaat linkin tätä sijaintia käyttäen, Obsidian soveltaa ensin pohjatiedoston ja lisää sitten jaetun sisällön.

Tuetut pohjatiedoston paikkamerkit:

| Paikkamerkki | Kuvaus |
| --- | --- |
| `{{author}}` | Artikkelin tekijä |
| `{{description}}` | Artikkelin kuvaus tai yhteenveto |
| `{{domain}}` | Verkkosivuston verkkotunnus |
| `{{favicon}}` | Verkkosivuston faviconin URL-osoite |
| `{{image}}` | Artikkelin pääkuvan URL-osoite |
| `{{published}}` | Artikkelin julkaisupäivämäärä oletuspäivämäärämuodossa |
| `{{published: YYYY-MM-DD}}` | Julkaisupäivämäärä mukautetulla päivämäärämuodolla |
| `{{site}}` | Verkkosivuston nimi |
| `{{title}}` | Artikkelin otsikko |
| `{{url}}` | Artikkelin URL-osoite |
| `{{wordCount}}` | Poimitun sisällön sanojen kokonaismäärä |

Voit käyttää myös vakiomuotoisia pohjatiedoston päivämäärä- ja aikapaikkamerkkejä:

| Paikkamerkki | Kuvaus |
| --- | --- |
| `{{date}}` | Nykyinen päivämäärä |
| `{{date: YYYY-MM-DD}}` | Nykyinen päivämäärä mukautetulla muodolla |
| `{{time}}` | Nykyinen aika |
| `{{time: HH:mm}}` | Nykyinen aika mukautetulla muodolla |
