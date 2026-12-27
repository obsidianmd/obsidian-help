---
permalink: import/google-keep
cssclasses:
  - soft-embed
---
Obsidian vám umožňuje snadno migrovat poznámky z Google Keep pomocí [[Importér|pluginu Importér]]. Ten převede vaše data z Google Keep do trvanlivých souborů Markdown, které můžete používat s Obsidian a mnoha dalšími aplikacemi.

## Export dat z Google Keep

1. Přejděte na [Google Takeout](https://takeout.google.com/settings/takeout) a přihlaste se ke svému účtu Google.
2. Klikněte na **Odznačit vše** v pravém horním rohu.
3. Přejděte dolů a ze seznamu vyberte **Keep**.
4. Přejděte na konec stránky a klikněte na **Následující krok**.
5. Na další obrazovce klikněte na tlačítko **Vytvořit export**.
6. Stáhněte soubor `.zip`, jakmile bude k dispozici.

## Import dat z Google Keep do Obsidian

Budete potřebovat oficiální plugin Obsidian [[Importér]], který můžete [nainstalovat zde](obsidian://show-plugin?id=obsidian-importer).

1. Otevřete **[[Nastavení]]**.
2. Přejděte na **Komunitní pluginy** a [nainstalujte Importér](obsidian://show-plugin?id=obsidian-importer).
3. Zapněte plugin Importér.
4. Otevřete Importér v nastavení nebo pomocí [[Paleta příkazů|palety příkazů]].
5. V poli **Formát souboru** zvolte **Google Keep (.zip).**
6. Vyberte umístění vašeho souboru `.zip`.
7. Klikněte na **Importovat**, abyste zkontrolovali vygenerovanou šablonu a prohlédli si ukázky z vašich poznámek.
8. Znovu klikněte na **Importovat** a počkejte, až bude import dokončen.

## Omezení

- Všechny kontrolní seznamy budou importovány jako položky nejvyšší úrovně, protože Google Keep neexportuje informace o odsazení.
- Připomínky a přiřazení uživatelů k poznámkám nebudou importovány, protože tyto funkce Obsidian nepodporuje.


## Šablony

Pomocí [[Šablony importéru|šablon importéru]] můžete podrobně nastavit, jak se vaše data z Google Keep importují.

![[Šablony importéru#Proměnné]]

Google Keep navíc nabízí proměnné pro původní text, seznamy, štítky, přílohy, barvy, údaje o sdílení, úkoly, anotace a stav poznámky.

| Proměnná          | Popis                                             |
| ----------------- | ------------------------------------------------- |
| `{{isArchived}}`  | Zda je poznámka archivovaná.                       |
| `{{isPinned}}`    | Zda je poznámka připnutá.                          |
| `{{isTrashed}}`   | Zda je poznámka v koši.                            |
| `{{color}}`       | Název barvy v Google Keep.                         |
| `{{labels}}`      | Pole záznamů o štítcích.                           |
| `{{sharees}}`     | Pole osob, se kterými byla poznámka sdílena.       |
| `{{annotations}}` | Pole záznamů o anotacích odkazů.                   |

Původní název poznámky z Google Keep je dostupný jako `{{source.title}}`. Sdílená proměnná `{{title}}` obsahuje název importované poznámky.
