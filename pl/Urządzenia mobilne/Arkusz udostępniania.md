---
permalink: share-sheet
description: Przechwytuj treści ze stron internetowych i innych aplikacji do swojego sejfu Obsidian za pomocą arkusza udostępniania.
---
Arkusz udostępniania w Obsidian pozwala przechwytywać treści ze stron internetowych. Działa również z aplikacjami takimi jak YouTube i inne sieci społecznościowe.

## iOS

> [!note]
> - Natywny Arkusz udostępniania jest dostępny na iOS i iPadOS 18 oraz nowszych.
> - Funkcje Arkusza udostępniania opisane w tej sekcji wymagają Obsidian 1.13.0 lub nowszego.

Użyj Arkusza udostępniania, aby szybko wysłać treść z innej aplikacji do Obsidian:

1. W innej aplikacji naciśnij przycisk **Udostępnij**.
2. Wybierz **Obsidian**.
3. Wybierz Lokalizację.
4. Przejrzyj lub edytuj przechwycone treści.
5. Naciśnij **Zapisz**.

![[ios-share-sheet-extension.png#phone|300]]

### Lokalizacje

Lokalizacje pozwalają zdecydować, gdzie udostępniona treść powinna trafić przed zapisaniem.

Lokalizacje mogą przechwytywać do:

- **Nowa notatka** — Utwórz nową notatkę w sejfie lub folderze.
- **Dziennik** — Dołącz lub wstaw treść na początku dzisiejszego dziennika.
- **Notatka z ulubionych** — Dołącz lub wstaw treść na początku notatki z ulubionych.
- **Notatka** — Wybierz istniejącą notatkę w sejfie.
- **Nowe ulubione** — Zapisz udostępniony URL w ulubionych Obsidian.

![[ios-share-sheet-locations.png#phone|300]]

### Dostosowywanie lokalizacji

Możesz tworzyć Lokalizacje dla typowych przepływów pracy, takich jak zapisywanie artykułów do skrzynki odbiorczej, dołączanie cytatów do dziennika lub dodawanie łączy do ulubionych.

Aby dostosować Lokalizacje:

1. Otwórz Obsidian z Arkusza udostępniania iOS.
2. Naciśnij bieżącą Lokalizację na pasku narzędzi.
3. Naciśnij przycisk **+**, aby utworzyć nową Lokalizację, lub wybierz istniejącą Lokalizację do edycji.
4. Wybierz sejf, zachowanie i opcjonalne ustawienia.

W zależności od typu `Zachowanie` możesz skonfigurować opcje takie jak:

- Folder
- Szablon
- Grupa ulubionych
- Pozycja dołączania lub wstawiania na początku
- Czy udostępnione łącza przechwytują **Pełny tekst** czy tylko **URL**

![[ios-share-sheet-add-location.png#phone|300]]

### Używanie szablonu podczas udostępniania

Możesz użyć szablonu podczas udostępniania treści z Arkusza udostępniania. Szablony pozwalają formatować przechwycone treści internetowe z takimi szczegółami jak tytuł strony, autor, źródłowa strona internetowa i data publikacji.

Aby skonfigurować Lokalizację z szablonem:

1. Otwórz Obsidian z Arkusza udostępniania iOS.
2. Naciśnij bieżącą Lokalizację na pasku narzędzi.
3. Naciśnij przycisk **+**, aby utworzyć nową Lokalizację.
4. Wprowadź nazwę Lokalizacji.
5. Wybierz sejf.
6. Ustaw **Zachowanie** na **Nowa notatka**.
7. W sekcji **Opcjonalne** naciśnij **Szablon**.
8. Wybierz notatkę z sejfu, która posłuży jako szablon.
9. Naciśnij **Zapisz**, aby zapisać Lokalizację.

![[ios-share-sheet-set-template.png#phone|300]]

Gdy udostępnisz łącze za pomocą tej Lokalizacji, Obsidian najpierw zastosuje szablon, a następnie doda udostępnioną treść.

Obsługiwane zmienne szablonu:

| Zmienna | Opis |
| --- | --- |
| `{{author}}` | Autor artykułu |
| `{{description}}` | Opis lub podsumowanie artykułu |
| `{{domain}}` | Nazwa domeny strony internetowej |
| `{{favicon}}` | URL favicony strony internetowej |
| `{{image}}` | URL głównego obrazu artykułu |
| `{{published}}` | Data publikacji artykułu w domyślnym formacie daty |
| `{{published: YYYY-MM-DD}}` | Data publikacji w własnym formacie daty |
| `{{site}}` | Nazwa strony internetowej |
| `{{title}}` | Tytuł artykułu |
| `{{url}}` | URL artykułu |
| `{{wordCount}}` | Całkowita liczba słów w wyodrębnionej treści |

Możesz również użyć standardowych zmiennych szablonu dla daty i czasu:

| Zmienna | Opis |
| --- | --- |
| `{{date}}` | Bieżąca data |
| `{{date: YYYY-MM-DD}}` | Bieżąca data w własnym formacie |
| `{{time}}` | Bieżący czas |
| `{{time: HH:mm}}` | Bieżący czas w własnym formacie |
