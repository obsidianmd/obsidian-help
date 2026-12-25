---
permalink: settings
publish: true
mobile: true
description: 'Naučte se, jak přizpůsobit Obsidian prostřednictvím rozhraní Nastavení.'
---
Nastavení vám umožňují přizpůsobit vaše prostředí v Obsidian. Konfigurujte obecné možnosti, předvolby editoru, vzhled, klávesové zkratky a spravujte základní i komunitní pluginy.

## Otevřít Nastavení

### Počítač

V [[Postranní panel#Otevření skrytých postranních panelů|postranním panelu]] vyberte **[[Nastavení]]** ![[lucide-cog.svg#icon]]. Nastavení můžete otevřít také pomocí [[Paleta příkazů|palety příkazů]].

### Mobilní zařízení

V postranním panelu vyberte **[[Nastavení]]** ![[lucide-cog.svg#icon]]. Nastavení se otevře v panelu překrývajícím aplikaci.

## Organizace nastavení

Nastavení jsou rozdělena do následujících kategorií:

- **Nastavení** — Základní nastavení aplikace včetně [[#Obecné]], [[#Editor]], [[#Soubory a odkazy]], [[#Vzhled]], [[#Rozhraní]] a [[#Klávesové zkratky]].
- **[[Základní pluginy]]** — Vestavěné pluginy dodávané s Obsidian.
- **[[Komunitní pluginy]]** — Pluginy třetích stran instalované z komunity.

## Obecné

Stránka Obecné obsahuje informace o verzi, nastavení aktualizací, jazykové předvolby a správu účtu.

### Verze a aktualizace

V horní části stránky si můžete zobrazit aktuální verzi Obsidian a verzi instalátoru. Vyberte **Zkontrolovat aktualizace** pro ruční kontrolu nových verzí, nebo vyberte **[Přečíst seznam změn](<https://obsidian.md/changelog/>)** pro zobrazení poznámek k vydání.

**Automatické aktualizace**

Když je zapnuto, Obsidian automaticky kontroluje nové verze a upozorní vás, když jsou dostupné aktualizace.

**Dostávat verze s předběžným přístupem**

Automaticky aktualizovat na nejnovější [[Verze s předběžným přístupem]]. Tyto verze obsahují nové funkce, ale mohou být méně stabilní.

> [!info]+ Vyžadována licence Catalyst
> Tato možnost je dostupná pouze pro uživatele s [[Catalyst licence|licencí Catalyst]].

### Jazyk

Vyberte preferovaný jazyk rozhraní Obsidian. Vyberte **[[Překlady|Zjistěte, jak přidat nový jazyk do Obsidian]]** pro přispění překladem.

### Nápověda

Vyberte **[[Domů|Otevřít]]** pro přístup k zdrojům nápovědy, včetně dokumentace, komunitních fór a průvodců řešením problémů.

### Účet

Spravujte svůj účet a licence Obsidian.

**Váš účet**

Zobrazte informace o svém účtu, včetně uživatelského jména a e-mailu. Vyberte **[Spravovat](https://obsidian.md/account)** pro přístup k nastavení účtu, nebo vyberte **Odhlásit se** pro odhlášení z aplikace.

**Catalyst licence**

Zobrazte stav vaší licence Catalyst. Pokud máte aktivní [[Catalyst licence|licenci Catalyst]], zde se zobrazí vaše úroveň licence.

**Komerční licence**

Pokud podporujete [Obsidian pro práci](<https://obsidian.md/blog/free-for-work/>), vyberte **Aktivovat** pro zadání komerčního licenčního klíče, nebo vyberte **[Zakoupit](https://obsidian.md/account/commercial)** pro zakoupení licence. Vyberte **[[Komerční licence|Zjistit více]]** pro informace o komerčních licencích.

### Formáty

Zvolte, jak se v aplikaci zobrazují data a časy, například ve [[Vlastnosti|vlastnostech]] typu Datum.

- **Formát data** — Určuje, jak se zobrazují data. Výchozí formát odpovídá regionu nastavenému v systému.
- **První den v týdnu** — Určuje, kterým dnem v kalendářích začíná týden. Platí pouze na počítači, protože mobilní zařízení používají systémový výběr data.
- **24hodinový formát času** — Zobrazí čas jako `14:00` místo `2:00 PM`.
- **Číslice** — Určuje číslice používané v názvech denních poznámek, v šablonách a při dalším formátování dat. Toto nastavení se zobrazí, pokud váš jazyk používá vlastní číslice, například v arabštině nebo bengálštině.

### Rozšířené

#### Upozornit, pokud spuštění trvá déle, než se očekává

Když je zapnuto, Obsidian zobrazí upozornění, pokud je spuštění neobvykle pomalé. Upozornění obsahuje diagnostické informace o tom, co způsobuje zpoždění. Vyberte ikonu časovače ![[lucide-timer.svg#icon]] vedle tohoto nastavení pro [[Nápověda a podpora#Kontrola doby spuštění|kontrolu doby spuštění]].

#### Hardwarová akcelerace

Zapne hardwarovou akceleraci, která využívá GPU pro plynulejší chod aplikace Obsidian. Pokud ji vypnete, výkon aplikace může být výrazně snížen, ale může to vyřešit některé vzácné problémy.

## Editor

Stránka Editor obsahuje nastavení pro zobrazení a úpravu poznámek.

### Otevřít novou kartu v popředí

Když otevřete odkaz na nové kartě, okamžitě se na ni přepnete.

### Výchozí zobrazení pro nové karty

Výchozí zobrazení, ve kterém se otevře nová karta souboru Markdown. Možnosti zahrnují:

- **Čtení** — Zobrazí poznámku bez syntaxe Markdownu. Viz [[Zobrazení a režim úprav#Režim čtení|Režim čtení]].
- **Úpravy** — Formátuje Markdown během psaní. Viz [[Zobrazení a režim úprav#Živý náhled|Živý náhled]].
- **Zdroj** — Zobrazí veškerou syntaxi Markdownu. Viz [[Zobrazení a režim úprav#Režim zdroje|Režim zdrojového kódu]].

### Zobrazit režim úprav ve stavovém řádku

Zobrazí přepínač režimu úprav ve [[Stavový řádek|stavovém řádku]].

### Zobrazení

#### Název v poznámce

Zobrazí název souboru jako upravitelný nadpis přímo nad obsahem souboru. Název v poznámce funguje jako nadpis v rámci Obsidian, ale nepřidává nadpis do vaší poznámky.

#### Čitelná délka řádku

Omezit maximální délku řádku. Na obrazovku se vleze méně informací, ale dlouhé odstavce budou lépe čitelné.

#### Striktní zalomení řádku

Specifikace Markdown ignorují jednoduché [[Základní syntaxe formátování#Zalomení řádků|zalomení řádku]] v režimu čtení. Vypněte toto nastavení, aby byla jednoduchá zalomení řádku viditelná.

#### Vlastnosti v dokumentu

Zvolte, jak se [[Vlastnosti|vlastnosti]] zobrazují v horní části poznámek. Vyberte **zdroj** pro zobrazení vlastností jako surový YAML.

#### Sbalitelné nadpisy

[[Sbalování|Sbalí]] veškerý obsah pod nadpisem po výběru ikony sbalení vedle něj.

### Sbalitelné odsazení

[[Sbalování|Sbalí]] část odsazení, například seznamy, po výběru ikony sbalení.

#### Zobrazit čísla řádků

Zobrazení čísla řádku v levém žlábku.

#### Zobrazit vodicí linku odsazení

Zobrazit vertikální vztahové čáry mezi odrážkami pro vizuální orientaci.

#### Zprava doleva (RTL)

Nastaví výchozí směr textu poznámek zprava doleva.

#### Automatické spárování závorek

Automaticky spáruje závorky a uvozovky.

#### Automatické spárování Markdown syntaxe

Automaticky spáruje symboly pro tučné písmo, kurzívu, kód a další.

#### Inteligentní seznamy

Automaticky nastaví odsazení a správně umístí položky seznamu.

#### Odsazovat tabulátory

Použijte tabulátory pro odsazení stisknutím klávesy Tab. Vypněte toto nastavení pro odsazení pomocí 4 mezer.

#### Konvertovat vložené HTML do Markdownu

Automaticky konvertovat HTML na Markdown při vkládání a přetahování z webových stránek.

Použijte `Ctrl/Cmd+Shift+V` pro vložení HTML bez konverze.

### Chování

#### Kontrola pravopisu

Zapnout kontrolu pravopisu. Vyberte ikonu ozubeného kola pro odstranění uložených položek z vlastního slovníku.

#### Jazyky kontroly pravopisu

**Windows a Linux:**

Zvolte jazyky kontroly pravopisu. Vyberte ikonu plus (+) pro přidání jazyků. Pro odebrání jazyka vyberte X vedle něj.

**macOS:**

Nativní kontrola pravopisu automaticky detekuje jazyk používaný operačním systémem.

#### Vizuální šířka odsazení

Množství mezer, kterému odpovídá tabulátor.

### Rozšířené

#### Vim klávesové zkratky

Umožní použití Vim klávesových zkratek při úpravách.

## Soubory a odkazy

Stránka Soubory a odkazy obsahuje nastavení pro správu souborů, odkazů a chování trezoru.

### Výchozí umístění nové poznámky

Kam se umisťují nově vytvořené poznámky. Možnosti zahrnují:

- **Složka trezoru** — Poznámky se vytvářejí v kořenu vašeho trezoru.
- **Stejná složka ve které je aktuální soubor** — Poznámky se vytvářejí ve stejné složce jako aktuálně aktivní poznámka.
- **Ve složce specifikované níže** — Poznámky se vytvářejí v konkrétní složce, kterou zvolíte.

Toto nastavení se nepoužije, pokud [[Interní odkazy|interní odkaz]] obsahuje cestu ke složce. Například vytvořením `[[Projekty/Tři zákony pohybu]]` se poznámka vytvoří ve složce `Projekty` relativně ke kořenu trezoru.

### Výchozí šablona pro nové poznámky

Vyberte poznámku, jejíž obsah se vloží do každé nové prázdné poznámky, kterou vytvoříte například příkazem **Nová poznámka**, v průzkumníku souborů, v Canvas nebo pomocí odkazu na poznámku, která ještě neexistuje. [[Každodenní poznámky|Denní poznámky]] a [[Tvůrce jedinečných poznámek|unikátní poznámky]] používají vlastní šablony.

### Výchozí umístění pro nové přílohy

Kam se umisťují nově přidané [[Přílohy|přílohy]]. Možnosti zahrnují:

- **Složka trezoru** — Přílohy se umisťují do kořenu vašeho trezoru.
- **Ve složce specifikované níže** — Přílohy se umisťují do konkrétní složky, kterou zvolíte.
- **Stejná složka ve které je aktuální soubor** — Přílohy se umisťují do stejné složky jako aktuálně aktivní poznámka.
- **Do podsložky v aktuální složce** — Přílohy se umisťují do podsložky v rámci složky aktuální poznámky.

### Odkazy

#### Formát automaticky vytvořených odkazů

Jaké odkazy vkládat při automatickém generování [[Interní odkazy|interních odkazů]]. Možnosti zahrnují:

- **Nejkratší možná cesta** — Používá nejkratší unikátní cestu k odkazovanému souboru.
- **Relativní cesta k souboru** — Používá cestu relativní k aktuálnímu souboru.
- **Absolutní cesta v trezoru** — Používá úplnou cestu z kořenu trezoru.

#### Automaticky aktualizovat interní odkazy

Když je zapnuto, Obsidian automaticky aktualizuje interní odkazy při přejmenování souboru. Vypněte toto nastavení, aby vás Obsidian vyzval k aktualizaci odkazů po přejmenování.

#### Používat Wikilinky

Automaticky generovat Wikilinky pro `[[odkazy]]` a `![[obrázky]]` místo Markdown odkazů a obrázků. Vypněte tuto možnost pro generování Markdown odkazů.

#### Zobrazit všechny typy souborů

Zobrazit soubory s jakoukoli příponou, i když je Obsidian neumí nativně otevřít, abyste na ně mohli odkazovat a zobrazit je v Průzkumníku souborů a Rychlém přepínači.

### Koš

#### Potvrzení smazání souboru

Zeptat se před smazáním souboru.

#### Smazané soubory

Kam přesouvat smazané soubory. Možnosti zahrnují:

- **Přesunout do systémového koše** — Soubory se přesunou do koše vašeho operačního systému.
- **Přesunout do koše Obsidian** — Soubory se přesunou do složky `.trash` ve vašem trezoru.
- **Permanentní smazání** — Soubory se trvale odstraní a nelze je obnovit.

### Rozšířené

#### Vyloučené soubory

Vyloučené soubory budou skryty v [[Hledat|Hledání]], [[Graf|Zobrazení grafu]] a Nepropojených zmínkách ([[Zpětné odkazy]] a [[Odchozí odkazy]]) a budou méně viditelné v [[Rychlé přepínání|Rychlém přepínači]] a návrzích odkazů. Vyberte **Spravovat** pro konfiguraci vyloučených souborů.

#### Použít jinou složku nastavení

Použijte jinou [[Konfigurační složka|konfigurační složku]] než výchozí. Musí začínat tečkou.

#### Povolit URI callbacky

Povolí použití x-callback-url prostřednictvím x-success nebo x-error při zpracování [[Obsidian URI|Obsidian URI]].

#### Znovu vytvořit cache trezoru

Znovu vytvoří [[Jak Obsidian ukládá data#Mezipaměť metadat|mezipaměť metadat]] trezoru. Znovuvytvoření cache může trvat od několika sekund po několik minut v závislosti na velikosti vašeho trezoru. Vyberte **Znovu vytvořit** pro zahájení procesu.

## Vzhled

Stránka Vzhled obsahuje nastavení pro přizpůsobení vizuální podoby Obsidian.

### Základní barevné schéma

Zvolte výchozí barevné schéma aplikace Obsidian. Možnosti zahrnují:

- **Přizpůsobit systému** — Odpovídá světlému nebo tmavému režimu vašeho operačního systému.
- **Světlý** — Používá světlý režim.
- **Tmavý** — Používá tmavý režim.

### Barva akcentu

Zvolte barvu akcentu používanou v celé aplikaci. Vyberte výběr barvy nebo ikonu resetování pro přizpůsobení.

### Motivy

Spravujte nainstalované [[Motivy|motivy]] a procházejte komunitní motivy. Vyberte **Spravovat** pro zobrazení a instalaci motivů. Rozbalovací nabídka zobrazuje váš aktuálně aktivní motiv. Ikona složky ![[lucide-folder-open.svg#icon]] otevře složku motivů ve vaší [[Konfigurační složka|konfigurační složce]].

### Aktuální komunitní motivy

Zobrazuje počet komunitních motivů, které máte nainstalované.

### Písmo

#### Písmo rozhraní

Nastavuje základní písmo všech textů v aplikaci. Vyberte **Spravovat** pro výběr vlastního písma nebo zadejte název písma.

#### Písmo textu

Nastavení písma pro režim úprav a režim čtení. Vyberte **Spravovat** pro výběr vlastního písma nebo zadejte název písma.

#### Písmo Monospace

Nastavení písma pro místa, jako jsou bloky kódu a úvodní metadata. Vyberte **Spravovat** pro výběr vlastního písma nebo zadejte název písma.

#### Velikost písma

Velikost písma v pixelech, která ovlivňuje režim úprav a režim čtení. Velikost změníte výběrem **−** nebo **+**.

Velikost písma se ukládá zvlášť na každém zařízení a nesynchronizuje se přes [[Úvod do Obsidian Sync|Obsidian Sync]]. Na mobilních zařízeních se text a prvky rozhraní škálují také podle preferované velikosti textu vašeho systému, včetně velikostí pro usnadnění přístupu.

#### Rychlé nastavení velikosti písma

Upravte velikost písma pomocí `Ctrl+Scroll` (Windows/Linux) nebo `Cmd+Scroll` (macOS), nebo pomocí gesta pinch-zoom na trackpadu. Můžete také použít příkazy **Zvětšit velikost písma** a **Zmenšit velikost písma** v [[Paleta příkazů|paletě příkazů]], nebo jim přiřadit [[Klávesové zkratky|klávesové zkratky]].

### Rozšířené

#### Vlastní ikona aplikace

Nastavení vlastní ikony aplikace. Vyberte **Vybrat** pro výběr souboru ikony (`.icns`, `.ico`, `.png` nebo `.svg`). Zjistěte více o [[Vzhled#Vlastní ikona aplikace|vlastních ikonách aplikace]].

#### Průhledné okno

Přidá efekt průhlednosti pro navození pocitu hloubky. Vhodnější pro tmavý režim. Není podporováno na Linuxu.

> [!info]+ Pouze macOS
> Tato funkce je primárně navržena pro macOS. Zjistěte více o [[Vzhled#Průhlednost|průhlednosti]].

### CSS snippety

Spravujte a prohlížejte [[CSS úryvky|CSS úryvky]] uložené ve vašem trezoru. CSS úryvky jsou uloženy v `/vault/.obsidian/snippets/`. Vyberte ikonu obnovení pro znovu načtení úryvků, nebo ikonu složky ![[lucide-folder-open.svg#icon]] pro otevření složky úryvků.

## Rozhraní

Stránka Rozhraní obsahuje nastavení částí aplikace, které obklopují poznámky.

### Zobrazit nadpis karty

Zobrazit záhlaví v horní části každé karty.

### Zobrazit panel nástrojů

Zobrazit svislý panel nástrojů na boku okna. V nových trezorech je panel nástrojů skrytý. Zjistěte více o [[Postranní panel nástrojů|postranním panelu nástrojů]].

### Panel nástrojů

Seznam příkazů, které se zobrazují v panelu nástrojů na navigačním panelu. Na počítači se toto nastavení zobrazí, když je zapnutá možnost **Zobrazit panel nástrojů**. Na mobilních zařízeních se zobrazí na tabletech a na telefonech s vypnutou možností **Nativní rozhraní**.

> [!info]+ Nastavení panelu nástrojů na mobilním zařízení
> Na mobilních zařízeních funguje přizpůsobení panelu nástrojů odlišně. Podrobnosti najdete v [[Postranní panel nástrojů#Mobilní zařízení|Přizpůsobení panelu nástrojů na mobilním zařízení]].

### Mobilní zařízení

#### Nativní rozhraní

Používejte systémová tlačítka, nabídky a dialogová okna. Na telefonech s iOS 26 či Androidem 12 nebo novějším je toto nastavení ve výchozím stavu zapnuté. Zjistěte více o [[Mobilní aplikace#Nativní rozhraní|nativním rozhraní]].

#### Celá obrazovka

Při čtení automaticky skrýt prvky rozhraní. Pouze na telefonech.

#### Plovoucí navigace

Navigační tlačítka plavou nad obsahem místo toho, aby byla ukotvena. V nativním rozhraní se tlačítka vždy zobrazují nad obsahem, takže je toto nastavení skryté.

#### Navigace

Vyberte tlačítka, která se zobrazí ve spodní části obrazovky. Tato možnost je dostupná na telefonech se zapnutým nastavením **Nativní rozhraní**, s výjimkou iPhone Duo. Zjistěte, jak [[Navigace#Navigační lišta|přizpůsobit navigační panel]].

#### Panel nástrojů editoru

Vyberte tlačítka, která se zobrazí nad klávesnicí. Zjistěte, jak [[Klávesnice#Přizpůsobení panelu nástrojů editoru|přizpůsobit panel nástrojů editoru]].

#### Příkazy editoru

Vyberte příkazy, které se zobrazí jako první v nabídce **Příkazy** na panelu nástrojů editoru. Zjistěte, jak [[Klávesnice#Přizpůsobení seznamu příkazů|přizpůsobit seznam příkazů]].

#### Příkaz při tažení dolů

Vyberte příkaz, který se spustí tažením dolů od horního okraje obrazovky. Zjistěte více o [[Mobilní aplikace#Příkaz při potažení dolů|příkazu při tažení dolů]].

### Rozšířené

#### Úroveň přiblížení

Ovládá celkovou úroveň přiblížení aplikace. Upravte pomocí posuvníku.

#### Nativní nabídky

Nabídky v celé aplikaci budou odpovídat operačnímu systému. Vaše motivy na ně nebudou mít vliv.

#### Styl rámečku

Určuje styl záhlaví oken Obsidian. Změna se projeví až po úplném restartování aplikace. Možnosti zahrnují:

- **Obsidian rámeček** — Používá vlastní rámeček okna Obsidian.
- **Nativní rámeček** — Používá výchozí rámeček okna vašeho operačního systému.
- **Skrytý rámeček** — Zcela skryje záhlaví okna.

#### Otevřít nastavení v novém okně

Otevřít nastavení ve vlastním okně místo vloženého v aplikaci.

## Klávesové zkratky

Stránka [[Klávesové zkratky]] vám umožňuje zobrazit, nastavit a přizpůsobit [[Klávesové zkratky pro úpravy|klávesové zkratky]] pro příkazy v Obsidian.

Použijte vyhledávací lištu pro filtrování příkazů a vyberte ikonu filtru pro zobrazení pouze příkazů s přiřazenými klávesovými zkratkami. Pro přidání klávesové zkratky vyberte ikonu plus (+) vedle příkazu. Pro odebrání klávesové zkratky vyberte ikonu X vedle kombinace kláves.

## Vestavěné pluginy

[[Základní pluginy]] jsou vestavěné pluginy dodávané s Obsidian. Každý plugin přidává specifickou funkcionalitu do aplikace.

Pro zapnutí nebo vypnutí základního pluginu vyberte přepínač vedle názvu pluginu. Vyberte ikonu plus ![[lucide-plus-circle.svg#icon]] pro zobrazení [[Klávesové zkratky|klávesových zkratek]] pluginu. Vyberte ikonu nastavení ![[lucide-settings.svg#icon]] pro otevření stránky nastavení pluginu.

Použijte vyhledávací lištu pro filtrování pluginů podle názvu.

## Komunitní pluginy

[[Komunitní pluginy]] jsou pluginy třetích stran vytvořené komunitou Obsidian. Procházejte a instalujte pluginy výběrem **Procházet**.

### Omezený režim

[[Bezpečnost pluginů#Omezený režim|Omezený režim]] vypne všechny komunitní pluginy z bezpečnostních důvodů. Vyberte **Zapnout a znovu načíst** pro aktivaci omezeného režimu.

### Současné pluginy

Zobrazuje počet komunitních pluginů, které máte nainstalované. Vyberte **Zkontrolovat aktualizace** pro kontrolu aktualizací pluginů.

### Nainstalované pluginy

Zobrazte a spravujte nainstalované komunitní pluginy. Použijte vyhledávací lištu pro filtrování pluginů podle názvu. Každý plugin má ikony pro nastavení, klávesové zkratky, financování, odinstalaci a přepínač pro jeho zapnutí nebo vypnutí.
