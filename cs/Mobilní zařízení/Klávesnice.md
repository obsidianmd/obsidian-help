---
permalink: keyboard
publish: true
mobile: true
description: 'Používejte a přizpůsobte si panel nástrojů editoru, formátovací klávesnici a Markdown Gamepad na mobilních zařízeních.'
---
Na [[iOS a iPadOS|iOS]] a [[Android]] přidává Obsidian panel nástrojů nad systémovou klávesnici a dvě klávesnice pro úpravu Markdown:

- [[#Panel nástrojů editoru|Panel nástrojů editoru]] vkládá odkazy a přílohy a spouští příkazy.
- [[#Klávesnice pro formátování|Klávesnice pro formátování]] styluje text.
- [[#Markdown Gamepad]] přesouvá kurzor, vybírá text a upravuje bloky a tabulky.

## Panel nástrojů editoru

Panel nástrojů editoru je řada tlačítek nad klávesnicí. Přejeďte prstem doleva nebo doprava po panelu nástrojů pro zobrazení dalších tlačítek.

![[ios-editor-toolbar.png|386]]

Ve výchozím nastavení obsahuje tato tlačítka:

- ![[lucide-paperclip.svg#icon]] **Vložit přílohu** přidá soubor, kresbu, sken nebo fotografii. Viz [[Přílohy#Přidání přílohy na mobilním zařízení|Přidání přílohy na mobilním zařízení]].
- ![[lucide-command.svg#icon]] **Příkazy** otevře prohledávatelný seznam příkazů.
- ![[lucide-link.svg#icon]] **Přidat odkaz** přidá [[Interní odkazy|interní odkaz]]. Podržením tlačítka můžete místo toho přidat vložení nebo externí odkaz.
- ![[lucide-undo-2.svg#icon]] **Zpět** a ![[lucide-redo-2.svg#icon]] **Znovu** procházejí zpět a vpřed vašimi úpravami.
- ![[obsidian-icon-upper-lowercase.svg#icon]] **Klávesnice pro formátování** otevře [[#Klávesnice pro formátování|klávesnici pro formátování]].
- ![[lucide-list-plus.svg#icon]] **Klávesnice pro bloky** otevře [[#Markdown Gamepad]].
- **Kontextové možnosti** závisí na tom, kde se nachází váš kurzor.

### Kontextové možnosti

Panel nástrojů přidává tlačítka, když je kurzor v jednom z těchto bloků:

- **Seznam** — Odsadit nebo zmenšit odsazení položky, přesunout ji nahoru nebo dolů, nebo změnit typ seznamu.
- **Tabulka** — Přidat nebo smazat řádky a sloupce, nebo přesunout řádek nahoru či dolů.
- **Blok kódu** — Vybrat jazyk.
- **Zvýrazněný blok** — Vybrat typ.

### Přizpůsobení panelu nástrojů editoru

1. Otevřete **[[Nastavení]] → Rozhraní → Panel nástrojů editoru**.
2. Přetáhněte tlačítko pro jeho přesunutí, nebo odeberte ta, která nepoužíváte.
3. Vyberte **Přidat příkaz...** pro přidání tlačítka příkazu.

Pro vrácení výchozího tlačítka jej vyberte pod **Výchozí nastavení**. Pro zrušení všech změn vyberte **Vrátit výchozí nastavení**.

### Přizpůsobení seznamu příkazů

Tlačítko **Příkazy** zobrazí nejprve vámi vybrané příkazy, následované ostatními, které můžete spustit. Pro výběr, které se zobrazí jako první:

1. Otevřete **[[Nastavení]] → Rozhraní → Příkazy editoru**.
2. Pod **Příkazy** přetáhněte příkazy pro změnu jejich pořadí, nebo odeberte ty, které nepoužíváte.
3. Pro přidání editačního příkazu jej vyberte pod **Další příkazy**. Pro přidání jakéhokoli jiného příkazu vyberte **Přidat příkaz...**.

## Přepínání klávesnic

Klávesnice pro formátování a Markdown Gamepad nahrazují systémovou klávesnici. Při úpravě poznámky použijte tlačítka v panelu nástrojů editoru:

- Vyberte ![[obsidian-icon-upper-lowercase.svg#icon]] pro otevření klávesnice pro formátování.
- Vyberte ![[lucide-list-plus.svg#icon]] pro otevření Markdown Gamepadu. V nastavení se toto tlačítko jmenuje **Klávesnice pro bloky**.
- Přejeďte prstem doleva nebo doprava na klávesách pro přepínání mezi nimi. Na Gamepadu začněte přejetí mimo ovládací plochy.
- Vyberte stejné tlačítko znovu pro návrat k systémové klávesnici.

Pokud tato tlačítka nevidíte, [[#Přizpůsobení panelu nástrojů editoru|přidejte je zpět do panelu nástrojů]].

## Klávesnice pro formátování

Vyberte text a poté vyberte klávesu pro jeho formátování. Pokud není nic vybráno, formát se použije na slovo u kurzoru nebo na další text, který napíšete.

![[ios-formatting-keyboard.png|400]]

- **Nadpisy** — Přeměňte řádek na nadpis, nebo zpět na text.
- **Text** — Tučné, kurzíva, přeškrtnutí, kód a zvýraznění. Barvu zvýraznění vyberte klávesou vedle.
- **Seznamy** — Odrážkový, číslovaný a seznam úkolů. Odsaďte nebo zmenšete odsazení položky.
- **Odkazy** — Přidejte [[Interní odkazy|interní odkaz]] nebo externí odkaz. Systémová klávesnice se vrátí, abyste mohli psát.
- **Matematika a poznámky pod čarou** — Přidejte inline matematiku nebo [[Základní syntaxe formátování#Poznámky pod čarou|poznámku pod čarou]].

Vyberte zvýrazněnou klávesu znovu pro odebrání daného formátu.

## Markdown Gamepad

Markdown Gamepad je rozložen jako herní ovladač s ovládací plochou na každé straně a klávesami uprostřed.

![[ios-markdown-gamepad.png|400]]

- **Pravá plocha** — Přesune kurzor nahoru, dolů, doleva nebo doprava. Podržte směr pro pokračování v pohybu.
- **Levá plocha** — Přesune řádek nahoru nebo dolů, odsadí nebo zmenší odsazení.
- **Prostřední klávesy** — Přemění řádek na seznam nebo citaci, nebo vloží [[Zvýrazněné bloky|zvýrazněný blok]], blok kódu, matematický blok, vložení nebo tabulku. Typ zvýrazněného bloku nebo jazyk kódu vyberte klávesou vedle.
- **Koš** — Smaže odstavec.
- **Vybrat** — Zapne nebo vypne výběr. Tato klávesa je vedle **Koš**.

### Výběr textu

Když je výběr zapnutý, plochy a klávesy se změní:

![[ios-markdown-gamepad-select.png|400]]

- Levá plocha přesouvá začátek výběru a pravá plocha přesouvá konec.
- Prostřední klávesy vyjmou, zkopírují a vloží.
- **Vybrat blok** vybere blok u kurzoru. Klávesa se poté změní na **Vybrat vše** pro celou poznámku a poté na **Odznačit vše**. V buňce tabulky místo toho vybere text buňky.
- **Koš** smaže vybraný text.

Výběr se také vypne, když zavřete klávesnici.

### Úprava tabulek

Když je kurzor v [[Rozšířená syntaxe formátování#Tabulky|tabulce]], klávesy se změní na ovládání tabulky:

![[ios-markdown-gamepad-table.png|400]]

- **Levá plocha** — Přesune řádek nahoru nebo dolů, nebo sloupec doleva či doprava.
- **Prostřední klávesy** — Přidejte, duplikujte nebo smažte řádek či sloupec a zarovnejte sloupec doleva, na střed nebo doprava. Vyberte aktivní zarovnání znovu pro jeho resetování.
- **Koš** — Smaže tabulku.
