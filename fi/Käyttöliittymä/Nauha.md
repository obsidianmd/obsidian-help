---
permalink: ribbon
publish: true
mobile: true
description: 'Opi käyttämään valintanauhaa, Obsidianin yleisten komentojen tilaa, ja mukauttamaan sitä työpöytä- ja mobiiliversioissa.'
---
Nauha toimii tilana yleisille komennoille Obsidianissa.

Työpöytäversiossa se sijaitsee [[Sivupalkki#Avaa piilotetut sivupalkit|vasemmassa sivupalkissa]] ja pysyy näkyvissä, vaikka vasen sivupalkki olisi suljettu. Uudet holvit piilottavat nauhan työpöydällä. Voit ottaa sen käyttöön, katso [[#Näytä nauha]].

Tableteilla se on vasemmalla, kuten työpöydällä, kun **Näytä nauhavalikko** on käytössä. Puhelimissa nauhaa ei ole oletuksena. Voit suorittaa sen toiminnot [[Komentovalikko|komentovalikosta]] tai lisätä ne [[Navigointi#Navigointipalkki|navigointipalkkiin]].

## Toiminnot

Jokainen toiminto on esitetty kuvakkeena nauhavalikossa. Kohdistaminen näihin kuvakkeisiin näyttää työkaluvihjeen, ja niiden valitseminen aktivoi liitetyn toiminnon. Mobiiliversiossa voit napauttaa näitä kuvakkeita aktivoidaksesi ne.

Kun nauha on piilotettu, voit suorittaa suurimman osan sen toiminnoista [[Komentovalikko|komentovalikosta]]. Holvinvaihdin, ohje ja [[Asetukset]] löytyvät [[Hallinnoi holveja|holviprofiilista]] vasemman sivupalkin alaosasta.

## Mukauta nauhavalikkoa

Mukautettu nauhavalikkoasettelu säilyy istuntojen välillä. Se synkronoituu muiden laitteiden ja mobiilisovelluksen kanssa, kun sovelluksen asetukset (tiedostoissa `workspace.json` ja `workspace-mobile.json`) synkronoidaan.

### Työpöytä

Työpöytäversiossa voit mukauttaa nauhavalikkoa seuraavasti:

- Järjestä nauhavalikon toiminnot uudelleen raahaamalla ja pudottamalla kuvakkeet.
- Piilota tietyt toiminnot napsauttamalla hiiren oikealla painikkeella tyhjää tilaa nauhavalikossa ja poistamalla valinta toiminnoista, jotka haluat piilottaa.

#### Piilota nauha

Voit piilottaa nauhan seuraavilla tavoilla:

- Napsauta nauhaa hiiren oikealla painikkeella ja valitse **Piilota nauhavalikko**.
- Valitse sovellusvalikosta **Näkymä** → **Nauha**.
- Avaa **[[Asetukset]]** → **Käyttöliittymä** ja poista käytöstä **Näytä nauhavalikko**.

#### Näytä nauha

Voit näyttää nauhan ikkunan vasemmassa reunassa seuraavilla tavoilla:

- Valitse sovellusvalikosta **Näkymä** → **Nauha**.
- Napsauta hiiren oikealla painikkeella vasemman sivupalkin kytkintä ![[obsidian-icon-side-bar-left.svg#icon]] ja valitse **Nauha**.
- Avaa **[[Asetukset]]** → **Käyttöliittymä** ja ota käyttöön **Näytä nauhavalikko**.

> [!tip] Mukautettu CSS
> Jos käytät yhteisön teemaa tai mukautettua CSS:ää, varmista, ettei se piilota nauhavalikkoa mukautettujen tyylisääntöjen kautta.

### Mobiili

> [!note] Natiivi käyttöliittymä
> Puhelimissa nämä asetukset näkyvät vain, kun [[Mobiilisovellus#Natiivi käyttöliittymä|natiivi käyttöliittymä]] on pois käytöstä. Avaa nauhavalikko valitsemalla **Avaa valikko** ![[lucide-menu.svg#icon]] navigointipalkin lopussa.

Obsidianin mobiiliversiossa voit suorittaa pikatoimintoja, järjestää kohteita uudelleen ja mukauttaa nauhavalikkoa. Pääset näihin mukautuksiin seuraavasti:

1. Avaa Obsidianin **[[Asetukset]]** ![[lucide-cog.svg#icon]].
2. Valitse **Käyttöliittymä**.
3. Valitse **Nauhavalikon asetukset**.

#### Pikatoiminto

Oletusarvoisesti pikatoiminto on asetettu arvoon "Avaa nauhavalikko" *lyhyellä painalluksella*. Jos valitset toisen vaihtoehdon pikatoiminnoksi:

- Valittu toiminto käynnistyy *lyhyellä painalluksella*.
- Nauhavalikko avautuu *pitkällä painalluksella*.

> [!info] Pikatoimintojen vaihtoehdot riippuvat Obsidianin asetuksista ja käyttöön otetuista sisäänrakennetuista lisäosista.

#### Järjestäminen ja näkyvyys

Voit muuttaa kohteiden järjestystä nauhavalikossa pitämällä **raahaa ja pudota** -painiketta ![[lucide-menu.svg#icon]] painettuna ja siirtämällä valittua kohdetta ylös tai alas.

Voit näyttää tai piilottaa kohteita nauhavalikossa käyttämällä punaista **poista** ![[lucide-minus-circle.svg#icon]] tai vihreää **lisää** ![[lucide-plus-circle.svg#icon]] -painiketta niiden näkyvyyden vaihtamiseen.
 
 ![[ribbon-rearrange-visibility.jpeg#interface]]
