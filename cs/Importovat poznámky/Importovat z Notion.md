---
permalink: import/notion
cssclasses:
  - soft-embed
---
Obsidian umožňuje snadno migrovat vaše data z Notion pomocí [[Importér|pluginu Importér]]. Tím se váš pracovní prostor Notion převede na trvanlivé soubory Markdown, které můžete používat offline s Obsidian a mnoha dalšími aplikacemi.

Obsidian nabízí dva způsoby importu dat z Notion:

1. **Účet Notion (doporučeno)** se připojí přímo k vašemu pracovnímu prostoru a umožní zachovat databáze a vzorce, které se převedou na [[Úvod do Základen|Databáze]]. Vyžaduje integrační token Notion a připojení k internetu.
2. **Import souboru** používá exportní soubory `.zip` z Notion. Nezachovává databáze, ale nevyžaduje API token ani připojení k internetu.

## Přizpůsobení importovaných stránek

Obě metody importu zobrazí náhled před zahájením importu. Můžete upravit vygenerovanou šablonu nebo zvolit Markdown šablonu z vašeho trezoru. Nastavení jako obálka a názvy vlastností databáze aktualizují vygenerované vlastnosti zobrazené v náhledu. Viz [[Šablony importéru]].

## Import z vašeho účtu Notion

### Vytvoření přístupového tokenu Notion API

Pro přístup k vašim datům v Notion přes API potřebujete přístupový token. Tento krok zabere přibližně dvě minuty.

Token je dlouhý řetězec čísel a písmen, který obvykle začíná `ntn_...` a umožní vám stáhnout vaše data z Notion.

1. Přihlaste se do svého panelu [Notion Connections](https://app.notion.com/developers/connections).
2. Zvolte **Nové připojení**.
	1. Pojmenujte své připojení, např. „Osobní“. Lze použít jakýkoli název.
	2. Jako metodu ověření zvolte **Přístupový token**.
	3. V poli **Lze nainstalovat v** vyberte pracovní prostor, který chcete exportovat.

![[notion-integration.png#interface]]

3. Klikněte na **Vytvořit připojení**.
4. Na kartě **Konfigurace** je váš API token dostupný v poli **Přístupový token**.
5. Vyberte **Zobrazit** a poté **Kopírovat**.
6. Uložte token na bezpečné místo, například do správce hesel.

![[notion-token.png#interface]]

Dále udělte svému připojení přístup ke stránkám a databázím Notion, které chcete importovat.

1. Přejděte na kartu **Přístup k obsahu** připojení, které jste právě vytvořili.
2. Přidejte stránky a databáze, které chcete importovat.

![[notion-content.png#interface]]

Nyní můžete převést svá data pomocí Obsidian Importéru.

### Import dat z Notion přes API

Budete potřebovat oficiální plugin Obsidian [[Importér]], který můžete [nainstalovat zde](obsidian://show-plugin?id=obsidian-importer).

1. Otevřete **[[Nastavení]]**.
2. Přejděte na **Komunitní pluginy** a [nainstalujte Importér](obsidian://show-plugin?id=obsidian-importer).
3. Zapněte plugin Importér.
4. Otevřete Importér v Nastavení nebo pomocí [[Paleta příkazů|palety příkazů]].
5. V části **Formát souboru** vyberte **Notion (API)**
6. V části **API token** klikněte na **Propojit...** pro přidání nového tajného údaje. Jako **ID** zadejte název, například `notion`, a do pole **Tajemství** vložte svůj **Přístupový token** z Notion.
7. Klikněte na **Načíst** a vyberte databáze a stránky, které chcete importovat.
8. Zkontrolujte a upravte možnosti importu.
9. Vyberte **Importovat** pro kontrolu vygenerované šablony a náhledu příkladů z vašich stránek.
10. Vyberte znovu **Importovat** a počkejte na dokončení importu.

### Omezení

> [!info] Import přes API je nový
> Importér Notion API je nový. Kvůli složitosti pracovních prostorů Notion nemusely být zohledněny některé okrajové případy. Pokud narazíte na problémy s převodem, [nahlaste chybu](https://github.com/obsidianmd/obsidian-importer/issues), abychom ho mohli vylepšit.

Kvůli limitům rychlosti Notion API může import velkých pracovních prostorů trvat značnou dobu. Buďte prosím trpěliví.

Kvůli omezením Notion API nejsou některá data dostupná nebo je nelze převést:

- Zobrazení databází jiná než nástěnky se neimportují a nástěnky si nezachovávají své filtry, řazení ani podskupiny.
- Na nástěnce seskupené podle vlastnosti vícenásobného výběru, osoby nebo relace je karta s několika hodnotami umístěna do jednoho sloupce pro danou kombinaci hodnot.
- [Propojené zdroje dat](https://developers.notion.com/docs/working-with-databases#additional-types-of-databases) se neimportují: *„Notion API aktuálně nepodporuje propojené zdroje dat. Při sdílení databáze s vaší integrací se ujistěte, že obsahuje původní zdroj dat!"*
- Funkce `People`: `name()` a `email()`
- Funkce `Text`: `style()` a `unstyle()`

Navíc Importér provede následující změny:

- Stránky bez podřízených stránek nebo databází budou importovány jako `[název souboru].md` místo `[název souboru]/[název souboru].md`.
- Databáze jsou vždy reprezentovány jako složky pojmenované `[název databáze]` se souborem `[název databáze].base` uvnitř. Databáze obsahuje tabulkové zobrazení se všemi vlastnostmi a v Obsidian 1.14 a novějším [[Kanban zobrazení]] pro každou nástěnku Notion, seskupené podle stejné vlastnosti.

## Import souborů z Notion (.zip)

Import souboru je alternativní způsob importu dat z Notion. Tato metoda nezachovává databáze, ale nevyžaduje API token ani připojení k internetu.

### Export dat z Notion

Pro přípravu dat k importu budete muset exportovat celý svůj pracovní prostor pomocí formátu HTML exportu Notion. Doporučujeme nepoužívat Markdown export Notion, protože vynechává důležitá data. Pro export veškerého obsahu pracovního prostoru musíte mít administrátorský přístup k pracovnímu prostoru Notion.

1. Přejděte do **Nastavení** v horní části postranního panelu Notion.
2. V části **Pracovní prostor** vyberte **Obecné**.
3. Najděte a vyberte **Exportovat veškerý obsah pracovního prostoru**.
4. V části **Formát exportu** vyberte **HTML**.
5. Zvolte **Zahrnout vše**.
6. Zapněte **Vytvořit složky pro podstránky**.
7. Soubor `.zip` obdržíte e-mailem nebo přímo v prohlížeči.

![[notion-export.png#interface]]

![[notion-export-2.png#interface]]

### Import souboru .zip z Notion

Budete potřebovat oficiální plugin Obsidian [[Importér]], který můžete [nainstalovat zde](obsidian://show-plugin?id=obsidian-importer).

1. Otevřete **[[Nastavení]]**.
2. Přejděte na **Komunitní pluginy** a [nainstalujte Importér](obsidian://show-plugin?id=obsidian-importer).
3. Zapněte plugin Importér.
4. Otevřete Importér v Nastavení nebo pomocí [[Paleta příkazů|palety příkazů]].
5. V části **Formát souboru** vyberte **Notion (.zip)**
6. Vyberte soubor `.zip` se soubory Notion, které chcete importovat. *Doporučuje se importovat celý Notion najednou, aby mohly být interní odkazy správně propojeny.*
7. _Volitelně_ vyberte složku pro import. Vaše stránky a databáze Notion budou vnořeny do této složky.
8. Zapněte **Uložit nadřazené stránky do podsložek** pro zachování struktury Notion. *Upozorňujeme, že v Notion můžete psát obsah do složek, což v Obsidian není možné, a tyto stránky budou přidány jako podstránky pod složkou.*
9. Vyberte **Importovat** pro kontrolu vygenerované šablony a náhledu příkladů z vašich stránek.
10. Vyberte znovu **Importovat** a počkejte na dokončení importu.

### Řešení problémů

Pokud narazíte na problémy při importu z Notion:

- Ujistěte se, že v Notion používáte jako formát exportu **HTML**, **nikoli Markdown**.
- Pokud se Obsidian během importu zdá být zamrzlý, vypněte komunitní pluginy a zkuste to znovu.

Narazili jste na něco jiného? Prohledejte [repozitář Importéru](https://github.com/obsidianmd/obsidian-importer/issues), zda to ostatní již nezaznamenali.

#### Import velkých pracovních prostorů

Pokud importujete pracovní prostor s několika gigabajty dat, export z Notion může obsahovat vnořené soubory `.zip`. V takovém případě se může zobrazit chybová zpráva importu, která vypadá přibližně takto:

```
Import failed {id}.zip/{id}-Part-1.zip undefined.
```

Pokud se zobrazí tato chyba, můžete rozbalit soubor z Notion a poté importovat vnořené soubory `Export-{id}-Part-1.zip`.

## Šablony

Pomocí [[Šablony importéru|šablon importéru]] můžete plně nakonfigurovat způsob importu dat z Notion.

![[Šablony importéru#Proměnné]]
