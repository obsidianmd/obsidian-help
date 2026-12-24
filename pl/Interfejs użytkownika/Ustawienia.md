---
permalink: settings
publish: true
mobile: true
description: 'Dowiedz się, jak dostosowywać Obsidian za pomocą interfejsu Ustawień.'
---
Ustawienia pozwalają dostosować Obsidian do własnych potrzeb. Konfiguruj ogólne opcje, preferencje edytora, wygląd, skróty klawiszowe oraz zarządzaj zarówno wbudowanymi, jak i wtyczkami społeczności.

## Otwieranie ustawień

### Komputer

Na [[Panel boczny#Otwieranie ukrytych paneli bocznych|panelu bocznym]] wybierz **[[Ustawienia]]** ![[lucide-cog.svg#icon]]. Ustawienia możesz również otworzyć za pomocą [[Lista poleceń|palety poleceń]].

### Urządzenia mobilne

Na panelu bocznym wybierz **[[Ustawienia]]** ![[lucide-cog.svg#icon]]. Ustawienia otwierają się w arkuszu nad aplikacją.

## Organizacja ustawień

Ustawienia są zorganizowane w następujące kategorie:

- **Opcje** — Główne ustawienia aplikacji, w tym [[#Ogólne]], [[#Edytor]], [[#Pliki i łącza]], [[#Wygląd]], [[#Interfejs]] oraz [[#Skróty klawiszowe]].
- **[[Wbudowane wtyczki]]** — Wbudowane wtyczki dostarczane z Obsidian.
- **[[Wtyczki społeczności]]** — Wtyczki zewnętrzne instalowane ze społeczności.

## Ogólne

Strona Ogólne zawiera informacje o wersji, ustawienia aktualizacji, preferencje językowe oraz zarządzanie kontem.

### Wersja i aktualizacje

Na górze strony wyświetlana jest aktualna wersja Obsidian i wersja instalatora. Wybierz **Sprawdź aktualizacje**, aby ręcznie sprawdzić dostępność nowych wersji, lub wybierz **[Przeczytaj dziennik zmian](<https://obsidian.md/changelog/>)**, aby zobaczyć informacje o wersji.

**Aktualizacje automatyczne**

Po włączeniu Obsidian automatycznie sprawdza dostępność nowych wersji i powiadamia o dostępnych aktualizacjach.

**Otrzymuj wersje testowe**

Automatyczna aktualizacja do najnowszych [[Wersje wczesnego dostępu|wersji wczesnego dostępu]]. Te wersje zawierają nowe funkcje, ale mogą być mniej stabilne.

> [!info]+ Wymagana licencja Catalyst
> Ta opcja jest dostępna tylko dla użytkowników posiadających [[Licencja Catalyst|licencję Catalyst]].

### Język

Wybierz preferowany język interfejsu Obsidian. Wybierz **[[Tłumaczenia|Dowiedz się, jak dodać nowy język do Obsidian]]**, aby wnieść wkład w tłumaczenie.

### Pomoc

Wybierz **[[Strona główna|Otwórz]]**, aby uzyskać dostęp do zasobów pomocy, w tym dokumentacji, forów społeczności i poradników rozwiązywania problemów.

### Konto

Zarządzaj swoim kontem Obsidian i licencjami.

**Twoje konto**

Wyświetl informacje o swoim koncie, w tym nazwę użytkownika i e-mail. Wybierz **[Zarządzaj](https://obsidian.md/account)**, aby uzyskać dostęp do ustawień konta, lub wybierz **Wyloguj się**, aby wylogować się z aplikacji.

**Licencja Catalyst**

Wyświetl status swojej licencji Catalyst. Jeśli posiadasz aktywną [[Licencja Catalyst|licencję Catalyst]], tutaj pojawi się Twój poziom licencji.

**Licencja komercyjna**

Jeśli wspierasz [Obsidian w pracy](<https://obsidian.md/blog/free-for-work/>), wybierz **Aktywuj**, aby wprowadzić klucz licencji komercyjnej, lub wybierz **[Kup](https://obsidian.md/account/commercial)**, aby kupić licencję. Wybierz **[[Licencja komercyjna|Dowiedz się więcej]]**, aby uzyskać informacje o licencjach komercyjnych.

### Formaty

Wybierz sposób wyświetlania dat i godzin w całej aplikacji, np. w [[Atrybuty|atrybutach]] typu data.

- **Format daty** — Sposób wyświetlania dat. Domyślnie daty odpowiadają regionowi systemowemu.
- **Pierwszy dzień tygodnia** — Dzień, od którego zaczyna się tydzień w kalendarzach. Tylko na komputerze, ponieważ urządzenia mobilne korzystają z systemowego selektora daty.
- **Format 24-godzinny** — Wyświetla godziny jako `14:00` zamiast `2:00 PM`.
- **Cyfry** — Cyfry używane w nazwach dzienników, szablonach i innych sformatowanych datach. To ustawienie pojawia się, gdy Twój język ma własne cyfry, np. arabskie lub bengalskie.

### Zaawansowane

#### Informuj, jeśli uruchamianie trwa dłużej niż powinno

Po włączeniu Obsidian wyświetla powiadomienie, jeśli uruchamianie jest niezwykle wolne. Powiadomienie zawiera informacje diagnostyczne o przyczynie opóźnienia. Wybierz ikonę timera ![[lucide-timer.svg#icon]] obok tego ustawienia, aby [[Pomoc i wsparcie#Sprawdzanie czasu uruchamiania|sprawdzić czas uruchamiania]].

#### Przyspieszenie sprzętowe

Aktywuj akcelerację sprzętową, która wykorzystuje procesor graficzny do zwiększenia płynności działania Obsidian. Wyłączenie tej opcji może poważnie obniżyć wydajność aplikacji, ale może rozwiązać niektóre rzadkie problemy.

## Edytor

Strona Edytor zawiera ustawienia dotyczące sposobu wyświetlania i edytowania notatek.

### Zawsze aktywuj nowe karty

Gdy otworzysz łącze w nowej karcie, przejdź do niej natychmiast.

### Domyślny tryb nowych kart

Domyślny widok, w którym otwierana jest nowa karta z plikiem Markdown. Opcje obejmują:

- **Odczyt** — Wyświetla notatkę bez składni Markdown. Zobacz [[Podglądy i tryb edycji#Widok czytania|Tryb odczytu]].
- **Edycja** — Formatuje Markdown podczas pisania. Zobacz [[Podglądy i tryb edycji#Podgląd na żywo|Podgląd na żywo]].
- **Źródło** — Wyświetla całą składnię Markdown. Zobacz [[Podglądy i tryb edycji#Tryb źródłowy|Tryb źródłowy]].

### Pokaż tryb edycji na pasku stanu

Wyświetla przełącznik trybu edycji na [[Pasek stanu|pasku stanu]].

### Wyświetlanie

#### Tytuł w notatce

Wyświetla nazwę pliku jako edytowalny tytuł w linii z zawartością pliku. Tytuł w notatce działa jako nagłówek w Obsidian, ale nie dodaje nagłówka do notatki.

#### Czytelna długość wiersza

Ogranicza maksymalną długość linii. Mieści mniej treści na ekranie, ale sprawia, że długie akapity są bardziej czytelne.

#### Ścisłe łamanie wierszy

Specyfikacja Markdown ignoruje pojedyncze [[Podstawowa składnia formatowania#Łamanie wiersza|łamania wierszy]] w widoku czytania. Wyłącz tę opcję, aby pojedyncze łamania wierszy były widoczne.

#### Atrybuty w notatce

Wybierz sposób wyświetlania [[Atrybuty|atrybutów]] na górze notatek. Wybierz **źródło**, aby wyświetlać atrybuty jako surowy YAML.

#### Zwijanie nagłówków

[[Zwijanie|Zwiń]] całą zawartość pod nagłówkiem, wybierając ikonę zwijania obok niego.

### Zwijanie wcięć

[[Zwijanie|Zwiń]] część wcięcia, np. listy, wybierając ikonę zwijania.

#### Numery wierszy

Wyświetla numery wierszy na marginesie.

#### Linie wcięć

Wyświetla pionowe linie między elementami listy.

#### Od prawej do lewej (RTL)

Ustawia kierunek wyświetlania tekstu notatek od prawej do lewej.

#### Automatyczne zamykanie nawiasów

Automatycznie zamyka znaczniki nawiasów i cudzysłowów.

#### Automatyczne zamykanie składni Markdown

Automatycznie zamyka znaczniki pogrubienia, kursywy, kodu i inne.

#### Inteligentne listy

Automatycznie ustawia wcięcia i prawidłowo rozmieszcza elementy listy.

#### Wcięcia tabulatorem

Używaj tabulacji do wcięć po naciśnięciu klawisza Tab. Wyłącz, aby stosować wcięcia za pomocą 4 spacji.

#### Konwersja wklejanego HTML na Markdown

Automatycznie konwertuje HTML na Markdown podczas wklejania i przeciągania ze stron internetowych.

Użyj `Ctrl/Cmd+Shift+V`, aby wkleić HTML bez konwersji.

### Zachowanie

#### Sprawdzanie pisowni

Włącz sprawdzanie pisowni. Wybierz ikonę koła zębatego, aby usunąć zapisane elementy ze słownika niestandardowego.

#### Języki sprawdzania pisowni

**Windows i Linux:**

Wybierz języki do sprawdzania pisowni. Wybierz ikonę plusa (+), aby dodać języki. Aby usunąć język, wybierz X obok niego.

**macOS:**

Natywne sprawdzanie pisowni automatycznie wykrywa język używany przez system operacyjny.

#### Szerokość wcięcia

Liczba spacji, którym odpowiada tabulator.

### Zaawansowane

#### Skróty klawiszowe Vim

Pozwala na używanie skrótów klawiszowych Vim w trybie edycji.

## Pliki i łącza

Strona Pliki i łącza zawiera ustawienia zarządzania plikami, łączami oraz zachowaniem sejfu.

### Domyślna lokalizacja nowych notatek

Gdzie umieszczać nowo utworzone notatki. Opcje obejmują:

- **Główny folder sejfu** — Notatki są tworzone w katalogu głównym sejfu.
- **Folder aktywnego pliku** — Notatki są tworzone w tym samym folderze co aktywna notatka.
- **Folder określony poniżej** — Notatki są tworzone w wybranym folderze.

To ustawienie nie dotyczy sytuacji, gdy [[Łącza wewnętrzne|łącze wewnętrzne]] zawiera ścieżkę folderu. Na przykład utworzenie `[[Projekty/Trzy prawa ruchu]]` tworzy notatkę w folderze `Projekty` względem katalogu głównego sejfu.

### Domyślny szablon nowych notatek

Wybierz notatkę, której zawartość będzie dodawana do każdej nowo tworzonej pustej notatki, np. za pomocą polecenia **Nowa notatka**, eksploratora plików, tablicy lub łącza do notatki, która jeszcze nie istnieje. [[Dziennik|Dzienniki]] i [[Kreator niepowtarzalnych notatek|niepowtarzalne notatki]] używają własnych szablonów.

### Domyślna lokalizacja nowych załączników

Gdzie umieszczane są nowo dodane [[Załączniki|załączniki]]. Opcje obejmują:

- **Główny folder sejfu** — Załączniki są umieszczane w katalogu głównym sejfu.
- **Folder określony poniżej** — Załączniki są umieszczane w wybranym folderze.
- **Folder aktywnego pliku** — Załączniki są umieszczane w tym samym folderze co aktywna notatka.
- **Podfolder w folderze aktywnego pliku** — Załączniki są umieszczane w podfolderze folderu aktywnej notatki.

### Łącza

#### Format nowego łącza

Jakie łącza wstawiać podczas automatycznego generowania [[Łącza wewnętrzne|łączy wewnętrznych]]. Opcje obejmują:

- **Najkrótsza możliwa ścieżka** — Używa najkrótszej unikatowej ścieżki do powiązanego pliku.
- **Ścieżka względna do pliku** — Używa ścieżki względnej do aktualnego pliku.
- **Ścieżka bezwzględna w sejfie** — Używa pełnej ścieżki od katalogu głównego sejfu.

#### Automatycznie aktualizuj łącza wewnętrzne

Po włączeniu Obsidian automatycznie aktualizuje łącza wewnętrzne po zmianie nazwy pliku. Wyłącz, aby otrzymywać pytanie o aktualizację łączy po zmianie nazwy.

#### Używaj Wikilinków

Automatycznie generuj Wikilinki dla `[[łączy]]` i `![[obrazów]]` zamiast łączy i obrazów w formacie Markdown. Wyłącz tę opcję, aby generować łącza w formacie Markdown.

#### Pokaż wszystkie typy plików

Pokaż pliki z dowolnym rozszerzeniem, nawet jeśli Obsidian nie może ich otworzyć, dzięki czemu można utworzyć do nich łącza i zobaczyć je w eksploratorze plików i w oknie szybkiego wyboru.

### Kosz

#### Potwierdzenie usunięcia pliku

Pytaj przed usunięciem pliku.

#### Usunięte pliki

Co zrobić z plikami po ich usunięciu. Opcje obejmują:

- **Przenieś do kosza systemowego** — Pliki są przenoszone do kosza systemu operacyjnego.
- **Przenieś do kosza Obsidian** — Pliki są przenoszone do folderu `.trash` w sejfie.
- **Usuń trwale** — Pliki są trwale usuwane i nie można ich odzyskać.

### Zaawansowane

#### Wykluczone pliki

Wykluczone pliki będą ukryte w [[Wyszukiwarka|wyszukiwaniu]], [[Podgląd grafu|podglądzie grafu]] oraz we wzmiankach bez łącza ([[Linki zwrotne]] i [[Łącza wychodzące]]), a także mniej widoczne w [[Okno szybkiego wyboru|oknie szybkiego wyboru]] i podpowiedziach łączy. Wybierz **Zarządzaj**, aby skonfigurować wykluczone pliki.

#### Własny folder konfiguracji

Użyj innego [[Folder konfiguracji|folderu konfiguracji]] niż domyślny. Musi zaczynać się od kropki.

#### Zezwalaj na wywołania zwrotne URI

Włącz użycie x-callback-url przez x-success lub x-error podczas obsługi [[Obsidian URI|URI Obsidian]].

#### Odbuduj pamięć podręczną sejfu

Odbudowuje [[Jak Obsidian przechowuje dane#Pamięć podręczna metadanych|pamięć podręczną metadanych]] sejfu. Odbudowanie pamięci podręcznej może zająć od kilku sekund do kilku minut, w zależności od rozmiaru sejfu. Wybierz **Odbuduj**, aby rozpocząć proces.

## Wygląd

Strona Wygląd zawiera ustawienia dostosowywania wyglądu Obsidian.

### Schemat kolorów

Wybierz domyślny schemat kolorów Obsidian. Opcje obejmują:

- **Dopasuj do systemu** — Dopasowuje się do jasnego lub ciemnego trybu systemu operacyjnego.
- **Jasny** — Używa trybu jasnego.
- **Ciemny** — Używa trybu ciemnego.

### Kolor akcentu

Wybierz kolor akcentu używany w całej aplikacji. Wybierz próbnik kolorów lub ikonę resetowania, aby dostosować.

### Motywy

Zarządzaj zainstalowanymi [[Motywy|motywami]] i przeglądaj motywy społeczności. Wybierz **Zarządzaj**, aby wyświetlić i zainstalować motywy. Lista rozwijana pokazuje aktualnie aktywny motyw. Ikona folderu ![[lucide-folder-open.svg#icon]] otwiera folder motywów w [[Folder konfiguracji|folderze konfiguracji]].

### Zainstalowane motywy społeczności

Wyświetla liczbę zainstalowanych motywów społeczności.

### Czcionka

#### Czcionka interfejsu

Wybierz czcionkę główną programu Obsidian. Wybierz **Zarządzaj**, aby wybrać niestandardową czcionkę lub wprowadzić nazwę czcionki.

#### Czcionka tekstu

Wybierz czcionkę trybu edycji i odczytu. Wybierz **Zarządzaj**, aby wybrać niestandardową czcionkę lub wprowadzić nazwę czcionki.

#### Czcionka o stałej szerokości

Wybierz czcionkę elementów takich jak bloki kodu i frontmatter. Wybierz **Zarządzaj**, aby wybrać niestandardową czcionkę lub wprowadzić nazwę czcionki.

#### Rozmiar czcionki

Rozmiar czcionki w pikselach, który wpływa na tryb edycji i tryb odczytu. Wybierz **−** lub **+**, aby go zmienić.

Rozmiar czcionki jest zapisywany osobno na każdym urządzeniu i nie jest synchronizowany przez [[Wprowadzenie do Obsidian Sync|Obsidian Sync]]. Na urządzeniach mobilnych tekst i elementy interfejsu skalują się również zgodnie z preferowanym rozmiarem tekstu w systemie, w tym rozmiarami ułatwień dostępu.

#### Szybka regulacja rozmiaru czcionki

Reguluj rozmiar czcionki za pomocą `Ctrl+Scroll` (Windows/Linux) lub `Cmd+Scroll` (macOS), albo gestów szczypania na trackpadzie. Możesz również użyć poleceń **Zwiększ rozmiar czcionki** i **Zmniejsz rozmiar czcionki** w [[Lista poleceń|palecie poleceń]] lub przypisać im [[Skróty klawiszowe|skróty klawiszowe]].

### Zaawansowane

#### Własna ikona aplikacji

Wybierz własną ikonę aplikacji. Wybierz **Wybierz**, aby wybrać plik ikony (`.icns`, `.ico`, `.png` lub `.svg`). Dowiedz się więcej o [[Wygląd#Własna ikona aplikacji|własnych ikonach aplikacji]].

#### Półprzezroczyste okno

Włącz efekt półprzezroczystości, aby zwiększyć poczucie głębi. Najlepiej używać w trybie ciemnym. Nieobsługiwane w systemie Linux.

> [!info]+ Tylko macOS
> Ta funkcja jest zaprojektowana głównie dla macOS. Dowiedz się więcej o [[Wygląd#Przezroczystość|przezroczystości]].

### Snippety CSS

Zarządzaj i przeglądaj [[Snippety CSS|snippety CSS]] przechowywane w sejfie. Snippety CSS są przechowywane w `/vault/.obsidian/snippets/`. Wybierz ikonę odświeżania, aby odświeżyć snippety, lub ikonę folderu ![[lucide-folder-open.svg#icon]], aby otworzyć folder snippetów.

## Interfejs

Strona Interfejs zawiera ustawienia dotyczące elementów aplikacji otaczających notatki.

### Pokaż pasek tytułu karty

Wyświetla nagłówek na górze każdej karty.

### Pokaż wstążkę

Wyświetla pionowy pasek narzędzi z boku okna. Nowe sejfy ukrywają wstążkę. Dowiedz się więcej o [[Wstążka|wstążce]].

### Konfiguracja menu wstążki

Wybierz polecenia wyświetlane w menu wstążki. Na komputerze to ustawienie pojawia się, gdy opcja **Pokaż wstążkę** jest włączona. Na urządzeniach mobilnych pojawia się na tabletach oraz na telefonach z wyłączonym **Interfejsem natywnym**.

> [!info]+ Konfiguracja wstążki na urządzeniach mobilnych
> Na urządzeniach mobilnych dostosowywanie wstążki działa inaczej. Zobacz [[Wstążka#Urządzenia mobilne|Dostosowywanie wstążki na urządzeniach mobilnych]], aby uzyskać szczegóły.

### Urządzenia mobilne

#### Interfejs natywny

Używa systemowych przycisków, menu i okien dialogowych. Domyślnie włączony na telefonach z iOS 26 lub Android 12 i nowszym. Dowiedz się więcej o [[Aplikacja mobilna#Interfejs natywny|interfejsie natywnym]].

#### Pełny ekran

Automatycznie ukrywa elementy interfejsu podczas czytania. Tylko na telefonach.

#### Pływająca nawigacja

Przyciski nawigacji unoszą się nad treścią, zamiast być przypięte. W interfejsie natywnym zawsze się unoszą, więc to ustawienie jest ukryte.

#### Nawigacja

Wybierz przyciski wyświetlane u dołu ekranu. Dostępne na telefonach z włączonym **Interfejsem natywnym**, z wyjątkiem iPhone Duo. Dowiedz się, jak [[Nawigacja#Pasek nawigacji|dostosować pasek nawigacji]].

#### Pasek narzędzi edytora

Wybierz przyciski wyświetlane nad klawiaturą. Dowiedz się, jak [[Klawiatura#Dostosowywanie paska narzędzi edytora|dostosować pasek narzędzi edytora]].

#### Polecenia edytora

Wybierz polecenia wyświetlane jako pierwsze w sekcji **Polecenia** na pasku narzędzi edytora. Dowiedz się, jak [[Klawiatura#Dostosowywanie listy poleceń|dostosować listę poleceń]].

#### Polecenie po przeciągnięciu w dół

Wybierz polecenie uruchamiane po przeciągnięciu w dół od góry ekranu. Dowiedz się więcej o [[Aplikacja mobilna#Polecenie po przeciągnięciu w dół|poleceniu po przeciągnięciu w dół]].

### Zaawansowane

#### Powiększenie

Ustaw ogólny stopień powiększenia aplikacji. Dostosuj za pomocą suwaka.

#### Menu systemowe

Menu w całej aplikacji będą zgodne z systemem operacyjnym. Motyw nie będzie miał na nie wpływu.

#### Styl ramki okna

Określa styl paska tytułowego okien Obsidian. Wymaga ponownego uruchomienia aplikacji. Opcje obejmują:

- **Ramka Obsidian** — Używa niestandardowej ramki okna Obsidian.
- **Ramka systemowa** — Używa domyślnej ramki okna systemu operacyjnego.
- **Ukryta ramka** — Całkowicie ukrywa pasek tytułowy.

#### Otwórz ustawienia w nowym oknie

Otwiera ustawienia w osobnym oknie, a nie wewnątrz aplikacji.

## Skróty klawiszowe

Strona [[Skróty klawiszowe]] pozwala wyświetlać, ustawiać i dostosowywać [[Skróty edycji|skróty klawiszowe]] dla poleceń w Obsidian.

Użyj paska wyszukiwania, aby filtrować polecenia, i wybierz ikonę filtra, aby wyświetlić tylko polecenia z przypisanymi skrótami klawiszowymi. Aby dodać skrót klawiszowy, wybierz ikonę plusa (+) obok polecenia. Aby usunąć skrót klawiszowy, wybierz ikonę X obok kombinacji klawiszy.

## Wbudowane wtyczki

[[Wbudowane wtyczki]] to wtyczki wbudowane, dostarczane z Obsidian. Każda wtyczka dodaje określoną funkcjonalność do aplikacji.

Aby włączyć lub wyłączyć wbudowaną wtyczkę, wybierz przełącznik obok nazwy wtyczki. Wybierz ikonę plusa ![[lucide-plus-circle.svg#icon]], aby wyświetlić [[Skróty klawiszowe|skróty klawiszowe]] wtyczki. Wybierz ikonę ustawień ![[lucide-settings.svg#icon]], aby otworzyć stronę ustawień wtyczki.

Użyj paska wyszukiwania, aby filtrować wtyczki po nazwie.

## Wtyczki społeczności

[[Wtyczki społeczności]] to wtyczki zewnętrzne tworzone przez społeczność Obsidian. Przeglądaj i instaluj wtyczki, wybierając **Przeglądaj**.

### Tryb ograniczony

[[Bezpieczeństwo wtyczek#Tryb ograniczony|Tryb ograniczony]] wyłącza wszystkie wtyczki społeczności ze względów bezpieczeństwa. Wybierz **Włącz i odśwież**, aby włączyć tryb ograniczony.

### Zainstalowane wtyczki

Wyświetla liczbę zainstalowanych wtyczek społeczności. Wybierz **Sprawdź aktualizacje**, aby sprawdzić dostępność aktualizacji wtyczek.

### Zainstalowane wtyczki społeczności

Wyświetl i zarządzaj zainstalowanymi wtyczkami społeczności. Użyj paska wyszukiwania, aby filtrować wtyczki po nazwie. Każda wtyczka posiada ikony ustawień, skrótów klawiszowych, wsparcia finansowego, odinstalowania oraz przełącznik do włączania i wyłączania.
