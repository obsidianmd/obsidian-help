---
permalink: keyboard
publish: true
mobile: true
description: 'Käytä ja mukauta editorin työkalupalkkia, muotoilunäppäimistöä ja Markdown-peliohjaintaa mobiililaitteella.'
---
[[iOS ja iPadOS|iOS]]- ja [[Android]]-laitteilla Obsidian lisää työkalupalkin järjestelmän näppäimistön yläpuolelle sekä kaksi näppäimistöä Markdown-muokkausta varten:

- [[#Muokkaimen työkalupalkki]] lisää linkkejä ja liitteitä sekä suorittaa komentoja.
- [[#Muotoilunäppäimistö]] muotoilee tekstiä.
- [[#Markdown Gamepad]] siirtää kohdistinta, valitsee tekstiä sekä muokkaa lohkoja ja taulukoita.

## Muokkaimen työkalupalkki

Muokkaimen työkalupalkki on painikkeista koostuva rivi näppäimistön yläpuolella. Pyyhkäise työkalupalkissa vasemmalle tai oikealle nähdäksesi lisää painikkeita.

![[ios-editor-toolbar.png|386]]

Oletuksena siinä on seuraavat painikkeet:

- ![[lucide-paperclip.svg#icon]] **Lisää liite** lisää tiedoston, piirroksen, skannauksen tai valokuvan. Katso [[Liitteet#Liitteen lisääminen mobiililaitteella|Lisää liite mobiililaitteella]].
- ![[lucide-command.svg#icon]] **Komennot** avaa haettavan luettelon komennoista.
- ![[lucide-link.svg#icon]] **Lisää linkki** lisää [[Sisäiset linkit|sisäisen linkin]]. Paina ja pidä painettuna lisätäksesi sen sijaan upoteen tai ulkoisen linkin.
- ![[lucide-undo-2.svg#icon]] **Kumoa** ja ![[lucide-redo-2.svg#icon]] **Tee uudelleen** siirtyvät taakse- ja eteenpäin muokkaushistoriassa.
- ![[obsidian-icon-upper-lowercase.svg#icon]] **Muotoilunäppäimistö** avaa [[#Muotoilunäppäimistö|muotoilunäppäimistön]].
- ![[lucide-list-plus.svg#icon]] **Lohkonäppäimistö** avaa [[#Markdown Gamepad|Markdown Gamepadin]].
- **Tilannekohtaiset valinnat** riippuvat kohdistimen sijainnista.

### Tilannekohtaiset valinnat

Työkalupalkki lisää painikkeita, kun kohdistin on jossakin seuraavista lohkoista:

- **Luettelo** — Sisennä tai ulonna kohde, siirrä sitä ylös tai alas tai vaihda luettelon tyyppiä.
- **Taulukko** — Lisää tai poista rivejä ja sarakkeita tai siirrä riviä ylös tai alas.
- **Koodilohko** — Valitse kieli.
- **Nostolaatikko** — Valitse tyyppi.

### Muokkaimen työkalupalkin mukauttaminen

1. Avaa **[[Asetukset]] → Käyttöliittymä → Muokkaimen työkalupalkki**.
2. Raahaa painiketta siirtääksesi sitä tai poista ne, joita et käytä.
3. Valitse **Lisää komento...** lisätäksesi painikkeen komennolle.

Palauttaaksesi oletuspainikkeen, valitse se kohdasta **Oletukset**. Peruuttaaksesi kaikki muutoksesi, valitse **Palauta oletus**.

### Komentoluettelon mukauttaminen

**Komennot**-painike näyttää ensin valitsemasi komennot ja sitten muut käytettävissä olevat komennot. Voit valita, mitkä näkyvät ensin:

1. Avaa **[[Asetukset]] → Käyttöliittymä → Muokkaimen komennot**.
2. **Komennot**-kohdassa raahaa komentoja järjestääksesi ne uudelleen tai poista ne, joita et käytä.
3. Lisätäksesi muokkauskomennon, valitse se kohdasta **Lisää komentoja**. Lisätäksesi minkä tahansa muun komennon, valitse **Lisää komento...**.

## Näppäimistöjen vaihtaminen

Muotoilunäppäimistö ja Markdown Gamepad korvaavat järjestelmän näppäimistön. Muistiinpanoa muokatessa käytä muokkaimen työkalupalkin painikkeita:

- Valitse ![[obsidian-icon-upper-lowercase.svg#icon]] avataksesi muotoilunäppäimistön.
- Valitse ![[lucide-list-plus.svg#icon]] avataksesi Markdown Gamepadin. Asetuksissa tämä painike on nimeltään **Lohkonäppäimistö**.
- Pyyhkäise näppäimillä vasemmalle tai oikealle siirtyäksesi kahden näppäimistön välillä. Gamepadissa aloita pyyhkäisy ohjainten ulkopuolelta.
- Valitse sama painike uudelleen palataksesi järjestelmän näppäimistöön.

Jos et näe näitä painikkeita, [[#Muokkaimen työkalupalkin mukauttaminen|lisää ne takaisin työkalupalkkiin]].

## Muotoilunäppäimistö

Valitse tekstiä ja valitse sitten näppäin muotoillaksesi sen. Jos mitään ei ole valittu, muotoilu kohdistuu kohdistimen kohdalla olevaan sanaan tai seuraavaan kirjoittamaasi tekstiin.

![[ios-formatting-keyboard.png|400]]

- **Otsikot** — Muuta rivi otsikoksi tai takaisin leipätekstiksi.
- **Teksti** — Lihavointi, kursivointi, yliviivaus, koodi ja korostus. Valitse korostusväri viereisellä näppäimellä.
- **Luettelot** — Luettelomerkitty, numeroitu ja tehtäväluettelo. Sisennä tai ulonna kohde.
- **Linkit** — Lisää [[Sisäiset linkit|sisäinen linkki]] tai ulkoinen linkki. Järjestelmän näppäimistö palaa näkyviin, jotta voit kirjoittaa.
- **Kaavat ja alaviitteet** — Lisää rivin sisäinen kaava tai [[Muotoilun perussyntaksi#Alaviitteet|alaviite]].

Valitse korostettu näppäin uudelleen poistaaksesi kyseisen muotoilun.

## Markdown Gamepad

Markdown Gamepad on aseteltu peliohjainmaisesti: ohjain kummallakin puolella ja näppäimet niiden välissä.

![[ios-markdown-gamepad.png|400]]

- **Oikea ohjain** — Siirrä kohdistinta ylös, alas, vasemmalle tai oikealle. Pidä suuntaa painettuna jatkaaksesi liikkumista.
- **Vasen ohjain** — Siirrä riviä ylös tai alas ja sisennä tai ulonna se.
- **Keskimmäiset näppäimet** — Muuta rivi luetteloksi tai lainaukseksi tai lisää [[Nostolaatikot|nostolaatikko]], koodilohko, matematiikkalohko, upote tai taulukko. Valitse nostolaatikon tyyppi tai koodikielen viereisellä näppäimellä.
- **Roskakori** — Poista kappale.
- **Valitse** — Ota valinta käyttöön tai pois käytöstä. Tämä näppäin on **Roskakori**-painikkeen vieressä.

### Tekstin valitseminen

Kun valinta on käytössä, ohjaimet ja näppäimet muuttuvat:

![[ios-markdown-gamepad-select.png|400]]

- Vasen ohjain siirtää valinnan alkua ja oikea ohjain siirtää valinnan loppua.
- Keskimmäiset näppäimet leikkaavat, kopioivat ja liittävät.
- **Valitse lohko** valitsee kohdistimen kohdalla olevan lohkon. Näppäin muuttuu sitten **Valitse kaikki** -painikkeeksi koko muistiinpanolle ja sen jälkeen **Poista valinnat** -painikkeeksi. Taulukon solussa se valitsee solun tekstin.
- **Roskakori** poistaa valitun tekstin.

Valinta poistuu käytöstä myös, kun suljet näppäimistön.

### Taulukoiden muokkaaminen

Kun kohdistin on [[Muotoilun lisäsyntaksi#Taulukot|taulukossa]], näppäimet muuttuvat taulukon ohjaimiksi:

![[ios-markdown-gamepad-table.png|400]]

- **Vasen ohjain** — Siirrä riviä ylös tai alas tai saraketta vasemmalle tai oikealle.
- **Keskimmäiset näppäimet** — Lisää, kahdenna tai poista rivi tai sarake ja tasaa sarake vasemmalle, keskelle tai oikealle. Valitse käytössä oleva tasaus uudelleen nollataksesi sen.
- **Roskakori** — Poista taulukko.
