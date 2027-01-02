---
permalink: import/notion
cssclasses:
  - soft-embed
---
Obsidian umożliwia łatwe przeniesienie danych z Notion za pomocą [[Importer|wtyczki Importer]]. Konwertuje ona obszar roboczy Notion na trwałe pliki Markdown, których możesz używać offline w Obsidian i wielu innych aplikacjach.

Obsidian oferuje dwa sposoby importowania danych z Notion:

1. **Konto Notion (zalecane)** łączy się bezpośrednio z Twoim obszarem roboczym i pozwala zachować bazy danych i formuły, które są konwertowane na [[Wprowadzenie do baz danych|bazy danych]]. Wymaga tokenu integracji Notion i połączenia z internetem.
2. **Import plików** wykorzystuje pliki eksportu `.zip` z Notion. Nie zachowuje baz danych, ale nie wymaga tokenu API ani połączenia z internetem.

## Dostosowywanie importowanych stron

Obie metody importu wyświetlają podgląd przed rozpoczęciem importu. Możesz edytować wygenerowany szablon lub wybrać szablon Markdown z sejfu. Ustawienia takie jak okładka i nazwy atrybutów bazy danych aktualizują wygenerowane atrybuty widoczne w podglądzie. Zobacz [[Szablony importera]].

## Import z konta Notion

### Tworzenie tokenu dostępu do API Notion

Aby uzyskać dostęp do danych Notion przez API, potrzebujesz tokenu dostępu. Ten krok zajmuje około dwóch minut.

Token to długi ciąg liczb i liter, zwykle zaczynający się od `ntn_...`, który umożliwia pobranie danych z Notion.

1. Zaloguj się do panelu [Połączenia Notion](https://app.notion.com/developers/connections).
2. Wybierz **Nowe połączenie**.
	1. Nadaj połączeniu nazwę, np. „Osobiste”. Można użyć dowolnej nazwy.
	2. Wybierz **Token dostępu** jako metodę uwierzytelniania.
	3. W polu **Dostępne do zainstalowania w** wybierz obszar roboczy, który chcesz wyeksportować.

![[notion-integration.png#interface]]

3. Kliknij **Utwórz połączenie**.
4. Na karcie **Konfiguracja** token API jest dostępny w polu **Token dostępu**.
5. Wybierz **Pokaż**, a następnie **Kopiuj**.
6. Zapisz token w bezpiecznym miejscu, na przykład w menedżerze haseł.

![[notion-token.png#interface]]

Następnie przyznaj połączeniu dostęp do stron i baz danych Notion, które chcesz zaimportować.

1. Przejdź do karty **Dostęp do zawartości** właśnie utworzonego połączenia.
2. Dodaj strony i bazy danych, które chcesz zaimportować.

![[notion-content.png#interface]]

Teraz możesz przekonwertować dane za pomocą Obsidian Importer.

### Importowanie danych z Notion przez API

Będziesz potrzebować oficjalnej wtyczki Obsidian [[Importer]], którą możesz [zainstalować tutaj](obsidian://show-plugin?id=obsidian-importer).

1. Otwórz **[[Ustawienia]]**.
2. Przejdź do **Wtyczki społeczności** i [zainstaluj Importer](obsidian://show-plugin?id=obsidian-importer).
3. Włącz wtyczkę Importer.
4. Otwórz Importer w ustawieniach lub za pomocą [[Lista poleceń|palety poleceń]].
5. W polu **Format pliku** wybierz **Notion (API)**
6. W polu **Token API** kliknij **Połącz...**, aby dodać nowy sekret. W polu **ID** nadaj mu nazwę, np. `notion`, a w polu **Sekret** wklej swój **Token dostępu** z Notion.
7. Kliknij **Wczytaj**, aby wybrać bazy danych i strony do zaimportowania.
8. Przejrzyj i dostosuj opcje importu.
9. Wybierz **Importuj**, aby przejrzeć wygenerowany szablon i zobaczyć przykłady z Twoich stron.
10. Wybierz **Importuj** ponownie i poczekaj na zakończenie importu.

### Ograniczenia

> [!info] Import przez API jest nowy
> Importer korzystający z API Notion jest nowy. Ze względu na złożoność obszarów roboczych Notion niektóre przypadki brzegowe mogły nie zostać uwzględnione. Jeśli napotkasz problemy z konwersją, [zgłoś błąd](https://github.com/obsidianmd/obsidian-importer/issues), abyśmy mogli go ulepszyć.

Ze względu na limity szybkości API Notion importowanie dużych obszarów roboczych może zająć sporo czasu. Prosimy o cierpliwość.

Ze względu na ograniczenia API Notion niektóre dane nie są dostępne lub nie mogą zostać przekonwertowane:

- Widoki baz danych inne niż tablice kanban nie są importowane, a tablice kanban nie zachowują swoich filtrów, sortowania ani podgrup.
- Na tablicy kanban pogrupowanej według atrybutu wielokrotnego wyboru, osoby lub relacji, karta z kilkoma wartościami trafia do jednej kolumny odpowiadającej tej kombinacji wartości.
- [Połączone źródła danych](https://developers.notion.com/docs/working-with-databases#additional-types-of-databases) nie są importowane: *„API Notion nie obsługuje obecnie połączonych źródeł danych. Udostępniając bazę danych swojej integracji, upewnij się, że zawiera oryginalne źródło danych!"*
- Funkcje `People`: `name()` i `email()`
- Funkcje `Text`: `style()` i `unstyle()`

Dodatkowo Importer wprowadzi następujące zmiany:

- Strony bez podstron ani baz danych zostaną zaimportowane jako `[nazwa_pliku].md` zamiast `[nazwa_pliku]/[nazwa_pliku].md`.
- Bazy danych są zawsze reprezentowane jako foldery o nazwie `[nazwa bazy danych]` z plikiem `[nazwa bazy danych].base` wewnątrz. Baza zawiera widok tabeli ze wszystkimi atrybutami oraz, w Obsidian 1.14 i nowszych, [[Podgląd Kanban|widok Kanban]] dla każdej tablicy Notion, pogrupowany według tego samego atrybutu.

## Import plików Notion (.zip)

Import plików to alternatywny sposób importowania danych z Notion. Ta metoda nie zachowuje baz danych, ale nie wymaga tokenu API ani połączenia z internetem.

### Eksportowanie danych z Notion

Aby przygotować dane do importu, musisz wyeksportować cały obszar roboczy za pomocą formatu eksportu HTML w Notion. Zalecamy nieużywanie eksportu Markdown z Notion, ponieważ pomija on ważne dane. Musisz mieć uprawnienia administratora do obszaru roboczego Notion, aby wyeksportować całą zawartość.

1. Przejdź do **Ustawień** u góry panelu bocznego Notion.
2. W sekcji **Obszar roboczy** wybierz **Ogólne**.
3. Znajdź i wybierz **Eksportuj całą zawartość obszaru roboczego**.
4. W polu **Format eksportu** wybierz **HTML**.
5. Wybierz **Uwzględnij wszystko**.
6. Włącz **Utwórz foldery dla podstron**.
7. Otrzymasz plik `.zip` e-mailem lub bezpośrednio w przeglądarce.

![[notion-export.png#interface]]

![[notion-export-2.png#interface]]

### Importowanie pliku .zip z Notion

Będziesz potrzebować oficjalnej wtyczki Obsidian [[Importer]], którą możesz [zainstalować tutaj](obsidian://show-plugin?id=obsidian-importer).

1. Otwórz **[[Ustawienia]]**.
2. Przejdź do **Wtyczki społeczności** i [zainstaluj Importer](obsidian://show-plugin?id=obsidian-importer).
3. Włącz wtyczkę Importer.
4. Otwórz Importer w ustawieniach lub za pomocą [[Lista poleceń|palety poleceń]].
5. W polu **Format pliku** wybierz **Notion (.zip)**
6. Wybierz plik `.zip` z danymi Notion, które chcesz zaimportować. *Zalecamy importowanie całej zawartości Notion naraz, aby łącza wewnętrzne mogły zostać prawidłowo odwzorowane.*
7. _Opcjonalnie_ wybierz folder docelowy importu. Strony i bazy danych Notion zostaną zagnieżdżone wewnątrz tego folderu.
8. Włącz **Zapisz strony nadrzędne w podfolderach**, aby zachować strukturę Notion. *Uwaga: w Notion można pisać treści w folderach — nie jest to możliwe w Obsidian, dlatego takie strony zostaną dodane jako podstrony w folderze.*
9. Wybierz **Importuj**, aby przejrzeć wygenerowany szablon i zobaczyć przykłady z Twoich stron.
10. Wybierz **Importuj** ponownie i poczekaj na zakończenie importu.

### Rozwiązywanie problemów

Jeśli napotkasz problemy podczas importowania z Notion:

- Upewnij się, że w Notion używasz **HTML** jako formatu eksportu, **nie Markdown**.
- Jeśli Obsidian wydaje się zawieszać podczas importu, wyłącz wtyczki społeczności i spróbuj ponownie.

Napotkałeś inny problem? Przeszukaj [repozytorium Importer](https://github.com/obsidianmd/obsidian-importer/issues), aby sprawdzić, czy inni napotkali podobny problem.

#### Importowanie dużych obszarów roboczych

Jeśli importujesz obszar roboczy o rozmiarze wielu gigabajtów, eksport z Notion może zawierać zagnieżdżone pliki `.zip`. W takim przypadku możesz zobaczyć komunikat o błędzie importu wyglądający mniej więcej tak:

```
Import failed {id}.zip/{id}-Part-1.zip undefined.
```

Jeśli zobaczysz ten błąd, rozpakuj plik z Notion, a następnie zaimportuj zagnieżdżone pliki `Export-{id}-Part-1.zip`.

## Szablony

Użyj [[Szablony importera|szablonów importera]], aby w pełni skonfigurować sposób importowania danych z Notion.

![[Szablony importera#Zmienne]]
