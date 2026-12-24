---
permalink: plugins/quick-switcher
description: 'A Gyorsváltó egy alapbővítmény, amely lehetővé teszi a jegyzetek keresését és megnyitását kizárólag a billentyűzet használatával.'
---
A [[Alap bővítmények|Gyors váltó]] egy [[Alap bővítmények|alap bővítmény]], amellyel csak a billentyűzet használatával kereshet és nyithat meg jegyzeteket.

## A Gyors váltó megnyitása

A Gyors váltó többféleképpen nyitható meg, ha engedélyezve van:
- Nyomja meg a `Ctrl+O` (vagy macOS-en a `Cmd+O`) billentyűkombinációt a Gyors váltó megnyitásához;
- Asztali gépen válassza a **Fájl** → **Gyors megnyitás...** menüpontot az alkalmazás menüjében;
- Telefonon, ha nem szerkeszt jegyzetet, koppintson a ![[lucide-search.svg#icon]] ikonra a [[Navigáció#Navigációs sáv|navigációs sávon]].

## Jegyzet megnyitása a Gyors váltóval

1. [[#A Gyors váltó megnyitása|Nyissa meg a Gyors váltót]].
2. Gépeljen a jegyzet név vagy alternatív név szerinti kereséséhez.
3. Navigáljon a jegyzethez a nyílbillentyűkkel.
4. Nyomja meg az `Enter` billentyűt a kiválasztott jegyzet megnyitásához.

> [!info] Fuzzy illesztés
> A fájljavaslatok sorrendben illesztik a betűket, még akkor is, ha néhányat kihagy. Például a `nj` illeszkedhet a `Napi jegyzetek` kifejezésre.

Ha a szöveg nem egyezik egyetlen jegyzettel sem, nyomja meg az `Enter` billentyűt egy ilyen nevű jegyzet létrehozásához. Még ha a szöveg egy vagy több hasonló jegyzettel egyezik is, továbbra is létrehozhat egy pontosan ilyen nevű jegyzetet a `Shift+Enter` megnyomásával.

A kiválasztott jegyzetet új lapon nyithatja meg a `Ctrl+Enter` (vagy macOS-en a `Cmd+Enter`) megnyomásával.

> [!tip] Váltás két jegyzet között
> Ha a keresési kifejezés üres, a Gyors váltó a legutóbbi jegyzeteket jeleníti meg. Váltson két jegyzet között a Gyors váltó megnyitásával, a `Le` nyíl megnyomásával, majd az `Enter` megnyomásával.


> [!info] Kizárt fájlok
> A [[Beállítások#Kizárt fájlok|Kizárt fájlok]] mintáinak megfelelő fájlok hátrasorolódnak a Gyors váltó találataiban.

## Fájl menüjének keresése

Műveleteket végezhet egy fájlon, például átnevezést vagy áthelyezést, anélkül, hogy először megnyitná.

1. [[#A Gyors váltó megnyitása|Nyissa meg a Gyors váltót]] és keresse meg a fájlt.
2. Nyomja meg a `Jobbra` nyílbillentyűt a fájl menüjében való kereséshez. iPhone-on a [[Mobilalkalmazás#Native interface|natív felülettel]] húzza balra a fájlt.
3. Gépeljen egy művelet kereséséhez, majd válassza ki vagy nyomja meg az `Enter` billentyűt.

Az aktív fájl menüjében való kereséshez futtassa a **Gyors váltó: Keresés az aktuális fájl menüjében** parancsot a [[Parancspaletta|parancspalettából]].
