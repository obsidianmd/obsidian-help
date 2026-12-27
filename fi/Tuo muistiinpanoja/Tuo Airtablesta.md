---
permalink: import/airtable
cssclasses:
  - soft-embed
---
Obsidian mahdollistaa tietojen tuonnin Airtablesta [[Tuontityökalu|Tuontityökalu-lisäosan]] avulla. Tämä muuntaa Airtable-tietokantasi kestäviksi Markdown-tiedostoiksi, joita voit käyttää offline-tilassa Obsidianissa ja monissa muissa sovelluksissa.

Jokainen taulukko muuttuu muistiinpanokansioksi, jossa jokaista tietuetta kohti on yksi muistiinpano, sekä [[Johdanto kantoihin|kanta]]-tiedosto, joka luo taulukon ja sen näkymät uudelleen. Koska tuonti käyttää Airtable API:a, se vaatii henkilökohtaisen käyttöoikeustunnisteen ja internet-yhteyden.

## Luo Airtablen henkilökohtainen käyttöoikeustunniste

Airtable-tietojen käyttäminen API:n kautta edellyttää henkilökohtaista käyttöoikeustunnistetta. Tämä vaihe kestää noin kaksi minuuttia.

Tunniste on pitkä numero- ja kirjainjono, joka alkaa tyypillisesti `pat...`, ja sen avulla voit ladata tietosi Airtablesta.

1. Kirjaudu Airtableen ja siirry [Henkilökohtaiset käyttöoikeustunnisteet](https://airtable.com/create/tokens) -sivulle tilisi asetuksissa.
2. Valitse **Luo uusi tunniste**.
3. Anna tunnisteelle nimi, esim. "Obsidian". Mikä tahansa nimi käy.
4. Lisää kohtaan **Käyttöoikeudet** `data.records:read` ja `schema.bases:read`.
5. Lisää kohtaan **Pääsy** tietokannat, jotka haluat tuoda, tai valitse kaikki tietokannat työtilassa.
6. Valitse **Luo tunniste** ja kopioi sitten tunniste valitsemalla **Kopioi**.
7. Tallenna tunniste turvalliseen paikkaan, kuten salasananhallintaohjelmaan.

Airtable näyttää tunnisteen vain kerran. Jos kadotat sen, luo uusi.

## Tuo Airtable-tietosi

Tarvitset virallisen Obsidianin [[Tuontityökalu]]-lisäosan, jonka voit [asentaa täältä](obsidian://show-plugin?id=obsidian-importer).

1. Avaa **[[Asetukset]]**.
2. Siirry kohtaan **Yhteisön lisäosat** ja [asenna Tuontityökalu](obsidian://show-plugin?id=obsidian-importer).
3. Ota Tuontityökalu-lisäosa käyttöön.
4. Avaa Tuontityökalu asetuksista tai [[Komentovalikko|komentovalikosta]].
5. Valitse kohdasta **Tiedostomuoto** vaihtoehto **Airtable**.
6. Napsauta kohdassa **Airtablen henkilökohtainen käyttöoikeustunniste** painiketta **Linkitä...** lisätäksesi uuden sala-avaimen. Anna **Tunnus**-kenttään nimi, kuten `airtable`, ja liitä **Sala-avain**-kenttään henkilökohtainen käyttöoikeustunnisteesi.
7. Napsauta **Lataa** selataksesi tietokantojasi ja valitse taulukot, jotka haluat tuoda.
8. Tarkista ja muokkaa tuontiasetuksia.
9. Valitse **Tuo** määrittääksesi, miten kenttäsi muunnetaan muistiinpanoiksi [[Määreet|määreineen]].
10. Valitse **Jatka** tarkastellaksesi luotua mallinetta ja esikatsellaksesi esimerkkejä tietueistasi.
11. Valitse **Tuo** ja odota, kunnes tuonti on valmis.

## Tuontiasetukset

- **Muunna kaavat** — valitse, muunnetaanko kaava-, haku-, rollup- ja laskurikentät [[Kaavat|kantojen kaavoiksi]] (käyttäen Airtablen laskemaa arvoa varavaihtoehtona, kun vastaavaa ei ole), vai tuodaanko ne pelkästään staattisina arvoina.
- **Lataa liitteet** — tallentaa liitetiedostot holviisi käyttäen liitekansio- ja linkkimuotoasetuksiasi. Kun tämä on pois käytöstä tai lataus epäonnistuu, muistiinpano linkittää tiedoston URL-osoitteeseen Airtablessa.
- **Näkymämääreen nimi** — määre, johon tallennetaan, mihin Airtable-näkymiin tietue kuuluu. Jokainen luodun kannan näkymä suodattaa tämän määreen perusteella. Oletusarvo on `Views`.
- **Tallenna Airtable-tietueen tunnus** — lisää `airtable-id`-määreen, jotta tulevat tuonnit voivat tunnistaa tietueet, vaikka niiden muistiinpanoja olisi siirretty tai nimetty uudelleen.

## Määritä, miten Airtable-kentät tuodaan

Kenttien määritysvaiheessa voit valita, miten kukin kenttä tuodaan.

Oletuksena jokainen Airtable-kenttä muuttuu määreeksi. Voit nimetä määreitä uudelleen, poistaa niitä ja muuttaa niiden arvoja ennen kuin jatkat mallineen esikatseluun.

Jokaisen taulukon ensisijaista kenttää käytetään muistiinpanon oletusotsikkona. Voit muokata muistiinpanon nimimallinetta esikatseluvaiheessa. Tietueet sijoitetaan aina taulukon mukaan nimettyyn kansioon.

Katso [[Tuontimallineet]] mukauttaaksesi luotua Markdownia.

## Mitä tuodaan

Kun tietokanta on nimeltään `Projects` ja siinä on `Tasks`-taulukko, tuontityökalu luo seuraavan rakenteen:

```
Airtable/
	Projects/
		Tasks.base
		Tasks/
			Write the proposal.md
			Review the draft.md
```

- Yksi muistiinpano tietuetta kohti, jossa ensisijainen kenttä on muistiinpanon otsikko ja tietueen muut kentät ovat [[Määreet|määreitä]].
- Yksi `.base`-tiedosto taulukkoa kohti, jossa jokainen Airtable-näkymä on yhdistetty [[Näkymät|kannan näkymään]]:
	- **Ruudukko** muuttuu [[Taulukkonäkymä|taulukkonäkymäksi]].
	- **Galleria** muuttuu [[Korttinäkymä|korttinäkymäksi]].
	- **Luettelo** muuttuu [[Luettelonäkymä|luettelonäkymäksi]].
	- **Kanban** muuttuu [[Kanban-näkymä|kanban-näkymäksi]] Obsidian 1.14:ssä ja myöhemmissä versioissa. Airtable ei kerro, minkä kentän mukaan kanban on ryhmitelty, joten [[Kanban-näkymä#Ryhmitä kortit sarakkeisiin|valitse ryhmittelymääre]] tuonnin jälkeen. Uusi tuonti säilyttää valintasi.
- Airtable-kenttätyypit yhdistetään Obsidianin määretyyppeihin korvaamatta jo asettamiasi tyyppejä.
- Linkitetyt tietueet muuttuvat linkeiksi vastaaviin muistiinpanoihin.
- Liitteet ladataan holviisi holvisi asetusten mukaisesti.


## Rajoitukset

Airtable API:n nopeusrajoitusten vuoksi suurten tietokantojen tuonti voi kestää huomattavan kauan. Ole kärsivällinen.

Airtable API:n rajoitusten vuoksi kaikkia tietoja ei ole saatavilla tai niitä ei voida muuntaa:

- Rollup-arvoja ei tuoda. API ei paljasta rollup-kentän lasketun arvon koostamismenetelmää, joten vain määreen nimi kirjoitetaan. Jos kentän skeemassa on lauseke, kirjoitetaan myös kannan kaava.
- Kaavoista, jotka käyttävät funktioita, joille Obsidianissa ei ole vastinetta, kuten `SWITCH`, `FIND`, `REGEX_EXTRACT` ja `SQRT`, tuodaan Airtablen laskema arvo staattisena arvona.
- Vain ruudukko-, galleria-, luettelo- ja kanban-näkymät tuodaan. Muut näkymätyypit, kuten kalenteri, aikajana ja Gantt, ohitetaan.
- Linkit tietueisiin taulukoissa, joita et valinnut, muuttuvat tietueen pelkäksi otsikoksi linkin sijaan.
- Käyttöliittymäsuunnitteluja, automaatioita, kommentteja ja versiohistoriaa ei tuoda.

## Vianetsintä

Jos kohtaat ongelmia muunnossa, [lähetä vikailmoitus](https://github.com/obsidianmd/obsidian-importer/issues), jotta voimme parantaa sitä.
