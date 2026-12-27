---
permalink: keyboard
publish: true
mobile: true
description: 'Używaj i dostosowuj pasek narzędzi edytora, klawiaturę formatowania oraz Markdown Gamepad na urządzeniach mobilnych.'
---
Na [[iOS i iPadOS|iOS]] i [[Android]] Obsidian dodaje pasek narzędzi nad klawiaturą systemową oraz dwie klawiatury do edycji Markdown:

- [[#Pasek narzędzi edytora|Pasek narzędzi edytora]] wstawia łącza i załączniki oraz uruchamia polecenia.
- [[#Klawiatura formatowania|Klawiatura formatowania]] służy do formatowania tekstu.
- [[#Markdown Gamepad]] umożliwia przesuwanie kursora, zaznaczanie tekstu oraz edycję bloków i tabel.

## Pasek narzędzi edytora

Pasek narzędzi edytora to rząd przycisków nad klawiaturą. Przesuń palcem w lewo lub w prawo po pasku narzędzi, aby zobaczyć więcej przycisków.

![[ios-editor-toolbar.png|386]]

Domyślnie zawiera następujące przyciski:

- ![[lucide-paperclip.svg#icon]] **Wstaw załącznik** dodaje plik, rysunek, skan lub zdjęcie. Zobacz [[Załączniki#Dodawanie załącznika na urządzeniu mobilnym|Dodawanie załącznika na urządzeniu mobilnym]].
- ![[lucide-command.svg#icon]] **Polecenia** otwiera listę poleceń z wyszukiwaniem.
- ![[lucide-link.svg#icon]] **Dodaj łącze** dodaje [[Łącza wewnętrzne|łącze wewnętrzne]]. Dotknij i przytrzymaj, aby zamiast tego dodać osadzenie lub łącze zewnętrzne.
- ![[lucide-undo-2.svg#icon]] **Cofnij** i ![[lucide-redo-2.svg#icon]] **Ponów** pozwalają cofać się i przechodzić do przodu w historii edycji.
- ![[obsidian-icon-upper-lowercase.svg#icon]] **Klawiatura formatowania** otwiera [[#Klawiatura formatowania|klawiaturę formatowania]].
- ![[lucide-list-plus.svg#icon]] **Klawiatura bloków** otwiera [[#Markdown Gamepad]].
- **Opcje kontekstowe** zależą od pozycji kursora.

### Opcje kontekstowe

Pasek narzędzi dodaje przyciski, gdy kursor znajduje się w jednym z tych bloków:

- **Lista** — Zwiększ lub zmniejsz wcięcie elementu, przesuń go w górę lub w dół albo zmień typ listy.
- **Tabela** — Dodaj lub usuń wiersze i kolumny albo przesuń wiersz w górę lub w dół.
- **Blok kodu** — Wybierz język.
- **Blok informacyjny** — Wybierz typ.

### Dostosowywanie paska narzędzi edytora

1. Otwórz **[[Ustawienia]] → Interfejs → Pasek narzędzi edytora**.
2. Przeciągnij przycisk, aby go przenieść, lub usuń te, których nie używasz.
3. Wybierz **Dodaj polecenie...**, aby dodać przycisk dla polecenia.

Aby przywrócić domyślny przycisk, wybierz go w sekcji **Domyślne przyciski**. Aby cofnąć wszystkie zmiany, wybierz **Przywróć domyślne**.

### Dostosowywanie listy poleceń

Przycisk **Polecenia** wyświetla najpierw wybrane przez ciebie polecenia, a następnie pozostałe dostępne polecenia. Aby wybrać, które będą na pierwszym miejscu:

1. Otwórz **[[Ustawienia]] → Interfejs → Polecenia edytora**.
2. W sekcji **Polecenia** przeciągaj polecenia, aby zmienić ich kolejność, lub usuń te, których nie używasz.
3. Aby dodać polecenie edycji, wybierz je w sekcji **Więcej poleceń**. Aby dodać dowolne inne polecenie, wybierz **Dodaj polecenie...**.

## Przełączanie klawiatur

Klawiatura formatowania i Markdown Gamepad zastępują klawiaturę systemową. Podczas edycji notatki użyj przycisków na pasku narzędzi edytora:

- Wybierz ![[obsidian-icon-upper-lowercase.svg#icon]], aby otworzyć klawiaturę formatowania.
- Wybierz ![[lucide-list-plus.svg#icon]], aby otworzyć Markdown Gamepad. W ustawieniach ten przycisk nosi nazwę **Klawiatura bloków**.
- Przesuń palcem w lewo lub w prawo po klawiszach, aby przełączać się między obiema klawiaturami. Na Gamepadzie zacznij gest poza padami.
- Wybierz ten sam przycisk ponownie, aby wrócić do klawiatury systemowej.

Jeśli nie widzisz tych przycisków, [[#Dostosowywanie paska narzędzi edytora|dodaj je z powrotem do paska narzędzi]].

## Klawiatura formatowania

Zaznacz tekst, a następnie wybierz klawisz, aby go sformatować. Jeśli nic nie jest zaznaczone, format zostanie zastosowany do słowa przy kursorze lub do następnego wpisanego tekstu.

![[ios-formatting-keyboard.png|400]]

- **Nagłówki** — Zmień wiersz na nagłówek lub z powrotem na tekst.
- **Tekst** — Pogrubienie, kursywa, przekreślenie, kod i wyróżnienie. Wybierz kolor wyróżnienia klawiszem obok.
- **Listy** — Lista punktowana, numerowana i lista zadań. Zwiększ lub zmniejsz wcięcie elementu.
- **Łącza** — Dodaj [[Łącza wewnętrzne|łącze wewnętrzne]] lub łącze zewnętrzne. Klawiatura systemowa pojawi się ponownie, aby można było pisać.
- **Matematyka i przypisy** — Dodaj wzór w wierszu lub [[Podstawowa składnia formatowania#Przypisy|przypis]].

Wybierz podświetlony klawisz ponownie, aby usunąć to formatowanie.

## Markdown Gamepad

Markdown Gamepad jest ułożony jak kontroler do gier, z padem po każdej stronie i klawiszami pośrodku.

![[ios-markdown-gamepad.png|400]]

- **Prawy pad** — Przesuń kursor w górę, w dół, w lewo lub w prawo. Przytrzymaj kierunek, aby kontynuować ruch.
- **Lewy pad** — Przesuń wiersz w górę lub w dół oraz zwiększ lub zmniejsz wcięcie.
- **Środkowe klawisze** — Zmień wiersz na listę lub cytat albo wstaw [[Bloki informacyjne|blok informacyjny]], blok kodu, blok matematyczny, osadzenie lub tabelę. Wybierz typ bloku informacyjnego lub język kodu klawiszem obok.
- **Kosz** — Usuń akapit.
- **Zaznacz** — Włącz lub wyłącz zaznaczanie. Ten klawisz znajduje się obok **Kosza**.

### Zaznaczanie tekstu

Gdy zaznaczanie jest włączone, pady i klawisze zmieniają się:

![[ios-markdown-gamepad-select.png|400]]

- Lewy pad przesuwa początek zaznaczenia, a prawy pad przesuwa koniec.
- Środkowe klawisze służą do wycinania, kopiowania i wklejania.
- **Zaznacz blok** zaznacza blok przy kursorze. Klawisz zmienia się następnie na **Zaznacz wszystko** dla całej notatki, a potem na **Usuń zaznaczenie**. W komórce tabeli zaznacza tekst komórki.
- **Kosz** usuwa zaznaczony tekst.

Zaznaczanie wyłącza się również po zamknięciu klawiatury.

### Edycja tabel

Gdy kursor znajduje się w [[Zaawansowana składnia formatowania#Tabele|tabeli]], klawisze zmieniają się na kontrolki tabeli:

![[ios-markdown-gamepad-table.png|400]]

- **Lewy pad** — Przesuń wiersz w górę lub w dół albo kolumnę w lewo lub w prawo.
- **Środkowe klawisze** — Dodaj, duplikuj lub usuń wiersz lub kolumnę oraz wyrównaj kolumnę do lewej, do środka lub do prawej. Wybierz aktywne wyrównanie ponownie, aby je zresetować.
- **Kosz** — Usuń tabelę.
