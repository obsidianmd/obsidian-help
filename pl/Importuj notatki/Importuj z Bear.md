---
permalink: import/bear
cssclasses:
  - soft-embed
---
Obsidian umożliwia łatwą migrację notatek z Bear za pomocą [[Importer|wtyczki Importer]]. Konwertuje ona dane z Bear do trwałych plików Markdown, których możesz używać z Obsidian i wieloma innymi aplikacjami.

## Eksportowanie danych z Bear

Obsidian obsługuje formaty kopii zapasowych Bear `.bear2bk` i `ApplicationData.zip`.

### iOS

1. Otwórz Bear.
2. Przejdź do **Ustawienia** → **Zaawansowane** → **Udostępnij dane aplikacji**.
3. Wybierz lokalizację dla pliku kopii zapasowej.
4. Powinieneś teraz mieć jeden plik `ApplicationData.zip` zawierający wszystkie Twoje notatki.

### macOS

1. Otwórz Bear.
2. Przejdź do **Plik** → **Utwórz kopię zapasową notatek**.
3. Wybierz lokalizację dla pliku kopii zapasowej.
4. Kliknij **Eksportuj notatki**.
5. Powinieneś teraz mieć jeden plik `.bear2bk` zawierający wszystkie Twoje notatki.

## Importowanie danych z Bear do Obsidian

Będziesz potrzebować oficjalnej wtyczki Obsidian [[Importer]], którą możesz [zainstalować tutaj](obsidian://show-plugin?id=obsidian-importer).

1. Otwórz **[[Ustawienia]]**.
2. Przejdź do **Wtyczki społeczności** i [zainstaluj Importer](obsidian://show-plugin?id=obsidian-importer).
3. Włącz wtyczkę Importer.
4. Otwórz Importer w ustawieniach lub za pomocą [[Lista poleceń|palety poleceń]].
5. W polu **Format pliku** wybierz **Bear (.bear2bk, .zip)**.
6. Wskaż lokalizację pliku kopii zapasowej Bear.
7. Kliknij **Importuj**, aby sprawdzić wygenerowany szablon i zobaczyć podgląd przykładów z Twoich notatek.
8. Kliknij ponownie **Importuj** i poczekaj, aż import się zakończy.

## Szablony

Użyj [[Szablony importera|szablonów importera]], aby w pełni skonfigurować sposób importowania danych z Bear.

![[Szablony importera#Zmienne]]
