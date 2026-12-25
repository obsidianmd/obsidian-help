---
permalink: import/notion
cssclasses:
  - soft-embed
---
Obsidian mahdollistaa tietojesi helpon siirtämisen Notionista [[Tuontityökalu|Tuontityökalu-lisäosan]] avulla. Tämä muuntaa Notion-työtilasi kestäviksi Markdown-tiedostoiksi, joita voit käyttää offline-tilassa Obsidianissa ja monissa muissa sovelluksissa.

Obsidian tarjoaa kaksi tapaa tuoda Notion-tietosi:

1. **Notion-tili (suositeltu)** yhdistää suoraan työtilaan ja säilyttää tietokannat ja kaavat, jotka muunnetaan [[Johdanto kantoihin|kannoiksi]]. Vaatii Notion-integraatiotunnisteen ja internetyhteyden.
2. **Tiedostotuonti** käyttää Notionin `.zip`-vientitiedostoja. Ei säilytä tietokantoja, mutta ei vaadi API-tunnistetta tai internetyhteyttä.

## Tuotujen sivujen mukauttaminen

Molemmat tuontimenetelmät näyttävät esikatselun ennen tuonnin aloittamista. Voit muokata luotua mallinetta tai valita Markdown-mallineen holvistasi. Asetukset, kuten kansikuva ja tietokannan määreiden nimet, päivittävät esikatselussa näytettäviä luotuja määreitä. Katso [[Tuontimallineet]].

## Tuonti Notion-tililtä

### Notion API -käyttötunnisteen luominen

Notion-tietojen käyttämiseksi API:n kautta tarvitset käyttötunnisteen. Tämän vaiheen suorittaminen kestää noin kaksi minuuttia.

Tunniste on pitkä numero- ja kirjainjono, joka alkaa tyypillisesti `ntn_...` ja jonka avulla voit ladata tietosi Notionista.

1. Kirjaudu sisään [Notion Connections](https://app.notion.com/developers/connections) -hallintapaneeliin.
2. Valitse **Uusi yhteys**.
	1. Anna yhteydelle nimi, esim. "Henkilökohtainen". Mikä tahansa nimi käy.
	2. Valitse todennusmenetelmäksi **Käyttötunniste**.
	3. Valitse vietävä työtila kohdassa **Asennettavissa työtilaan**.

![[notion-integration.png#interface]]

3. Napsauta **Luo yhteys**.
4. **Määritykset**-välilehdellä API-tunnisteesi on saatavilla **Käyttötunniste**-kentässä.
5. Valitse **Näytä** ja sitten **Kopioi**.
6. Tallenna tunniste turvalliseen paikkaan, kuten salasananhallintaohjelmaan.

![[notion-token.png#interface]]

Seuraavaksi anna yhteydelle pääsy niihin Notion-sivuihin ja tietokantoihin, jotka haluat tuoda.

1. Siirry juuri luomasi yhteyden **Sisällön käyttöoikeudet** -välilehdelle.
2. Lisää sivut ja tietokannat, jotka haluat tuoda.

![[notion-content.png#interface]]

Nyt voit muuntaa tietosi Obsidian-tuontityökalulla.

### Notion-tietojen tuominen API:n kautta

Tarvitset virallisen Obsidianin [[Tuontityökalu]]-lisäosan, jonka voit [asentaa täältä](obsidian://show-plugin?id=obsidian-importer).

1. Avaa **[[Asetukset]]**.
2. Siirry kohtaan **Yhteisön lisäosat** ja [asenna Tuontityökalu](obsidian://show-plugin?id=obsidian-importer).
3. Ota Tuontityökalu-lisäosa käyttöön.
4. Avaa Tuontityökalu asetuksista tai [[Komentovalikko|komentovalikon]] kautta.
5. Valitse **Tiedostomuoto**-kohdasta **Notion (API)**
6. Napsauta **API-tunniste**-kohdassa **Linkitä...** lisätäksesi uuden sala-avaimen. Anna **Tunnus**-kenttään nimi, kuten `notion`, ja liitä **Sala-avain**-kenttään Notionin **Käyttötunniste**.
7. Napsauta **Lataa** valitaksesi tietokannat ja sivut, jotka haluat tuoda.
8. Tarkista ja muokkaa tuontiasetuksia.
9. Valitse **Tuo** tarkastellaksesi luotua mallinetta ja esikatsellaksesi esimerkkejä sivuistasi.
10. Valitse **Tuo** uudelleen ja odota, kunnes tuonti on valmis.

### Rajoitukset

> [!info] API-tuonti on uusi
> Notion API -tuontityökalu on uusi. Notion-työtilojen monimutkaisuuden vuoksi kaikkia erikoistapauksia ei ole välttämättä huomioitu. Jos kohtaat ongelmia muunnoksessa, [lähetä vikaraportti](https://github.com/obsidianmd/obsidian-importer/issues), jotta voimme parantaa sitä.

Notionin API:n pyyntörajoitusten vuoksi suurten työtilojen tuominen voi kestää huomattavan kauan. Ole kärsivällinen.

Notion API:n rajoitusten vuoksi kaikkia tietoja ei ole saatavilla tai niitä ei voida muuntaa:

- Muita tietokantanäkymiä kuin kanban-tauluja ei tuoda, ja kanban-taulut eivät säilytä suodattimiaan, järjestyksiään tai alaryhmiään.
- Kanban-taulussa, joka on ryhmitelty monivalinta-, henkilö- tai relaatiomääreen mukaan, kortti, jolla on useita arvoja, sijoitetaan yhteen sarakkeeseen kyseiselle arvojen yhdistelmälle.
- [Linkitettyjä tietolähteitä](https://developers.notion.com/docs/working-with-databases#additional-types-of-databases) ei tuoda: *"Notionin API ei tällä hetkellä tue linkitettyjä tietolähteitä. Kun jaat tietokannan integraatiollesi, varmista, että se sisältää alkuperäisen tietolähteen!"*
- `People`-funktiot: `name()` ja `email()`
- `Text`-funktiot: `style()` ja `unstyle()`

Lisäksi Tuontityökalu tekee seuraavat muutokset:

- Sivut, joilla ei ole alasivuja tai tietokantoja, tuodaan muodossa `[tiedostonimi].md` eikä `[tiedostonimi]/[tiedostonimi].md`.
- Tietokannat esitetään aina kansioina nimellä `[tietokannan nimi]`, joiden sisällä on `[tietokannan nimi].base`-tiedosto. Kanta sisältää taulukkonäkymän kaikilla määreillä sekä Obsidian 1.14:stä alkaen [[Kanban-näkymä|Kanban-näkymän]] jokaista Notion-taulua varten, ryhmiteltynä saman määreen mukaan.

## Notion-tiedostojen tuominen (.zip)

Tiedostotuonti on vaihtoehtoinen tapa tuoda Notion-tietosi. Tämä menetelmä ei säilytä tietokantoja, mutta ei vaadi API-tunnistetta tai internetyhteyttä.

### Tietojen vieminen Notionista

Tietojen valmistelemiseksi tuontia varten sinun täytyy viedä koko työtilasi Notionin HTML-vientimuodossa. Suosittelemme, ettet käytä Notionin Markdown-vientiä, sillä se jättää pois tärkeitä tietoja. Sinulla täytyy olla ylläpitäjän käyttöoikeudet Notion-työtilaan, jotta voit viedä kaiken työtilan sisällön.

1. Siirry Notion-sivupalkin yläosassa kohtaan **Asetukset**.
2. Valitse **Työtila**-kohdasta **Yleiset**.
3. Etsi ja valitse **Vie työtilan koko sisältö**.
4. Valitse **Vientimuoto**-kohdasta **HTML**.
5. Valitse **Sisällytä kaikki**.
6. Ota käyttöön **Luo kansiot alasivuille**.
7. Saat `.zip`-tiedoston sähköpostitse tai suoraan selaimessa.

![[notion-export.png#interface]]

![[notion-export-2.png#interface]]

### Notion .zip-tiedoston tuominen

Tarvitset virallisen Obsidianin [[Tuontityökalu]]-lisäosan, jonka voit [asentaa täältä](obsidian://show-plugin?id=obsidian-importer).

1. Avaa **[[Asetukset]]**.
2. Siirry kohtaan **Yhteisön lisäosat** ja [asenna Tuontityökalu](obsidian://show-plugin?id=obsidian-importer).
3. Ota Tuontityökalu-lisäosa käyttöön.
4. Avaa Tuontityökalu asetuksista tai [[Komentovalikko|komentovalikon]] kautta.
5. Valitse **Tiedostomuoto**-kohdasta **Notion (.zip)**
6. Valitse `.zip`-tiedosto, joka sisältää tuotavat Notion-tiedostot. *On suositeltavaa tuoda kaikki Notion-tietosi kerralla, jotta sisäiset linkit voidaan yhdistää oikein.*
7. _Valinnaisesti_ valitse kansio tuontia varten. Notion-sivusi ja tietokantasi sijoitetaan tämän kansion sisälle.
8. Ota käyttöön **Tallenna ylätason sivut alikansioihin** säilyttääksesi Notion-rakenteen. *Huomaa, että Notionissa voit kirjoittaa sisältöä kansioihin, mutta tämä ei ole mahdollista Obsidianissa, ja nämä sivut lisätään kansion alasivuiksi.*
9. Valitse **Tuo** tarkastellaksesi luotua mallinetta ja esikatsellaksesi esimerkkejä sivuistasi.
10. Valitse **Tuo** uudelleen ja odota, kunnes tuonti on valmis.

### Vianmääritys

Jos kohtaat ongelmia tuodessasi Notionista:

- Varmista, että käytät Notionissa vientimuotona **HTML**:ää, **ei Markdown**ia.
- Jos Obsidian näyttää jumiutuvan tuonnin aikana, poista yhteisön lisäosat käytöstä ja yritä uudelleen.

Kohtasitko jotain muuta? Hae [Tuontityökalun repositoriosta](https://github.com/obsidianmd/obsidian-importer/issues) nähdäksesi, ovatko muut kokeneet saman ongelman.

#### Suurten työtilojen tuominen

Jos tuot työtilaa, jossa on useita gigatavuja tietoa, Notionin vienti voi sisältää sisäkkäisiä `.zip`-tiedostoja. Tässä tapauksessa saatat nähdä tuontivirheilmoituksen, joka näyttää suunnilleen tältä:

```
Import failed {id}.zip/{id}-Part-1.zip undefined.
```

Jos näet tämän virheen, voit purkaa Notionista saadun tiedoston ja tuoda sitten sisäkkäiset `Export-{id}-Part-1.zip`-tiedostot.

## Mallineet

Käytä [[Tuontimallineet|tuontimallineita]] määrittääksesi tarkasti, miten Notion-tietosi tuodaan.

![[Tuontimallineet#Muuttujat]]
