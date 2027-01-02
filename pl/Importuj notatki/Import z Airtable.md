---
permalink: import/airtable
cssclasses:
  - soft-embed
---
Obsidian umożliwia migrację danych z Airtable za pomocą [[Importer|wtyczki Importer]]. Konwertuje ona bazy danych Airtable na trwałe pliki Markdown, których można używać offline w Obsidian i wielu innych aplikacjach.

Każda tabela staje się folderem notatek z jedną notatką na rekord, a ponadto powstaje plik [[Wprowadzenie do baz danych|bazy danych]], który odtwarza tabelę i jej widoki. Ponieważ importowanie korzysta z API Airtable, wymaga osobistego tokenu dostępu i połączenia z internetem.

## Tworzenie osobistego tokenu dostępu Airtable

Aby uzyskać dostęp do danych Airtable przez API, potrzebujesz osobistego tokenu dostępu. Ten krok zajmuje około dwóch minut.

Token to długi ciąg liczb i liter, zwykle zaczynający się od `pat...`, który umożliwi pobranie danych z Airtable.

1. Zaloguj się do Airtable i przejdź do strony [Osobiste tokeny dostępu](https://airtable.com/create/tokens) w ustawieniach konta.
2. Wybierz **Utwórz nowy token**.
3. Nadaj tokenowi nazwę, np. „Obsidian”. Można użyć dowolnej nazwy.
4. W sekcji **Zakresy** dodaj `data.records:read` i `schema.bases:read`.
5. W sekcji **Dostęp** dodaj bazy, które chcesz zaimportować, lub wybierz wszystkie bazy w obszarze roboczym.
6. Wybierz **Utwórz token**, a następnie **Kopiuj**, aby skopiować token.
7. Zapisz token w bezpiecznym miejscu, np. w menedżerze haseł.

Airtable wyświetla token tylko raz. Jeśli go utracisz, utwórz nowy.

## Importowanie danych z Airtable

Potrzebujesz oficjalnej wtyczki Obsidian [[Importer]], którą możesz [zainstalować tutaj](obsidian://show-plugin?id=obsidian-importer).

1. Otwórz **[[Ustawienia]]**.
2. Przejdź do **Wtyczki społeczności** i [zainstaluj Importer](obsidian://show-plugin?id=obsidian-importer).
3. Włącz wtyczkę Importer.
4. Otwórz Importer w Ustawieniach lub za pomocą [[Lista poleceń|palety poleceń]].
5. W polu **Format pliku** wybierz **Airtable**.
6. W polu **Osobisty token dostępu Airtable** kliknij **Połącz...**, aby dodać nowy sekret. W polu **ID** nadaj mu nazwę, np. `airtable`, a w polu **Sekret** wklej osobisty token dostępu.
7. Kliknij **Wczytaj**, aby przeglądać bazy, a następnie wybierz tabele do zaimportowania.
8. Przejrzyj i edytuj opcje importu.
9. Wybierz **Import**, aby skonfigurować sposób konwersji pól na notatki z [[Atrybuty|atrybutami]].
10. Wybierz **Kontynuuj**, aby przejrzeć wygenerowany szablon i podejrzeć przykłady z rekordów.
11. Wybierz **Import** i poczekaj na zakończenie importu.

## Opcje importu

- **Konwertuj formuły** — wybierz, czy pola formuł, wyszukiwania, agregacji i zliczania mają być przepisywane jako [[Wzory|wzory baz danych]], z wykorzystaniem wartości obliczonej przez Airtable w przypadku braku odpowiednika, czy importowane wyłącznie jako wartości statyczne.
- **Pobierz załączniki** — zapisuje pliki załączników w sejfie, używając ustawień folderu załączników i formatu łączy. Gdy opcja jest wyłączona lub gdy pobieranie się nie powiedzie, notatka zawiera link do adresu URL pliku na Airtable.
- **Nazwa atrybutu widoków** — atrybut określający, do których widoków Airtable należy rekord. Każdy widok w wygenerowanej bazie filtruje na podstawie tego atrybutu. Domyślnie `Views`.
- **Zapisz ID rekordu Airtable** — dodaje atrybut `airtable-id`, aby przyszłe importy mogły rozpoznać rekordy po przeniesieniu lub zmianie nazwy ich notatek.

## Konfiguracja sposobu importowania pól Airtable

W kroku konfiguracji pól możesz wybrać, jak każde pole zostanie zaimportowane.

Domyślnie każde pole Airtable staje się atrybutem. Możesz zmieniać nazwy lub usuwać atrybuty oraz modyfikować ich wartości przed przejściem do podglądu szablonu.

Pole podstawowe każdej tabeli dostarcza domyślną nazwę notatki. Możesz edytować szablon nazwy notatki w kroku podglądu. Rekordy są zawsze umieszczane w folderze nazwanym tak jak tabela.

Zobacz [[Szablony importera]], aby dostosować generowany Markdown.

## Co jest importowane

Dla bazy o nazwie `Projects` z tabelą `Tasks` importer tworzy:

```
Airtable/
	Projects/
		Tasks.base
		Tasks/
			Write the proposal.md
			Review the draft.md
```

- Jedna notatka na rekord, z polem podstawowym jako tytułem notatki i pozostałymi polami rekordu jako [[Atrybuty|atrybutami]].
- Plik `.base` dla każdej tabeli, w którym każdy widok Airtable jest mapowany na [[Podglądy|widok bazy danych]]:
	- **Siatka** staje się [[Podgląd Tabela|podglądem tabeli]].
	- **Galeria** staje się [[Podgląd Karty|podglądem kart]].
	- **Lista** staje się [[Podgląd Lista|podglądem listy]].
	- **Kanban** staje się [[Podgląd Kanban|podglądem kanban]] w Obsidian 1.14 i nowszych. Airtable nie udostępnia informacji o tym, według którego pola kanban jest grupowany, więc po zaimportowaniu należy [[Podgląd Kanban#Grupowanie kart w kolumny|wybrać atrybut do grupowania]]. Ponowny import zachowuje twój wybór.
- Typy pól Airtable są mapowane na typy atrybutów Obsidian, bez nadpisywania typów, które już zostały ustawione.
- Połączone rekordy stają się linkami do odpowiednich notatek.
- Załączniki są pobierane do sejfu zgodnie z ustawieniami sejfu.


## Ograniczenia

Ze względu na limity szybkości API Airtable importowanie dużych baz może zająć sporo czasu. Prosimy o cierpliwość.

Ze względu na ograniczenia API Airtable niektóre dane nie są dostępne lub nie mogą zostać skonwertowane:

- Wartości pól agregacji nie są importowane. API nie udostępnia informacji o sposobie obliczania wartości pola agregacji, więc zapisywana jest tylko nazwa atrybutu wraz ze wzorem bazy danych, gdy schemat pola zawiera wyrażenie.
- Formuły używające funkcji, dla których Obsidian nie ma odpowiednika, takich jak `SWITCH`, `FIND`, `REGEX_EXTRACT` i `SQRT`, są zastępowane wartością statyczną z Airtable.
- Importowane są tylko widoki siatki, galerii, listy i kanban. Inne typy widoków, takie jak kalendarz, oś czasu i wykres Gantta, są pomijane.
- Linki do rekordów w tabelach, których nie wybrano, stają się zwykłym tytułem rekordu zamiast linku.
- Projekty interfejsów, automatyzacje, komentarze i historia zmian nie są importowane.

## Rozwiązywanie problemów

Jeśli napotkasz problemy z konwersją, [zgłoś błąd](https://github.com/obsidianmd/obsidian-importer/issues), abyśmy mogli ją ulepszyć.
