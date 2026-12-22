---
permalink: android
aliases:
  - Obsidian na Androida
---
Aplikacja mobilna Obsidian na Androida przenosi zaawansowane możliwości tworzenia notatek na Twoje urządzenie z Androidem. Możesz ją pobrać z [Google Play](https://play.google.com/store/apps/details?id=md.obsidian) lub jako [plik APK](https://obsidian.md/download).
Obsługuje Androida w wersji 6.0 i nowszych.

Ta strona opisuje funkcje specyficzne dla Androida, w tym widżety, kafelki Szybkich ustawień i skróty.

## Synchronizacja

Aby zsynchronizować notatki z Obsidian na Androidzie, zobacz [[Synchronizuj notatki między urządzeniami]].

## Lokalizacja sejfu

Gdy uruchomisz Obsidian na Androidzie, zostaniesz poproszony o wybór miejsca przechowywania danych sejfu. Możesz wybrać **pamięć urządzenia** (zalecane) lub **pamięć aplikacji**.

### Pamięć urządzenia

W przypadku opcji **pamięć urządzenia** dane są przechowywane we współdzielonej lokalizacji na urządzeniu. Pozwala to innym aplikacjom i usługom na dostęp do Twojego sejfu Obsidian, np. zewnętrznym narzędziom do [[Synchronizuj notatki między urządzeniami|synchronizacji]].

Jest to zalecana opcja, ponieważ oferuje lepszą kompatybilność z narzędziami do synchronizacji i zapewnia zachowanie danych nawet po odinstalowaniu aplikacji. Wymaga jednak dodatkowych uprawnień dostępu do plików na urządzeniu.

Ze względu na ograniczenia Androida Obsidian będzie wymagać dostępu do „Wszystkich plików", aby działać niezawodnie. Google zaleca to dla aplikacji takich jak Obsidian, które są uznawane za „aplikacje do zarządzania dokumentami". [Dowiedz się więcej](https://developer.android.com/training/data-storage/manage-all-files).

Aplikacja używa tego uprawnienia wyłącznie po to, aby umożliwić Ci dostęp do danych na urządzeniu. Twoje dane nigdy nie są dla nas dostępne. Aby dowiedzieć się więcej o tym, jak chronimy Twoje dane i zapewniamy prywatność, odwiedź naszą [stronę Bezpieczeństwo](https://obsidian.md/security).

### Pamięć aplikacji

W przypadku opcji **pamięć aplikacji** dane są przechowywane w prywatnej pamięci aplikacji Obsidian. Zapewnia to izolację danych od innych aplikacji dla większej prywatności.

Jest to dobra opcja, jeśli nie korzystasz z zewnętrznych narzędzi do synchronizacji i preferujesz ściślejszą izolację notatek na poziomie aplikacji.

Przy tej opcji możesz korzystać z [[Wprowadzenie do Obsidian Sync|Obsidian Sync]] i zewnętrznych wtyczek do synchronizacji dostępnych w [[Wtyczki społeczności|Wtyczkach społeczności]], ale nie możesz używać narzędzi takich jak Syncthing, które wymagają współdzielonej pamięci.

> [!warning] Odinstalowanie Obsidian usunie Twoje lokalne notatki, jeśli korzystasz z pamięci aplikacji
> Jeśli używasz opcji **Pamięć aplikacji**, lokalne dane sejfu zostaną usunięte po odinstalowaniu aplikacji. Dane sejfu Obsidian na innych urządzeniach nie zostaną usunięte.

## Widżety

Obsidian na Androida oferuje kilka opcji widżetów umożliwiających szybki dostęp do sejfów i notatek z ekranu głównego. Dostępne widżety to:

- **Podgląd notatki** — Wyświetl notatkę i jej zawartość na ekranie głównym. Widżet renderuje podstawowe formatowanie Markdown, ukrywa frontmatter i ogranicza wyświetlanie do 500 wierszy. Dotknij widżet, aby otworzyć wybraną notatkę.
- **Nowa notatka** — Utwórz nową notatkę w sejfie.
- **Codzienna notatka** — Otwórz dzisiejszą codzienną notatkę.
- **Wyszukiwarka** — Otwórz wyszukiwanie w sejfie.
- **Otwórz Obsidian** — Uruchom aplikację Obsidian.

### Dodawanie widżetu

1. Dotknij i przytrzymaj puste miejsce na ekranie głównym.
2. Wybierz **Widżety**.
3. Znajdź Obsidian, a następnie wybierz widżet, który chcesz dodać.

> [!note] Uwaga
> Widżety Obsidian można zmieniać rozmiar — domyślnie mają wymiary 2x1. Aby zmienić rozmiar widżetu, dotknij go i przytrzymaj, a następnie przeciągnij uchwyty zmiany rozmiaru.

Możesz dodać wiele widżetów tego samego typu, aby otwierać różne notatki lub uruchamiać różne wyszukiwania.

### Dostosowywanie widżetów

Aby skonfigurować widżet, dotknij go i przytrzymaj na ekranie głównym, a następnie wybierz **Edytuj** lub **Konfiguruj**.

> [!note] Uwaga
> Przy wyborze sejfu wybierz jeden z listy lub wybierz **Aktualnie otwarty sejf**, aby używać tego sejfu, który jest otwarty w momencie korzystania z widżetu.
>
> **Aktualnie otwarty sejf** jest dostępny dla widżetów Nowa notatka, Codzienna notatka i Wyszukiwarka.
>
> ![[android-currently-open-vault-selection.png|400]]

Opcje konfiguracji widżetu **Podgląd notatki**:

![[android-view-note-configuration.png|400]]

Opcje konfiguracji widżetu **Nowa notatka**:

![[android-new-note-configuration.png|400]]

Opcje konfiguracji widżetu **Codzienna notatka**:

![[android-daily-note-configuration.png|400]]

Opcje konfiguracji widżetu **Wyszukiwarka**:

![[android-search-configuration.png|400]]

> [!note] Aktualizacja z wcześniejszej wersji
> Widżety utworzone we wcześniejszej wersji mogą wyświetlać komunikat **Dotknij, aby otworzyć Obsidian i zaktualizować**. Otwórz Obsidian, aby dokończyć ich aktualizację.

## Kafelki Szybkich ustawień

Wymaga Androida 7.0 lub nowszego.

Dodaj kafelek Szybkich ustawień Obsidian, aby mieć szybki dostęp do aplikacji z panelu powiadomień.

- **Otwórz notatkę** — Otwórz konkretną notatkę.
- **Nowa notatka** — Utwórz nową notatkę.
- **Codzienna notatka** — Otwórz dzisiejszą codzienną notatkę.
- **Wyszukiwarka** — Otwórz wyszukiwanie.
- **Otwórz Obsidian** — Uruchom aplikację Obsidian.

> [!note] Uwaga
> Możesz dodać tylko jeden kafelek Szybkich ustawień każdego typu.

Kafelki używają tych samych opcji co odpowiadające im widżety. Kafelek **Otwórz notatkę** zawiera opcje **Sejf**, **Notatka** i **Otwórz w**, ale nie zawiera opcji wyświetlania podglądu notatki.

### Dodawanie kafelka

1. Otwórz panel powiadomień, zazwyczaj przesuwając palcem w dół od paska stanu. Może być konieczne przesunięcie jeszcze raz, aby zobaczyć więcej opcji.
2. Wybierz **Edytuj** w kafelkach Szybkich ustawień.
3. Znajdź kafelek Obsidian, a następnie przeciągnij go w wybrane miejsce.
4. Aby skonfigurować kafelek, dotknij go i przytrzymaj.

Kafelki Nowa notatka, Codzienna notatka i Wyszukiwarka działają od razu po dodaniu. Dotknięcie kafelka uruchamia jego akcję zamiast otwierania konfiguracji, używając aktualnie otwartego sejfu, chyba że wybrano konkretny sejf. Usunięcie kafelka czyści jego ustawienia.

![[android-tiles.png|400]]

## Skróty aplikacji

Wymaga Androida 7.1 lub nowszego.

Obsidian udostępnia skróty aplikacji, do których można uzyskać dostęp na kilka sposobów:

- Dotknij i przytrzymaj ikonę aplikacji Obsidian.
- Przeciągnij skrót na ekran główny.
- Wyszukaj Obsidian w launcherze.

Dostępne skróty:

- **Nowa notatka** — Utwórz nową notatkę w sejfie.
- **Zarządzaj sejfami** — Otwórz wybór sejfów, aby przełączyć sejf.
- **Dzisiaj** — Otwórz dzisiejszą codzienną notatkę. (Wymaga wbudowanej wtyczki Dziennik)
- **Nowa niepowtarzalna notatka** — Utwórz nową niepowtarzalną notatkę. (Wymaga wbudowanej wtyczki Kreator niepowtarzalnych notatek)

![[android-app-shortcuts.png|400]]

> [!note] Uwaga
> Skróty w Obsidian 1.11 nie są konfigurowalne i zostaną przebudowane w późniejszych wersjach, aby oferować bardziej dynamiczne opcje dostosowane do Twoich konkretnych notatek.
