---
permalink: uri
---
Obsidian URI to niestandardowy protokół URI obsługiwany przez Obsidian, który umożliwia wyzwalanie różnych akcji, takich jak otwieranie notatki lub tworzenie notatki. Obsidian URI umożliwia automatyzację i przepływy pracy między aplikacjami.

## Format URI

Obsidian URI używa następującego formatu:

```
obsidian://action?param1=value&param2=value
```

Parametr `action` to akcja, którą chcesz wykonać. Dostępne akcje obejmują:

- `open` aby otworzyć notatkę.
- `new` aby stworzyć lub dodać do istniejącej notatki.
- `daily` aby stworzyć lub otworzyć codzienną notatkę.
- `unique` aby stworzyć nową unikatową notatkę.
- `search` aby otworzyć wyszukiwanie.
- `choose-vault` aby otworzyć menedżer sejfów.
- `capture` aby otworzyć Szybki zapis (tylko na urządzeniach mobilnych).

> [!warning] Kodowanie
> Upewnij się, że wartości są prawidłowo zakodowane w formacie URI. Na przykład znaki ukośnika `/` muszą być zakodowane jako `%2F`, a znaki spacji muszą być zakodowane jako `%20`.
> 
> Jest to szczególnie ważne, ponieważ nieprawidłowo zakodowany „zarezerwowany" znak może zaburzyć interpretację URI. [Szczegóły znajdziesz tutaj](https://en.wikipedia.org/wiki/Percent-encoding).

## Otwieranie notatki

Akcja `open` otwiera sejf Obsidian lub otwiera plik w tym sejfie.

### Przykłady

- `obsidian://open?vault=my%20vault`
  Otwiera sejf `my vault`. Jeśli sejf jest już otwarty, ustawia fokus na okno.
- `obsidian://open?vault=ef6ca3e3b524d22f`
  Otwiera sejf identyfikowany przez ID `ef6ca3e3b524d22f`.
- `obsidian://open?vault=my%20vault&file=my%20note`
  Otwiera notatkę `my note.md` w sejfie `my vault`, zakładając, że plik istnieje.
- `obsidian://open?path=%2Fhome%2Fuser%2Fmy%20vault%2Fpath%2Fto%2Fmy%20note`
  Wyszuka dowolny sejf zawierający ścieżkę `/home/user/my vault/path/to/my note`. Następnie pozostała część ścieżki jest przekazywana do parametru `file`. Na przykład, jeśli sejf istnieje pod ścieżką `/home/user/my vault`, to byłoby to równoważne z parametrem `file` ustawionym na `path/to/my note`.


> [!tip] Otwieranie nagłówka lub bloku
> Przy prawidłowym kodowaniu URI możesz nawigować do nagłówka lub bloku w notatce. `Note%23Heading` przeniesie do nagłówka o nazwie „Heading", natomiast `Note%23%5EBlock` przeniesie do bloku o nazwie „Block".

### Kopiowanie adresu URL Obsidian

Obsidian może wygenerować URI `open` dla aktywnej notatki, dzięki czemu nie musisz pisać go samodzielnie. Aplikacja nazywa to adresem URL Obsidian. Zawiera on nazwę sejfu i ścieżkę do notatki.

Adres URL Obsidian można skopiować na dowolny z poniższych sposobów.

- W [[Lista poleceń|palecie poleceń]] wybierz **Skopiuj URL Obsidian**.
- W notatce wybierz **Więcej opcji** ![[lucide-more-horizontal.svg#icon]], a następnie wybierz **Skopiuj ścieżkę → jako adres URL Obsidian**. Zobacz [[Menu więcej opcji]].
- Na komputerze kliknij prawym przyciskiem myszy plik w [[Przeglądarka plików|eksploratorze plików]], a następnie wybierz **Skopiuj ścieżkę → jako adres URL Obsidian**.

### Parametry

- `vault` może być nazwą sejfu lub ID sejfu[^1].
- `file` może być nazwą pliku lub ścieżką od katalogu głównego sejfu do określonego pliku. Jeśli rozszerzenie pliku to `md`, rozszerzenie można pominąć.
- `path` bezwzględna ścieżka systemowa do pliku.
  - Użycie tego parametru nadpisze zarówno `vault`, jak i `file`.
  - Spowoduje to, że aplikacja wyszuka najbardziej pasujący sejf zawierający określoną ścieżkę pliku.
  - Następnie pozostała część ścieżki zastępuje parametr `file`.
- `paneType` (opcjonalne) określa, gdzie notatka zostanie otwarta w interfejsie.
  - jeśli nie podano, ostatnia aktywna karta zostanie zastąpiona.
  - `paneType=tab` otwórz w nowej karcie.
  - `paneType=split` otwórz w nowej grupie kart.
  - `paneType=window` otwórz w oknie wyskakującym (tylko na komputerze).

## Tworzenie notatki

Akcja `new` tworzy nową notatkę w sejfie, opcjonalnie z pewną zawartością.

### Przykłady

- `obsidian://new?vault=my%20vault&name=my%20note`
  Otwiera sejf `my vault` i tworzy nową notatkę o nazwie `my note`.
- `obsidian://new?vault=my%20vault&file=path%2Fto%2Fmy%20note`
  Otwiera sejf `my vault` i tworzy nową notatkę pod ścieżką `path/to/my note`.
- `obsidian://new?vault=my%20vault&file=my%20note&append=true&heading=Tasks&content=Buy%20milk`
  Otwiera sejf `my vault` i dodaje `Buy milk` na końcu sekcji `Tasks` w notatce `my note`.

### Parametry

- `vault` może być nazwą sejfu lub ID sejfu[^1]. Tak samo jak w akcji `open`.
- `name` nazwa pliku do utworzenia. Jeśli jest podana, lokalizacja pliku zostanie wybrana na podstawie preferencji „Domyślna lokalizacja nowej notatki".
- `file` bezwzględna ścieżka w sejfie, łącznie z nazwą. Nadpisze `name`, jeśli jest podana.
- `path` globalnie bezwzględna ścieżka. Działa podobnie jak opcja `path` w akcji `open`, która nadpisze zarówno `vault`, jak i `file`.
- `paneType` (opcjonalne) określa, gdzie notatka zostanie otwarta w interfejsie. Tak samo jak w akcji `open`.
- `content` (opcjonalne) zawartość notatki.
- `clipboard` (opcjonalne) użycie zawartości schowka zamiast określania `content`.
- `silent` (opcjonalne) dołącz ten parametr, jeśli nie chcesz otwierać nowej notatki.
- `append` (opcjonalne) dołącz ten parametr, aby dodać na końcu istniejącego pliku, jeśli taki istnieje, scalając atrybuty.
- `prepend` (opcjonalne) dołącz ten parametr, aby dodać na początku istniejącego pliku, jeśli taki istnieje, scalając atrybuty.
- `heading` (opcjonalne) dodaj zawartość do sekcji pod tym nagłówkiem zamiast do całego pliku. Wymaga `append` lub `prepend`.
- `spacing` (opcjonalne) sposób oddzielenia zawartości od istniejącej treści. Wymaga `append` lub `prepend`.
  - `spacing=auto` (domyślnie) pozostawia pustą linię między nimi.
  - `spacing=newline` rozpoczyna zawartość w nowej linii.
  - `spacing=inline` dodaje zawartość bez znaku nowej linii.
- `overwrite` (opcjonalne) nadpisz istniejący plik, jeśli taki istnieje, ale tylko wtedy, gdy ani `append`, ani `prepend` nie jest ustawione.
- `x-success` (opcjonalne) zobacz [[#Używanie parametrów x-callback-url]].

## Tworzenie lub otwieranie codziennej notatki

Akcja `daily` tworzy lub otwiera codzienną notatkę. Wtyczka [[Dziennik|Dziennik]] musi być włączona.

### Przykłady

- `obsidian://daily?vault=my%20vault`
  Otwiera sejf `my vault` i tworzy lub otwiera codzienną notatkę.
- `obsidian://daily?vault=my%20vault&append=true&heading=Log&content=Called%20Sam`
  Otwiera sejf `my vault` i dodaje `Called Sam` na końcu sekcji `Log` w codziennej notatce.

### Parametry

Akcja `daily` akceptuje te same parametry co akcja `new`.

## Unikatowa notatka

Akcja `unique` tworzy nową unikatową notatkę w sejfie. Wtyczka [[Wtyczki/Kreator niepowtarzalnych notatek|Kreator niepowtarzalnych notatek]] musi być włączona.

### Przykłady

- `obsidian://unique?vault=my%20vault`
  Otwiera sejf `my vault` i tworzy nową unikatową notatkę.
- - `obsidian://unique?vault=my%20vault&content=Hello%20World`
  Otwiera sejf `my vault` i tworzy nową unikatową notatkę z zawartością `Hello World`.

### Parametry

- `vault` może być nazwą sejfu lub ID sejfu[^1]. Tak samo jak w akcji `open`.
- `paneType` (opcjonalne) określa, gdzie notatka zostanie otwarta w interfejsie. Tak samo jak w akcji `open`.
- `content` (opcjonalne) zawartość notatki.
- `clipboard` (opcjonalne) użycie zawartości schowka zamiast określania `content`.
- `x-success` (opcjonalne) zobacz [[#Używanie parametrów x-callback-url]].

## Otwieranie wyszukiwania

Akcja `search` otwiera [[Wyszukiwarka|wyszukiwanie]] w określonym sejfie i opcjonalnie wykonuje wyszukiwanie.

### Przykłady

- `obsidian://search?vault=my%20vault`
  Otwiera sejf `my vault` i otwiera [[Wyszukiwarka|wyszukiwanie]].
- `obsidian://search?vault=my%20vault&query=Obsidian`
  Otwiera sejf `my vault`, otwiera [[Wyszukiwarka|wyszukiwanie]] i wykonuje wyszukiwanie frazy `Obsidian`.

### Parametry

- `vault` może być nazwą sejfu lub ID sejfu[^1]. Tak samo jak w akcji `open`.
- `query` (opcjonalne) fraza wyszukiwania do wykonania.

## Otwieranie menedżera sejfów

Akcja `choose-vault` otwiera [[Zarządzaj sejfami|menedżer sejfów]].

### Przykłady

- `obsidian://choose-vault`

## Szybki zapis

Akcja `capture` otwiera [[Szybki zapis]] na urządzeniach mobilnych. Wymaga systemu iOS lub iPadOS 26 lub nowszego albo Android 8.0 lub nowszego.

### Przykłady

- `obsidian://capture`
  Otwiera Szybki zapis do przechwytywania tekstu, używając ostatnio używanej lokalizacji zapisu.
- `obsidian://capture?type=text&location=Inbox`
  Otwiera Szybki zapis do przechwytywania tekstu do lokalizacji zapisu o nazwie `Inbox`.
- `obsidian://capture?type=voice&location=Daily%20Notes`
  Otwiera Szybki zapis i rozpoczyna przechwytywanie głosu do lokalizacji zapisu o nazwie `Daily Notes`.
- `obsidian://capture?type=showNewLocation`
  Otwiera Szybki zapis bezpośrednio z formularzem nowej lokalizacji zapisu.

### Parametry

- `type` (opcjonalne) określa tryb przechwytywania.
  - `type=text` (domyślnie) otwiera przechwytywanie tekstu.
  - `type=voice` otwiera przechwytywanie głosu i rozpoczyna nagrywanie.
  - `type=showNewLocation` otwiera formularz nowej lokalizacji zapisu.
- `location` (opcjonalne) nazwa zapisanej lokalizacji zapisu. Ignorowane, gdy `type=showNewLocation`.

## Integracja z Hook

Ta akcja Obsidian URI jest przeznaczona do użytku z [Hook](https://hookproductivity.com/).

### Przykład

`obsidian://hook-get-address`

### Parametry

- `vault` (opcjonalne) może być nazwą sejfu lub ID sejfu[^1]. Jeśli nie podano, zostanie użyty bieżący lub ostatnio aktywny sejf.
- `x-success` (opcjonalne) zobacz [[#Używanie parametrów x-callback-url]].
- `x-error` (opcjonalne) zobacz [[#Używanie parametrów x-callback-url]].

Jeśli `x-success` jest zdefiniowane, to API użyje go jako x-callback-url. W przeciwnym razie skopiuje link Markdown bieżącej aktywnej notatki do schowka jako adres URL `obsidian://open`.

## Używanie parametrów x-callback-url

Niektóre punkty końcowe akceptują parametry x-callback-url `x-success` i `x-error`. Gdy są podane, Obsidian dostarczy następujące informacje do callbacku `x-success`:

- `name` nazwa pliku, bez rozszerzenia.
- `url` URI `obsidian://` dla tego pliku.
- `file` (tylko na komputerze) adres URL `file://` dla tego pliku.

Na przykład, jeśli Obsidian otrzyma
`obsidian://.....x-success=myapp://x-callback-url`, odpowiedzią będzie `myapp://x-callback-url?name=...&url=obsidian%3A%2F%2Fopen...&file=file%3A%2F%2F...`

## Formaty skrócone

Oprócz powyższych formatów dostępne są dwa dodatkowe „skrócone" formaty do otwierania sejfów i plików:

1. `obsidian://vault/my vault/my note` jest równoważne z `obsidian://open?vault=my%20vault&file=my%20note`.
2. `obsidian:///absolute/path/to/my note` jest równoważne z `obsidian://open?path=%2Fabsolute%2Fpath%2Fto%2Fmy%20note`.

## Rozwiązywanie problemów

### Rejestrowanie Obsidian URI

W systemach Windows i macOS jednokrotne uruchomienie aplikacji powinno wystarczyć do zarejestrowania protokołu Obsidian URI na komputerze.

W systemie Linux jest to bardziej złożony proces:

1. Upewnij się, że utworzyłeś plik `obsidian.desktop`. [Szczegóły znajdziesz tutaj](https://developer.gnome.org/documentation/guidelines/maintainer/integrating.html#desktop-files).
2. Upewnij się, że plik desktop określa pole `Exec` jako `Exec=executable %u`. `%u` służy do przekazywania URI `obsidian://` do aplikacji.
3. Jeśli używasz instalatora AppImage, może być konieczne rozpakowanie go za pomocą `Obsidian-x.y.z.AppImage --appimage-extract`. Następnie upewnij się, że dyrektywa `Exec` wskazuje na rozpakowany plik wykonywalny.


[^1]: ID sejfu to losowy 16-znakowy kod przypisany do sejfu, na przykład `ef6ca3e3b524d22f`. To ID jest unikalne dla każdego folderu na komputerze. ID można znaleźć, otwierając przełącznik sejfów i klikając „Skopiuj ID sejfu" w menu kontekstowym wybranego sejfu.
