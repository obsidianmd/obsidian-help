---
permalink: bases/views/map
---
Mapa to typ [[Widoki|widoku]], którego możesz używać w [[Wprowadzenie do baz danych|bazach danych]]. Wymaga zainstalowania [wtyczki Maps](obsidian://show-plugin?id=maps).

Wybierz ![[lucide-map.svg#icon]]  **Mapa** z menu widoku, aby wyświetlić pliki jako interaktywną mapę ze znacznikami dla każdego pliku oraz podglądem wyświetlającym atrybuty danego pliku.

![[bases-map-places.png#interface]]

## Instalacja wtyczki Maps

Widoki mapy wymagają Obsidian 1.10. [Wtyczka Maps](obsidian://show-plugin?id=maps) to oficjalna [[Wtyczki społeczności|wtyczka społeczności]], którą możesz pobrać osobno.

1. Postępuj zgodnie z instrukcjami w [[Wtyczki społeczności#Instalowanie wtyczki społeczności|Instalowanie wtyczki społeczności]]
2. Pobierz i włącz [Maps](obsidian://show-plugin?id=maps) z listy

## Przykład

Na początek spróbuj utworzyć notatkę o nazwie **Wieża Eiffla** i skopiuj do niej następujące atrybuty:

```yaml
---
coordinates:
  - "48.85837"
  - "2.294481"
icon: "landmark"
color: "red"
tags:
  - places
---
```

Oto co oznacza powyższy kod:

| Atrybut       | Wartość                  |                                                                                                                                                                        |
| ------------- | ------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `coordinates` | `48.85837`<br>`2.294481` | Współrzędne są przechowywane jako `szerokość, długość geograficzna`. Możesz uzyskać współrzędne klikając prawym przyciskiem myszy lokalizację na mapie i wybierając **Kopiuj współrzędne**. |
| `icon`        | `landmark`               | Nazwa ikony z [biblioteki Lucide](https://lucide.dev/).                                                                                                                |
| `color`       | `red`                    | Prawidłowa wartość CSS: hex, RGB, nazwa koloru itp.                                                                                                                    |
| `tags`        | `places`                 | Tag, którego użyjemy do znajdowania znaczników mapy w naszej bazie.                                                                                                    |
Teraz utwórz widok mapy z filtrem dla tagu `places` i ustaw współrzędne znaczników, ikonę oraz kolor, korzystając z atrybutów wymienionych powyżej.

Możesz również otworzyć te [przykładowe pliki](https://github.com/obsidianmd/obsidian-maps/tree/master/examples) w Obsidian, aby zobaczyć działające widoki mapy ze znacznikami, ikonami i kolorami już skonfigurowanymi.

## Ustawienia

Ustawienia widoku mapy można skonfigurować w [[Widoki#Ustawienia widoku|Ustawieniach widoku]].

- Wysokość osadzenia
- Współrzędne środka
- Ograniczenia powiększenia
- Współrzędne, kolor i ikona znaczników
- Tło

### Znaczniki

#### Współrzędne

Aby wyświetlić pinezki na mapie, przejdź do [[Widoki#Ustawienia widoku|ustawień widoku]] i wybierz atrybut **współrzędne znacznika**. Atrybut musi zawierać współrzędne szerokości i długości geograficznej. Akceptowane są następujące formaty:

```yaml
# Właściwość tekstowa
coordinates: "lat, lng"

# Właściwość listowa
coordinates:
  - "lat"
  - "lng"
```

Jeśli przechowujesz współrzędne jako oddzielne atrybuty `latitude` i `longitude`, możesz je połączyć za pomocą atrybutu [[Składnia baz danych#Formuły|formuły]], definiując go jako tablicę współrzędnych przy użyciu następującej formuły: `[latitude, longitude]`.

#### Ikony

Dodaj ikony do znaczników, definiując atrybut **ikony znaczników**. Na przykład możesz dodać do swoich notatek atrybut o nazwie `icon` i nadać mu wartości takie jak `landmark` lub `utensils` z wbudowanej [biblioteki Lucide](https://lucide.dev/icons/) Obsidian.

##### Użyj formuły do definiowania ikon

Załóżmy, że chcesz, aby wszystkie restauracje miały tę samą ikonę na mapie:

1. Utwórz notatkę o nazwie **Restauracje** i dodaj atrybut o nazwie `icon` z wartością `utensils`.
2. Nadaj notatkom restauracji atrybut o nazwie `type`, który zawiera łącze do notatki `[[Restauracje]]`.
3. Dodaj atrybut formuły o nazwie `Type icon` do swojej bazy z następującym kodem:
	```js
	list(type)[0].asFile().properties.icon
	```
4. Wybierz `Type icon` jako ikonę znacznika w ustawieniach widoku.

Voilà! Teraz twoja mapa będzie wyświetlać ikony z *typu* miejsca, a nie z samego miejsca.

#### Kolory

Ustaw kolor znaczników. Akceptuje wartości jako RGB `rgb(0,0,0)`, HEX `#000` lub zmienne CSS takie jak `var(--color-blue)`. Podobnie jak w powyższym przykładzie z ikonami, możesz użyć atrybutu formuły do dynamicznego definiowania kolorów.

### Tło

#### Kafelki mapy

Kafelki mapy to standardowy sposób wyświetlania map cyfrowych. Istnieje kilka usług, których możesz użyć do dostosowania map z unikalnymi stylami, kolorami i czcionkami. Maps obsługuje zarówno kafelki rastrowe, jak i wektorowe, i akceptuje większość adresów URL kafelków, w tym adresy URL TileJSON.

[OpenFreeMap](https://openfreemap.org/) oferuje kilka stylów, których możesz używać za darmo. Spróbuj użyć jednego z poniższych adresów URL w ustawieniu **Kafelki mapy**:

| Nazwa    | URL                                              |
| -------- | ------------------------------------------------ |
| Dark     | `https://tiles.openfreemap.org/styles/dark`      |
| Positron | `https://tiles.openfreemap.org/styles/positron`  |
| Liberty  | ``https://tiles.openfreemap.org/styles/liberty`` |
#### Przydatne łącza

- [Maputnik](https://maputnik.github.io/) do dostosowywania kafelków mapy.
- [Protomaps](https://protomaps.com/) do samodzielnego hostowania kafelków mapy.
- Inne usługi hostowane z darmowymi planami to [MapTiler](https://www.maptiler.com/) i [Mapbox](https://www.mapbox.com/).


## Wskazówki

Możesz dodawać łącza do popularnych usług mapowych za pomocą [[Formuły|formuł]]. Na przykład twoja pinezka może wyświetlać łącze do Google Maps przy użyciu następującej formuły:

```js
link("https://www.google.com/maps/search/" + file.name.replace(" ","+"),"Google Maps")
```

## Rozwiązywanie problemów

Jeśli mapa jest pusta po pierwszym wczytaniu wtyczki Maps, spróbuj [[Aktualizuj Obsidian|zaktualizować wersję instalatora Obsidian]].

[Wtyczka Maps](https://github.com/obsidianmd/obsidian-maps) jest otwartym oprogramowaniem (open-source). Możesz pomóc, zgłaszając błędy, propozycje funkcji i pull requesty.
