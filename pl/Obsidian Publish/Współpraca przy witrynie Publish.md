---
permalink: publish/collaborate
publish: true
mobile: true
description: 'Dowiedz się, jak współpracować z innymi użytkownikami Obsidian przy swojej witrynie Obsidian Publish.'
---
Dowiedz się, jak współpracować przy swojej witrynie [[Wprowadzenie do Obsidian Publish|Obsidian Publish]] z innymi użytkownikami Obsidian. Gdy dodasz znajomych i kolegów jako współpracowników, będą mogli publikować zmiany w twojej witrynie.

Tylko właściciel witryny potrzebuje aktywnej subskrypcji Obsidian Publish. Współpracownicy potrzebują jedynie [konta Obsidian](https://obsidian.md/account).

> [!warning] Przed opublikowaniem zmian w współdzielonej witrynie upewnij się, że [[#Synchronizacja zmian między współpracownikami|zsynchronizujesz zmiany między współpracownikami]]. W przeciwnym razie ryzykujesz nadpisanie zmian innych współpracowników.

## Dodawanie współpracownika do witryny

1. Otwórz [[Paleta poleceń|paletę poleceń]] i uruchom **Publikowanie: Opublikuj zmiany...**.
2. W oknie dialogowym **Opublikuj zmiany** kliknij **Zmień ustawienia witryny** ![[lucide-cog.svg#icon]].
3. Obok **Współpraca przy witrynie** wybierz **Zarządzaj**.
4. W polu **Zaproś użytkownika** wpisz adres e-mail współpracownika.
5. Wybierz **Dodaj**.

## Usuwanie współpracownika z witryny

1. Otwórz [[Paleta poleceń|paletę poleceń]] i uruchom **Publikowanie: Opublikuj zmiany...**.
2. W oknie dialogowym **Opublikuj zmiany** kliknij **Zmień ustawienia witryny** ![[lucide-cog.svg#icon]].
3. Obok **Współpraca przy witrynie** wybierz **Zarządzaj**.
4. Obok współpracownika, którego chcesz usunąć, wybierz **Usuń użytkownika** ![[lucide-x.svg#icon]].

## Synchronizacja zmian między współpracownikami

Obsidian Publish nie synchronizuje opublikowanych zmian między lokalnymi sejfami automatycznie. Zamiast tego współpracownicy muszą ręcznie synchronizować zmiany od innych współpracowników.

Aby zaktualizować lokalną notatkę zmianami z opublikowanej witryny:

1. Otwórz [[Paleta poleceń|paletę poleceń]] i uruchom **Publikowanie: Opublikuj zmiany...**.
2. Kliknij prawym przyciskiem myszy lub przytrzymaj zmianę, którą chcesz zsynchronizować, a następnie wybierz **Użyj opublikowanej wersji**. **Spowoduje to nadpisanie notatki w twoim lokalnym sejfie.**

> [!tip] Zalecamy korzystanie z innego narzędzia do synchronizacji zmian między sejfami, takiego jak [[Wprowadzenie do Obsidian Sync|Obsidian Sync]] lub [git](https://git-scm.com/).

## Uprawnienia

Poniższa tabela przedstawia dostępne uprawnienia do witryny dla właścicieli i współpracowników:

| Akcja                                        | Współpracownik | Właściciel |
|----------------------------------------------|:--------------:|:----------:|
| Publikowanie nowych stron                    | ✓              | ✓          |
| Publikowanie zmian na opublikowanych stronach | ✓              | ✓          |
| Cofanie publikacji stron                     | ✓              | ✓          |
| Konfigurowanie opcji witryny                  |                | ✓          |
| Zarządzanie uprawnieniami                    |                | ✓          |
