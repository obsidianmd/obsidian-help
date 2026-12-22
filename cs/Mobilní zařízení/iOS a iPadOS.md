---
permalink: ios
aliases:
  - Obsidian pro iOS a iPadOS
---
Mobilní aplikace Obsidian pro iOS a iPadOS přináší výkonné možnosti psaní poznámek na váš iPhone a iPad. Můžete si ji stáhnout z [Apple App Store](https://apps.apple.com/us/app/obsidian-connected-notes/id1557175442).

Tato stránka pokrývá funkce specifické pro iOS, včetně widgetů, integrace se Siri a Zkratek.

## Synchronizace

Informace o synchronizaci poznámek mezi zařízeními najdete v [[Synchronizace poznámek mezi zařízeními]].

## Widgety

Obsidian pro iOS nabízí několik widgetů pro rychlé akce s vaším trezorem.

> [!note] Poznámka
> Widgety jsou dostupné na iOS a iPadOS 18 a vyšším.
> Widgety nejsou dostupné při použití „Vyžadovat Face ID" pro odemknutí aplikace.

### Widgety pro zamykací obrazovku a Ovládací centrum

Widgety pro zamykací obrazovku a Ovládací centrum umožňují:
- Otevřít Rychlé zachycení
- Vytvořit novou poznámku
- Otevřít konkrétní poznámku
- Otevřít denní poznámku
- Otevřít hledání
- Otevřít Obsidian

### Widgety pro domovskou obrazovku

Widgety pro domovskou obrazovku umožňují:
- Otevřít Rychlé zachycení
- Vytvořit poznámku
- Zobrazit poznámku
- Otevřít denní poznámku

### Přizpůsobení widgetů

Widgety můžete přizpůsobit svému pracovnímu postupu, například zvolit, který trezor použít, nebo určit konkrétní poznámku k otevření.

- **Widgety na domovské obrazovce:** Klepněte a podržte widget, poté vyberte **Upravit widget**.
- **Widgety na zamykací obrazovce:** Dotkněte se a podržte zamykací obrazovku, klepněte na **Přizpůsobit**, vyberte zamykací obrazovku a poté klepněte na widget, který chcete přizpůsobit.
- **Widgety v Ovládacím centru:** Otevřete Ovládací centrum, klepněte na tlačítko **+** vlevo nahoře pro zahájení úprav, poté klepněte na widget, který chcete přizpůsobit.

Možnosti konfigurace widgetu **Nová poznámka**:

![[ios-new-note-configuration.png|400]]

Možnosti konfigurace widgetu **Zobrazit poznámku**:

![[ios-view-note-configuration.png|400]]

## Rychlé zachycení

Rychlé zachycení umožňuje uložit text do vašeho trezoru ze zamykací obrazovky, Ovládacího centra, widgetů na domovské obrazovce nebo Zkratek bez čekání na načtení trezoru. V závislosti na vybraném umístění zachycení může Rychlé zachycení vytvořit novou poznámku nebo přidat text do existující poznámky.

![[ios-quick-capture-view.png|400]]

> [!note] Poznámka
> Rychlé zachycení vyžaduje Obsidian 1.14 nebo novější a iOS nebo iPadOS 26 nebo novější.

Zachycení textu:

1. Přidejte widget **Rychlé zachycení** na zamykací obrazovku, do Ovládacího centra nebo na domovskou obrazovku.
2. Klepněte na widget pro otevření Rychlého zachycení.
3. Zadejte text.
4. Pro změnu místa uložení textu klepněte na umístění zachycení v horní části obrazovky a vyberte jiné umístění.
5. Klepněte na zaškrtávací značku pro uložení textu.

**Poznámka**: Pokud jsou povoleny Live Activities, poznámka rychlého zachycení se zobrazí také na zamykací obrazovce a na podporovaných modelech iPhone v Dynamic Island. Klepněte na pruh nebo Live Activity pro pokračování v úpravách.

![[ios-quick-capture-live-activity.png|400]]

### Hlasové zachycení

Hlasové zachycení umožňuje nahrát hlasovou poznámku pomocí Rychlého zachycení. Obsidian přepisuje to, co říkáte, v reálném čase a může uložit nahrávku do vašeho trezoru spolu s přepisem.

Zachycení hlasové poznámky:

1. Otevřete Rychlé zachycení a klepněte na tlačítko mikrofonu v levém dolním rohu. Nahrávání začne okamžitě.
2. Mluvte svou poznámku. Přepis se zobrazuje v textové oblasti během řeči a můžete jej kdykoli upravit.
3. Klepněte na tlačítko nahrávání ve spodní části obrazovky pro pozastavení a znovu klepněte pro pokračování.
4. Klepněte na zaškrtávací značku pro uložení přepisu a nahrávky do vybraného umístění zachycení.

![[ios-voice-capture.png|400]]

Nahrávání můžete také spustit přímo z widgetu. Při přizpůsobování widgetu Rychlého zachycení zvolte akci ze sekce **Hlasové zachycení**.

Nahrávání pokračuje, i když minimalizujete Rychlé zachycení nebo zamknete zařízení. Během nahrávání zamykací obrazovka a Dynamic Island zobrazují živý přepis a časovač. Klepněte na časovač pro pozastavení nebo pokračování nahrávání.

![[ios-voice-capture-live-activity.png|400]]

#### Nastavení hlasového zachycení

Pro změnu nastavení hlasového zachycení klepněte na ikonu ozubeného kolečka v horní části obrazovky, když jste v hlasovém zachycení.

- **Jazyk**: Jazyk používaný pro přepis. Viz [[#Podporované jazyky]]. Vyberte **Žádný** pro vypnutí přepisu a nahrávání pouze zvuku.
- **Mikrofon**: Mikrofon používaný pro nahrávání, například vestavěný mikrofon nebo připojený headset.
- **Uložit zvukový soubor**: Zda se má nahrávka uložit do vašeho trezoru.
- **Zvuk z jiných aplikací**: Co se stane s hudbou nebo jiným zvukem, který přehrává, když nahráváte: **Pokračovat v přehrávání**, **Snížit hlasitost** nebo **Pozastavit**. Změny se projeví od dalšího nahrávání.

#### Podporované jazyky

Hlasové zachycení umí přepisovat řeč v následujících jazycích. Některá zařízení podporují méně jazyků a dostupné jazyky se mohou měnit s aktualizacemi iOS. Pokud váš jazyk není dostupný, stále můžete nahrávat zvuk bez přepisu.

- Bangla
- Kantonština
- Čínština
- Angličtina
- Francouzština
- Němčina
- Gudžarátština
- Hindština
- Italština
- Japonština
- Kannadština
- Kašmírština
- Korejština
- Maithilština
- Malajálamština
- Maráthština
- Nepálština
- Urijština
- Portugalština
- Paňdžábština
- Španělština
- Tamilština
- Telugština
- Urdština

### Umístění zachycení

Umístění zachycení určují, kam Rychlé zachycení uloží váš text. Umístění zachycení může:

- Vytvořit novou poznámku ve vybrané složce s volitelnou šablonou a vlastním názvem poznámky.
- Připojit nebo vložit text na začátek vaší denní poznámky.
- Připojit nebo vložit text na začátek poznámky v záložkách.
- Připojit nebo vložit text na začátek jiné poznámky, kterou vyberete.

Vytvoření umístění zachycení:
1. Otevřete Rychlé zachycení.
2. Klepněte na umístění zachycení v horní části obrazovky.
3. Klepněte na tlačítko plus (+).
4. Vyberte chování a nakonfigurujte volitelná nastavení.
5. Klepněte na **Uložit**.

Můžete také použít **Otevřít poznámku po zachycení** pro zvolení, zda Obsidian otevře cílovou poznámku po uložení zachycení.

![[ios-quick-capture-locations.png|400]]

![[ios-quick-capture-config.png|400]]

### Šablony Rychlého zachycení

Pro formátování zachyceného textu můžete použít šablonu. Šablony Rychlého zachycení podporují následující zástupné symboly:

| Zástupný symbol | Popis |
| --- | --- |
| `{{content}}` | Zachycený text |
| `{{date}}` | Aktuální datum |
| `{{time}}` | Aktuální čas |
| `{{latitude}}` | Aktuální zeměpisná šířka |
| `{{longitude}}` | Aktuální zeměpisná délka |
| `{{shortAddress}}` | Zkrácená forma aktuální adresy |
| `{{fullAddress}}` | Úplná aktuální adresa |
| `{{googleMapsLink}}` | Odkaz na Google Maps s aktuální polohou |
| `{{appleMapsLink}}` | Odkaz na Apple Maps s aktuální polohou |
| `{{openStreetMapLink}}` | Odkaz na OpenStreetMap s aktuální polohou |

Pro konfiguraci widgetu Rychlého zachycení pro konkrétní umístění zachycení použijte kroky v [[#Přizpůsobení widgetů]]. Widgety na domovské obrazovce mohou zobrazovat více umístění zachycení.

![[ios-quick-capture-widget.png|400]]

## Zkratky

Obsidian se integruje s aplikací Zkratky od Apple, což umožňuje vytvářet výkonné automatizace. Dostupné zkratky zahrnují:

- **Rychlé zachycení** — Otevře Rychlé zachycení s nakonfigurovaným umístěním zachycení
- **Otevřít záložku** — Otevře poznámku ze záložek ve vašem trezoru
- **Otevřít novou poznámku** — Vytvoří novou poznámku ve vašem trezoru
- **Otevřít denní poznámku** — Přejde přímo na dnešní denní poznámku
- **Zachytit do denní poznámky** — Připojí nebo vloží text na začátek denní poznámky bez otevření aplikace Obsidian
- **Zachytit do záložky** — Připojí nebo vloží text na začátek poznámky v záložkách bez otevření aplikace Obsidian
- **Získat poznámku ze záložek** — Získá text z poznámky v záložkách
- **Získat denní poznámku** — Získá text z denní poznámky
- **Hledat v trezoru** — Vyhledá klíčové slovo ve vašem trezoru
- **Přidat odkaz do záložek** — Přidá webový odkaz do vašich záložek
- **Otevřít Obsidian** — Otevře Obsidian

Zkratky pro zachycení jsou obzvláště užitečné pro rychlé psaní poznámek, protože umožňují přidat obsah do poznámky na pozadí.

## Sdílený list

Sdílený list Obsidian umožňuje zachytit obsah z webových stránek. Funguje také s aplikacemi jako YouTube a dalšími sociálními sítěmi.

> [!note]
> - Nativní sdílený list je dostupný na iOS a iPadOS 18 a vyšším.
> - Funkce sdíleného listu popsané v této sekci vyžadují Obsidian 1.13.0 nebo novější.

Použijte sdílený list k rychlému odeslání obsahu z jiné aplikace do Obsidian:
1. V jiné aplikaci klepněte na tlačítko **Sdílet**.
2. Vyberte **Obsidian**.
3. Zvolte umístění.
4. Zkontrolujte nebo upravte zachycený obsah.
5. Klepněte na **Uložit**.

![[ios-share-sheet-extension.png|400]]

### Umístění

Umístění vám umožňují rozhodnout, kam má sdílený obsah směřovat, než jej uložíte.

Umístění mohou zachytit do:
- **Nová poznámka** — Vytvoří novou poznámku v trezoru nebo složce.
- **Denní poznámka** — Připojí nebo vloží obsah na začátek dnešní denní poznámky.
- **Poznámka v záložkách** — Připojí nebo vloží obsah na začátek poznámky v záložkách.
- **Poznámka** — Zvolí existující poznámku ve vašem trezoru.
- **Nová záložka** — Uloží sdílenou URL do záložek Obsidian.

![[ios-share-sheet-locations.png|400]]

### Přizpůsobení umístění

Můžete vytvořit umístění pro běžné pracovní postupy, například ukládání článků do schránky příchozích, připojování citátů k denní poznámce nebo přidávání odkazů do záložek.

Přizpůsobení umístění:

1. Otevřete Obsidian ze sdíleného listu iOS.
2. Klepněte na aktuální umístění v nástrojovém panelu.
3. Klepněte na tlačítko **+** pro vytvoření nového umístění, nebo vyberte existující umístění k úpravě.
4. Zvolte trezor, chování a volitelná nastavení.

V závislosti na typu `Chování` můžete konfigurovat volby jako:
- Složka
- Šablona
- Skupina záložek
- Pozice připojení na začátek nebo konec
- Zda sdílené odkazy zachytí **Celý text** nebo pouze **URL**

![[ios-share-sheet-add-location.png|400]]

### Použití šablony při sdílení

Při sdílení obsahu ze sdíleného listu můžete použít šablonu. Šablony umožňují formátovat zachycený webový obsah s detaily jako název stránky, autor, zdrojový web a datum publikace.

Nastavení umístění se šablonou:

1. Otevřete Obsidian ze sdíleného listu iOS.
2. Klepněte na aktuální umístění v nástrojovém panelu.
3. Klepněte na tlačítko **+** pro vytvoření nového umístění.
4. Zadejte název umístění.
5. Vyberte trezor.
6. Nastavte **Chování** na **Nová poznámka**.
7. V sekci **Volitelné** klepněte na **Šablona**.
8. Vyberte poznámku z vašeho trezoru, kterou chcete použít jako šablonu.
9. Klepněte na **Uložit** pro uložení umístění.

![[ios-share-sheet-set-template.png|400]]

Když sdílíte odkaz pomocí tohoto umístění, Obsidian nejprve aplikuje šablonu a poté přidá sdílený obsah.

Podporované zástupné symboly šablony:

| Zástupný symbol | Popis |
| --- | --- |
| `{{author}}` | Autor článku |
| `{{description}}` | Popis nebo shrnutí článku |
| `{{domain}}` | Doménové jméno webu |
| `{{favicon}}` | URL faviconu webu |
| `{{image}}` | URL hlavního obrázku článku |
| `{{published}}` | Datum publikace článku ve výchozím formátu data |
| `{{published: YYYY-MM-DD}}` | Datum publikace ve vlastním formátu data |
| `{{site}}` | Název webu |
| `{{title}}` | Název článku |
| `{{url}}` | URL článku |
| `{{wordCount}}` | Celkový počet slov v extrahovaném obsahu |

Můžete také použít standardní zástupné symboly šablony pro datum a čas:

| Zástupný symbol | Popis |
| --- | --- |
| `{{date}}` | Aktuální datum |
| `{{date: YYYY-MM-DD}}` | Aktuální datum ve vlastním formátu |
| `{{time}}` | Aktuální čas |
| `{{time: HH:mm}}` | Aktuální čas ve vlastním formátu |

## Integrace se Siri

K interakci s Obsidian můžete používat hlasové příkazy Siri:

- „Capture using Obsidian"
- „Capture to Obsidian"
- „Open my daily note in Obsidian"
- „Search in Obsidian"

## Integrace se Spotlight

Při hledání „Obsidian" ve Spotlight na iOS uvidíte rychlé akce:
- Nová poznámka
- Hledat
- Denní poznámka
