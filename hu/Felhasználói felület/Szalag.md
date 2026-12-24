---
permalink: ribbon
publish: true
mobile: true
description: 'Ismerd meg, hogyan használhatod a szalagot, az Obsidian gyakori parancsainak helyét, és hogyan szabhatod testre asztali és mobil eszközökön.'
---
A szalag az Obsidianon belüli gyakori parancsok tereként működik.

Asztali gépen a [[Oldalsáv#Rejtett oldalsávok megnyitása|bal oldali oldalsávban]] található, és akkor is látható marad, amikor a bal oldali oldalsáv be van zárva. Az új széfek alapértelmezés szerint elrejtik a szalagot az asztalon. A bekapcsoláshoz lásd a [[#A szalag megjelenítése]] részt.

Táblagépeken a bal oldalon található, akárcsak az asztalon, ha a **Szalag megjelenítése** be van kapcsolva. A telefonokon alapértelmezés szerint nincs szalag. A műveleteket a [[Parancspaletta|parancspalettából]] futtathatod, vagy hozzáadhatod őket a [[Navigáció#Navigációs sáv|navigációs sávhoz]].

## Műveletek

Minden művelet egy ikonnal van ábrázolva a szalagon. Az ikonokra rámutatva megjelenik egy elemleírás, kiválasztásuk pedig aktiválja a hozzájuk tartozó műveletet. Mobilon koppintással aktiválhatod őket.

Ha a szalag rejtve van, a legtöbb műveletét a [[Parancspaletta|parancspalettából]] futtathatod. A széfváltó, a súgó és a [[Beállítások]] a [[Széfek kezelése|Széfprofil]] alatt találhatók a bal oldali oldalsáv alján.

## A szalag testreszabása

A testreszabott szalagelrendezés megőrződik a munkamenetek között. Szinkronizálódik más eszközökkel és a mobilalkalmazással, amikor az alkalmazásbeállítások (a `workspace.json` és `workspace-mobile.json` fájlokban) szinkronizálva vannak.

### Asztali

Az asztali verzióban a szalagot a következőképpen szabhatod testre:

- A szalagműveletek sorrendjét az ikonok fogd és vidd módszerrel átrendezhetők.
- Egyes műveletek elrejtéséhez kattints jobb gombbal a szalag egy üres területére, és töröld a jelölést az elrejteni kívánt műveleteknél.

#### A szalag elrejtése

A szalagot az alábbi módokon rejtheted el:

- Kattints jobb gombbal a szalagra, és válaszd a **Szalag elrejtése** lehetőséget.
- Az alkalmazás menüjében válaszd a **Megtekintés** → **Szalag** lehetőséget.
- Nyisd meg a **[[Beállítások]]** → **Felület** menüt, és kapcsold ki a **Szalag megjelenítése** opciót.

#### A szalag megjelenítése

A szalag megjelenítéséhez az ablak bal oldalán használd az alábbi módok egyikét:

- Az alkalmazás menüjében válaszd a **Megtekintés** → **Szalag** lehetőséget.
- Kattints jobb gombbal a bal oldali oldalsáv váltógombjára ![[obsidian-icon-side-bar-left.svg#icon]], és válaszd a **Szalag** lehetőséget.
- Nyisd meg a **[[Beállítások]]** → **Felület** menüt, és kapcsold be a **Szalag megjelenítése** opciót.

> [!tip] Egyéni CSS
> Ha közösségi témát vagy egyéni CSS-t használsz, győződj meg arról, hogy az nem rejti el a szalagot egyéni stílusszabályokkal.

### Mobil

> [!note] Natív felület
> Telefonokon ezek a beállítások csak akkor jelennek meg, ha a [[Mobilalkalmazás#Natív felület|natív felület]] ki van kapcsolva. A szalagmenü megnyitásához válaszd a **Menü megnyitása** ![[lucide-menu.svg#icon]] lehetőséget a navigációs sáv végén.

Az Obsidian mobil verziójában gyors hozzáférésű műveleteket végezhetsz, átrendezheted az elemeket és testreszabhatod a szalagmenüt. Ezekhez a testreszabásokhoz kövesd az alábbi lépéseket:

1. Nyisd meg az Obsidian **[[Beállítások]]** ![[lucide-cog.svg#icon]] menüjét.
2. Válaszd a **Felület** szekciót.
3. Válaszd a **Szalagmenü konfigurációja** lehetőséget.

#### Gyors hozzáférés

Alapértelmezés szerint a gyors hozzáférés opció *rövid nyomásra* a „Szalagmenü megnyitása" műveletre van beállítva. Ha másik opciót választasz gyors hozzáférésként:

- A kiválasztott opció *rövid nyomásra* aktiválódik.
- A szalagmenü hozzáférése *hosszú nyomásra* változik.

> [!info] A gyors hozzáférés opciói az Obsidian beállításaitól és az engedélyezett alap bővítményektől függenek.

#### Átrendezés és láthatóság

A szalagmenü elemeinek sorrendjének módosításához nyomd meg és tartsd lenyomva a **fogd és vidd** ![[lucide-menu.svg#icon]] gombot, majd mozgasd a kijelölt elemet felfelé vagy lefelé.

A szalagmenü elemeit a piros **eltávolítás** ![[lucide-minus-circle.svg#icon]] vagy zöld **hozzáadás** ![[lucide-plus-circle.svg#icon]] gombokkal jelenítheted meg vagy rejtheted el.

 ![[ribbon-rearrange-visibility.jpeg#interface]]
