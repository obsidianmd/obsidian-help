---
permalink: manage-notes
publish: true
mobile: false
description: null
---
Soubory a složky můžete spravovat několika způsoby, pomocí [[Klávesové zkratky|klávesových zkratek]], [[Paleta příkazů|příkazů]] nebo [[Průzkumník souborů|průzkumníka souborů]].

## Vytvoření nové poznámky

Vytvoření nového souboru:

1. Stiskněte `Ctrl+N` (nebo `Cmd+N` na macOS).
2. Zadejte název poznámky a poté stiskněte `Enter` pro zahájení úprav.

Poznámky můžete vytvářet také pomocí [[Průzkumník souborů#Vytvoření nové poznámky|průzkumníka souborů]] nebo výběrem **Vytvořit novou poznámku** z [[Paleta příkazů|palety příkazů]].

> [!hint] Omezení znaků operačního systému
> Obsidian respektuje omezení názvů souborů operačního systému, na kterém poznámku vytváříte. Pokud plánujete [[Synchronizace poznámek mezi zařízeními|synchronizovat poznámky mezi zařízeními]], ujistěte se, že názvy souborů jsou [bezpečné pro ostatní operační systémy](https://stackoverflow.com/q/1976007).
^blockquote-system-limitation

## Otevírání souborů mimo váš trezor

Na desktopu můžete otevírat a upravovat jednotlivé Markdown soubory mimo váš trezor. Soubory se otevřou ve vašem aktuálním okně a zůstanou na svém původním umístění.

> [!note] Vyžaduje Obsidian 1.14 a nejnovější instalátor
> [[Aktualizace Obsidian#Aktualizace instalátoru|Aktualizujte svůj instalátor]] stažením Obsidianu z [obsidian.md/download](https://obsidian.md/download) a přeinstalováním aplikace.

Otevření Markdown souboru:

1. Otevřete [[Paleta příkazů|paletu příkazů]].
2. Vyberte **Otevřít soubor mimo trezor…**.
3. Zvolte Markdown soubor na vašem počítači.

Můžete také použít nabídku **Otevřít v** vašeho operačního systému a vybrat **Obsidian**. Chcete-li ve výchozím nastavení otevírat Markdown soubory v Obsidianu, nastavte jej jako výchozí aplikaci pro soubory `.md`.

Embedy obrázků a odkazy na jiné lokální soubory se vyhodnocují relativně ke složce Markdown souboru. Použijte [[Přehled|osnovu]] pro navigaci nadpisů a [[Odchozí odkazy|odchozí odkazy]] pro procházení propojených souborů.

### Náhled souborů pomocí Quick Look

Na macOS vyberte Markdown soubor ve Finderu a stiskněte `Mezerník` pro náhled pomocí **Quick Look**. Náhledy Quick Look fungují i když je Obsidian zavřený.

## Přejmenování poznámky

Přejmenování aktivní poznámky:

1. Vyberte název poznámky v horní části editoru (nebo stiskněte `F2`).
2. Zadejte nový název a poté stiskněte `Enter`.

Při přejmenování souboru Obsidian automaticky aktualizuje všechny odkazy na tento soubor.

Poznámku nebo složku můžete přejmenovat i bez jejího otevření pomocí [[Průzkumník souborů#Přejmenování souboru nebo složky|průzkumníka souborů]].

## Smazání poznámky

Chcete-li smazat poznámku, vyberte **Více možností → Odstranit soubor** v pravém horním rohu aktivní poznámky.

Nebo vyberte **Odstranit současný soubor** z [[Paleta příkazů|palety příkazů]].

Poznámku nebo složku můžete také smazat pomocí [[Průzkumník souborů#Smazání souboru nebo složky|průzkumníka souborů]].

> [!note] Co se stane se soubory po jejich smazání?
> Chcete-li změnit, co se stane se smazanými soubory, vyberte jednu z následujících možností v **[[Nastavení]] → Soubory a odkazy**:
>
> - **Systémový koš**: Ve výchozím nastavení smazané soubory skončí v systémovém koši vašeho operačního systému. Pro obnovení souboru použijte váš preferovaný správce souborů.
> - **Koš Obsidian**: Smazané soubory můžete odeslat do složky `.trash` ve vašem trezoru.
> - **Permanentní odstranění**: Soubory jsou okamžitě smazány bez jakékoli možnosti obnovení.
