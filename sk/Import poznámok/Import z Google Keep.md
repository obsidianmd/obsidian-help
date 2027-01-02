---
permalink: import/google-keep
cssclasses:
  - soft-embed
---
Obsidian vám umožňuje jednoducho migrovať vaše poznámky z Google Keep pomocou [[Importér|pluginu Importér]]. Tento nástroj skonvertuje vaše dáta z Google Keep do trvanlivých Markdown súborov, ktoré môžete používať s Obsidian a mnohými ďalšími aplikáciami.

## Export vašich dát z Google Keep

1. Prejdite na [Google Takeout](https://takeout.google.com/settings/takeout) a prihláste sa do svojho účtu Google.
2. Kliknite na **Zrušiť výber všetkého** v pravom hornom rohu.
3. Posuňte sa nadol a vyberte **Keep** zo zoznamu.
4. Posuňte sa na spodok stránky a kliknite na **Nasledujúci krok**.
5. Na ďalšej obrazovke kliknite na tlačidlo **Vytvoriť export**.
6. Stiahnite súbor `.zip`, keď bude k dispozícii.

## Import dát z Google Keep do Obsidian

Budete potrebovať oficiálny plugin Obsidian [[Importér]], ktorý môžete [nainštalovať tu](obsidian://show-plugin?id=obsidian-importer).

1. Otvorte **[[Nastavenia]]**.
2. Prejdite na **Komunitné pluginy** a [nainštalujte Importér](obsidian://show-plugin?id=obsidian-importer).
3. Zapnite plugin Importér.
4. Otvorte Importér v Nastaveniach alebo pomocou [[Paleta príkazov|palety príkazov]].
5. V časti **Formát súboru** vyberte **Google Keep (.zip).**
6. Vyberte umiestnenie vášho súboru `.zip`.
7. Vyberte **Importovať**, aby ste skontrolovali vygenerovanú šablónu a zobrazili si ukážky zo svojich poznámok.
8. Znova vyberte **Importovať** a počkajte, kým sa import dokončí.

## Obmedzenia

- Všetky kontrolné zoznamy sa importujú ako položky najvyššej úrovne, pretože Google Keep neexportuje informácie o odsadení.
- Pripomienky a priradenia používateľov v poznámkach sa neimportujú, pretože tieto funkcie nie sú podporované v Obsidian.


## Šablóny

Pomocou [[Šablóny importéra|šablón importéra]] môžete podrobne nastaviť spôsob importu dát z Google Keep.

![[Šablóny importéra#Premenné]]

Google Keep navyše poskytuje premenné pre pôvodný text, zoznamy, štítky, prílohy, farby, údaje o zdieľaní, úlohy, anotácie a stav poznámky.

| Premenná          | Popis                                              |
| ----------------- | -------------------------------------------------- |
| `{{isArchived}}`  | Či je poznámka archivovaná.                        |
| `{{isPinned}}`    | Či je poznámka pripnutá.                           |
| `{{isTrashed}}`   | Či je poznámka v koši.                             |
| `{{color}}`       | Názov farby v Google Keep.                        |
| `{{labels}}`      | Pole záznamov o štítkoch.                          |
| `{{sharees}}`     | Pole osôb, s ktorými bola poznámka zdieľaná.        |
| `{{annotations}}` | Pole záznamov o anotáciách odkazov.                |

Pôvodný nadpis z Google Keep je dostupný ako `{{source.title}}`. Spoločná premenná `{{title}}` obsahuje názov importovanej poznámky.
