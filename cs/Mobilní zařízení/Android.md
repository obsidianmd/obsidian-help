---
permalink: android
aliases:
  - Obsidian pro Android
---
Mobilní aplikace Obsidian pro Android přináší výkonné možnosti pro psaní poznámek na vaše zařízení s Androidem. Můžete ji stáhnout z [Google Play](https://play.google.com/store/apps/details?id=md.obsidian) nebo jako [soubor APK](https://obsidian.md/download).
Podporuje Android verze 6.0 a vyšší.

Tato stránka popisuje funkce specifické pro Android, včetně widgetů, dlaždic Rychlých nastavení a zkratek.

## Synchronizace

Pro synchronizaci poznámek s Obsidian na Androidu viz [[Synchronizace poznámek mezi zařízeními]].

## Umístění trezoru

Při prvním spuštění Obsidian na Androidu budete požádáni o výběr místa pro uložení dat trezoru. Můžete zvolit **úložiště zařízení** (doporučeno) nebo **úložiště aplikace**.

### Úložiště zařízení

S volbou **úložiště zařízení** jsou vaše data uložena ve sdíleném umístění na vašem zařízení. To umožňuje přístup k vašemu trezoru Obsidian z jiných aplikací a služeb, jako jsou nástroje pro [[Synchronizace poznámek mezi zařízeními|synchronizaci]] třetích stran.

Tato volba je doporučená, protože nabízí lepší kompatibilitu s nástroji pro synchronizaci a zajišťuje, že vaše data zůstanou zachována i po odinstalování aplikace. Tato volba však vyžaduje další oprávnění pro přístup k souborům na vašem zařízení.

Kvůli omezením Androidu si Obsidian vyžádá přístup „Ke všem souborům", aby mohl spolehlivě fungovat. Google toto doporučuje pro aplikace jako Obsidian, které jsou považovány za „aplikace pro správu dokumentů". [Zjistit více](https://developer.android.com/training/data-storage/manage-all-files).

Aplikace toto oprávnění používá pouze k tomu, aby vám umožnila přístup k vašim datům na vašem zařízení. Vaše data pro nás nikdy nejsou přístupná. Chcete-li se dozvědět více o tom, jak chráníme vaše data a zajišťujeme vaše soukromí, navštivte naši [stránku o zabezpečení](https://obsidian.md/security).

### Úložiště aplikace

S volbou **úložiště aplikace** jsou vaše data uložena v soukromém úložišti aplikace Obsidian. To udržuje vaše data izolovaná od ostatních aplikací pro zvýšení soukromí.

Toto je dobrá volba, pokud nepoužíváte žádné externí nástroje pro synchronizaci a dáváte přednost přísnějšímu sandboxingu na úrovni aplikace pro vaše poznámky.

S touto volbou můžete používat [[Úvod do Obsidian Sync|Obsidian Sync]] a synchronizační pluginy třetích stran dostupné prostřednictvím [[Komunitní pluginy|Komunitních pluginů]], ale nemůžete používat nástroje jako Syncthing, které spoléhají na sdílené úložiště.

> [!warning] Odinstalování Obsidian smaže vaše místní poznámky, pokud používáte úložiště aplikace
> Pokud používáte volbu **Úložiště aplikace**, vaše místní data trezoru budou při odinstalování aplikace smazána. Data vašeho trezoru Obsidian na jiných zařízeních nebudou smazána.

## Widgety

Obsidian pro Android nabízí několik možností widgetů pro rychlý přístup k vašim trezorům a poznámkám z domovské obrazovky. Dostupné widgety zahrnují:

- **Zobrazit poznámku** — Zobrazí poznámku a její obsah na domovské obrazovce. Widget vykresluje běžné formátování Markdownu, skrývá úvodní metadata a omezuje se na 500 řádků. Klepnutím na widget otevřete vybranou poznámku.
- **Nová poznámka** — Vytvoří novou poznámku v trezoru.
- **Denní poznámka** — Otevře dnešní denní poznámku.
- **Hledat** — Otevře vyhledávání v trezoru.
- **Otevřít Obsidian** — Spustí aplikaci Obsidian.

### Přidání widgetu

1. Klepněte a podržte prázdné místo na domovské obrazovce.
2. Vyberte **Widgety**.
3. Najděte Obsidian a poté vyberte widget, který chcete přidat.

> [!note] Poznámka
> Widgety Obsidian lze měnit velikost a výchozí velikost je 2x1. Pro změnu velikosti widgetu na něj klepněte a podržte, poté přetáhněte úchyty pro změnu velikosti.

Můžete přidat více widgetů stejného typu pro otevírání různých poznámek nebo spouštění různých vyhledávání.

### Přizpůsobení widgetů

Pro konfiguraci widgetu na něj na domovské obrazovce klepněte a podržte, poté vyberte **Upravit** nebo **Nastavit**.

> [!note] Poznámka
> Při výběru trezoru vyberte jeden ze seznamu, nebo zvolte **Aktuálně otevřený trezor** pro použití trezoru, který je otevřený v okamžiku použití widgetu.
>
> **Aktuálně otevřený trezor** je k dispozici pro widgety Nová poznámka, Denní poznámka a Hledat.
>
> ![[android-currently-open-vault-selection.png|400]]

Možnosti konfigurace widgetu **Zobrazit poznámku**:

![[android-view-note-configuration.png|400]]

Možnosti konfigurace widgetu **Nová poznámka**:

![[android-new-note-configuration.png|400]]

Možnosti konfigurace widgetu **Denní poznámka**:

![[android-daily-note-configuration.png|400]]

Možnosti konfigurace widgetu **Hledat**:

![[android-search-configuration.png|400]]

> [!note] Upgrade z dřívější verze
> Widgety vytvořené v dřívější verzi mohou zobrazovat **Klepněte pro otevření Obsidian a aktualizaci**. Otevřete Obsidian pro dokončení jejich aktualizace.

## Dlaždice Rychlých nastavení

Vyžaduje Android 7.0 nebo vyšší.

Přidejte dlaždici Rychlých nastavení Obsidian pro rychlý přístup k aplikaci z oznamovací lišty.

- **Otevřít poznámku** — Otevře konkrétní poznámku.
- **Nová poznámka** — Vytvoří novou poznámku.
- **Denní poznámka** — Otevře dnešní denní poznámku.
- **Hledat** — Otevře vyhledávání.
- **Otevřít Obsidian** — Spustí aplikaci Obsidian.

> [!note] Poznámka
> Můžete přidat pouze jednu dlaždici Rychlých nastavení každého typu.

Dlaždice používají stejné možnosti jako odpovídající widgety. Dlaždice **Otevřít poznámku** zahrnuje **Trezor**, **Poznámku** a **Otevřít v**, ale ne možnosti zobrazení widgetu Zobrazit poznámku.

### Přidání dlaždice

1. Otevřete oznamovací lištu, obvykle potažením dolů ze stavového řádku. Pro zobrazení dalších možností může být nutné potáhnout ještě jednou.
2. V dlaždicích Rychlých nastavení vyberte **Upravit**.
3. Najděte dlaždici Obsidian a přetáhněte ji na požadované místo.
4. Pro konfiguraci dlaždice na ni klepněte a podržte.

Dlaždice Nová poznámka, Denní poznámka a Hledat fungují ihned po přidání. Klepnutím na ně se spustí jejich akce místo otevření konfigurace, přičemž se použije aktuálně otevřený trezor, pokud jste nezvolili konkrétní trezor. Odebrání dlaždice vymaže její nastavení.

![[android-tiles.png|400]]

## Zkratky aplikace

Vyžaduje Android 7.1 nebo vyšší.

Obsidian poskytuje zkratky aplikace, ke kterým lze přistupovat několika způsoby:

- Klepnutím a podržením ikony aplikace Obsidian
- Přetažením zkratky na domovskou obrazovku
- Vyhledáním Obsidian ve vašem launcheru

Dostupné zkratky:

- **Nová poznámka** — Vytvoří novou poznámku ve vašem trezoru.
- **Spravovat trezory** — Otevře výběr trezoru pro přepínání mezi trezory.
- **Dnes** — Otevře dnešní denní poznámku. (Vyžaduje základní plugin Denní poznámky)
- **Nová jedinečná poznámka** — Vytvoří novou jedinečnou poznámku. (Vyžaduje základní plugin Tvůrce jedinečných poznámek)

![[android-app-shortcuts.png|400]]

> [!note] Poznámka
> Zkratky v Obsidian 1.11 nejsou konfigurovatelné a v pozdějších verzích budou přepracovány tak, aby nabízely dynamičtější možnosti přizpůsobené vašim konkrétním poznámkám.
