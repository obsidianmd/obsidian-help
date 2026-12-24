---
permalink: ribbon
publish: true
mobile: true
description: 'Dowiedz się, jak używać wstążki — miejsca na najczęściej używane polecenia w Obsidian — oraz jak ją dostosowywać na komputerze i urządzeniach mobilnych.'
---
Wstążka pełni funkcję przestrzeni dla często używanych poleceń w Obsidian.

Na komputerze znajduje się na [[Panel boczny#Otwieranie ukrytych paneli bocznych|lewym panelu bocznym]] i pozostaje widoczna nawet gdy lewy panel boczny jest zamknięty. Nowe sejfy domyślnie ukrywają wstążkę na komputerze. Aby ją włączyć, zobacz [[#Wyświetl wstążkę]].

Na tabletach znajduje się po lewej stronie, tak jak na komputerze, gdy opcja **Pokaż wstążkę** jest włączona. Telefony domyślnie nie mają wstążki. Uruchamiaj jej akcje z [[Paleta poleceń|palety poleceń]] lub dodaj je do [[Nawigacja#Pasek nawigacji|paska nawigacji]].

## Akcje

Każda akcja jest reprezentowana przez ikonę na wstążce. Najechanie na te ikony wyświetli podpowiedź, a kliknięcie ich aktywuje powiązaną akcję. Na urządzeniach mobilnych możesz dotknąć tych ikon, aby je aktywować.

Gdy wstążka jest ukryta, możesz uruchomić większość jej akcji z [[Paleta poleceń|palety poleceń]]. Przełącznik sejfów, pomoc i [[Ustawienia]] znajdują się w [[Zarządzaj sejfami|profilu sejfu]] na dole lewego panelu bocznego.

## Dostosowywanie wstążki

Dostosowany układ wstążki jest zapamiętywany między sesjami. Synchronizuje się z innymi urządzeniami i aplikacją mobilną, gdy ustawienia aplikacji (w plikach `workspace.json` i `workspace-mobile.json`) są synchronizowane.

### Komputer

W wersji desktopowej możesz dostosować wstążkę w następujący sposób:

- Zmień kolejność akcji wstążki, przeciągając i upuszczając ikony.
- Aby ukryć określone akcje, kliknij prawym przyciskiem myszy na pustej przestrzeni wstążki i odznacz akcje, które chcesz ukryć.

#### Ukryj wstążkę

Możesz ukryć wstążkę na dowolny z tych sposobów:

- Kliknij prawym przyciskiem myszy na wstążce i wybierz **Ukryj wstążkę**.
- W menu aplikacji wybierz **Widok** → **Wstążka**.
- Otwórz **[[Ustawienia]]** → **Interfejs** i wyłącz **Pokaż wstążkę**.

#### Wyświetl wstążkę

Aby wyświetlić wstążkę po lewej stronie okna, użyj dowolnego z tych sposobów:

- W menu aplikacji wybierz **Widok** → **Wstążka**.
- Kliknij prawym przyciskiem myszy przełącznik lewego panelu bocznego ![[obsidian-icon-side-bar-left.svg#icon]] i wybierz **Wstążka**.
- Otwórz **[[Ustawienia]]** → **Interfejs** i włącz **Pokaż wstążkę**.

> [!tip] Własny CSS
> Jeśli używasz motywu społeczności lub własnego CSS, upewnij się, że nie ukrywa on wstążki za pomocą niestandardowych reguł stylów.

### Mobilny

> [!note] Interfejs natywny
> Na telefonach te ustawienia są widoczne tylko wtedy, gdy [[Aplikacja mobilna#Interfejs natywny|interfejs natywny]] jest wyłączony. Aby otworzyć menu wstążki, wybierz **Otwórz menu** ![[lucide-menu.svg#icon]] na końcu paska nawigacji.

W mobilnej wersji Obsidian możesz wykonywać akcje szybkiego dostępu, zmieniać kolejność elementów i dostosowywać menu wstążki. Aby uzyskać dostęp do tych ustawień, wykonaj następujące kroki:

1. Otwórz **[[Ustawienia]]** Obsidian ![[lucide-cog.svg#icon]].
2. Wybierz **Interfejs**.
3. Wybierz **Konfiguracja menu wstążki**.

#### Szybki dostęp

Domyślnie opcja szybkiego dostępu jest ustawiona na „Otwórz menu wstążki" przy *krótkim naciśnięciu*. Jeśli wybierzesz inną opcję jako szybki dostęp:

- Wybrana opcja zostanie uruchomiona *krótkim naciśnięciem*.
- Dostęp do menu wstążki zmieni się na *długie naciśnięcie*.

> [!info] Opcje szybkiego dostępu zależą od ustawień Obsidian i wbudowanych wtyczek, które masz włączone.

#### Kolejność i widoczność

Aby zmienić kolejność elementów w menu wstążki, naciśnij i przytrzymaj przycisk **przeciągnij i upuść** ![[lucide-menu.svg#icon]] i przesuń wybrany element w górę lub w dół.

Możesz pokazywać lub ukrywać elementy w menu wstążki, używając czerwonego przycisku **usuń** ![[lucide-minus-circle.svg#icon]] lub zielonego przycisku **dodaj** ![[lucide-plus-circle.svg#icon]], aby przełączać ich widoczność.
 
 ![[ribbon-rearrange-visibility.jpeg#interface]]
