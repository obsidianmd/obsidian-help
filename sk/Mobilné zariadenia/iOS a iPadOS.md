---
permalink: ios
aliases:
  - Obsidian pre iOS a iPadOS
---
Mobilná aplikácia Obsidian pre iOS a iPadOS prináša výkonné možnosti tvorby poznámok na váš iPhone a iPad. Môžete si ju stiahnuť z [Apple App Store](https://apps.apple.com/us/app/obsidian-connected-notes/id1557175442).

Táto stránka pokrýva funkcie špecifické pre iOS vrátane widgetov, integrácie so Siri a Skratiek.

## Synchronizácia

Informácie o synchronizácii poznámok medzi zariadeniami nájdete v časti [[Synchronizácia poznámok medzi zariadeniami]].

## Widgety

Obsidian pre iOS ponúka niekoľko widgetov na rýchle akcie s vaším trezorom.

> [!note] Poznámka
> Widgety sú dostupné na iOS a iPadOS 18 a vyšších verziách.
> Widgety nie sú dostupné pri použití funkcie „Vyžadovať Face ID" na odomknutie aplikácie.

### Widgety na zamykacej obrazovke a v Centre ovládania

Widgety na zamykacej obrazovke a v Centre ovládania umožňujú:
- Otvoriť rýchle zachytávanie
- Vytvoriť novú poznámku
- Otvoriť konkrétnu poznámku
- Otvoriť dennú poznámku
- Otvoriť hľadanie
- Otvoriť Obsidian

### Widgety na domovskej obrazovke

Widgety na domovskej obrazovke umožňujú:
- Otvoriť rýchle zachytávanie
- Vytvoriť poznámku
- Zobraziť poznámku
- Otvoriť dennú poznámku

### Prispôsobenie widgetov

Widgety si môžete prispôsobiť podľa vášho pracovného postupu, napríklad vybrať, ktorý trezor sa má použiť, alebo určiť konkrétnu poznámku na otvorenie.

- **Widgety na domovskej obrazovke:** Ťuknite a podržte widget, potom vyberte **Upraviť widget**.
- **Widgety na zamykacej obrazovke:** Dotknite sa a podržte zamykaciu obrazovku, ťuknite na **Prispôsobiť**, vyberte zamykaciu obrazovku a potom ťuknite na widget, ktorý chcete prispôsobiť.
- **Widgety v Centre ovládania:** Otvorte Centrum ovládania, ťuknite na tlačidlo **+** vľavo hore pre začatie úprav a potom ťuknite na widget, ktorý chcete prispôsobiť.

Možnosti konfigurácie widgetu **Nová poznámka**:

![[ios-new-note-configuration.png|400]]

Možnosti konfigurácie widgetu **Zobraziť poznámku**:

![[ios-view-note-configuration.png|400]]

## Rýchle zachytávanie

Rýchle zachytávanie vám umožňuje uložiť text do vášho trezoru z widgetov na zamykacej obrazovke, v Centre ovládania, na domovskej obrazovke alebo zo Skratiek bez čakania na načítanie trezoru. V závislosti od zvoleného umiestnenia zachytávania môže rýchle zachytávanie vytvoriť novú poznámku alebo pridať text do existujúcej poznámky.

![[ios-quick-capture-view.png|400]]

> [!note] Poznámka
> Rýchle zachytávanie vyžaduje Obsidian 1.14 alebo novší a iOS alebo iPadOS 26 alebo novší.

Zachytenie textu:

1. Pridajte widget **Rýchle zachytávanie** na zamykaciu obrazovku, do Centra ovládania alebo na domovskú obrazovku.
2. Ťuknite na widget pre otvorenie rýchleho zachytávania.
3. Zadajte text.
4. Pre zmenu miesta uloženia textu ťuknite na umiestnenie zachytávania v hornej časti obrazovky a vyberte iné umiestnenie.
5. Ťuknite na zaškrtávacie políčko pre uloženie textu.

**Poznámka**: Ak sú povolené Live Activities, poznámka rýchleho zachytávania sa zobrazí aj na zamykacej obrazovke a na podporovaných modeloch iPhone v Dynamic Island. Ťuknite na lištu alebo Live Activity pre pokračovanie v úpravách.

![[ios-quick-capture-live-activity.png|400]]

### Hlasové zachytávanie

Hlasové zachytávanie vám umožňuje nahrať hlasovú poznámku pomocou rýchleho zachytávania. Obsidian prepisuje to, čo hovoríte, v reálnom čase a môže uložiť nahrávku do vášho trezoru spolu s prepisom.

Zachytenie hlasovej poznámky:

1. Otvorte rýchle zachytávanie a ťuknite na tlačidlo mikrofónu v ľavom dolnom rohu. Nahrávanie sa spustí okamžite.
2. Hovorte svoju poznámku. Prepis sa zobrazuje v textovej oblasti počas rozprávania a môžete ho kedykoľvek upraviť.
3. Ťuknite na tlačidlo nahrávania v dolnej časti obrazovky pre pozastavenie a opätovným ťuknutím pokračujte.
4. Ťuknite na zaškrtávacie políčko pre uloženie prepisu a nahrávky do vybraného umiestnenia zachytávania.

![[ios-voice-capture.png|400]]

Nahrávanie môžete spustiť aj priamo z widgetu. Pri prispôsobovaní widgetu rýchleho zachytávania vyberte akciu zo sekcie **Hlasové zachytávanie**.

Nahrávanie pokračuje, aj keď minimalizujete rýchle zachytávanie alebo zamknete zariadenie. Počas nahrávania zamykacia obrazovka a Dynamic Island zobrazujú živý prepis a časovač. Ťuknite na časovač pre pozastavenie alebo obnovenie nahrávania.

![[ios-voice-capture-live-activity.png|400]]

#### Nastavenia hlasového zachytávania

Pre zmenu nastavení hlasového zachytávania ťuknite na ikonu ozubeného kolesa v hornej časti obrazovky počas hlasového zachytávania.

- **Jazyk**: Jazyk používaný na prepis. Pozrite si [[#Podporované jazyky]]. Vyberte **Žiadny** pre vypnutie prepisu a nahrávanie iba zvuku.
- **Mikrofón**: Mikrofón používaný na nahrávanie, napríklad vstavaný mikrofón alebo pripojený headset.
- **Uložiť zvukový súbor**: Či sa má nahrávka uložiť do vášho trezoru.
- **Zvuk z iných aplikácií**: Čo sa stane s hudbou alebo iným zvukom, ktorý sa prehráva počas nahrávania: **Pokračovať v prehrávaní**, **Znížiť hlasitosť** alebo **Pozastaviť**. Zmeny sa prejavia od ďalšieho nahrávania.

#### Podporované jazyky

Hlasové zachytávanie dokáže prepisovať reč v nasledujúcich jazykoch. Niektoré zariadenia podporujú menej jazykov a dostupné jazyky sa môžu meniť s aktualizáciami iOS. Ak váš jazyk nie je dostupný, stále môžete nahrávať zvuk bez prepisu.

- Bangla
- Kantončina
- Čínština
- Angličtina
- Francúzština
- Nemčina
- Gudžarátčina
- Hindčina
- Taliančina
- Japončina
- Kannadčina
- Kašmírčina
- Kórejčina
- Maithilčina
- Malajálamčina
- Maráthčina
- Nepálčina
- Uríjčina
- Portugalčina
- Pandžábčina
- Španielčina
- Tamilčina
- Telugčina
- Urdčina

### Umiestnenia zachytávania

Umiestnenia zachytávania určujú, kam rýchle zachytávanie uloží váš text. Umiestnenie zachytávania môže:

- Vytvoriť novú poznámku vo vybranom priečinku s voliteľnou šablónou a vlastným názvom poznámky.
- Pripojiť alebo predradiť text do vašej dennej poznámky.
- Pripojiť alebo predradiť text do poznámky uloženej ako záložka.
- Pripojiť alebo predradiť text do inej poznámky, ktorú vyberiete.

Vytvorenie umiestnenia zachytávania:
1. Otvorte rýchle zachytávanie.
2. Ťuknite na umiestnenie zachytávania v hornej časti obrazovky.
3. Ťuknite na tlačidlo plus (+).
4. Vyberte správanie a nakonfigurujte voliteľné nastavenia.
5. Ťuknite na **Uložiť**.

Môžete tiež použiť **Otvoriť poznámku po zachytení** na výber, či Obsidian otvorí cieľovú poznámku po uložení zachytenia.

![[ios-quick-capture-locations.png|400]]

![[ios-quick-capture-config.png|400]]

### Šablóny rýchleho zachytávania

Na formátovanie zachyteného textu môžete použiť šablónu. Šablóny rýchleho zachytávania podporujú nasledujúce zástupné symboly:

| Zástupný symbol | Popis |
| --- | --- |
| `{{content}}` | Zachytený text |
| `{{date}}` | Aktuálny dátum |
| `{{time}}` | Aktuálny čas |
| `{{latitude}}` | Aktuálna zemepisná šírka |
| `{{longitude}}` | Aktuálna zemepisná dĺžka |
| `{{shortAddress}}` | Skrátená forma aktuálnej adresy |
| `{{fullAddress}}` | Úplná aktuálna adresa |
| `{{googleMapsLink}}` | Odkaz na Google Maps s aktuálnou polohou |
| `{{appleMapsLink}}` | Odkaz na Apple Maps s aktuálnou polohou |
| `{{openStreetMapLink}}` | Odkaz na OpenStreetMap s aktuálnou polohou |

Pre konfiguráciu widgetu rýchleho zachytávania pre konkrétne umiestnenie zachytávania použite kroky v časti [[#Prispôsobenie widgetov]]. Widgety na domovskej obrazovke môžu zobrazovať viaceré umiestnenia zachytávania.

![[ios-quick-capture-widget.png|400]]

## Skratky

Obsidian sa integruje s aplikáciou Skratky od Apple, čo vám umožňuje vytvárať výkonné automatizácie. Dostupné skratky zahŕňajú:

- **Rýchle zachytávanie** — Otvorí rýchle zachytávanie pomocou nakonfigurovaného umiestnenia zachytávania
- **Otvoriť záložku** — Otvorí poznámku uloženú ako záložka z vášho trezoru
- **Otvoriť novú poznámku** — Vytvorí novú poznámku vo vašom trezore
- **Otvoriť dennú poznámku** — Prejde priamo na dnešnú dennú poznámku
- **Zachytiť do dennej poznámky** — Pripojí alebo predradí text do dennej poznámky bez otvorenia aplikácie Obsidian
- **Zachytiť do záložky** — Pripojí alebo predradí text do poznámky uloženej ako záložka bez otvorenia aplikácie Obsidian
- **Získať poznámku zo záložky** — Získa text z poznámky uloženej ako záložka
- **Získať dennú poznámku** — Získa text z dennej poznámky
- **Hľadať v trezore** — Vyhľadá kľúčové slovo vo vašom trezore
- **Uložiť odkaz do záložiek** — Pridá webový odkaz do vašich záložiek
- **Otvoriť Obsidian** — Otvorí Obsidian

Skratky na zachytávanie sú obzvlášť užitočné na rýchle zapisovanie poznámok, pretože umožňujú pridať obsah do poznámky na pozadí.

## Rozhranie zdieľania

Rozhranie zdieľania Obsidian vám umožňuje zachytávať obsah z webových stránok. Funguje aj s aplikáciami ako YouTube a ďalšími sociálnymi sieťami.

> [!note]
> - Natívne rozhranie zdieľania je dostupné na iOS a iPadOS 18 a vyšších verziách.
> - Funkcie rozhrania zdieľania popísané v tejto sekcii vyžadujú Obsidian 1.13.0 alebo novší.

Použite rozhranie zdieľania na rýchle odoslanie obsahu z inej aplikácie do Obsidian:
1. V inej aplikácii ťuknite na tlačidlo **Zdieľať**.
2. Vyberte **Obsidian**.
3. Zvoľte umiestnenie.
4. Skontrolujte alebo upravte zachytený obsah.
5. Ťuknite na **Uložiť**.

![[ios-share-sheet-extension.png|400]]

### Umiestnenia

Umiestnenia vám umožňujú rozhodnúť, kam má zdieľaný obsah smerovať pred jeho uložením.

Umiestnenia môžu zachytávať do:
- **Nová poznámka** — Vytvoriť novú poznámku v trezore alebo priečinku.
- **Denná poznámka** — Pripojiť alebo predradiť obsah do dnešnej dennej poznámky.
- **Poznámka uložená ako záložka** — Pripojiť alebo predradiť obsah do poznámky uloženej ako záložka.
- **Poznámka** — Vybrať existujúcu poznámku vo vašom trezore.
- **Nová záložka** — Uložiť zdieľanú URL do záložiek Obsidian.

![[ios-share-sheet-locations.png|400]]

### Prispôsobenie umiestnení

Môžete vytvárať umiestnenia pre bežné pracovné postupy, ako napríklad ukladanie článkov do priečinka prijatých, pripájanie citátov do dennej poznámky alebo pridávanie odkazov do záložiek.

Prispôsobenie umiestnení:

1. Otvorte Obsidian z rozhrania zdieľania iOS.
2. Ťuknite na aktuálne umiestnenie v paneli nástrojov.
3. Ťuknite na tlačidlo **+** pre vytvorenie nového umiestnenia, alebo vyberte existujúce umiestnenie na úpravu.
4. Vyberte trezor, správanie a voliteľné nastavenia.

V závislosti od typu `Správanie` môžete konfigurovať možnosti ako:
- Priečinok
- Šablóna
- Skupina záložiek
- Pozícia pripojenia alebo predradenia
- Či zdieľané odkazy zachytávajú **Celý text** alebo iba **URL**

![[ios-share-sheet-add-location.png|400]]

### Použitie šablóny pri zdieľaní

Pri zdieľaní obsahu z rozhrania zdieľania môžete použiť šablónu. Šablóny vám umožňujú formátovať zachytený webový obsah s detailmi ako názov stránky, autor, zdrojová webová stránka a dátum publikácie.

Nastavenie umiestnenia so šablónou:

1. Otvorte Obsidian z rozhrania zdieľania iOS.
2. Ťuknite na aktuálne umiestnenie v paneli nástrojov.
3. Ťuknite na tlačidlo **+** pre vytvorenie nového umiestnenia.
4. Zadajte názov umiestnenia.
5. Vyberte trezor.
6. Nastavte **Správanie** na **Nová poznámka**.
7. V sekcii **Voliteľné** ťuknite na **Šablóna**.
8. Vyberte poznámku z vášho trezoru, ktorá sa použije ako šablóna.
9. Ťuknite na **Uložiť** pre uloženie umiestnenia.

![[ios-share-sheet-set-template.png|400]]

Keď zdieľate odkaz pomocou tohto umiestnenia, Obsidian najprv aplikuje šablónu a potom pridá zdieľaný obsah.

Podporované zástupné symboly šablóny:

| Zástupný symbol | Popis |
| --- | --- |
| `{{author}}` | Autor článku |
| `{{description}}` | Popis alebo zhrnutie článku |
| `{{domain}}` | Názov domény webovej stránky |
| `{{favicon}}` | URL ikony webovej stránky |
| `{{image}}` | URL hlavného obrázku článku |
| `{{published}}` | Dátum publikácie článku v predvolenom formáte dátumu |
| `{{published: YYYY-MM-DD}}` | Dátum publikácie vo vlastnom formáte dátumu |
| `{{site}}` | Názov webovej stránky |
| `{{title}}` | Názov článku |
| `{{url}}` | URL článku |
| `{{wordCount}}` | Celkový počet slov v extrahovanom obsahu |

Môžete tiež použiť štandardné zástupné symboly šablóny pre dátum a čas:

| Zástupný symbol | Popis |
| --- | --- |
| `{{date}}` | Aktuálny dátum |
| `{{date: YYYY-MM-DD}}` | Aktuálny dátum vo vlastnom formáte |
| `{{time}}` | Aktuálny čas |
| `{{time: HH:mm}}` | Aktuálny čas vo vlastnom formáte |

## Integrácia so Siri

Na interakciu s Obsidian môžete použiť hlasové príkazy Siri:

- „Capture using Obsidian"
- „Capture to Obsidian"
- „Open my daily note in Obsidian"
- „Search in Obsidian"

## Integrácia so Spotlight

Keď vyhľadáte „Obsidian" v iOS Spotlight, zobrazia sa rýchle akcie:
- Nová poznámka
- Hľadať
- Denná poznámka
