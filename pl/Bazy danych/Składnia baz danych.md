---
permalink: bases/syntax
publish: true
mobile: true
description: Ta strona stanowi wprowadzenie do składni baz danych w Obsidian.
---
Kiedy [[Tworzenie bazy danych|tworzysz bazę danych]] w Obsidian, jest ona zapisywana jako plik `.base`. Bazy danych są zwykle edytowane za pomocą interfejsu aplikacji, ale ich składnię można również edytować ręcznie i osadzać w bloku kodu.

Składnia [[Wprowadzenie do baz danych|baz danych]] definiuje [[Widoki|widoki]], filtry i [[Formuły|formuły]]. Bazy danych muszą być poprawnym YAML-em zgodnym ze schematem zdefiniowanym poniżej.

## Przykład

Oto przykład pliku bazy danych. Omówimy szczegółowo każdą sekcję.

```yaml
filters:
  or:
    - file.hasTag("tag")
    - and:
        - file.hasTag("book")
        - file.hasLink("Textbook")
    - not:
        - file.hasTag("book")
        - file.inFolder("Required Reading")
formulas:
  formatted_price: 'if(price, price.toFixed(2) + " dollars")'
  ppu: "(price / age).toFixed(2)"
properties:
  status:
    displayName: Status
  formula.formatted_price:
    displayName: "Price"
  file.ext:
    displayName: Extension
summaries:
  customAverage: 'values.mean().round(3)'
views:
  - type: table
    name: "My table"
    limit: 10
    groupBy:
      property: note.age
      direction: DESC
    filters:
      and:
        - 'status != "done"'
        - or:
            - "formula.ppu > 5"
            - "price > 2.1"
    order:
      - file.name
      - file.ext
      - note.age
      - formula.ppu
      - formula.formatted_price
    summaries:
      formula.ppu: Average
```

### Filtry

Domyślnie baza danych obejmuje każdy plik w sejfie. Nie ma `from` ani `source` jak w SQL lub Dataview. Sekcja `filters` pozwala zdefiniować warunki zawężające zbiór danych.

```yaml
# Prosty filtr:
filters:
  and:
    - file.hasTag("tag")

# Złożony filtr:
filters:
  or:
    - file.hasTag("tag")
    - and:
        - file.hasTag("book")
        - file.hasLink("Textbook")
    - not:
        - file.hasTag("book")
        - file.inFolder("Required Reading")
```

Filtry można zastosować na dwa sposoby:

1. Na globalnym poziomie `filters` (jak pokazano powyżej), gdzie mają zastosowanie do wszystkich widoków w bazie.
2. Na poziomie `view`, gdzie mają zastosowanie tylko do konkretnego widoku.

Te dwie sekcje są funkcjonalnie równoważne, a przy ewaluacji dla widoku są łączone operatorem `AND`.

Sekcja `filters` zawiera pojedynczą instrukcję filtrowania jako ciąg znaków lub rekurencyjnie zdefiniowany obiekt filtra. Obiekty filtrów mogą zawierać jedną z wartości `and`, `or` lub `not`. Te klucze są heterogeniczną listą innych obiektów filtrów lub instrukcji filtrowania w postaci ciągów znaków. Instrukcja filtrowania to wiersz, który po zastosowaniu do notatki daje wartość prawdziwą lub fałszywą. Może to być jedno z poniższych:

- Proste porównanie z użyciem standardowych operatorów arytmetycznych.
- Funkcja. Dostępnych jest wiele wbudowanych [[Funkcje|funkcji]], a wtyczki mogą dodawać kolejne.

Składnia i dostępne funkcje dla filtrów i formuł są takie same.

### Formuły

Sekcja `formulas` definiuje [[Formuły|atrybuty formuł]], które mogą być wyświetlane we wszystkich widokach w pliku bazy danych.

```yaml
formulas:
  formatted_price: 'if(price, price.toFixed(2) + " dollars")'
  ppu: "(price / age).toFixed(2)"
```

Atrybuty formuł obsługują podstawowe operatory arytmetyczne i różnorodne wbudowane [[Funkcje|funkcje]]. W przyszłości wtyczki będą mogły dodawać funkcje do użycia w formułach.

Możesz odwoływać się do atrybutów na różne sposoby w zależności od ich typu:

- **Atrybuty notatki** to atrybuty zdefiniowane w metadanych początkowych notatki. Na przykład `note.price` lub `note["price"]`.
  Jeśli nie podano prefiksu, przyjmuje się, że atrybut jest typu `note`.
- **Atrybuty pliku** opisują sam plik.
  Na przykład `file.size` lub `file.ext`. Można również bezpośrednio odwoływać się do obiektu pliku, np. `file.hasLink()`.
- **Atrybuty formuł** to inne formuły w bazie danych.
  Przykład: `formula.formatted_price`.

Formuła może używać wartości z innych atrybutów formuł, pod warunkiem, że nie ma odwołań cyklicznych.

Atrybuty formuł są zawsze przechowywane jako ciągi znaków w YAML, ale ich faktyczny **typ danych wyjściowych** jest określany przez typ danych bazowych i wartość zwracaną przez użyte funkcje.

Zwróć uwagę, że zagnieżdżone cudzysłowy są konieczne, aby uwzględnić literały tekstowe w polu YAML. Literały tekstowe muszą być ujęte w pojedyncze lub podwójne cudzysłowy.

### Atrybuty

Sekcja `properties` pozwala przechowywać informacje konfiguracyjne o każdym atrybucie. Od poszczególnego widoku zależy, jak wykorzysta te wartości konfiguracyjne. Na przykład w tabelach wyświetlana nazwa jest używana jako nagłówek kolumny.

```yaml
properties:
  status:
    displayName: Status
  formula.formatted_price:
    displayName: "Price"
  file.ext:
    displayName: Extension
```

Wyświetlane nazwy nie są używane w filtrach ani formułach.

### Podsumowania

Sekcja `summaries` może być używana do definiowania niestandardowych formuł podsumowań. Oprócz definiowania formuł podsumowań tutaj, dostępnych jest kilka domyślnych formuł podsumowań.

```yaml
summaries:
  customAverage: 'values.mean().round(3)'
```

W tym przykładzie formuła `customAverage` jest taka sama jak domyślna `Average`, z tą różnicą, że wartość jest zaokrąglana do innej liczby miejsc. W formułach podsumowań słowo kluczowe `values` to lista zawierająca wszystkie wartości danego atrybutu ze wszystkich notatek w zbiorze wyników. Formuła podsumowania powinna zwrócić pojedynczą wartość `Value`.

Zwróć uwagę, że ta sekcja `summaries` różni się od sekcji `summaries` w konfiguracji widoku (opisanej poniżej), gdzie formuły podsumowań są przypisywane do konkretnych atrybutów.

#### Domyślne formuły podsumowań

| Nazwa     | Typ wejściowy | Opis                                                          |
| --------- | ------------- | ------------------------------------------------------------- |
| Average   | Liczba        | Średnia arytmetyczna wszystkich liczb z wartości wejściowych.  |
| Min       | Liczba        | Najmniejsza liczba z wartości wejściowych.                    |
| Max       | Liczba        | Największa liczba z wartości wejściowych.                     |
| Sum       | Liczba        | Suma wszystkich liczb z wartości wejściowych.                 |
| Range     | Liczba        | Różnica między `Max` i `Min`.                                 |
| Median    | Liczba        | Mediana wszystkich liczb z wartości wejściowych.              |
| Stddev    | Liczba        | Odchylenie standardowe wszystkich liczb z wartości wejściowych. |
| Earliest  | Data          | Najwcześniejsza data z wartości wejściowych.                  |
| Latest    | Data          | Najpóźniejsza data z wartości wejściowych.                    |
| Range     | Data          | Różnica między `Latest` i `Earliest`.                         |
| Checked   | Boolean       | Liczba wartości `true`.                                       |
| Unchecked | Boolean       | Liczba wartości `false`.                                      |
| Empty     | Dowolny       | Liczba pustych wartości wejściowych.                          |
| Filled    | Dowolny       | Liczba niepustych wartości wejściowych.                       |
| Unique    | Dowolny       | Liczba unikalnych wartości wejściowych.                       |

### Widoki

Sekcja `views` definiuje sposób renderowania danych. Każdy wpis na liście `views` definiuje osobny widok tych samych danych i może być ich dowolna liczba.

```yaml
views:
  - type: table
    name: "My table"
    limit: 10
    groupBy:
      property: note.age
      direction: DESC
    filters:
      and:
        - 'status != "done"'
        - or:
            - "formula.ppu > 5"
            - "price > 2.1"
    order:
      - file.name
      - file.ext
      - note.age
      - formula.ppu
      - formula.formatted_price
    summaries:
      formula.ppu: Average
```

- `type` wybiera spośród wbudowanych i dodanych przez wtyczki typów widoków.
- `name` to wyświetlana nazwa, która może być użyta do zdefiniowania domyślnego widoku.
- `filters` działają dokładnie tak samo jak opisano powyżej, ale mają zastosowanie tylko do tego widoku.
- `groupBy` określa atrybut i kierunek sortowania. Wartość podanego atrybutu dla każdego wiersza służy do umieszczania wiersza w grupach.
- `groupOrder` określa kolejność i widoczność grup. Jeśli jest obecny, wyświetlane są tylko grupy, których wartości są wymienione, w podanej kolejności. Pusta lista ukrywa wszystkie grupy. Usuń `groupOrder`, aby wyświetlić wszystkie grupy w kolejności zdefiniowanej przez `groupBy`.
- `summaries` mapuje nazwy atrybutów na nazwane podsumowania. Podsumowania wykonują agregację atrybutów we wszystkich wierszach.

Na przykład ten widok pokazuje tylko grupy Planned, In progress i Done, w tej kolejności:

```yaml
views:
  - type: kanban
    name: Projects
    groupBy:
      property: note.status
      direction: ASC
    groupOrder:
      - Planned
      - In progress
      - Done
```

Użyj `null` w `groupOrder`, aby uwzględnić pliki, które nie mają wartości dla atrybutu grupowania.

[[Widoki]] mogą dodawać dodatkowe dane do przechowywania wszelkich informacji potrzebnych do zachowania stanu lub prawidłowego renderowania, jednak autorzy wtyczek powinni unikać używania kluczy już wykorzystywanych przez wbudowaną wtyczkę baz danych. Przykładowo widok tabeli może używać tego do ograniczenia liczby wierszy lub wyboru kolumny sortowania i jej kierunku. Inny typ widoku, taki jak mapa, mógłby używać tego do mapowania, który atrybut notatki odpowiada szerokości i długości geograficznej, a który powinien być wyświetlany jako tytuł pinezki.

W przyszłości API pozwoli widokom odczytywać i zapisywać te wartości, umożliwiając widokowi budowanie własnego interfejsu konfiguracji.

## Atrybuty

W bazach danych używane są trzy rodzaje atrybutów:

1. **Atrybuty notatki**, przechowywane w metadanych początkowych plików Markdown.
2. **Atrybuty pliku**, dostępne dla wszystkich typów plików.
3. **Atrybuty formuł**, zdefiniowane w samym pliku `.base` (patrz wyżej).

### Atrybuty notatki

[[Atrybuty|Atrybuty notatki]] są dostępne tylko dla plików Markdown i są przechowywane w metadanych początkowych YAML każdej notatki. Dostęp do tych atrybutów można uzyskać w formacie `note.author` lub po prostu `author` jako skrót.

### Atrybuty pliku

Atrybuty pliku odnoszą się do aktualnie testowanego lub ewaluowanego pliku. Atrybuty pliku są dostępne dla wszystkich [[Obsługiwane formaty plików|typów plików]], w tym załączników.

Na przykład filtr `file.ext == "md"` będzie prawdziwy dla wszystkich plików Markdown, a fałszywy w pozostałych przypadkach.

| Atrybut       | Typ    | Opis                                                          |
| ------------- | ------ | ------------------------------------------------------------- |
| `file.backlinks`  | Lista  | Lista plików z linkami zwrotnymi. Uwaga: Ten atrybut jest wymagający wydajnościowo. Gdy to możliwe, odwróć wyszukiwanie i użyj `file.links`. Nie odświeża automatycznie wyników po zmianie sejfu. |
| `file.ctime`  | Data   | Czas utworzenia                                               |
| `file.embeds` | Lista  | Lista wszystkich osadzeń w notatce                            |
| `file.ext`    | Ciąg   | Rozszerzenie pliku                                            |
| `file.file`   | Plik   | Obiekt pliku, używalny tylko w określonych funkcjach          |
| `file.folder` | Ciąg   | Ścieżka folderu pliku                                        |
| `file.links`  | Lista  | Lista wszystkich łączy wewnętrznych w notatce, w tym metadanych początkowych |
| `file.mtime`  | Data   | Czas modyfikacji                                              |
| `file.name`   | Ciąg   | Nazwa pliku                                                   |
| `file.path`   | Ciąg   | Ścieżka pliku                                                |
| `file.properties`   | Obiekt | Wszystkie atrybuty pliku.    Uwaga: Nie odświeża automatycznie wyników po zmianie sejfu. |
| `file.size`   | Liczba | Rozmiar pliku                                                 |
| `file.tags`   | Lista  | Lista wszystkich tagów w treści pliku i metadanych początkowych |

### Dostęp do atrybutów za pomocą `this`

Użyj obiektu `this`, aby uzyskać dostęp do atrybutów pliku. To, do czego odnosi się `this`, zależy od miejsca wyświetlania bazy danych.

Gdy baza jest otwarta w głównym obszarze treści, `this` wskazuje na atrybuty samego pliku bazy danych. Na przykład użycie `this.file.folder` zwraca ścieżkę folderu, w którym znajduje się baza.

Gdy baza jest osadzona w innym pliku, `this` wskazuje na atrybuty _osadzającego_ pliku (notatki lub Canvas, który zawiera bazę). Na przykład użycie `this.file.name` zwraca nazwę osadzającego pliku, a nie bazy.

Gdy baza znajduje się na panelu bocznym, `this` odnosi się do aktywnego pliku w głównym obszarze treści. Pozwala to tworzyć zapytania oparte na aktywnym pliku. Na przykład możesz użyć `file.hasLink(this.file)`, aby odtworzyć panel linków zwrotnych.

## Operatory

### Operatory arytmetyczne

Operatory arytmetyczne wykonują działania arytmetyczne na liczbach. Na przykład `radius * (2 * 3.14)`.

| Operator | Opis        |
| -------- | ----------- |
| `+`      | plus        |
| `-`      | minus       |
| `*`      | mnożenie    |
| `/`      | dzielenie   |
| `%`      | modulo      |
| `( )`    | nawiasy     |

### Arytmetyka dat

Daty można modyfikować, dodając i odejmując czas trwania. Jednostki czasu trwania akceptują wiele formatów:

| Jednostka                | Czas trwania |
| ------------------------ | ------------ |
| `y`, `year`, `years`     | rok          |
| `M`, `month`, `months`   | miesiąc      |
| `d`, `day`, `days`       | dzień        |
| `w`, `week`, `weeks`     | tydzień      |
| `h`, `hour`, `hours`     | godzina      |
| `m`, `minute`, `minutes` | minuta       |
| `s`, `second`, `seconds` | sekunda      |

Aby modyfikować lub przesuwać obiekty Date, użyj operatora `+` lub `-` z ciągiem czasu trwania. Na przykład `date + "1M"` dodaje 1 miesiąc do daty, a `date - "2h"` odejmuje 2 godziny od daty.

Globalna [[Funkcje|funkcja]] `today()` może być użyta do pobrania bieżącej daty, a `now()` do pobrania bieżącej daty z czasem.

- `now() + "1 day"` zwraca datę i czas dokładnie 24 godziny od momentu wykonania.
- `file.mtime > now() - "1 week"` zwraca `true`, jeśli plik został zmodyfikowany w ciągu ostatniego tygodnia.
- `date("2024-12-01") + "1M" + "4h" + "3m"` zwraca obiekt Date reprezentujący `2025-01-01 04:03:00`.
- Odejmij dwie daty, aby uzyskać czas trwania, na przykład `note.release_date - today()`.
- Aby uzyskać część datową z daty z czasem, użyj `datetime.date()`.
- Aby sformatować obiekt Date, użyj funkcji `format()`, na przykład `datetime.format("YYYY-MM-DD")`.

### Operatory porównania

Operatory porównania mogą być używane do porównywania liczb lub obiektów Date. Równe i nierówne mogą być używane z dowolnym rodzajem wartości, nie tylko liczbami i datami.

| Operator | Opis                      |
| -------- | ------------------------- |
| `==`     | równe                     |
| `!=`     | nierówne                  |
| `>`      | większe niż               |
| `<`      | mniejsze niż              |
| `>=`     | większe lub równe         |
| `<=`     | mniejsze lub równe        |

### Operatory logiczne

Operatory logiczne mogą być używane do łączenia lub odwracania wartości logicznych, dając w wyniku wartość prawda lub fałsz.

| Operator | Opis        |
| -------- | ----------- |
| `!`      | logiczne NIE |
| `&&`     | logiczne I   |
| \|\|     | logiczne LUB |

## Funkcje

Zobacz [[Funkcje|listę funkcji]], które mogą być używane w formułach i [[Widoki|filtrach]].

## Typy

Bazy danych mają system typów, który jest używany przez formuły i filtry do stosowania funkcji na atrybutach.

### Ciągi znaków, liczby i wartości logiczne

Ciągi znaków, liczby i wartości logiczne to „prymitywne” wartości, które nie wymagają funkcji do utworzenia.

- Ciągi znaków są ujęte w pojedyncze lub podwójne cudzysłowy, na przykład `"message"`.
- Liczby są zapisywane jako cyfry i opcjonalnie mogą być ujęte w nawiasy dla przejrzystości. Na przykład `1` lub `(2.5)`.
- Wartości logiczne zapisuje się jako `true` lub `false` bez cudzysłowów.

### Daty i czas trwania

Daty reprezentują konkretną datę lub datę i czas, w zależności od funkcji użytej do ich utworzenia lub typu przypisanego do [[Atrybuty|atrybutu]].

- Aby skonstruować datę, użyj funkcji `date`, na przykład `date("2025-01-01 12:00:00")`
- Aby zmodyfikować datę, dodaj lub odejmij czas trwania, na przykład `now() + "1 hour"` lub `today() + "7d"`
- Porównuj daty za pomocą operatorów porównania, na przykład `>` lub `<`.
- Odejmij jedną datę od drugiej, aby uzyskać czas trwania, na przykład `note.release_date - today()`.
- Aby wyodrębnić części daty, użyj dostępnych pól (`now().hour`) lub funkcji pomocniczych (`now.time()`).
- Wiele innych [[Funkcje|pól i funkcji]] jest dostępnych na obiektach daty.

### Obiekty i listy

- Zamień pojedynczy element na listę za pomocą funkcji `list()`. Jest to szczególnie przydatne w przypadku atrybutów, które mogą zawierać mieszankę list i pojedynczych wartości.
- Dostęp do elementów listy uzyskuje się za pomocą nawiasów kwadratowych i indeksu zaczynającego się od 0. Na przykład `property[0]` zwraca pierwszy element z listy.
- Dostęp do elementów obiektu uzyskuje się za pomocą nawiasów kwadratowych i nazwy elementu lub notacji z kropką. Na przykład `property.subprop` lub `property["subprop"]`.

### Pliki i łącza

[[Łączenie notatek|Odnośniki wiki]] w [[Atrybuty|atrybutach w metadanych początkowych]] są automatycznie rozpoznawane jako obiekty Łącze. Łącza będą renderowane jako klikalne łącza w [[Widoki|widoku]].

- Aby skonstruować łącze, użyj globalnej [[Funkcje|funkcji]] `link`, na przykład `link("filename")`.
- Możesz utworzyć łącze z dowolnego ciągu znaków, na przykład `link(file.ctime.date().toString())`.
- Aby ustawić wyświetlany tekst, podaj opcjonalny ciąg znaków lub ikonę jako drugi parametr, na przykład `link("filename", "display")` lub `link("filename", icon("plus"))`.

Obiekt File można zamienić na łącze za pomocą `file.asLink()` z opcjonalnym wyświetlanym tekstem.

Łącza można porównywać za pomocą `==` i `!=`. Są równoważne, o ile wskazują na ten sam plik, a jeśli plik nie istnieje po wyszukaniu, ich tekst łącza musi być identyczny.

Łącza można porównywać z plikami, takimi jak `file` lub `this`. Będą równe, jeśli łącze prowadzi do tego pliku. Na przykład `author == this`.

Łącza można również sprawdzać w zawieraniu list, na przykład `authors.contains(this)`.

### Adresy URL

Adresy URL w [[Atrybuty|atrybutach w metadanych początkowych]] są automatycznie rozpoznawane jako obiekty URL. Adresy URL będą renderowane jako klikalne łącza w [[Widoki|widoku]].

- Aby skonstruować adres URL, użyj globalnej [[Funkcje|funkcji]] `link`, na przykład `link("https://obsidian.md")`.
- Aby ustawić wyświetlany tekst, podaj opcjonalny ciąg znaków jako drugi parametr, na przykład `link("https://obsidian.md", "Obsidian")`.
