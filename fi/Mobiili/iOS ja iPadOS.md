---
permalink: ios
aliases:
  - Obsidian iOS ja iPadOS
---
Obsidianin mobiilisovellus iOS:lle ja iPadOS:lle tuo tehokkaat muistiinpano-ominaisuudet iPhonellesi ja iPadillesi. Voit ladata sen [Apple App Storesta](https://apps.apple.com/us/app/obsidian-connected-notes/id1557175442).

Tällä sivulla käsitellään iOS-kohtaisia ominaisuuksia, kuten widgetit, Siri-integraatio ja pikakomennot.

## Sync

Tietoa muistiinpanojen synkronoinnista laitteiden välillä on kohdassa [[Synkronoi muistiinpanosi laitteiden välillä]].

## Widgetit

Obsidian iOS:lle tarjoaa useita widgetejä nopeiden toimintojen suorittamiseen holvissasi.

> [!note] Huom
> Widgetit ovat saatavilla iOS- ja iPadOS 18 -käyttöjärjestelmässä ja uudemmissa versioissa.
> Widgetit eivät ole käytettävissä, kun "Vaadi Face ID" -asetus on käytössä sovelluksen avaamiseen.

### Lukitusnäytön ja Ohjauskeskuksen widgetit

Lukitusnäytön ja Ohjauskeskuksen widgeteillä voit:
- Avata pikakaappauksen
- Luoda uuden muistiinpanon
- Avata tietyn muistiinpanon
- Avata päivän muistiinpanon
- Avata haun
- Avata Obsidianin

### Kotinäytön widgetit

Kotinäytön widgeteillä voit:
- Avata pikakaappauksen
- Luoda muistiinpanon
- Tarkastella muistiinpanoa
- Avata päivän muistiinpanon

### Widgetien mukauttaminen

Voit mukauttaa widgetejä työnkulkuusi sopiviksi, esimerkiksi valitsemalla käytettävän holvin tai määrittämällä tietyn avattavan muistiinpanon.

- **Kotinäytön widgetit:** Napauta ja pidä widgetiä painettuna, valitse sitten **Muokkaa widgetiä**.
- **Lukitusnäytön widgetit:** Kosketa ja pidä lukitusnäyttöä painettuna, napauta **Muokkaa**, valitse lukitusnäyttö ja napauta sitten mukautettavaa widgetiä.
- **Ohjauskeskuksen widgetit:** Avaa Ohjauskeskus, napauta **+**-painiketta vasemmassa yläkulmassa aloittaaksesi muokkaamisen ja napauta sitten mukautettavaa widgetiä.

**Uusi muistiinpano** -widgetin asetukset:

![[ios-new-note-configuration.png|400]]

**Näytä muistiinpano** -widgetin asetukset:

![[ios-view-note-configuration.png|400]]

## Pikakaappaus

Pikakaappauksen avulla voit tallentaa tekstiä holviisi lukitusnäytön, Ohjauskeskuksen tai kotinäytön widgeteistä tai pikakomennoista odottamatta holvin latautumista. Valitsemastasi kaappaussijainnista riippuen pikakaappaus voi luoda uuden muistiinpanon tai lisätä tekstin olemassa olevaan muistiinpanoon.

![[ios-quick-capture-view.png|400]]

> [!note] Huom
> Pikakaappaus vaatii Obsidian 1.14:n tai uudemman sekä iOS- tai iPadOS 26 -käyttöjärjestelmän tai uudemman.

Tekstin kaappaaminen:

1. Lisää **Pikakaappaus**-widget lukitusnäytölle, Ohjauskeskukseen tai kotinäytölle.
2. Napauta widgetiä avataksesi pikakaappauksen.
3. Kirjoita teksti.
4. Jos haluat muuttaa tallennussijaintia, napauta kaappaussijaintia näytön yläosassa ja valitse toinen sijainti.
5. Napauta valintamerkkiä tallentaaksesi tekstin.

**Huom:** Jos Live-aktiviteetit ovat käytössä, pikakaappausmuistiinpano näkyy myös lukitusnäytöllä ja tuetuissa iPhone-malleissa Dynamic Islandissa. Napauta palkkia tai Live-aktiviteettia jatkaaksesi muokkaamista.

![[ios-quick-capture-live-activity.png|400]]

### Äänikaappaus

Äänikaappauksen avulla voit äänittää äänimuistiinpanon pikakaappauksella. Obsidian litteroi puheesi reaaliajassa ja voi tallentaa äänitteen holviisi litteroinnin rinnalle.

Äänimuistiinpanon kaappaaminen:

1. Avaa pikakaappaus ja napauta sitten mikrofonipainiketta vasemmassa alakulmassa. Äänitys alkaa heti.
2. Puhu muistiinpanosi. Litterointi näkyy tekstialueella puhuessasi, ja voit muokata sitä milloin tahansa.
3. Napauta äänityspainiketta näytön alareunassa keskeyttääksesi ja napauta uudelleen jatkaaksesi.
4. Napauta valintamerkkiä tallentaaksesi litteroinnin ja äänitteen valittuun kaappauspaikkaan.

![[ios-voice-capture.png|400]]

Voit myös aloittaa äänityksen suoraan widgetistä. Kun mukautat pikakaappauswidgetiä, valitse toiminto **Äänikaappaus**-osiosta.

Äänitys jatkuu, jos pienennät pikakaappauksen tai lukitset laitteen. Äänityksen aikana lukitusnäyttö ja Dynamic Island näyttävät reaaliaikaisen litteroinnin ja ajastimen. Napauta ajastinta keskeyttääksesi tai jatkaaksesi äänitystä.

![[ios-voice-capture-live-activity.png|400]]

#### Äänikaappauksen asetukset

Voit muuttaa äänikaappauksen asetuksia napauttamalla rataskuvaketta näytön yläosassa äänikaappauksen aikana.

- **Kieli**: Litteroinnissa käytettävä kieli. Katso [[#Tuetut kielet]]. Valitse **Ei mitään** poistaaksesi litteroinnin käytöstä ja äänittääksesi vain ääntä.
- **Mikrofoni**: Äänityksessä käytettävä mikrofoni, kuten sisäänrakennettu mikrofoni tai yhdistetty kuulokemikrofoni.
- **Tallenna äänitiedosto**: Tallennetaanko äänite holviisi.
- **Ääni muista sovelluksista**: Mitä tapahtuu äänityksessä soimassa olevalle musiikille tai muulle äänelle: **Jatka toistoa**, **Hiljennä** tai **Keskeytä**. Muutokset tulevat voimaan seuraavasta äänityksestä alkaen.

#### Tuetut kielet

Äänikaappaus voi litteroida puhetta seuraavilla kielillä. Jotkin laitteet tukevat vähemmän kieliä, ja saatavilla olevat kielet voivat muuttua iOS-päivitysten myötä. Jos kieltäsi ei ole saatavilla, voit silti äänittää ääntä ilman litterointia.

- bengali
- englanti
- espanja
- gujarati
- hindi
- italia
- japani
- kannada
- kantoninkiina
- kashmir
- kiina
- korea
- maithili
- malajalam
- marathi
- nepali
- odia
- portugali
- punjabi
- ranska
- saksa
- tamil
- telugu
- urdu

### Kaappauspaikat

Kaappauspaikat määrittävät, minne pikakaappaus tallentaa tekstisi. Kaappauspaikka voi:

- Luoda uuden muistiinpanon valittuun kansioon, valinnaisella pohjalla ja mukautetulla muistiinpanon nimellä.
- Lisätä tekstin päivän muistiinpanon alkuun tai loppuun.
- Lisätä tekstin kirjanmerkityn muistiinpanon alkuun tai loppuun.
- Lisätä tekstin valitsemasi muistiinpanon alkuun tai loppuun.

Kaappauspaikan luominen:
1. Avaa pikakaappaus.
2. Napauta kaappaussijaintia näytön yläosassa.
3. Napauta plus (+) -painiketta.
4. Valitse toiminto ja määritä valinnaiset asetukset.
5. Napauta **Tallenna**.

Voit myös käyttää **Avaa muistiinpano kaappauksen jälkeen** -asetusta valitaksesi, avataanko kohdemuistiinpano Obsidianissa tallennuksen jälkeen.

![[ios-quick-capture-locations.png|400]]

![[ios-quick-capture-config.png|400]]

### Pikakaappauksen pohjat

Voit käyttää pohjaa kaapatun tekstin muotoiluun. Pikakaappauksen pohjat tukevat seuraavia paikanvaraajia:

| Paikanvaraaja | Kuvaus |
| --- | --- |
| `{{content}}` | Kaapattu teksti |
| `{{date}}` | Nykyinen päivämäärä |
| `{{time}}` | Nykyinen kellonaika |
| `{{latitude}}` | Nykyinen leveysaste |
| `{{longitude}}` | Nykyinen pituusaste |
| `{{shortAddress}}` | Nykyisen osoitteen lyhyt muoto |
| `{{fullAddress}}` | Täydellinen nykyinen osoite |
| `{{googleMapsLink}}` | Google Maps -linkki nykyiseen sijaintiin |
| `{{appleMapsLink}}` | Apple Maps -linkki nykyiseen sijaintiin |
| `{{openStreetMapLink}}` | OpenStreetMap-linkki nykyiseen sijaintiin |

Jos haluat määrittää pikakaappauswidgetin tietylle kaappauspaikalle, noudata kohdassa [[#Widgetien mukauttaminen]] kuvattuja ohjeita. Kotinäytön widgetit voivat näyttää useita kaappauspaikkoja.

![[ios-quick-capture-widget.png|400]]

## Pikakomennot

Obsidian integroituu Applen Pikakomennot-sovellukseen, mikä mahdollistaa tehokkaiden automaatioiden luomisen. Käytettävissä olevat pikakomennot:

- **Pikakaappaus** — Avaa pikakaappaus määritetyllä kaappauspaikalla
- **Avaa kirjanmerkki** — Avaa kirjanmerkitty muistiinpano holvistasi
- **Avaa uusi muistiinpano** — Luo uusi muistiinpano holviisi
- **Avaa päivän muistiinpano** — Siirry suoraan tämän päivän muistiinpanoon
- **Tallenna päivän muistiinpanoon** — Lisää teksti päivän muistiinpanon alkuun tai loppuun avaamatta Obsidian-sovellusta
- **Tallenna kirjanmerkkiin** — Lisää teksti kirjanmerkityn muistiinpanon alkuun tai loppuun avaamatta Obsidian-sovellusta
- **Hae kirjanmerkitty muistiinpano** — Hakee tekstin kirjanmerkitystä muistiinpanosta
- **Hae päivän muistiinpano** — Hakee tekstin päivän muistiinpanosta
- **Hae holvista** — Hae holvistasi avainsanalla
- **Kirjanmerkki linkki** — Lisää verkkolinkki kirjanmerkkeihisi
- **Avaa Obsidian** — Avaa Obsidianin

Tallennuspikakomennot ovat erityisen hyödyllisiä nopeaan muistiinpanojen tekemiseen, sillä niiden avulla voit lisätä sisältöä muistiinpanoon taustalla.

## Jakonäkymä

Obsidianin jakonäkymän avulla voit kaapata sisältöä verkkosivuilta. Se toimii myös sovellusten, kuten YouTuben ja muiden sosiaalisten verkostojen kanssa.

> [!note]
> - Natiivi jakonäkymä on saatavilla iOS- ja iPadOS 18 -käyttöjärjestelmässä ja uudemmissa versioissa.
> - Tässä osiossa kuvatut jakonäkymän ominaisuudet vaativat Obsidian 1.13.0:n tai uudemman.

Käytä jakonäkymää lähettääksesi nopeasti sisältöä toisesta sovelluksesta Obsidianiin:
1. Napauta toisessa sovelluksessa **Jaa**-painiketta.
2. Valitse **Obsidian**.
3. Valitse sijainti.
4. Tarkista tai muokkaa kaapattua sisältöä.
5. Napauta **Tallenna**.

![[ios-share-sheet-extension.png|400]]

### Sijainnit

Sijainnit antavat sinun päättää, minne jaettu sisältö tallennetaan ennen tallennusta.

Sijainnit voivat tallentaa:
- **Uusi muistiinpano** — Luo uusi muistiinpano holviin tai kansioon.
- **Päivän muistiinpano** — Lisää sisältö tämän päivän muistiinpanon alkuun tai loppuun.
- **Kirjanmerkitty muistiinpano** — Lisää sisältö kirjanmerkityn muistiinpanon alkuun tai loppuun.
- **Muistiinpano** — Valitse olemassa oleva muistiinpano holvistasi.
- **Uusi kirjanmerkki** — Tallenna jaettu URL Obsidianin kirjanmerkkeihin.

![[ios-share-sheet-locations.png|400]]

### Sijaintien mukauttaminen

Voit luoda sijainteja yleisille työnkuluille, kuten artikkelien tallentaminen postilaatikkoon, lainausten lisääminen päivän muistiinpanoon tai linkkien lisääminen kirjanmerkkeihin.

Sijaintien mukauttaminen:

1. Avaa Obsidian iOS:n jakonäkymästä.
2. Napauta nykyistä sijaintia työkalupalkissa.
3. Napauta **+**-painiketta luodaksesi uuden sijainnin tai valitse olemassa oleva sijainti muokataksesi sitä.
4. Valitse holvi, toiminto ja valinnaiset asetukset.

Riippuen `Toiminto`-tyypistä voit määrittää asetuksia, kuten:
- Kansio
- Pohja
- Kirjanmerkkiryhmä
- Lisää alkuun tai loppuun
- Kaapaako jaettu linkki **Koko tekstin** vai pelkän **URL:n**

![[ios-share-sheet-add-location.png|400]]

### Pohjan käyttäminen jakamisen yhteydessä

Voit käyttää pohjaa jakaessasi sisältöä jakonäkymästä. Pohjien avulla voit muotoilla kaapattua verkkosisältöä tiedoilla, kuten sivun otsikko, tekijä, lähdesivusto ja julkaisupäivämäärä.

Sijainnin määrittäminen pohjan kanssa:

1. Avaa Obsidian iOS:n jakonäkymästä.
2. Napauta nykyistä sijaintia työkalupalkissa.
3. Napauta **+**-painiketta luodaksesi uuden sijainnin.
4. Anna sijainnille nimi.
5. Valitse holvi.
6. Aseta **Toiminto**-kohtaan **Uusi muistiinpano**.
7. Napauta **Valinnainen**-osiossa **Pohja**.
8. Valitse muistiinpano holvistasi käytettäväksi pohjana.
9. Napauta **Tallenna** tallentaaksesi sijainnin.

![[ios-share-sheet-set-template.png|400]]

Kun jaat linkin tätä sijaintia käyttäen, Obsidian käyttää ensin pohjaa ja lisää sitten jaetun sisällön.

Tuetut pohjan paikanvaraajat:

| Paikanvaraaja | Kuvaus |
| --- | --- |
| `{{author}}` | Artikkelin tekijä |
| `{{description}}` | Artikkelin kuvaus tai tiivistelmä |
| `{{domain}}` | Verkkosivuston verkkotunnus |
| `{{favicon}}` | Verkkosivuston faviconin URL |
| `{{image}}` | Artikkelin pääkuvan URL |
| `{{published}}` | Artikkelin julkaisupäivämäärä oletuspäivämäärämuodossa |
| `{{published: YYYY-MM-DD}}` | Julkaisupäivämäärä mukautetulla muodolla |
| `{{site}}` | Verkkosivuston nimi |
| `{{title}}` | Artikkelin otsikko |
| `{{url}}` | Artikkelin URL |
| `{{wordCount}}` | Kaapatun sisällön sanojen kokonaismäärä |

Voit myös käyttää vakiomuotoisia päivämäärän ja ajan paikanvaraajia:

| Paikanvaraaja | Kuvaus |
| --- | --- |
| `{{date}}` | Nykyinen päivämäärä |
| `{{date: YYYY-MM-DD}}` | Nykyinen päivämäärä mukautetulla muodolla |
| `{{time}}` | Nykyinen kellonaika |
| `{{time: HH:mm}}` | Nykyinen kellonaika mukautetulla muodolla |

## Siri-integraatio

Voit käyttää Sirin puhekomentoja vuorovaikutukseen Obsidianin kanssa:

- "Capture using Obsidian"
- "Capture to Obsidian"
- "Open my daily note in Obsidian"
- "Search in Obsidian"

## Spotlight-integraatio

Kun haet "Obsidian" iOS:n Spotlightissa, näet pikatoiminnot:
- Uusi muistiinpano
- Hae
- Päivän muistiinpano
