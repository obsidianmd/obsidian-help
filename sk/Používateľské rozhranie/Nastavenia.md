---
permalink: settings
publish: true
mobile: true
description: 'Naučte sa, ako prispôsobiť Obsidian prostredníctvom rozhrania Nastavenia.'
---
Nastavenia vám umožňujú prispôsobiť si prácu s Obsidian. Nakonfigurujte všeobecné možnosti, predvoľby editora, vzhľad, klávesové skratky a spravujte vstavané aj komunitné pluginy.

## Otvorenie nastavení

### Počítač

V [[Bočný panel#Otvorenie skrytých bočných panelov|bočnom paneli]] vyberte **[[Nastavenia]]** ![[lucide-cog.svg#icon]]. Nastavenia môžete otvoriť aj pomocou [[Paleta príkazov|palety príkazov]].

### Mobil

V bočnom paneli vyberte **[[Nastavenia]]** ![[lucide-cog.svg#icon]]. Nastavenia sa otvoria ako panel prekrývajúci aplikáciu.

## Organizácia nastavení

Nastavenia sú rozdelené do nasledujúcich kategórií:

- **Možnosti** — Základné nastavenia aplikácie vrátane [[#Všeobecné]], [[#Editor]], [[#Súbory a odkazy]], [[#Vzhľad]], [[#Rozhranie]] a [[#Klávesové skratky]].
- **[[Vstavané pluginy]]** — Vstavané pluginy, ktoré sa dodávajú s Obsidian.
- **[[Komunitné pluginy]]** — Pluginy tretích strán nainštalované z komunity.

## Všeobecné

Stránka Všeobecné obsahuje informácie o verzii, nastavenia aktualizácií, jazykové preferencie a správu účtu.

### Verzia a aktualizácie

Na vrchu stránky si pozrite aktuálnu verziu Obsidian a verziu inštalátora. Vyberte **Skontrolovať aktualizácie** na manuálnu kontrolu nových verzií alebo vyberte **[Zobraziť zoznam zmien](<https://obsidian.md/changelog/>)** na zobrazenie poznámok k verzii.

**Automatické aktualizácie**

Keď je povolené, Obsidian automaticky kontroluje nové verzie a upozorní vás, keď sú k dispozícii aktualizácie.

**Dostávať verzie s predbežným prístupom**

Automatická aktualizácia na najnovšie [[Verzie s predčasným prístupom]]. Tieto verzie obsahujú nové funkcie, ale môžu byť menej stabilné.

> [!info]+ Vyžaduje sa licencia Catalyst
> Táto možnosť je dostupná len pre používateľov s [[Licencia Catalyst|licenciou Catalyst]].

### Jazyk

Vyberte preferovaný jazyk pre rozhranie Obsidian. Vyberte **[[Preklady|Zistite, ako pridať nový jazyk do Obsidian]]** na prispenie prekladom.

### Nápoveda

Vyberte **[[Domov|Otvoriť]]** na prístup k zdrojom pomoci vrátane dokumentácie, komunitných fór a sprievodcov riešením problémov.

### Účet

Spravujte svoj účet Obsidian a licencie.

**Váš účet**

Zobrazte informácie o vašom účte vrátane mena používateľa a e-mailu. Vyberte **[Spravovať](https://obsidian.md/account)** na prístup k nastaveniam účtu alebo vyberte **Odhlásiť** na odhlásenie z aplikácie.

**Licencia Catalyst**

Zobrazte stav vašej licencie Catalyst. Ak máte aktívnu [[Licencia Catalyst|licenciu Catalyst]], zobrazí sa tu vaša úroveň licencie.

**Komerčná licencia**

Ak podporujete [Obsidian pre prácu](<https://obsidian.md/blog/free-for-work/>), vyberte **Aktivovať** na zadanie kľúča komerčnej licencie alebo vyberte **[Kúpiť](https://obsidian.md/account/commercial)** na zakúpenie licencie. Vyberte **[[Komerčná licencia|Viac informácií]]** pre informácie o komerčných licenciách.

### Formáty

Vyberte, ako sa v aplikácii zobrazujú dátumy a časy, napríklad v dátumových [[Úprava a formátovanie/Vlastnosti|vlastnostiach]].

- **Formát dátumu** — Určuje, ako sa zobrazujú dátumy. Predvolene sa dátumy zobrazujú podľa oblasti nastavenej v systéme.
- **Prvý deň v týždni** — Určuje, ktorým dňom sa v kalendároch začína týždeň. Platí len na počítači, pretože mobil používa systémový výber dátumu.
- **24-hodinový formát času** — Zobrazuje čas ako `14:00` namiesto `2:00 PM`.
- **Číslice** — Určuje, ktoré číslice sa používajú v názvoch denných poznámok, šablónach a ďalších formátovaných dátumoch. Toto nastavenie sa zobrazí, ak váš jazyk používa vlastné číslice, napríklad v arabčine alebo bengálčine.

### Rozšírené

#### Upozorniť ak spustenie trvá príliš dlho

Keď je povolené, Obsidian zobrazí upozornenie, ak je spustenie nezvyčajne pomalé. Upozornenie obsahuje diagnostické informácie o tom, čo spôsobuje oneskorenie. Vyberte ikonu časovača ![[lucide-timer.svg#icon]] vedľa tohto nastavenia na [[Nápoveda a podpora#Kontrola času spustenia|kontrolu času spustenia]].

#### Hardvérová akcelerácia

Zapnutie hardvérovej akcelerácie, ktorá používa GPU pre plynulejší chod aplikácie Obsidian. Ak ju vypnete, výkon aplikácie môže byť výrazne znížený, ale môže to vyriešiť niektoré zriedkavé problémy.

## Editor

Stránka Editor obsahuje nastavenia pre zobrazenie a úpravu poznámok.

### Otvoriť novú kartu v popredí

Pri otvorení odkazu v novej karte sa na ňu hneď prepne.

### Predvolené zobrazenie pre nové karty

Predvolené zobrazenie, v ktorom sa otvorí nová karta so súborom Markdown. Možnosti zahŕňajú:

- **Čítanie** — Zobrazí poznámku bez syntaxe Markdown. Pozrite si [[Zobrazenia a režim úprav#Režim čítania|režim čítania]].
- **Úpravy** — Formátuje Markdown počas písania. Pozrite si [[Zobrazenia a režim úprav#Živý náhľad|živý náhľad]].
- **Zdroj** — Zobrazí celú syntax Markdown. Pozrite si [[Zobrazenia a režim úprav#Režim zdroja|režim zdrojového kódu]].

### Zobraziť režim úprav v stavovom riadku

Zobrazenie prepínača režimu úprav v [[Stavový riadok|stavovom riadku]].

### Zobrazenie

#### Riadkový nadpis

Zobrazuje názov súboru ako editovateľný nadpis priamo v obsahu súboru. Riadkový nadpis funguje ako nadpis v rámci Obsidian, ale nepridáva nadpis do vašej poznámky.

#### Čitateľná dĺžka riadku

Obmedziť maximálnu dĺžku riadku. Na obrazovku sa zmestí menej obsahu, ale dlhé odseky budú čitateľnejšie.

#### Prísne zalomenia riadkov

Špecifikácia Markdown ignoruje jednoduché [[Základná syntax formátovania#Zalomenia riadkov|zalomenia riadkov]] v režime čítania. Vypnite toto nastavenie, aby boli jednoduché zalomenia riadkov viditeľné.

#### Vlastnosti v dokumente

Vyberte, ako sa [[Úprava a formátovanie/Vlastnosti|vlastnosti]] zobrazujú na vrchu poznámok. Vyberte **zdroj** na zobrazenie vlastností ako surový YAML.

#### Zbaliť nadpisy

[[Zrolovanie|Zrolujte]] celý obsah pod nadpisom výberom ikony zbalenia vedľa neho.

### Zbaliť odsadenia

[[Zrolovanie|Zrolujte]] časť odsadenia, napríklad zoznamy, výberom ikony zbalenia.

#### Čísla riadkov

Zobrazí čísla riadkov za ľavým okrajom.

#### Vodiace čiary odsadenia

Zobraziť vertikálne vodiace čiary medzi odrážkami pre vizuálnu orientáciu.

#### Sprava doľava (RTL)

Nastavenie smeru textu poznámok na zobrazenie sprava doľava.

#### Automatické párovanie zátvoriek

Automaticky spáruje zátvorky a úvodzovky.

#### Automatické párovanie Markdown syntaxe

Automaticky spáruje symboly pre tučné písmo, kurzívu, kód a ďalšie.

#### Inteligentné zoznamy

Automaticky nastaví odsadenie a správne umiestni položky zoznamu.

#### Používať tabulátor

Použiť tabulátory na odsadenie stlačením klávesu Tab. Vypnite toto na odsadenie pomocou 4 medzier.

#### Konvertovať vložené HTML na Markdown

Automatický prevod HTML na Markdown pri vkladaní a pretiahnutí z webových stránok.

Použite `Ctrl/Cmd+Shift+V` na vloženie HTML bez konverzie.

### Správanie

#### Kontrola pravopisu

Zapnúť kontrolu pravopisu. Vyberte ikonu ozubeného kolieska na odstránenie uložených položiek z vlastného slovníka.

#### Jazyky kontroly pravopisu

**Windows a Linux:**

Zvoľte jazyky pre kontrolu pravopisu. Vyberte ikonu plus (+) na pridanie jazykov. Na odstránenie jazyka vyberte X vedľa neho.

**macOS:**

Natívna kontrola pravopisu automaticky deteguje jazyk používaný operačným systémom.

#### Veľkosť odsadenia tabulátora

Počet medzier, ktoré sú ekvivalentné jednému tabulátoru.

### Rozšírené

#### Klávesové skratky Vim

Umožňuje používať klávesové skratky Vim pri úpravách.

## Súbory a odkazy

Stránka Súbory a odkazy obsahuje nastavenia pre správu súborov, odkazov a správanie trezoru.

### Predvolené umiestnenie novej poznámky

Kde sa umiestňujú novo vytvorené poznámky. Možnosti zahŕňajú:

- **Koreňový adresár trezoru** — Poznámky sa vytvárajú v koreňovom priečinku trezoru.
- **Rovnaký priečinok v akom je aktuálny súbor** — Poznámky sa vytvárajú v rovnakom priečinku ako aktuálne aktívna poznámka.
- **V priečinku uvedenom nižšie** — Poznámky sa vytvárajú v konkrétnom priečinku, ktorý si vyberiete.

Toto nastavenie sa neuplatňuje, keď [[Interné odkazy|interný odkaz]] obsahuje cestu k priečinku. Napríklad vytvorenie `[[Projekty/Tri zákony pohybu]]` vytvorí poznámku v priečinku `Projekty` relatívne ku koreňu trezoru.

### Predvolená šablóna pre nové poznámky

Vyberte poznámku, ktorej obsah sa pridá do každej prázdnej poznámky, ktorú vytvoríte napríklad príkazom **Nová poznámka**, v prieskumníkovi súborov, v Canvas alebo z odkazu na poznámku, ktorá ešte neexistuje. [[Každodenné poznámky|Denné poznámky]] a [[Unikátny tvorca poznámok|unikátne poznámky]] používajú vlastné šablóny.

### Predvolené umiestnenie pre nové prílohy

Kde sa umiestnia novo pridané [[Prílohy|prílohy]]. Možnosti zahŕňajú:

- **Koreňový adresár trezoru** — Prílohy sa umiestnia do koreňového priečinka trezoru.
- **V priečinku uvedenom nižšie** — Prílohy sa umiestnia do konkrétneho priečinka, ktorý si vyberiete.
- **Rovnaký priečinok v akom je aktuálny súbor** — Prílohy sa umiestnia do rovnakého priečinka ako aktuálne aktívna poznámka.
- **V podpriečinku pod aktuálnym priečinkom** — Prílohy sa umiestnia do podpriečinka v priečinku aktuálnej poznámky.

### Odkazy

#### Formát automaticky generovaných odkazov

Aké odkazy vložiť pri automatickom generovaní [[Interné odkazy|interných odkazov]]. Možnosti zahŕňajú:

- **Najkratšia možná cesta** — Používa najkratšiu unikátnu cestu k prepojenému súboru.
- **Relatívna cesta k súboru** — Používa cestu relatívnu k aktuálnemu súboru.
- **Absolútna cesta v trezore** — Používa úplnú cestu od koreňa trezoru.

#### Automaticky aktualizovať interné odkazy

Keď je povolené, Obsidian automaticky aktualizuje interné odkazy pri premenovaní súboru. Vypnite toto nastavenie, aby sa zobrazila výzva na aktualizáciu odkazov po premenovaní.

#### Používať wiki odkazy

Automaticky generovať wiki odkazy pre `[[odkazy]]` a `![[obrázky]]` namiesto Markdown odkazov a obrázkov. Vypnite túto možnosť na generovanie Markdown odkazov.

#### Zobraziť všetky typy súborov

Zobrazovať súbory s akoukoľvek príponou, aj tie, ktoré Obsidian nevie otvoriť priamo, aby ste na ne mohli odkazovať a zobraziť ich v prieskumníkovi súborov a rýchlom prepínači.

### Kôš

#### Potvrdenie odstránenia súboru

Opýtať sa pred odstránením súboru.

#### Odstránené súbory

Čo urobiť s odstránenými súbormi? Možnosti zahŕňajú:

- **Presunúť do systémového koša** — Súbory sa presunú do koša operačného systému.
- **Presunúť do koša Obsidian** — Súbory sa presunú do priečinka `.trash` vo vašom trezore.
- **Permanentné odstránenie** — Súbory sa natrvalo odstránia a nie je možné ich obnoviť.

### Rozšírené

#### Vylúčené súbory

Vylúčené súbory budú skryté v [[Hľadať|vyhľadávaní]], [[Graf|zobrazení grafu]] a neprepojených zmienkach ([[Spätné odkazy]] a [[Odchádzajúce odkazy]]) a menej viditeľné v [[Rýchly prepínač|rýchlom prepínači]] a návrhoch odkazov. Vyberte **Spravovať** na konfiguráciu vylúčených súborov.

#### Prepísanie priečinka konfigurácie

Použiť iný [[Konfiguračný priečinok|konfiguračný priečinok]] namiesto predvoleného. Musí začínať bodkou.

#### Povoliť URI callbacky

Povoliť použitie x-callback-url cez x-success alebo x-error pri spracovaní [[Obsidian URI|Obsidian URI]].

#### Obnoviť vyrovnávaciu pamäť trezoru

Obnoví [[Ako Obsidian ukladá dáta#Vyrovnávacia pamäť metadát|vyrovnávaciu pamäť metadát]] trezoru. Obnovenie vyrovnávacej pamäti môže trvať niekoľko sekúnd až minút v závislosti na veľkosti vášho trezoru. Vyberte **Obnoviť** na spustenie procesu.

## Vzhľad

Stránka Vzhľad obsahuje nastavenia na prispôsobenie toho, ako Obsidian vyzerá.

### Základná farebná schéma

Vyberte predvolenú farebnú tému pre Obsidian. Možnosti zahŕňajú:

- **Prispôsobiť systému** — Prispôsobí sa svetlému alebo tmavému režimu operačného systému.
- **Svetlá** — Používa svetlý režim.
- **Tmavá** — Používa tmavý režim.

### Farba akcentu

Vyberte farbu akcentu, ktorá sa bude používať v aplikácii. Na jej prispôsobenie použite nástroj na výber farby alebo ikonu obnovenia.

### Témy

Spravujte nainštalované [[Témy|témy]] a prehľadávajte komunitné témy. Vyberte **Spravovať** na zobrazenie a inštaláciu tém. Rozbaľovací zoznam zobrazuje aktuálne aktívnu tému. Ikona priečinka ![[lucide-folder-open.svg#icon]] otvorí priečinok tém vo vašom [[Konfiguračný priečinok|konfiguračnom priečinku]].

### Aktuálne komunitné témy

Zobrazuje počet komunitných tém, ktoré máte nainštalované.

### Písmo

#### Písmo používateľského rozhrania

Nastavenie základného písma pre všetky texty v aplikácii Obsidian. Vyberte **Spravovať** na výber vlastného písma alebo zadanie názvu písma.

#### Písmo textu

Nastavenie písma pre režim úprav a režim čítania. Vyberte **Spravovať** na výber vlastného písma alebo zadanie názvu písma.

#### Monospace písmo

Nastavenie písma pre bloky kódu a frontmatter. Vyberte **Spravovať** na výber vlastného písma alebo zadanie názvu písma.

#### Veľkosť písma

Veľkosť písma v pixeloch pre režim úprav a režim čítania. Veľkosť zmeníte výberom **−** alebo **+**.

Veľkosť písma sa ukladá samostatne na každom zariadení a nesynchronizuje sa cez [[Úvod do Obsidian Sync|Obsidian Sync]]. Na mobilných zariadeniach sa text a prvky rozhrania tiež škálujú podľa preferovanej veľkosti textu systému, vrátane veľkostí pre prístupnosť.

#### Rýchla zmena veľkosti písma

Upravte veľkosť písma pomocou `Ctrl+Scroll` (Windows/Linux) alebo `Cmd+Scroll` (macOS), alebo pomocou gesta priblíženia na trackpade. Môžete tiež použiť príkazy **Zväčšiť veľkosť písma** a **Zmenšiť veľkosť písma** v [[Paleta príkazov|palete príkazov]], alebo im priradiť [[Klávesové skratky|klávesové skratky]].

### Rozšírené

#### Vlastná ikona aplikácie

Nastavenie vlastnej ikony aplikácie. Vyberte **Vybrať** na výber súboru ikony (`.icns`, `.ico`, `.png` alebo `.svg`). Viac informácií o [[Vzhľad#Vlastná ikona aplikácie|vlastných ikonách aplikácie]].

#### Priehľadné okno

Pridá efekt priehľadnosti pre navodenie pocitu hĺbky. Vhodnejšie pre tmavý režim. Nepodporované na Linuxe.

> [!info]+ Len pre macOS
> Táto funkcia je primárne navrhnutá pre macOS. Viac informácií o [[Vzhľad#Priehľadnosť|priehľadnosti]].

### CSS snippety

Spravujte a zobrazujte [[CSS snippety]] uložené vo vašom trezore. CSS snippety sú uložené v `/vault/.obsidian/snippets/`. Vyberte ikonu obnovenia na opätovné načítanie snippetov alebo ikonu priečinka ![[lucide-folder-open.svg#icon]] na otvorenie priečinka snippetov.

## Rozhranie

Stránka Rozhranie obsahuje nastavenia prvkov aplikácie, ktoré sa zobrazujú okolo poznámok.

### Zobraziť nadpis karty

Zobrazovať nadpis na vrchu každej karty.

### Zobraziť pás s nástrojmi

Zobrazovať vertikálny panel nástrojov na kraji okna. V nových trezoroch je pás s nástrojmi skrytý. Viac informácií o [[Panel nástrojov|páse s nástrojmi]].

### Konfigurácia pásu s nástrojmi

Nastavenie príkazov zobrazených v páse s nástrojmi. Na počítači sa toto nastavenie zobrazí, keď je zapnutá možnosť **Zobraziť pás s nástrojmi**. Na mobilných zariadeniach sa zobrazí na tabletoch a na telefónoch s vypnutou možnosťou **Natívne rozhranie**.

> [!info]+ Konfigurácia pásu s nástrojmi na mobile
> Na mobile funguje prispôsobenie pásu s nástrojmi inak. Pozrite si [[Panel nástrojov#Mobil|Prispôsobenie pásu s nástrojmi na mobile]] pre podrobnosti.

### Mobil

#### Natívne rozhranie

Používa tlačidlá, ponuky a dialógové okná operačného systému. Predvolene je zapnuté na telefónoch so systémom iOS 26 alebo novším či Android 12 alebo novším. Viac informácií o [[Mobilná aplikácia#Natívne rozhranie|natívnom rozhraní]].

#### Celá obrazovka

Počas čítania automaticky skrýva prvky rozhrania. Len na telefónoch.

#### Plávajúca navigácia

Navigačné tlačidlá plávajú nad obsahom namiesto toho, aby boli ukotvené. V natívnom rozhraní plávajú vždy, preto je toto nastavenie skryté.

#### Navigácia

Vyberte tlačidlá, ktoré sa zobrazia v dolnej časti obrazovky. Dostupné na telefónoch so zapnutým nastavením **Natívne rozhranie**, okrem iPhone Duo. Zistite, ako [[Navigácia#Navigačný panel|prispôsobiť navigačný panel]].

#### Panel nástrojov editora

Vyberte tlačidlá, ktoré sa zobrazia nad klávesnicou. Zistite, ako [[Klávesnica#Prispôsobenie panela nástrojov editora|prispôsobiť panel nástrojov editora]].

#### Príkazy editora

Vyberte príkazy, ktoré sa zobrazia ako prvé v ponuke **Príkazy** na paneli nástrojov editora. Zistite, ako [[Klávesnica#Prispôsobenie zoznamu príkazov|prispôsobiť zoznam príkazov]].

#### Príkaz pri potiahnutí nadol

Vyberte príkaz, ktorý sa spustí pri potiahnutí nadol z hornej časti obrazovky. Viac informácií o [[Mobilná aplikácia#Príkaz potiahnutím nadol|príkaze pri potiahnutí nadol]].

### Rozšírené

#### Veľkosť priblíženia

Ovládanie celkového priblíženia aplikácie. Upravte pomocou posúvača.

#### Natívne menu

Menu v aplikácii sa bude zhodovať s operačným systémom. Menu nebude ovplyvnené témou.

#### Štýl rámčeku

Určuje štýl nadpisov okien Obsidian. Pre aplikovanie zmien je potrebný úplný reštart aplikácie. Možnosti zahŕňajú:

- **Obsidian rámček** — Používa vlastný rámček okna Obsidian.
- **Natívny rámček** — Používa predvolený rámček okna operačného systému.
- **Skrytý rámček** — Úplne skryje nadpisový riadok.

#### Otvoriť nastavenia v novom okne

Otvoriť nastavenia vo vlastnom okne namiesto vloženia v aplikácii.

## Klávesové skratky

Stránka [[Klávesové skratky]] vám umožňuje zobrazovať, nastavovať a prispôsobovať [[Klávesové skratky úprav|klávesové skratky]] pre príkazy v Obsidian.

Použite vyhľadávací panel na filtrovanie príkazov a vyberte ikonu filtra na zobrazenie len príkazov s priradenými klávesovými skratkami. Na pridanie klávesovej skratky vyberte ikonu plus (+) vedľa príkazu. Na odstránenie klávesovej skratky vyberte ikonu X vedľa kombinácie klávesov.

## Vstavané pluginy

[[Vstavané pluginy]] sú vstavané pluginy, ktoré sa dodávajú s Obsidian. Každý plugin pridáva konkrétnu funkcionalitu do aplikácie.

Na povolenie alebo zakázanie vstavaného pluginu vyberte prepínač vedľa názvu pluginu. Vyberte ikonu plus ![[lucide-plus-circle.svg#icon]] na zobrazenie [[Klávesové skratky|klávesových skratiek]] pre plugin. Vyberte ikonu nastavení ![[lucide-settings.svg#icon]] na otvorenie stránky nastavení pluginu.

Použite vyhľadávací panel na filtrovanie pluginov podľa názvu.

## Komunitné pluginy

[[Komunitné pluginy]] sú pluginy tretích strán vytvorené komunitou Obsidian. Prehľadávajte a inštalujte pluginy výberom **Prehľadávať**.

### Obmedzený režim

[[Bezpečnosť pluginov#Obmedzený režim|Obmedzený režim]] zakáže všetky komunitné pluginy z bezpečnostných dôvodov. Vyberte **Zapnúť a obnoviť** na povolenie obmedzeného režimu.

### Aktuálne pluginy

Zobrazuje počet komunitných pluginov, ktoré máte nainštalované. Vyberte **Skontrolovať aktualizácie** na kontrolu aktualizácií pluginov.

### Nainštalované pluginy

Zobrazte a spravujte nainštalované komunitné pluginy. Použite vyhľadávací panel na filtrovanie pluginov podľa názvu. Každý plugin má ikony pre nastavenia, klávesové skratky, financovanie, odinštalovanie a prepínač na jeho povolenie alebo zakázanie.
