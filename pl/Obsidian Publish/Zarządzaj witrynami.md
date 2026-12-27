---
permalink: publish/sites
---
Ta strona wyjaśnia, jak zarządzać witrynami [[Wprowadzenie do Obsidian Publish|Obsidian Publish]].

Witryna to kolekcja notatek hostowana przez Obsidian Publish i dostępna online, pod adresem Obsidian Publish lub [[Niestandardowe domeny|niestandardową domeną]].

## Tworzenie nowej witryny

> [!note] Liczba witryn, które możesz jednocześnie posiadać, jest określona przez twoją subskrypcję Obsidian Publish. Przed utworzeniem nowej witryny upewnij się, że twoja subskrypcja na to pozwala.

1. Otwórz [[Paleta poleceń|paletę poleceń]] i uruchom **Publikowanie: Opublikuj zmiany...**.
2. Jeśli masz już istniejącą witrynę, kliknij **Zmień witrynę** ![[lucide-repeat.svg#icon]].
3. W polu **ID witryny** wprowadź ścieżkę, którą chcesz nadać swojej witrynie. Na przykład witryna z ID `my-amazing-site` jest dostępna pod adresem publish.obsidian.md/my-amazing-site.
4. Kliknij **Utwórz**.

## Usuwanie istniejącej witryny

> [!note] Notatki pozostają w twoim sejfie nawet po usunięciu witryny.

1. Otwórz [[Paleta poleceń|paletę poleceń]] i uruchom **Publikowanie: Opublikuj zmiany...**.
2. Kliknij **Zmień witrynę** ![[lucide-repeat.svg#icon]].
3. Kliknij **Usuń witrynę** ![[lucide-x.svg#icon]] po prawej stronie witryny, którą chcesz usunąć.
4. Kliknij **Usuń**, aby potwierdzić.

## Przełączanie między witrynami

1. Otwórz [[Paleta poleceń|paletę poleceń]] i uruchom **Publikowanie: Opublikuj zmiany...**.
2. Kliknij **Zmień witrynę** ![[lucide-repeat.svg#icon]].
3. Kliknij **Wybierz** po prawej stronie witryny, na którą chcesz się przełączyć.

## Zmiana ID witryny

1. Otwórz [[Paleta poleceń|paletę poleceń]] i uruchom **Publikowanie: Opublikuj zmiany...**.
2. Kliknij **Zmień witrynę** ![[lucide-repeat.svg#icon]].
3. Kliknij **Edytuj ID witryny** ![[lucide-edit-3.svg#icon]] po prawej stronie witryny, którą chcesz edytować.
4. W polu **ID witryny** wprowadź nowe ID dla swojej witryny.
5. Kliknij **Zmień**.

## Wyświetlanie opcji witryny

1. Otwórz [[Paleta poleceń|paletę poleceń]] i uruchom **Publikowanie: Opublikuj zmiany...**.
2. W oknie dialogowym **Opublikuj zmiany** kliknij **Zmień ustawienia witryny** ![[lucide-cog.svg#icon]].

## Opcje witryny

### Ogólne

| Opcja                                    | Typ        | Opis                                                                                                                                    |
| ---------------------------------------- | ---------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| Nazwa witryny                             | Pole       | Publiczna nazwa i tytuł twojej witryny Obsidian Publish.                                                                                |
| Strona główna                            | Pole       | Lokalizacja pliku Markdown, który ma pełnić rolę strony głównej.                                                                       |
| Logo                                     | Pole       | Obraz, który ma pełnić rolę banera twojej witryny. Obraz musi [[Opublikuj swoją zawartość#Publikowanie notatek\|być opublikowany]].            |
| Współpraca przy witrynie | Przycisk | Określ innych użytkowników, którym chcesz nadać dostęp do edycji opublikowanych notatek. Użytkownicy muszą posiadać konto Obsidian. |
| Własna domena | Przycisk | [[Niestandardowe domeny]] |
| Blokuj indeksowanie w wyszukiwarkach | Przełącznik | Dodaje plik `robots.txt`, aby wyszukiwarki, które przestrzegają jego dyrektyw, nie skanowały twojej witryny. |

### Wygląd

| Opcja                    | Typ        | Opis                                                                                                          |
|--------------------------|------------|---------------------------------------------------------------------------------------------------------------|
| Motyw | Lista | Wybierz, jak motyw prezentuje się w twojej witrynie: **Jasny**, **Ciemny** lub **Dopasuj do systemu**. |
| Przełącznik trybu jasnego/ciemnego | Przełącznik | Pozwól użytkownikom przełączać tryb **Jasny**/**Ciemny** za pomocą przycisku przełącznika w twojej witrynie. |

## Czytanie

| Opcja                      | Typ         | Opis                                                                                                              |
|---------------------------|-------------|-------------------------------------------------------------------------------------------------------------------|
| Pokaż podgląd po najechaniu kursorem | Przełącznik | Włącz lub wyłącz podgląd strony po najechaniu kursorem na aktywne łącze wewnętrzne.                              |
| Ukryj tytuł strony | Przełącznik | Włącz lub wyłącz wyświetlanie tytułu w opublikowanej notatce. |
| Czytelna długość wiersza     | Przełącznik | Włącz lub wyłącz czytelną długość wiersza w twojej witrynie.                                                      |
| Ścisłe łamanie wierszy | Przełącznik | Włącz lub wyłącz wyświetlanie pojedynczych łamań wiersza w twojej witrynie. |
| Układaj strony obok siebie | Przełącznik | Włącz lub wyłącz [[Karty#Grupowanie kart\|karty w stosie]] w twojej witrynie. |

### Komponenty

| Opcja                      | Typ         | Opis                                                                                                                                                    |
|---------------------------|-------------|---------------------------------------------------------------------------------------------------------------------------------------------------------|
| Pokaż menu | Przełącznik | Włącz lub wyłącz widok [[Eksplorator plików\|eksploratora plików]] w twojej witrynie Obsidian Publish. |
| Dostosuj menu | Przycisk | [[Dostosuj swoją witrynę#Dostosuj menu\|Dostosuj]] kolejność wyświetlania plików, jeśli opcja **Pokaż menu** jest włączona. |
| Pokaż pasek wyszukiwania  | Przełącznik | Włącz lub wyłącz pasek wyszukiwania w twojej witrynie.                                                                                                 |
| Pokaż graf                | Przełącznik | Włącz lub wyłącz podgląd grafu w prawym panelu bocznym twojej witryny.                                                                                     |
| Pokaż spis treści         | Przełącznik | Włącz lub wyłącz widok [[Konspekt\|spisu treści]] w twojej witrynie.                                                                                   |
| Pokaż linki zwrotne       | Przełącznik | Włącz lub wyłącz [[Linki zwrotne]] w twojej witrynie.                                                                                                  |

### Inne ustawienia witryny

| Opcja                                   | Typ       | Opis                                                                                                                    |
| --------------------------------------- | --------- | ----------------------------------------------------------------------------------------------------------------------- |
| Hasła                                   | Przycisk  | [[Obsidian Publish/Bezpieczeństwo i prywatność#Dodawanie hasła witryny\|Ustaw hasło]], aby ograniczyć dostęp do całej witryny.      |
| Kod śledzenia Google Analytics          | Pole      | **Tylko dla niestandardowej domeny**. Umieść tutaj kod śledzenia Google Analytics dla twojej witryny.                    |
