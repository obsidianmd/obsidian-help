---
permalink: plugins/templates
cssclasses:
  - soft-embed
publish: true
mobile: true
description: 'Šablony je základní plugin, který vám umožňuje vkládat předdefinované úryvky textu do vaší aktivní poznámky.'
---
Šablony je [[Základní pluginy|vestavěný plugin]], který umožňuje vkládat předem definované úryvky textu do aktivní poznámky.

## Nastavení složky šablon

1. V levém dolním rohu vyberte **[[Nastavení]]** ![[lucide-cog.svg#icon]].
2. V části **Vestavěné pluginy → Šablony → Umístění složky šablon** zadejte složku obsahující vaše šablony.

## Proměnné šablon

Do šablon můžete přidat dynamické informace pomocí _proměnných šablon_. Když vložíte šablonu obsahující proměnnou šablony, Šablony ji nahradí odpovídající hodnotou.

| Proměnná    | Popis                                                    |
|-------------|----------------------------------------------------------|
| `{{title}}` | Název aktivní poznámky.                                  |
| `{{date}}`  | Dnešní datum. **Výchozí formát:** `YYYY-MM-DD`.          |
| `{{time}}`  | Aktuální čas. **Výchozí formát:** `HH:mm`.               |

Jak `{{date}}`, tak `{{time}}` umožňují změnit výchozí formát pomocí _formátovacího řetězce_.

Pro nastavení formátovacího řetězce přidejte dvojtečku (`:`) následovanou řetězcem [tokenů formátu Moment.js](https://momentjs.com/docs/#/displaying/format/), například `{{date:YYYY-MM-DD}}`.

`{{date}}` a `{{time}}` můžete s formátovacími řetězci používat stejným způsobem, například `{{time:YYYY-MM-DD}}`.

Výchozí formáty data a času můžete změnit v **[[Nastavení]] → Vestavěné pluginy → Šablony → Formát data** a **[[Nastavení]] → Vestavěné pluginy → Šablony → Formát času**. ^template-settings-date-time-formatting

> [!tip]- Použití proměnných data a času v jiných pluginech
> Proměnné šablon `{{date}}` a `{{time}}` můžete také používat v pluginech [[Každodenní poznámky]] a [[Tvůrce jedinečných poznámek]].

## Vytvoření šablony

Ve [[#Nastavení složky šablon|složce šablon]] [[Správa poznámek#Vytvoření nové poznámky|vytvořte poznámku]] obsahující text, který se má zobrazit při použití šablony. Pro dynamický text, jako je aktuální datum, můžete použít [[#Proměnné šablon|proměnné šablon]].

Například zde je šablona pro studijní poznámky:

```markdown
---
topic: 
date: "{{date}}"
course: 
tags:
  - studies
---

# {{title}}

## Klíčové koncepty


## Důležité detaily


## Příklady


## Otázky
- 

## Shrnutí


## Související témata
- [[]]
```

> [!warning]+ Upravujte šablony v režimu zdrojového kódu
> V [[Zobrazení a režim úprav#Živý náhled|živém náhledu]] může panel **Vlastnosti v dokumentu** přepsat proměnné šablon, které nemají uvozovky.
>
> Abyste tomu předešli, upravujte šablony v [[Zobrazení a režim úprav#Režim zdroje|režimu zdrojového kódu]], nebo nastavte **[[Nastavení]] → Editor → [[Nastavení#Vlastnosti v dokumentu|Vlastnosti v dokumentu]]** na **Zdroj**.

## Vložení šablony do aktivní poznámky

> [!todo] Před vložením šablony [[#Nastavení složky šablon|nastavte složku šablon]]. Příkaz **Vložit šablonu** se zobrazí pouze při úpravách poznámky a jen pokud je složka šablon nastavená.

1. Otevřete [[Paleta příkazů|paletu příkazů]] a spusťte příkaz **Šablony: Vložit šablonu**.
2. Vyberte šablonu, která se vloží na pozici kurzoru v aktivní poznámce.

Chcete-li vkládat šablony pomocí klávesové zkratky, [[Klávesové zkratky#Nastavení klávesové zkratky|nastavte klávesovou zkratku]] pro příkaz `Šablony: Vložit šablonu`.

Obsah šablony se vloží na aktuální pozici kurzoru. Pokud kurzor není v těle poznámky, obsah se vloží na poslední pozici kurzoru.

Chcete-li každou novou poznámku vytvářet ze stejné šablony, nastavte [[Nastavení#Výchozí šablona pro nové poznámky|výchozí šablonu pro nové poznámky]].

### Vlastnosti šablon

![[Vlastnosti#^templates-properties]]

## Vložení aktuálního data a času do aktivní poznámky

Pomocí příkazů `Šablony: Vložit aktuální datum` a `Šablony: Vložit aktuální čas` vložíte aktuální datum a čas na aktuální pozici kurzoru. Stejně jako příkaz `Vložit šablonu` je můžete provést také pomocí palety příkazů nebo vlastní klávesové zkratky.

Vložené datum a čas používají [[#^template-settings-date-time-formatting|formátování nastavené v nastavení pluginu]].
