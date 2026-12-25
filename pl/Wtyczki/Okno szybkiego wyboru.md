---
permalink: plugins/quick-switcher
description: 'Szybki przełącznik to podstawowa wtyczka, która pozwala wyszukiwać i otwierać notatki, korzystając wyłącznie z klawiatury.'
---
Okno szybkiego wyboru to [[Wbudowane wtyczki|wbudowana wtyczka]], która pozwala wyszukiwać i otwierać notatki używając jedynie klawiatury.

## Otwieranie okna szybkiego wyboru

Istnieje kilka sposobów na otwarcie okna szybkiego wyboru, gdy jest włączone:
- Naciśnij `Ctrl+O` (lub `Cmd+O` na macOS), aby otworzyć okno szybkiego wyboru;
- Na komputerze wybierz **Plik** → **Okno szybkiego wyboru...** w menu aplikacji;
- Na telefonach, gdy nie edytujesz notatki, stuknij ![[lucide-search.svg#icon]] na [[Nawigacja#Pasek nawigacji|pasku nawigacji]].

## Otwieranie notatki za pomocą okna szybkiego wyboru

1. [[#Otwieranie okna szybkiego wyboru]].
2. Wpisz tekst, aby wyszukać notatkę po nazwie lub aliasie.
3. Przejdź do notatki za pomocą klawiszy strzałek.
4. Naciśnij `Enter`, aby otworzyć wybraną notatkę.

> [!info] Dopasowanie rozmyte
> Sugestie plików dopasowują litery w kolejności, nawet jeśli pominiesz niektóre z nich. Na przykład `dz` może dopasować `Dziennik`.

Jeśli tekst nie pasuje do żadnej notatki, możesz nacisnąć `Enter`, aby utworzyć notatkę o takiej nazwie. Nawet jeśli tekst pasuje do jednej lub więcej podobnych notatek, nadal możesz utworzyć notatkę o dokładnie takiej nazwie, naciskając `Shift+Enter`.

Możesz otworzyć wybraną notatkę w nowej karcie, naciskając `Ctrl+Enter` (lub `Cmd+Enter` na macOS).

> [!tip] Przełączanie między dwiema notatkami
> Jeśli pole wyszukiwania jest puste, okno szybkiego wyboru pokazuje ostatnio używane notatki. Przełączaj się między dwiema notatkami, otwierając okno szybkiego wyboru, naciskając strzałkę `W dół`, a następnie naciskając `Enter`.


> [!info] Wykluczone pliki
> Pliki pasujące do wzorców określonych w ustawieniu [[Ustawienia#Wykluczone pliki|Wykluczone pliki]] mają niższy priorytet w wynikach okna szybkiego wyboru.

## Przeszukiwanie menu pliku

Możesz wykonać akcję na pliku, np. zmienić jego nazwę lub go przenieść, bez konieczności otwierania go.

1. [[#Otwieranie okna szybkiego wyboru]] i znajdź plik.
2. Naciśnij strzałkę `W prawo`, aby przeszukać menu pliku. Na iPhonie z [[Aplikacja mobilna#Interfejs natywny|interfejsem natywnym]] przesuń palcem w lewo na pliku.
3. Wpisz, aby znaleźć akcję, a następnie wybierz ją lub naciśnij `Enter`.

Aby przeszukać menu aktywnego pliku, uruchom polecenie **Okno szybkiego wyboru: Szukaj w menu bieżącego pliku** z [[Lista poleceń|palety poleceń]].
