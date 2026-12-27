---
permalink: formulas
description: 'Formuły pozwalają tworzyć obliczane atrybuty na podstawie danych z innych atrybutów. Możesz wykonywać obliczenia, manipulować tekstem, pracować z datami i nie tylko.'
---
Formuły umożliwiają tworzenie obliczanych atrybutów w [[Wprowadzenie do baz danych|bazach danych]] z wykorzystaniem danych z innych [[Atrybuty|atrybutów]]. Możesz wykonywać obliczenia, manipulować tekstem, pracować z datami i nie tylko.

## Co potrafią formuły

Formuły mogą pomóc w:

- **Obliczaniu wartości** — dodawaniu cen, wyliczaniu sum lub wykonywaniu operacji matematycznych.
- **Manipulowaniu tekstem** — łączeniu ciągów, zmianie wielkości liter lub wyodrębnianiu podciągów.
- **Pracy z datami** — obliczaniu różnic czasu, formatowaniu dat lub wyznaczaniu terminów.
- **Stosowaniu logiki** — używaniu instrukcji warunkowych do wyświetlania różnych wartości.
- **Przetwarzaniu list** — filtrowaniu, sortowaniu, mapowaniu lub agregowaniu danych list.
- **Korzystaniu z powiązanych notatek** — wyszukiwaniu lub zestawianiu atrybutów z notatek, do których dana notatka prowadzi łączami. Zobacz [[#Używanie atrybutów z powiązanych notatek]].

## Tworzenie atrybutu formuły

Aby utworzyć atrybut formuły:

1. W bazie danych kliknij **Atrybuty** na pasku narzędzi.
2. Kliknij **Dodaj formułę** na dole menu.
3. Wpisz nazwę atrybutu formuły.
4. Wpisz formułę w polu **Formuła**.
5. Zamknij okno dialogowe.

Edytor formuł automatycznie uzupełnia nazwy [[Funkcje|funkcji]] i atrybutów podczas pisania, walidując składnię formuły. Zielony znacznik pojawia się, gdy formuła jest poprawna.

Po utworzeniu możesz używać atrybutu formuły jak każdego innego atrybutu w bazie danych. Dodawaj go do [[Widoki|widoków]], używaj w filtrach, sortuj według niego i nie tylko.

## Pisanie formuły

W edytorze formuł wpisz wyrażenie używając atrybutów, operatorów i funkcji.

### Odwoływanie się do atrybutów

W formułach możesz odwoływać się do różnych typów atrybutów:

- **Atrybuty notatki** — Atrybuty z [[Atrybuty|metadanych początkowych]] notatki.
- **Atrybuty pliku** — Wbudowane atrybuty jak `file.name`, `file.size` lub `file.mtime`.
- **Atrybuty formuł** — Inne formuły używając `formula.nazwa_formuły`.

**Przykłady:**

- `price * quantity` — mnożenie dwóch atrybutów notatki
- `file.name + " - " + description` — połączenie nazwy pliku z atrybutem notatki
- `formula.price_per_unit * 1.1` — użycie innego atrybutu formuły

### Używanie operatorów

**Operatory arytmetyczne** wykonują operacje matematyczne na liczbach:

- `price + tax` — dodawanie
- `price - discount` — odejmowanie
- `price * quantity` — mnożenie
- `price / quantity` — dzielenie
- `(part / whole) * 100` — użycie nawiasów dla kolejności operacji

**Operatory porównania** porównują wartości:

- `price > 100` — większe niż
- `age < 18` — mniejsze niż
- `status == "Done"` — równe
- `status != "Done"` — nierówne
- `file.mtime > now() - '7d'` — porównanie dat

**Operatory logiczne** łączą warunki logiczne:

- `!completed` — negacja
- `price > 0 && quantity > 0` — i
- `urgent || important` — lub

Dowiedz się więcej w [[Składnia baz danych#Operatory|Składnia baz danych]].

### Używanie funkcji

Funkcje wykonują operacje na wartościach. Dostępne funkcje zależą od typu wartości, z którą pracujesz. Zobacz pełną listę [[Funkcje|Funkcji]].

**Popularne kategorie funkcji:**

- **Funkcje globalne** — `if()`, `now()`, `date()`, `link()`, `max()`, `min()`
- **Funkcje tekstowe** — `contains()`, `replace()`, `split()`, `lower()`, `title()`
- **Funkcje liczbowe** — `round()`, `ceil()`, `floor()`, `abs()`, `toFixed()`
- **Funkcje dat** — `format()`, `relative()`, `date()`, `time()`
- **Funkcje list** — `filter()`, `map()`, `sort()`, `join()`, `unique()`

**Przykłady:**

- `if(price, "$" + price.toFixed(2), "")` do definiowania warunku z formatowaniem liczb.
- `file.name.lower()` do konwersji na małe litery.
- `tags.contains("urgent")` do sprawdzenia, czy lista tagów zawiera wartość.
- `due_date.format("YYYY-MM-DD")` do formatowania daty.

## Używanie atrybutów z powiązanych notatek

Formuły mogą odczytywać atrybuty z notatek, do których dana notatka prowadzi łączami. Możesz wyszukać pojedynczą wartość z powiązanej notatki lub zestawić wartości z kilku powiązanych notatek w sumę, liczbę lub listę.

Aby odczytać atrybuty powiązanej notatki, przekształć łącze w plik za pomocą `asFile()`, a następnie użyj `properties`. Łącza przechowywane w atrybutach, takie jak `project: "[[Redesign strony]]"`, działają w ten sposób bezpośrednio.

> [!warning] Wyniki aktualizują się po zmianie notatki w wierszu
> Jeśli edytujesz tylko powiązaną notatkę, wyszukiwania i zestawienia w bazie danych mogą nie zostać zaktualizowane, dopóki nie otworzysz ponownie bazy danych.

### Wyszukiwanie wartości

Pokaż `status` notatki powiązanej w atrybucie `project`:

```js
project.asFile().properties.status
```

Jeśli atrybut może zawierać jedno łącze lub listę łączy, opakuj go w `list()` i weź pierwsze łącze:

```js
list(project)[0].asFile().properties.status
```

### Zestawianie wartości

Zsumuj `hours` z każdej notatki powiązanej w atrybucie `tasks`:

```js
tasks.map(value.asFile().properties.hours).reduce(acc + value, 0)
```

Policz powiązane notatki, których `status` nie jest "Done":

```js
tasks.filter(value.asFile().properties.status != "Done").length
```

Wyświetl statusy powiązanych notatek, bez duplikatów:

```js
tasks.map(value.asFile().properties.status).unique()
```

### Zestawianie wartości z notatek prowadzących tutaj

Aby zestawić wartości z notatek, które prowadzą łączami do danej notatki, na przykład zadań, z których każde prowadzi do swojego projektu, użyj `file.backlinks`:

```js
file.backlinks.map(value.asFile().properties.hours).reduce(acc + value, 0)
```

`file.backlinks` działa wolno w dużych sejfach. Gdy to możliwe, przechowuj łącza w samej notatce i zestawiaj je za pomocą `map()` i `reduce()`, jak pokazano powyżej.

## Przykłady formuł

### Obliczanie terminu

Ustaw termin projektu na 2 tygodnie po dacie rozpoczęcia:

```js
start_date + "2w"
```

### Wyświetlanie statusu zaległości

Pokaż "Overdue" jeśli termin minął i status nie jest "Done":

```js
if(due_date < now() && status != "Done", "Overdue", "")
```

### Formatowanie waluty

Wyświetl cenę z 2 miejscami po przecinku i symbolem waluty:

```js
if(price, "$" + price.toFixed(2), "")
```

### Zliczanie elementów listy

Policz liczbę elementów w atrybucie typu lista:

```js
tasks.length
```

### Obliczanie wyniku priorytetu

Połącz wiele czynników w wynik priorytetu:

```js
(impact * urgency) / effort
```

### Łączenie pól tekstowych

Utwórz pełne imię z imienia i nazwiska:

```js
first_name + " " + last_name
```

### Obliczanie całkowitego kosztu

Pomnóż koszt miesięczny przez liczbę posiadanych miesięcy:

```js
monthlyUses * formula.Owned.round()
```

## Typy danych

Formuły pracują z różnymi typami danych:

- **Ciągi tekstowe** — Tekst ujęty w cudzysłowy: `"hello"` lub `'world'`
- **Liczby** — Wartości liczbowe: `42`, `3.14`, `(2 + 2)`
- **Wartości logiczne** — Prawda lub fałsz: `true`, `false`
- **Daty** — Tworzone za pomocą `date()`, `today()` lub `now()`
- **Listy** — Kolekcje wartości: `[1, 2, 3]`
- **Obiekty** — Pary klucz-wartość: `{"name": "value"}`

Typ wyjściowy formuły jest określany przez dane i użyte funkcje.

## Odwoływanie się do innych formuł

Formuły mogą odwoływać się do innych formuł, tworząc obliczenia pochodne. Na przykład, jeśli masz formułę o nazwie `price_per_unit`:

```js
price / quantity
```

Możesz się do niej odwołać w innej formule:

```js
formula.price_per_unit * 1.1
```

> [!warning] Unikaj odwołań cyklicznych
> Formuła nie może odwoływać się do samej siebie bezpośrednio ani pośrednio przez inne formuły.
