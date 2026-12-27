---
permalink: publish/security
---
Możesz wybrać notatki, które chcesz opublikować w [[Wprowadzenie do Obsidian Publish|Obsidian Publish]]. Reszta twoich notatek pozostaje bezpiecznie w twoim sejfie.

Tylko wybrane przez ciebie notatki są wysyłane na serwery Obsidian, a notatki, które cofniesz z publikacji, zostaną usunięte.

## Ochrona hasłem

Aby uzyskać lepszą kontrolę dostępu do swojej witryny Publish, zastosuj hasło witryny. Odwiedzający zostaną poproszeni o podanie hasła podczas próby uzyskania dostępu. Jeśli później zdecydujesz się usunąć hasło witryny, cała witryna stanie się ponownie widoczna publicznie.

> [!warning] Indywidualna ochrona hasłem poszczególnych opublikowanych notatek nie jest obecnie obsługiwana.

### Dodawanie hasła witryny

1. Otwórz [[Paleta poleceń|paletę poleceń]] i uruchom **Publikowanie: Opublikuj zmiany...**.
2. W oknie dialogowym **Opublikuj zmiany** kliknij **Zmień ustawienia witryny** ![[lucide-cog.svg#icon]].
3. W sekcji **Inne ustawienia witryny**, obok **Hasła**, kliknij **Zarządzaj**.
4. Kliknij **Nowe hasło**.
5. W polu **Hasło** wprowadź hasło dla swojej witryny.
6. (Opcjonalnie) W polu **Etykieta** wpisz etykietę hasła, na przykład imię osoby, której chcesz dać dostęp do witryny.
7. Kliknij **Dodaj to hasło**.

### Usuwanie hasła witryny

1. Otwórz [[Paleta poleceń|paletę poleceń]] i uruchom **Publikowanie: Opublikuj zmiany...**.
2. W oknie dialogowym **Opublikuj zmiany** kliknij **Zmień ustawienia witryny** ![[lucide-cog.svg#icon]].
3. W sekcji **Inne ustawienia witryny**, obok **Hasła**, kliknij **Zarządzaj**.
5. Kliknij ikonę krzyżyka obok hasła, które chcesz usunąć.

## Gromadzenie danych
### Dane odwiedzających

Domyślnie Obsidian Publish **nie** gromadzi danych odwiedzających, nie przechowuje ciasteczek ani nie przetwarza danych osobowych. Możesz jednak wdrożyć analitykę lub rejestrować inne dane użytkowników, [[Dostosuj swoją witrynę|dostosowując swoją witrynę]].

Jako właściciel witryny jesteś odpowiedzialny za przestrzeganie RODO i przepisów dotyczących prywatności w swoim regionie. Obejmuje to utworzenie własnego banera z powiadomieniem, który można zaimplementować za pomocą publish.js, oraz dodanie strony z polityką prywatności do swojej witryny.

## Dostęp

Obsidian korzysta z usług [Cloudflare](https://www.cloudflare.com) do hostowania witryn Publish. Serwery znajdują się w San Francisco w Kalifornii.

### Zarządzanie dostępem do Obsidian Publish w twojej sieci

Aby regulować dostęp do Obsidian Publish w swojej sieci, musisz zarządzać następującymi domenami:

- Frontend: `publish.obsidian.md`
- Backend: `publish-main.obsidian.md`

Ponadto usługi backendowe wykorzystują następujące subdomeny: `publish-xx.obsidian.md`, gdzie `xx` to liczba z zakresu od `1` do `100`.

> [!tip] Jeśli twój system zapory sieciowej to obsługuje, zalecamy dodanie `publish-*.obsidian.md` do białej listy, aby uwzględnić ciągłe rozszerzanie subdomen.
