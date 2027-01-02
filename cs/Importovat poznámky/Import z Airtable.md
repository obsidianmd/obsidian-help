---
permalink: import/airtable
cssclasses:
  - soft-embed
---
Obsidian umožňuje migrovat data z Airtable pomocí [[Importér|pluginu Importér]]. Ten převede vaše Airtable báze na trvalé Markdown soubory, které můžete používat offline s Obsidian a mnoha dalšími aplikacemi.

Každá tabulka se stane složkou poznámek s jednou poznámkou na záznam, plus souborem [[Úvod do Základen|Databáze]], který znovu vytvoří tabulku a její zobrazení. Protože se používá Airtable API, import vyžaduje osobní přístupový token a připojení k internetu.

## Vytvoření osobního přístupového tokenu Airtable

Pro přístup k datům Airtable přes API potřebujete osobní přístupový token. Tento krok trvá přibližně dvě minuty.

Token je dlouhý řetězec čísel a písmen, obvykle začínající `pat...`, který vám umožní stáhnout data z Airtable.

1. Přihlaste se do Airtable a přejděte na stránku [Osobní přístupové tokeny](https://airtable.com/create/tokens) v nastavení účtu.
2. Zvolte **Vytvořit nový token**.
3. Pojmenujte svůj token, např. „Obsidian“. Můžete použít jakýkoli název.
4. V části **Rozsahy oprávnění** přidejte `data.records:read` a `schema.bases:read`.
5. V části **Přístup** přidejte báze, které chcete importovat, nebo zvolte všechny báze v pracovním prostoru.
6. Zvolte **Vytvořit token** a poté **Kopírovat** pro zkopírování tokenu.
7. Uložte token na bezpečné místo, například do správce hesel.

Airtable zobrazí token pouze jednou. Pokud ho ztratíte, vytvořte nový.

## Import dat z Airtable

Budete potřebovat oficiální plugin Obsidian [[Importér]], který můžete [nainstalovat zde](obsidian://show-plugin?id=obsidian-importer).

1. Otevřete **[[Nastavení]]**.
2. Přejděte na **Komunitní pluginy** a [nainstalujte Importér](obsidian://show-plugin?id=obsidian-importer).
3. Zapněte plugin Importér.
4. Otevřete Importér v Nastavení nebo pomocí [[Paleta příkazů|palety příkazů]].
5. V části **Formát souboru** vyberte **Airtable**.
6. V části **Osobní přístupový token Airtable** klikněte na **Propojit...** pro přidání nového tajemství. Jako **ID** zadejte název, například `airtable`, a do pole **Tajemství** vložte svůj osobní přístupový token.
7. Klikněte na **Načíst** pro procházení vašich bází, poté vyberte tabulky, které chcete importovat.
8. Zkontrolujte a upravte možnosti importu.
9. Vyberte **Importovat** pro nastavení způsobu, jakým budou vaše pole převedena na poznámky s [[Vlastnosti|vlastnostmi]].
10. Vyberte **Pokračovat** pro zobrazení vygenerované šablony a náhledu příkladů z vašich záznamů.
11. Vyberte **Importovat** a počkejte, až se import dokončí.

## Možnosti importu

- **Převést vzorce** — zvolte, zda budou pole se vzorci, vyhledáváním (lookup), souhrny (rollup) a počty přepsána jako [[Vzorce|vzorce Databází]], s využitím hodnoty vypočítané Airtable v případech, kdy neexistuje ekvivalent, nebo importována pouze jako statické hodnoty.
- **Stáhnout přílohy** — uloží soubory příloh do vašeho trezoru podle nastavení složky příloh a formátu odkazů. Pokud je tato možnost vypnutá nebo stahování selže, poznámka místo toho odkazuje na URL souboru na Airtable.
- **Název vlastnosti zobrazení** — vlastnost, která zaznamenává, do kterých zobrazení Airtable záznam patří. Každé zobrazení ve vygenerované Databázi filtruje podle této vlastnosti. Výchozí hodnota je `Views`.
- **Uložit ID záznamu Airtable** — přidá vlastnost `airtable-id`, takže budoucí importy mohou rozpoznat záznamy poté, co byly jejich poznámky přesunuty nebo přejmenovány.

## Nastavení způsobu importu polí Airtable

V kroku konfigurace polí si můžete zvolit, jak bude každé pole importováno.

Ve výchozím nastavení se každé pole Airtable stane vlastností. Můžete přejmenovat nebo odebrat vlastnosti a změnit jejich hodnoty před pokračováním k náhledu šablony.

Primární pole každé tabulky poskytuje výchozí název poznámky. Šablonu názvu poznámky můžete upravit v kroku náhledu. Záznamy jsou vždy umístěny do složky pojmenované podle jejich tabulky.

Viz [[Šablony importéru]] pro přizpůsobení generovaného Markdownu.

## Co se importuje

Pro bázi s názvem `Projects` s tabulkou `Tasks` importér vytvoří:

```
Airtable/
	Projects/
		Tasks.base
		Tasks/
			Write the proposal.md
			Review the draft.md
```

- Jedna poznámka na záznam, s primárním polem jako názvem poznámky a ostatními poli záznamu jako [[Vlastnosti|vlastnostmi]].
- Soubor `.base` na tabulku, přičemž každé zobrazení Airtable je mapováno na [[Zobrazení|zobrazení Databáze]]:
	- **Mřížka** se stane [[Zobrazení Tabulka|zobrazením Tabulka]].
	- **Galerie** se stane [[Zobrazení Karty|zobrazením Karty]].
	- **Seznam** se stane [[Zobrazení Seznam|zobrazením Seznam]].
	- **Kanban** se stane [[Kanban zobrazení|zobrazením Kanban]] v Obsidian 1.14 a novějších. Airtable neuvádí, podle kterého pole je kanban seskupen, takže po importu [[Kanban zobrazení#Seskupení karet do sloupců|zvolte vlastnost, podle které chcete seskupit]]. Opakovaný import vaši volbu zachová.
- Typy polí Airtable jsou mapovány na typy vlastností Obsidian, bez přepisování typů, které jste již nastavili.
- Propojené záznamy se stanou odkazy na odpovídající poznámky.
- Přílohy jsou staženy do vašeho trezoru podle nastavení trezoru.


## Omezení

Kvůli omezením rychlosti Airtable API může import velkých bází trvat značnou dobu. Buďte prosím trpěliví.

Kvůli omezením Airtable API nejsou některá data dostupná nebo je nelze převést:

- Hodnoty souhrnů (rollup) se neimportují. API nezveřejňuje agregaci použitou pro vypočtenou hodnotu souhrnu, takže se zapíše pouze název vlastnosti a případně vzorec Databází, pokud schéma pole poskytuje výraz.
- Vzorce používající funkce, pro které Obsidian nemá ekvivalent, jako `SWITCH`, `FIND`, `REGEX_EXTRACT` a `SQRT`, se nahradí statickou hodnotou z Airtable.
- Importují se pouze zobrazení mřížka, galerie, seznam a kanban. Ostatní typy zobrazení, jako kalendář, časová osa a Gantt, jsou ignorovány.
- Odkazy na záznamy v tabulkách, které jste nevybrali, se stanou prostým názvem záznamu místo odkazu.
- Návrhy rozhraní, automatizace, komentáře a historie revizí se neimportují.

## Řešení problémů

Pokud narazíte na problémy s převodem, [odešlete hlášení o chybě](https://github.com/obsidianmd/obsidian-importer/issues), abychom ho mohli vylepšit.
