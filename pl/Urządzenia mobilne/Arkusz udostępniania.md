---
permalink: share-sheet
description: Zapisuj w sejfie Obsidian treści ze stron internetowych i innych aplikacji za pomocą arkusza udostępniania.
---
Arkusz udostępniania w Obsidian pozwala zapisywać w sejfie treści ze stron internetowych. Działa również z aplikacjami takimi jak YouTube i inne sieci społecznościowe.

## iOS

> [!note]
> - Natywny arkusz udostępniania jest dostępny na iOS i iPadOS 18 oraz nowszych.
> - Funkcje arkusza udostępniania opisane w tej sekcji wymagają Obsidian 1.13.0 lub nowszego.

Użyj arkusza udostępniania, aby szybko wysłać treść z innej aplikacji do Obsidian:

1. W innej aplikacji dotknij przycisku **Udostępnij**.
2. Wybierz **Obsidian**.
3. Wybierz lokalizację.
4. Przejrzyj lub edytuj przechwycone treści.
5. Dotknij **Zapisz**.

![[ios-share-sheet-extension.png#phone|300]]

### Lokalizacje

Lokalizacje pozwalają przed zapisaniem wybrać, gdzie ma trafić udostępniona treść.

Lokalizacje mogą zapisywać treść w tych miejscach:

- **Nowa notatka** — Utwórz nową notatkę w sejfie lub folderze.
- **Dziennik** — Dodaj treść na końcu lub na początku dzisiejszego dziennika.
- **Notatka z ulubionych** — Dodaj treść na końcu lub na początku notatki z ulubionych.
- **Notatka** — Wybierz istniejącą notatkę w sejfie.
- **Nowe ulubione** — Zapisz udostępniony URL w ulubionych Obsidian.

![[ios-share-sheet-locations.png#phone|300]]

### Dostosowywanie lokalizacji

Możesz tworzyć lokalizacje do typowych zadań, takich jak zapisywanie artykułów do przejrzenia, dołączanie cytatów do dziennika lub dodawanie łączy do ulubionych.

Aby dostosować lokalizacje:

1. Otwórz Obsidian z arkusza udostępniania iOS.
2. Dotknij bieżącej lokalizacji na pasku narzędzi.
3. Dotknij przycisku **+**, aby utworzyć nową lokalizację, lub wybierz istniejącą lokalizację do edycji.
4. Wybierz sejf, zachowanie i opcjonalne ustawienia.

W zależności od typu `Zachowanie` możesz skonfigurować opcje takie jak:

- Folder
- Szablon
- Grupa ulubionych
- Miejsce dodania treści: na początku lub na końcu
- Czy z udostępnionego łącza zapisywać **Pełny tekst**, czy tylko **URL**

![[ios-share-sheet-add-location.png#phone|300]]

### Używanie szablonu podczas udostępniania

Możesz użyć szablonu podczas udostępniania treści z arkusza udostępniania. Szablony pozwalają formatować przechwycone treści internetowe z takimi szczegółami jak tytuł strony, autor, źródłowa strona internetowa i data publikacji.

Aby skonfigurować lokalizację z szablonem:

1. Otwórz Obsidian z arkusza udostępniania iOS.
2. Dotknij bieżącej lokalizacji na pasku narzędzi.
3. Dotknij przycisku **+**, aby utworzyć nową lokalizację.
4. Wprowadź nazwę lokalizacji.
5. Wybierz sejf.
6. Ustaw **Zachowanie** na **Nowa notatka**.
7. W sekcji **Opcjonalne** dotknij **Szablon**.
8. Wybierz notatkę z sejfu, która posłuży jako szablon.
9. Dotknij **Zapisz**, aby zapisać lokalizację.

![[ios-share-sheet-set-template.png#phone|300]]

Gdy udostępnisz łącze za pomocą tej lokalizacji, Obsidian najpierw zastosuje szablon, a następnie doda udostępnioną treść.

Obsługiwane zmienne szablonu:

| Zmienna | Opis |
| --- | --- |
| `{{author}}` | Autor artykułu |
| `{{description}}` | Opis lub podsumowanie artykułu |
| `{{domain}}` | Nazwa domeny witryny |
| `{{favicon}}` | URL favicony witryny |
| `{{image}}` | URL głównego obrazu artykułu |
| `{{published}}` | Data publikacji artykułu w domyślnym formacie daty |
| `{{published: YYYY-MM-DD}}` | Data publikacji we własnym formacie daty |
| `{{site}}` | Nazwa witryny |
| `{{title}}` | Tytuł artykułu |
| `{{url}}` | URL artykułu |
| `{{wordCount}}` | Całkowita liczba słów w wyodrębnionej treści |

Możesz również użyć standardowych zmiennych szablonu dla daty i godziny:

| Zmienna | Opis |
| --- | --- |
| `{{date}}` | Bieżąca data |
| `{{date: YYYY-MM-DD}}` | Bieżąca data we własnym formacie |
| `{{time}}` | Bieżąca godzina |
| `{{time: HH:mm}}` | Bieżąca godzina we własnym formacie |
