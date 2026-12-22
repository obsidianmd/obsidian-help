---
permalink: ios
aliases:
  - Obsidian na iOS i iPadOS
---
Aplikacja mobilna Obsidian na iOS i iPadOS przenosi zaawansowane możliwości tworzenia notatek na Twojego iPhone'a i iPada. Możesz ją pobrać z [Apple App Store](https://apps.apple.com/us/app/obsidian-connected-notes/id1557175442).

Ta strona opisuje funkcje specyficzne dla iOS, w tym widżety, integrację z Siri oraz Skróty.

## Synchronizacja

Informacje o synchronizowaniu notatek między urządzeniami znajdziesz w artykule [[Synchronizuj notatki między urządzeniami|Synchronizuj notatki między urządzeniami]].

## Widżety

Obsidian na iOS oferuje kilka widżetów umożliwiających szybkie działania na sejfie.

> [!note] Uwaga
> Widżety są dostępne na iOS i iPadOS 18 i nowszych.
> Widżety nie są dostępne podczas korzystania z opcji „Wymagaj Face ID" do odblokowania aplikacji.


### Widżety ekranu blokady i Centrum sterowania

Widżety ekranu blokady i Centrum sterowania umożliwiają:
- Otwieranie Szybkiego przechwytywania
- Tworzenie nowej notatki
- Otwieranie konkretnej notatki
- Otwieranie dziennika
- Otwieranie wyszukiwania
- Otwieranie Obsidian

### Widżety ekranu głównego

Widżety ekranu głównego umożliwiają:
- Otwieranie Szybkiego przechwytywania
- Tworzenie notatki
- Wyświetlanie notatki
- Otwieranie dziennika

### Dostosowywanie widżetów

Możesz dostosować widżety do swojego przepływu pracy, np. wybierając sejf lub wskazując konkretną notatkę do otwarcia.

- **Widżety ekranu głównego:** Dotknij i przytrzymaj widżet, a następnie wybierz **Edytuj widżet**.
- **Widżety ekranu blokady:** Dotknij i przytrzymaj ekran blokady, dotknij **Dostosuj**, wybierz ekran blokady, a następnie dotknij widżetu, który chcesz dostosować.
- **Widżety Centrum sterowania:** Otwórz Centrum sterowania, dotknij przycisku **+** w lewym górnym rogu, aby rozpocząć edycję, a następnie dotknij widżetu, który chcesz dostosować.

Opcje konfiguracji widżetu **Nowa notatka**:

![[ios-new-note-configuration.png|400]]

Opcje konfiguracji widżetu **Podgląd notatki**:

![[ios-view-note-configuration.png|400]]

## Szybkie przechwytywanie

Szybkie przechwytywanie pozwala zapisywać tekst do sejfu z widżetów ekranu blokady, Centrum sterowania, ekranu głównego lub Skrótów bez czekania na załadowanie sejfu. W zależności od wybranej lokalizacji przechwytywania, Szybkie przechwytywanie może utworzyć nową notatkę lub dodać tekst do istniejącej notatki.

![[ios-quick-capture-view.png|400]]

> [!note] Uwaga
> Szybkie przechwytywanie wymaga Obsidian 1.14 lub nowszego oraz iOS lub iPadOS 26 lub nowszego.

Aby przechwycić tekst:

1. Dodaj widżet **Szybkie przechwytywanie** do ekranu blokady, Centrum sterowania lub ekranu głównego.
2. Dotknij widżetu, aby otworzyć Szybkie przechwytywanie.
3. Wprowadź tekst.
4. Aby zmienić miejsce zapisania tekstu, dotknij lokalizacji przechwytywania u góry ekranu i wybierz inną lokalizację.
5. Dotknij znacznika wyboru, aby zapisać tekst.

**Uwaga**: Jeśli Aktywności na żywo są włączone, notatka szybkiego przechwytywania pojawia się również na ekranie blokady oraz, na obsługiwanych modelach iPhone'a, w Dynamic Island. Dotknij paska lub Aktywności na żywo, aby kontynuować edycję.

![[ios-quick-capture-live-activity.png|400]]

### Przechwytywanie głosowe

Przechwytywanie głosowe pozwala nagrywać notatkę głosową za pomocą Szybkiego przechwytywania. Obsidian transkrybuje wypowiedź w czasie rzeczywistym i może zapisać nagranie w sejfie wraz z transkrypcją.

Aby przechwycić notatkę głosową:

1. Otwórz Szybkie przechwytywanie, a następnie dotknij przycisku mikrofonu w lewym dolnym rogu. Nagrywanie rozpoczyna się natychmiast.
2. Mów swoją notatkę. Transkrypcja pojawia się w polu tekstowym w trakcie mówienia i możesz ją edytować w dowolnym momencie.
3. Dotknij przycisku nagrywania u dołu ekranu, aby wstrzymać, i dotknij go ponownie, aby wznowić.
4. Dotknij znacznika wyboru, aby zapisać transkrypcję i nagranie w wybranej lokalizacji przechwytywania.

![[ios-voice-capture.png|400]]

Możesz również rozpocząć nagrywanie bezpośrednio z widżetu. Podczas dostosowywania widżetu Szybkiego przechwytywania wybierz akcję z sekcji **Przechwytywanie głosowe**.

Nagrywanie kontynuuje się, jeśli zminimalizujesz Szybkie przechwytywanie lub zablokujesz urządzenie. Podczas nagrywania ekran blokady i Dynamic Island wyświetlają transkrypcję na żywo oraz licznik czasu. Dotknij licznika czasu, aby wstrzymać lub wznowić nagrywanie.

![[ios-voice-capture-live-activity.png|400]]

#### Ustawienia przechwytywania głosowego

Aby zmienić ustawienia przechwytywania głosowego, dotknij ikony koła zębatego u góry ekranu podczas przechwytywania głosowego.

- **Język**: Język używany do transkrypcji. Zobacz [[#Obsługiwane języki]]. Wybierz **Brak**, aby wyłączyć transkrypcję i nagrywać tylko dźwięk.
- **Mikrofon**: Mikrofon używany do nagrywania, np. mikrofon wbudowany lub podłączony zestaw słuchawkowy.
- **Zapisz plik audio**: Czy zapisywać nagranie w sejfie.
- **Dźwięk z innych aplikacji**: Co dzieje się z muzyką lub innym dźwiękiem odtwarzanym podczas nagrywania: **Kontynuuj odtwarzanie**, **Zmniejsz głośność** lub **Wstrzymaj**. Zmiany obowiązują od następnego nagrania.

#### Obsługiwane języki

Przechwytywanie głosowe może transkrybować mowę w następujących językach. Niektóre urządzenia obsługują mniej języków, a dostępne języki mogą się zmieniać wraz z aktualizacjami iOS. Jeśli Twój język nie jest dostępny, nadal możesz nagrywać dźwięk bez transkrypcji.

- bengalski
- kantoński
- chiński
- angielski
- francuski
- niemiecki
- gudżarati
- hindi
- włoski
- japoński
- kannada
- kaszmirski
- koreański
- maithili
- malajalam
- marathi
- nepalski
- orija
- portugalski
- pendżabski
- hiszpański
- tamilski
- telugu
- urdu

### Lokalizacje przechwytywania

Lokalizacje przechwytywania określają, gdzie Szybkie przechwytywanie zapisuje tekst. Lokalizacja przechwytywania może:

- Utworzyć nową notatkę w wybranym folderze, z opcjonalnym szablonem i niestandardową nazwą notatki.
- Dołączyć lub wstawić tekst do dziennika.
- Dołączyć lub wstawić tekst do notatki z zakładek.
- Dołączyć lub wstawić tekst do innej wybranej notatki.

Aby utworzyć lokalizację przechwytywania:
1. Otwórz Szybkie przechwytywanie.
2. Dotknij lokalizacji przechwytywania u góry ekranu.
3. Dotknij przycisku plus (+).
4. Wybierz zachowanie i skonfiguruj opcjonalne ustawienia.
5. Dotknij **Zapisz**.

Możesz również użyć opcji **Otwórz notatkę po przechwyceniu**, aby wybrać, czy Obsidian ma otworzyć docelową notatkę po zapisaniu przechwycenia.

![[ios-quick-capture-locations.png|400]]

![[ios-quick-capture-config.png|400]]

### Szablony Szybkiego przechwytywania

Możesz zastosować szablon do formatowania przechwyconego tekstu. Szablony Szybkiego przechwytywania obsługują następujące symbole zastępcze:

| Symbol zastępczy | Opis |
| --- | --- |
| `{{content}}` | Przechwycony tekst |
| `{{date}}` | Bieżąca data |
| `{{time}}` | Bieżąca godzina |
| `{{latitude}}` | Bieżąca szerokość geograficzna |
| `{{longitude}}` | Bieżąca długość geograficzna |
| `{{shortAddress}}` | Skrócona forma bieżącego adresu |
| `{{fullAddress}}` | Pełny bieżący adres |
| `{{googleMapsLink}}` | Link do Mapy Google z bieżącą lokalizacją |
| `{{appleMapsLink}}` | Link do Mapy Apple z bieżącą lokalizacją |
| `{{openStreetMapLink}}` | Link do OpenStreetMap z bieżącą lokalizacją |

Aby skonfigurować widżet Szybkiego przechwytywania dla konkretnej lokalizacji przechwytywania, wykonaj kroki opisane w sekcji [[#Dostosowywanie widżetów]]. Widżety ekranu głównego mogą wyświetlać wiele lokalizacji przechwytywania.

![[ios-quick-capture-widget.png|400]]

## Skróty

Obsidian integruje się z aplikacją Skróty firmy Apple, umożliwiając tworzenie zaawansowanych automatyzacji. Dostępne skróty obejmują:

- **Szybkie przechwytywanie** — Otwiera Szybkie przechwytywanie z użyciem skonfigurowanej lokalizacji przechwytywania
- **Otwórz zakładkę** — Otwiera notatkę z zakładek w sejfie
- **Otwórz nową notatkę** — Tworzy nową notatkę w sejfie
- **Otwórz dziennik** — Przechodzi bezpośrednio do dzisiejszego dziennika
- **Przechwyć do dziennika** — Dołącza lub wstawia tekst do dziennika bez otwierania aplikacji Obsidian
- **Przechwyć do zakładki** — Dołącza lub wstawia tekst do notatki z zakładek bez otwierania aplikacji Obsidian
- **Pobierz notatkę z zakładek** — Pobiera tekst z notatki w zakładkach
- **Pobierz dziennik** — Pobiera tekst z dziennika
- **Szukaj w sejfie** — Wyszukuje słowo kluczowe w sejfie
- **Dodaj link do zakładek** — Dodaje link internetowy do zakładek
- **Otwórz Obsidian** — Otwiera Obsidian

Skróty przechwytywania są szczególnie przydatne do szybkiego tworzenia notatek, ponieważ pozwalają dodawać treść do notatki w tle.

## Arkusz udostępniania

Arkusz udostępniania Obsidian pozwala przechwytywać treści ze stron internetowych. Działa również z aplikacjami takimi jak YouTube i inne sieci społecznościowe.

> [!note]
> - Natywny arkusz udostępniania jest dostępny na iOS i iPadOS 18 i nowszych.
> - Funkcje arkusza udostępniania opisane w tej sekcji wymagają Obsidian 1.13.0 lub nowszego.

Użyj arkusza udostępniania, aby szybko wysłać treść z innej aplikacji do Obsidian:
1. W innej aplikacji dotknij przycisku **Udostępnij**.
2. Wybierz **Obsidian**.
3. Wybierz lokalizację.
4. Przejrzyj lub edytuj przechwyconą treść.
5. Dotknij **Zapisz**.

![[ios-share-sheet-extension.png|400]]

### Lokalizacje

Lokalizacje pozwalają zdecydować, gdzie trafią udostępnione treści, zanim je zapiszesz.

Lokalizacje mogą przechwytywać do:
- **Nowa notatka** — Tworzy nową notatkę w skarbcu lub folderze.
- **Dziennik** — Dołącza lub wstawia treść do dzisiejszego dziennika.
- **Notatka z zakładek** — Dołącza lub wstawia treść do notatki z zakładek.
- **Notatka** — Wybiera istniejącą notatkę w skarbcu.
- **Nowa zakładka** — Zapisuje udostępniony URL w zakładkach Obsidian.

![[ios-share-sheet-locations.png|400]]

### Dostosowywanie lokalizacji

Możesz tworzyć lokalizacje dla typowych przepływów pracy, np. zapisywanie artykułów do skrzynki odbiorczej, dołączanie cytatów do dziennika lub dodawanie linków do zakładek.

Aby dostosować lokalizacje:

1. Otwórz Obsidian z arkusza udostępniania iOS.
2. Dotknij bieżącej lokalizacji na pasku narzędzi.
3. Dotknij przycisku **+**, aby utworzyć nową lokalizację, lub wybierz istniejącą lokalizację do edycji.
4. Wybierz skarbiec, zachowanie i opcjonalne ustawienia.

W zależności od typu `Zachowanie` możesz skonfigurować opcje takie jak:
- Folder
- Szablon
- Grupa zakładek
- Pozycja dołączania lub wstawiania
- Czy udostępniane linki przechwytują **Pełny tekst** czy tylko **URL**

![[ios-share-sheet-add-location.png|400]]

### Używanie szablonu podczas udostępniania

Możesz użyć szablonu podczas udostępniania treści z arkusza udostępniania. Szablony pozwalają formatować przechwycone treści internetowe z takimi szczegółami jak tytuł strony, autor, witryna źródłowa i data publikacji.

Aby skonfigurować lokalizację z szablonem:

1. Otwórz Obsidian z arkusza udostępniania iOS.
2. Dotknij bieżącej lokalizacji na pasku narzędzi.
3. Dotknij przycisku **+**, aby utworzyć nową lokalizację.
4. Wprowadź nazwę lokalizacji.
5. Wybierz skarbiec.
6. Ustaw **Zachowanie** na **Nowa notatka**.
7. W sekcji **Opcjonalne** dotknij **Szablon**.
8. Wybierz notatkę ze skarbca, która posłuży jako szablon.
9. Dotknij **Zapisz**, aby zapisać lokalizację.

![[ios-share-sheet-set-template.png|400]]

Gdy udostępniasz link za pomocą tej lokalizacji, Obsidian najpierw stosuje szablon, a następnie dodaje udostępnioną treść.

Obsługiwane symbole zastępcze szablonu:

| Symbol zastępczy | Opis |
| --- | --- |
| `{{author}}` | Autor artykułu |
| `{{description}}` | Opis lub podsumowanie artykułu |
| `{{domain}}` | Nazwa domeny witryny |
| `{{favicon}}` | URL faviconu witryny |
| `{{image}}` | URL głównego obrazu artykułu |
| `{{published}}` | Data publikacji artykułu w domyślnym formacie daty |
| `{{published: YYYY-MM-DD}}` | Data publikacji w niestandardowym formacie daty |
| `{{site}}` | Nazwa witryny |
| `{{title}}` | Tytuł artykułu |
| `{{url}}` | URL artykułu |
| `{{wordCount}}` | Łączna liczba słów w wyodrębnionej treści |

Możesz również użyć standardowych symboli zastępczych daty i godziny:

| Symbol zastępczy | Opis |
| --- | --- |
| `{{date}}` | Bieżąca data |
| `{{date: YYYY-MM-DD}}` | Bieżąca data w niestandardowym formacie |
| `{{time}}` | Bieżąca godzina |
| `{{time: HH:mm}}` | Bieżąca godzina w niestandardowym formacie |

## Integracja z Siri

Możesz używać poleceń głosowych Siri do interakcji z Obsidian:

- „Capture using Obsidian"
- „Capture to Obsidian"
- „Open my daily note in Obsidian"
- „Search in Obsidian"

## Integracja ze Spotlight

Gdy wyszukujesz „Obsidian" w iOS Spotlight, zobaczysz szybkie akcje:
- Nowa notatka
- Wyszukiwarka
- Dziennik
