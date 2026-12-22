---
permalink: android
aliases:
  - Obsidian Androidille
---
Obsidianin Android-mobiilisovellus tuo tehokkaat muistiinpano-ominaisuudet Android-laitteellesi. Voit ladata sen [Google Playsta](https://play.google.com/store/apps/details?id=md.obsidian) tai [APK-tiedostona](https://obsidian.md/download).
Se tukee Android-versioita 6.0 ja uudempia.

Tämä sivu käsittelee Android-kohtaisia ominaisuuksia, kuten widgetit, Pika-asetusten ruudut ja pikakuvakkeet.

## Synkronointi

Muistiinpanojesi synkronoimiseksi Obsidianin kanssa Androidilla, katso [[Synkronoi muistiinpanosi laitteiden välillä]].

## Holvin sijainti

Kun käynnistät Obsidianin Androidilla, sinua pyydetään valitsemaan, mihin holvisi tiedot tallennetaan. Voit valita **laitetallennustilan** (suositeltu) tai **sovellustallennustilan**.

### Laitetallennustila

**Laitetallennustila**-vaihtoehdossa tietosi tallennetaan jaettuun sijaintiin laitteellasi. Tämä mahdollistaa Obsidian-holvisi käytön muilla sovelluksilla ja palveluilla, kuten kolmannen osapuolen [[Synkronoi muistiinpanosi laitteiden välillä|synkronointi]]työkaluilla.

Tämä on suositeltu vaihtoehto, koska se tarjoaa paremman yhteensopivuuden synkronointityökalujen kanssa ja varmistaa, että tietosi säilyvät, vaikka poistaisit sovelluksen. Tämä vaihtoehto vaatii kuitenkin lisäoikeuksia laitteesi tiedostojen käyttämiseen.

Androidin rajoitusten vuoksi Obsidian pyytää "Kaikki tiedostot" -käyttöoikeuden toimiakseen luotettavasti. Google suosittelee tätä Obsidianin kaltaisille sovelluksille, joita pidetään "asiakirjanhallintasovelluksina". [Lue lisää](https://developer.android.com/training/data-storage/manage-all-files).

Sovellus käyttää tätä oikeutta ainoastaan auttaakseen sinua käyttämään tietojasi laitteellasi. Tietosi eivät ole koskaan meidän saatavillamme. Lisätietoja siitä, miten suojaamme tietojasi ja varmistamme yksityisyytesi, löydät [Turvallisuus-sivultamme](https://obsidian.md/security).

### Sovellustallennustila

**Sovellustallennustila**-vaihtoehdossa tietosi tallennetaan Obsidianin yksityiseen sovellustallennustilaan. Tämä pitää tietosi eristettynä muista sovelluksista lisäyksityisyyden takaamiseksi.

Tämä on hyvä vaihtoehto, jos et käytä ulkoisia synkronointityökaluja ja haluat tiukemman sovellustason eristyksen muistiinpanoillesi.

Tällä vaihtoehdolla voit käyttää [[Johdanto Obsidian Synciin|Obsidian Synciä]] ja kolmannen osapuolen synkronointilisäosia, jotka ovat saatavilla [[Yhteisön lisäosat|yhteisön lisäosien]] kautta, mutta et voi käyttää jaettuun tallennustilaan perustuvia työkaluja kuten Syncthingiä.

> [!warning] Obsidianin poistaminen poistaa paikalliset muistiinpanosi, jos käytät sovellustallennustilaa
> Jos käytät **sovellustallennustila**-vaihtoehtoa, paikallisen holvisi tiedot poistetaan, kun poistat sovelluksen. Obsidian-holvisi tiedot muilla laitteilla eivät poistu.

## Widgetit

Obsidian Androidille tarjoaa useita widget-vaihtoehtoja holvien ja muistiinpanojen nopeaan käyttöön aloitusnäytöltäsi. Saatavilla olevat widgetit:

- **Näytä muistiinpano** — Näytä muistiinpano ja sen sisältö aloitusnäytölläsi. Widget esittää yleisimmän Markdown-muotoilun, piilottaa alkulehdet ja näyttää enintään 500 riviä. Napauta widgetiä avataksesi valitun muistiinpanon.
- **Uusi muistiinpano** — Luo uusi muistiinpano holviin.
- **Päivän muistiinpano** — Avaa tämän päivän muistiinpano.
- **Hae** — Avaa haku holvissa.
- **Avaa Obsidian** — Käynnistä Obsidian-sovellus.

### Widgetin lisääminen

1. Pidä pitkään painettuna tyhjää kohtaa aloitusnäytölläsi.
2. Valitse **Widgetit**.
3. Etsi Obsidian ja valitse widget, jonka haluat lisätä.

> [!note] Huomautus
> Obsidian-widgetien kokoa voi muuttaa, ja niiden oletuskoko on 2×1. Muuta widgetin kokoa pitämällä sitä pitkään painettuna ja vetämällä sitten koonmuuttokahvoista.

Voit lisätä useita saman tyyppisiä widgetejä eri muistiinpanojen avaamiseen tai eri hakujen suorittamiseen.

### Widgetien mukauttaminen

Määritä widget pitämällä sitä pitkään painettuna aloitusnäytölläsi ja valitsemalla **Muokkaa** tai **Määritä**.

> [!note] Huomautus
> Kun valitset holvia, valitse holvi luettelosta tai valitse **Tällä hetkellä avoinna oleva holvi** käyttääksesi sitä holvia, joka on avoinna widgetiä käytettäessä.
>
> **Tällä hetkellä avoinna oleva holvi** on käytettävissä Uusi muistiinpano-, Päivän muistiinpano- ja Haku-widgeteille.
>
> ![[android-currently-open-vault-selection.png|400]]

**Näytä muistiinpano** -widgetin määritysvaihtoehdot:

![[android-view-note-configuration.png|400]]

**Uusi muistiinpano** -widgetin määritysvaihtoehdot:

![[android-new-note-configuration.png|400]]

**Päivän muistiinpano** -widgetin määritysvaihtoehdot:

![[android-daily-note-configuration.png|400]]

**Hae**-widgetin määritysvaihtoehdot:

![[android-search-configuration.png|400]]

> [!note] Päivitys aiemmasta versiosta
> Aiemmassa versiossa luodut widgetit saattavat näyttää **Avaa Obsidian kerran päivittääksesi napauttamalla**. Avaa Obsidian viimeistelläksesi niiden päivityksen.

## Pika-asetusten ruudut

Vaatii Android 7.0:n tai uudemman.

Lisää Obsidianin Pika-asetusten ruutu nopeaa sovelluksen käyttöä varten ilmoitusalueeltasi.

- **Avaa muistiinpano** — Avaa tietty muistiinpano.
- **Uusi muistiinpano** — Luo uusi muistiinpano.
- **Päivän muistiinpano** — Avaa tämän päivän muistiinpano.
- **Hae** — Avaa haku.
- **Avaa Obsidian** — Käynnistä Obsidian-sovellus.

> [!note] Huomautus
> Samantyyppisiä Pika-asetusten ruutuja voi lisätä vain yhden kutakin tyyppiä.

Ruuduissa käytetään samoja vaihtoehtoja kuin vastaavissa widgeteissä. **Avaa muistiinpano** -ruutu sisältää **Holvi**-, **Muistiinpano**- ja **Avaa kohteessa** -vaihtoehdot, mutta ei Näytä muistiinpano -näyttöasetuksia.

### Ruudun lisääminen

1. Avaa ilmoitusalue, yleensä pyyhkäisemällä alas tilarivistä. Saatat joutua pyyhkäisemään toisen kerran nähdäksesi lisävaihtoehtoja.
2. Valitse Pika-asetusten ruuduissa **Muokkaa**.
3. Etsi Obsidianin ruutu ja vedä se haluamaasi paikkaan.
4. Määritä ruutu pitämällä sitä pitkään painettuna.

Uusi muistiinpano-, Päivän muistiinpano- ja Haku-ruudut toimivat heti lisäämisen jälkeen. Ruudun napauttaminen suorittaa sen toiminnon sen sijaan, että avaisi määrityksen, käyttäen tällä hetkellä avoinna olevaa holvia, ellei tiettyä holvia ole valittu. Ruudun poistaminen tyhjentää sen asetukset.

![[android-tiles.png|400]]

## Sovelluksen pikakuvakkeet

Vaatii Android 7.1:n tai uudemman.

Obsidian tarjoaa sovelluksen pikakuvakkeita, joihin pääsee useilla tavoilla:

- Pidä pitkään painettuna Obsidianin sovelluskuvaketta.
- Vedä pikakuvake aloitusnäytölle.
- Hae Obsidiania käynnistimen hausta.

Saatavilla olevat pikakuvakkeet:

- **Uusi muistiinpano** — Luo uusi muistiinpano holviisi.
- **Hallinnoi holveja** — Avaa holvinvalitsin holvien vaihtamiseksi.
- **Tänään** — Avaa tämän päivän muistiinpano. (Vaatii Päivittäiset muistiinpanot -sisäänrakennetun lisäosan)
- **Uusi yksilöllinen muistiinpano** — Luo uusi yksilöllinen muistiinpano. (Vaatii Uniikkien muistiinpanojen luonti -sisäänrakennetun lisäosan)

![[android-app-shortcuts.png|400]]

> [!note] Huomautus
> Obsidian 1.11:n pikakuvakkeet eivät ole määritettävissä, ja ne uudistetaan myöhemmissä versioissa tarjoamaan dynaamisempia vaihtoehtoja, jotka on räätälöity muistiinpanoihisi.
