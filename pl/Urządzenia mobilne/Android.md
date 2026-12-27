---
permalink: android
aliases:
  - Obsidian na Androida
---
Aplikacja mobilna Obsidian na Androida przenosi zaawansowane możliwości tworzenia notatek na twoje urządzenie z Androidem. Możesz ją pobrać z [Google Play](https://play.google.com/store/apps/details?id=md.obsidian) lub jako [plik APK](https://obsidian.md/download).
Obsługuje Androida w wersji 6.0 i nowszych.

Ta strona opisuje funkcje specyficzne dla Androida, w tym opcje przechowywania sejfu, kafelki Szybkich ustawień i skróty aplikacji. Zobacz też [[Widżety]] i [[Szybki zapis]].

## Synchronizacja

Aby zsynchronizować notatki z Obsidian na Androidzie, zobacz [[Synchronizuj notatki między urządzeniami]].

## Lokalizacja sejfu

Gdy uruchomisz Obsidian na Androidzie, zostaniesz poproszony o wybór miejsca przechowywania danych sejfu. Możesz wybrać **pamięć urządzenia** (zalecane) lub **pamięć aplikacji**.

### Pamięć urządzenia

W przypadku opcji **pamięć urządzenia** dane są przechowywane we współdzielonej lokalizacji na urządzeniu. Pozwala to innym aplikacjom i usługom na dostęp do twojego sejfu Obsidian, np. zewnętrznym narzędziom do [[Synchronizuj notatki między urządzeniami|synchronizacji]].

Jest to zalecana opcja, ponieważ oferuje lepszą kompatybilność z narzędziami do synchronizacji i zapewnia zachowanie danych nawet po odinstalowaniu aplikacji. Wymaga jednak dodatkowych uprawnień dostępu do plików na urządzeniu.

Ze względu na ograniczenia Androida Obsidian będzie wymagać dostępu do „Wszystkich plików”, aby działać niezawodnie. Google zaleca to dla aplikacji takich jak Obsidian, które są uznawane za „aplikacje do zarządzania dokumentami”. [Dowiedz się więcej](https://developer.android.com/training/data-storage/manage-all-files).

Aplikacja używa tego uprawnienia wyłącznie po to, aby umożliwić ci dostęp do danych na urządzeniu. Twoje dane nigdy nie są dla nas dostępne. Aby dowiedzieć się więcej o tym, jak chronimy twoje dane i zapewniamy prywatność, odwiedź naszą [stronę Bezpieczeństwo](https://obsidian.md/security).

### Pamięć aplikacji

W przypadku opcji **pamięć aplikacji** dane są przechowywane w prywatnej pamięci aplikacji Obsidian. Zapewnia to izolację danych od innych aplikacji dla większej prywatności.

Jest to dobra opcja, jeśli nie korzystasz z zewnętrznych narzędzi do synchronizacji i preferujesz ściślejszą izolację notatek na poziomie aplikacji.

Przy tej opcji możesz korzystać z [[Wprowadzenie do Obsidian Sync|Obsidian Sync]] i zewnętrznych wtyczek do synchronizacji dostępnych w [[Wtyczki społeczności|Wtyczkach społeczności]], ale nie możesz używać narzędzi takich jak Syncthing, które wymagają współdzielonej pamięci.

> [!warning] Odinstalowanie Obsidian usunie twoje lokalne notatki, jeśli korzystasz z pamięci aplikacji
> Jeśli używasz opcji **Pamięć aplikacji**, lokalne dane sejfu zostaną usunięte po odinstalowaniu aplikacji. Dane sejfu Obsidian na innych urządzeniach nie zostaną usunięte.

## Kafelki Szybkich ustawień

Wymaga Androida 7.0 lub nowszego.

Dodaj kafelek Szybkich ustawień Obsidian, aby mieć szybki dostęp do aplikacji z panelu powiadomień.

- **Szybki zapis 1–4** — Otwórz [[Szybki zapis]], korzystając ze skonfigurowanej lokalizacji lub typu zapisu.
- **Otwórz notatkę** — Otwórz konkretną notatkę.
- **Nowa notatka** — Utwórz nową notatkę.
- **Dziennik** — Otwórz dzisiejszy dziennik.
- **Szukaj** — Otwórz wyszukiwanie.
- **Otwórz Obsidian** — Uruchom aplikację Obsidian.

> [!note] Uwaga
> Możesz dodać tylko jeden kafelek Szybkich ustawień każdego typu.

Kafelki używają tych samych opcji co odpowiadające im widżety. Kafelek **Otwórz notatkę** zawiera opcje **Sejf**, **Notatka** i **Otwórz w**, ale nie zawiera opcji wyświetlania podglądu notatki.

### Dodawanie kafelka

1. Otwórz panel powiadomień, zazwyczaj przesuwając palcem w dół od paska stanu. Może być konieczne przesunięcie jeszcze raz, aby zobaczyć więcej opcji.
2. Wybierz **Edytuj** w kafelkach Szybkich ustawień.
3. Znajdź kafelek Obsidian, a następnie przeciągnij go w wybrane miejsce.
4. Aby skonfigurować kafelek, dotknij go i przytrzymaj.

Kafelki Nowa notatka, Dziennik i Szukaj działają od razu po dodaniu. Dotknięcie kafelka uruchamia przypisaną czynność zamiast otwierania konfiguracji, używając aktualnie otwartego sejfu, chyba że wybrano konkretny sejf. Usunięcie kafelka czyści jego ustawienia.

![[android-tiles.png|400]]

## Skróty aplikacji

Wymaga Androida 7.1 lub nowszego.

Obsidian udostępnia skróty aplikacji, do których można uzyskać dostęp na kilka sposobów:

- Dotknij i przytrzymaj ikonę aplikacji Obsidian.
- Przeciągnij skrót na ekran główny.
- Wyszukaj Obsidian na liście aplikacji w telefonie.

Dostępne skróty:

- **Nowa notatka** — Utwórz nową notatkę w sejfie.
- **Zarządzaj sejfami** — Otwórz listę sejfów, aby przejść do innego sejfu.
- **Dzisiaj** — Otwórz dzisiejszy dziennik. (Wymaga wbudowanej wtyczki Dziennik)
- **Nowa niepowtarzalna notatka** — Utwórz nową niepowtarzalną notatkę. (Wymaga wbudowanej wtyczki Kreator niepowtarzalnych notatek)

![[android-app-shortcuts.png|400]]

> [!note] Uwaga
> Skróty w Obsidian 1.11 nie są konfigurowalne i zostaną przebudowane w późniejszych wersjach, aby oferować bardziej dynamiczne opcje dostosowane do twoich konkretnych notatek.
