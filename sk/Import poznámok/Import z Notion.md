---
permalink: import/notion
cssclasses:
  - soft-embed
---
Obsidian vám umožňuje jednoducho migrovať vaše dáta z Notion pomocou [[Importér|pluginu Importér]]. Toto prekonvertuje váš pracovný priestor Notion do odolných Markdown súborov, ktoré môžete používať offline s Obsidian a mnohými ďalšími aplikáciami.

Obsidian ponúka dva spôsoby importu vašich dát z Notion:

1. **Účet Notion (odporúčané)** sa priamo pripojí k vášmu pracovnému priestoru a umožní zachovať databázy a vzorce, ktoré sa skonvertujú na [[Úvod do Databáz|Databázy]]. Vyžaduje integračný token Notion a pripojenie na internet.
2. **Import zo súboru** používa exportné `.zip` súbory z Notion. Nezachová databázy, ale nevyžaduje API token ani pripojenie na internet.

## Prispôsobenie importovaných stránok

Obe metódy importu zobrazia náhľad pred začiatkom importu. Môžete upraviť vygenerovanú šablónu alebo vybrať Markdown šablónu z vášho trezoru. Nastavenia ako obálka a názvy vlastností databázy aktualizujú vygenerované vlastnosti zobrazené v náhľade. Pozrite [[Šablóny importéra]].

## Import z vášho Notion účtu

### Vytvorenie prístupového tokenu Notion API

Na prístup k vašim dátam z Notion cez API potrebujete prístupový token. Tento krok trvá približne dve minúty.

Token je dlhý reťazec čísel a písmen, zvyčajne začínajúci `ntn_...`, ktorý vám umožní stiahnuť vaše dáta z Notion.

1. Prihláste sa do vášho panela [Pripojenia Notion](https://app.notion.com/developers/connections).
2. Vyberte **Nové pripojenie**.
	1. Pomenujte svoje pripojenie, napr. „Osobné“. Môžete použiť akékoľvek meno.
	2. Vyberte **Prístupový token** ako metódu autentifikácie.
	3. V poli **Možno nainštalovať v** vyberte pracovný priestor, ktorý chcete exportovať.

![[notion-integration.png#interface]]

3. Kliknite na **Vytvoriť pripojenie**.
4. Na karte **Konfigurácia** je váš API token dostupný v poli **Prístupový token**.
5. Vyberte **Zobraziť** a potom **Kopírovať**.
6. Uložte token na bezpečné miesto, napríklad do správcu hesiel.

![[notion-token.png#interface]]

Ďalej dajte svojmu pripojeniu prístup k stránkam a databázam Notion, ktoré chcete importovať.

1. Prejdite na kartu **Prístup k obsahu** pripojenia, ktoré ste práve vytvorili.
2. Pridajte stránky a databázy, ktoré chcete importovať.

![[notion-content.png#interface]]

Teraz môžete konvertovať vaše dáta pomocou Obsidian Importéra.

### Import vašich dát z Notion cez API

Budete potrebovať oficiálny plugin Obsidian [[Importér]], ktorý môžete [nainštalovať tu](obsidian://show-plugin?id=obsidian-importer).

1. Otvorte **[[Nastavenia]]**.
2. Prejdite na **Komunitné pluginy** a [nainštalujte Importér](obsidian://show-plugin?id=obsidian-importer).
3. Zapnite plugin Importér.
4. Otvorte Importér v nastaveniach alebo pomocou [[Paleta príkazov|palety príkazov]].
5. V časti **Formát súboru** vyberte **Notion (API)**
6. V časti **API token** kliknite na **Prepojiť...** a pridajte nové tajomstvo. Pre **ID** zadajte názov ako `notion` a pre **Tajomstvo** vložte váš **Prístupový token** z Notion.
7. Kliknite na **Načítať** a vyberte databázy a stránky, ktoré chcete importovať.
8. Skontrolujte a upravte možnosti importu.
9. Vyberte **Import** na kontrolu vygenerovanej šablóny a náhľadu príkladov z vašich stránok.
10. Vyberte **Import** znova a počkajte, kým sa import nedokončí.

### Obmedzenia

> [!info] Import cez API je nový
> Importér Notion API je nový. Kvôli zložitosti pracovných priestorov Notion niektoré okrajové prípady nemusia byť zohľadnené. Ak narazíte na problémy s konverziou, [nahláste chybu](https://github.com/obsidianmd/obsidian-importer/issues), aby sme ho mohli vylepšiť.

Kvôli limitom rýchlosti Notion API môže import veľkých pracovných priestorov trvať značný čas. Prosím, buďte trpezliví.

Kvôli obmedzeniam Notion API niektoré dáta nie sú dostupné alebo sa nedajú konvertovať:

- Zobrazenia databázy iné ako nástenky sa neimportujú a nástenky si nezachovávajú svoje filtre, triedenia ani podskupiny.
- Na nástenke zoskupenej podľa vlastnosti typu viacnásobný výber, osoba alebo relácia ide karta s viacerými hodnotami do jedného stĺpca pre danú kombináciu hodnôt.
- [Prepojené zdroje dát](https://developers.notion.com/docs/working-with-databases#additional-types-of-databases) sa neimportujú: *„Notion API momentálne nepodporuje prepojené zdroje dát. Pri zdieľaní databázy s vašou integráciou sa uistite, že obsahuje pôvodný zdroj dát!“*
- Funkcie `People`: `name()` a `email()`
- Funkcie `Text`: `style()` a `unstyle()`

Okrem toho Importér vykoná nasledujúce zmeny:

- Stránky bez podstránok alebo databáz sa importujú ako `[názov súboru].md` namiesto `[názov súboru]/[názov súboru].md`.
- Databázy sú vždy reprezentované ako priečinky s názvom `[názov databázy]` so súborom `[názov databázy].base` vnútri. Databáza obsahuje tabuľkové zobrazenie so všetkými vlastnosťami a v Obsidian 1.14 a novšom [[Kanban zobrazenie|Kanban zobrazenie]] pre každú nástenku z Notion, zoskupené podľa rovnakej vlastnosti.

## Import súborov z Notion (.zip)

Import zo súboru je alternatívny spôsob importu vašich dát z Notion. Táto metóda nezachová databázy, ale nevyžaduje API token ani pripojenie na internet.

### Export vašich dát z Notion

Na prípravu vašich dát na import budete musieť exportovať celý pracovný priestor pomocou formátu HTML exportu Notion. Odporúčame nepoužívať Markdown export Notion, pretože vynecháva dôležité dáta. Na export celého obsahu pracovného priestoru musíte mať administrátorský prístup k pracovnému priestoru Notion.

1. Prejdite na **Nastavenia** v hornej časti bočného panela Notion.
2. V časti **Pracovný priestor** vyberte **Všeobecné**.
3. Nájdite a vyberte **Exportovať celý obsah pracovného priestoru**.
4. V časti **Formát exportu** vyberte **HTML**.
5. Vyberte **Zahrnúť všetko**.
6. Zapnite **Vytvoriť priečinky pre podstránky**.
7. Súbor `.zip` dostanete e-mailom alebo priamo v prehliadači.

![[notion-export.png#interface]]

![[notion-export-2.png#interface]]

### Import vášho .zip súboru z Notion

Budete potrebovať oficiálny plugin Obsidian [[Importér]], ktorý môžete [nainštalovať tu](obsidian://show-plugin?id=obsidian-importer).

1. Otvorte **[[Nastavenia]]**.
2. Prejdite na **Komunitné pluginy** a [nainštalujte Importér](obsidian://show-plugin?id=obsidian-importer).
3. Zapnite plugin Importér.
4. Otvorte Importér v nastaveniach alebo pomocou [[Paleta príkazov|palety príkazov]].
5. V časti **Formát súboru** vyberte **Notion (.zip)**
6. Vyberte súbor `.zip` so súbormi z Notion, ktoré chcete importovať. *Odporúča sa importovať všetky vaše dáta z Notion naraz, aby sa interné odkazy mohli správne prepojiť.*
7. _Voliteľne_ vyberte priečinok pre import. Vaše stránky a databázy z Notion budú vnorené do tohto priečinka.
8. Zapnite **Uložiť nadradené stránky do podpriečinkov**, aby sa zachovala štruktúra z Notion. *Všimnite si, že v Notion môžete písať obsah do priečinkov, čo v Obsidian nie je možné. Tieto stránky sa pridajú ako podstránky v príslušnom priečinku.*
9. Vyberte **Import** na kontrolu vygenerovanej šablóny a náhľadu príkladov z vašich stránok.
10. Vyberte **Import** znova a počkajte, kým sa import nedokončí.

### Riešenie problémov

Ak narazíte na problémy počas importu z Notion:

- Uistite sa, že v Notion používate **HTML** ako formát exportu, **nie Markdown**.
- Ak Obsidian počas importu zamrzne, vypnite komunitné pluginy a skúste to znova.

Narazili ste na niečo iné? Prehľadajte [repozitár Importéra](https://github.com/obsidianmd/obsidian-importer/issues), či rovnaký problém nezažili aj ostatní.

#### Import veľkých pracovných priestorov

Ak importujete pracovný priestor s viacerými gigabajtami dát, export z Notion môže obsahovať vnorené `.zip` súbory. V tomto prípade sa môže zobraziť chybová správa importu, ktorá vyzerá približne takto:

```
Import failed {id}.zip/{id}-Part-1.zip undefined.
```

Ak sa vám zobrazí táto chyba, môžete rozbaliť súbor z Notion a potom importovať vnorené súbory `Export-{id}-Part-1.zip`.

## Šablóny

Použite [[Šablóny importéra|šablóny Importéra]] na úplné nastavenie spôsobu importu vašich dát z Notion.

![[Šablóny importéra#Premenné]]
