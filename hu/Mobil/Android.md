---
permalink: android
aliases:
  - Obsidian Androidra
---
Az Android Obsidian mobilalkalmazás hatékony jegyzetelési képességeket kínál Android eszközödön. Letöltheted a [Google Play](https://play.google.com/store/apps/details?id=md.obsidian) áruházból vagy [APK fájlként](https://obsidian.md/download).
Android 6.0 és újabb verziókat támogat.

Ez az oldal az Android-specifikus funkciókat ismerteti, beleértve a widgeteket, a Gyorsbeállítások csempéket és a parancsikonokat.

## Szinkronizálás

A jegyzetek Obsidiannal való szinkronizálásához Androidon lásd: [[Jegyzetek szinkronizálása eszközök között]].

## Széf helye

Amikor elindítod az Obsidiant Androidon, a rendszer megkérdezi, hol szeretnéd tárolni a széf adatait. Választhatsz az **eszköztárhely** (ajánlott) vagy az **alkalmazástárhely** között.

### Eszköztárhely

Az **eszköztárhely** lehetőség esetén az adataid az eszközöd megosztott tárhelyén tárolódnak. Ez lehetővé teszi, hogy az Obsidian széfedet más alkalmazások és szolgáltatások is elérhessék, például külső féltől származó [[Jegyzetek szinkronizálása eszközök között|szinkronizációs]] eszközök.

Ez az ajánlott lehetőség, mivel jobb kompatibilitást kínál a szinkronizációs eszközökkel, és biztosítja, hogy az adataid az alkalmazás eltávolítása után is megmaradjanak. Ehhez a lehetőséghez azonban további engedélyek szükségesek az eszköz fájljainak eléréséhez.

Az Android korlátai miatt az Obsidian „Minden fájl" hozzáférést kér a megbízható működéshez. A Google ezt ajánlja az Obsidianhoz hasonló alkalmazásoknak, amelyek „dokumentumkezelő alkalmazásoknak" minősülnek. [További információk](https://developer.android.com/training/data-storage/manage-all-files).

Az alkalmazás ezt az engedélyt kizárólag arra használja, hogy segítsen elérni az adataidat az eszközödön. Az adataid számunkra soha nem hozzáférhetők. Ha többet szeretnél megtudni arról, hogyan védjük az adataidat és biztosítjuk a magánéletedet, látogasd meg [Biztonság oldalunkat](https://obsidian.md/security).

### Alkalmazástárhely

Az **alkalmazástárhely** lehetőség esetén az adataid az Obsidian privát alkalmazástárhelyén tárolódnak. Ez az adataidat elkülöníti más alkalmazásoktól a nagyobb adatvédelem érdekében.

Ez jó választás, ha nem használsz külső szinkronizációs eszközöket, és szorosabb alkalmazásszintű elkülönítést szeretnél a jegyzeteid számára.

Ezzel a lehetőséggel használhatod az [[Bevezetés az Obsidian Sync használatába|Obsidian Sync]]-et és a [[Közösségi bővítmények]]en keresztül elérhető külső szinkronizációs bővítményeket, de nem használhatsz olyan eszközöket, mint a Syncthing, amelyek megosztott tárhelyre támaszkodnak.

> [!warning] Az Obsidian eltávolítása törli a helyi jegyzeteidet, ha alkalmazástárhelyet használsz
> Ha az **Alkalmazástárhely** lehetőséget használod, a helyi széf adatai törlődnek az alkalmazás eltávolításakor. A más eszközökön lévő Obsidian széf adatai nem törlődnek.

## Widgetek

Az Android Obsidian számos widget-lehetőséget kínál a széfek és jegyzetek gyors eléréséhez a kezdőképernyőről. Az elérhető widgetek:

- **Jegyzet megtekintése** — Egy jegyzet és tartalma megjelenítése a kezdőképernyőn. A widget megjeleníti a gyakori Markdown formázást, elrejti a metaadatokat, és maximum 500 sort mutat. Érintsd meg a widgetet a kiválasztott jegyzet megnyitásához.
- **Új jegyzet** — Új jegyzet létrehozása egy széfben.
- **Napi jegyzet** — A mai napi jegyzet megnyitása.
- **Keresés** — Keresés megnyitása egy széfben.
- **Obsidian megnyitása** — Az Obsidian alkalmazás indítása.

### Widget hozzáadása

1. Érintsd meg hosszan a kezdőképernyő egy üres területét.
2. Válaszd a **Widgetek** lehetőséget.
3. Keresd meg az Obsidiant, majd válaszd ki a hozzáadni kívánt widgetet.

> [!note] Megjegyzés
> Az Obsidian widgetek átméretezhetők, alapértelmezett méretük 2x1. Widget átméretezéséhez érintsd meg hosszan, majd húzd az átméretező fogantyúkat.

Több azonos típusú widgetet is hozzáadhatsz különböző jegyzetek megnyitásához vagy különböző keresések futtatásához.

### Widgetek testreszabása

Egy widget konfigurálásához érintsd meg hosszan a kezdőképernyőn, majd válaszd a **Szerkesztés** vagy **Konfigurálás** lehetőséget.

> [!note] Megjegyzés
> Széf kiválasztásakor válassz egyet a listából, vagy válaszd a **Jelenleg megnyitott széf** lehetőséget, hogy azt a széfet használja, amelyik épp nyitva van a widget használatakor.
>
> A **Jelenleg megnyitott széf** lehetőség az Új jegyzet, Napi jegyzet és Keresés widgetekhez érhető el.
>
> ![[android-currently-open-vault-selection.png|400]]

**Jegyzet megtekintése** widget konfigurációs lehetőségei:

![[android-view-note-configuration.png|400]]

**Új jegyzet** widget konfigurációs lehetőségei:

![[android-new-note-configuration.png|400]]

**Napi jegyzet** widget konfigurációs lehetőségei:

![[android-daily-note-configuration.png|400]]

**Keresés** widget konfigurációs lehetőségei:

![[android-search-configuration.png|400]]

> [!note] Frissítés korábbi verzióról
> A korábbi verzióban létrehozott widgetek a **Koppints az Obsidian megnyitásához a frissítéshez** üzenetet jeleníthetik meg. Nyisd meg az Obsidiant a frissítés befejezéséhez.

## Gyorsbeállítások csempék

Android 7.0 vagy újabb szükséges.

Adj hozzá Obsidian Gyorsbeállítások csempét az alkalmazás gyors eléréséhez az értesítési sávból.

- **Jegyzet megnyitása** — Egy adott jegyzet megnyitása.
- **Új jegyzet** — Új jegyzet létrehozása.
- **Napi jegyzet** — A mai napi jegyzet megnyitása.
- **Keresés** — Keresés megnyitása.
- **Obsidian megnyitása** — Az Obsidian alkalmazás indítása.

> [!note] Megjegyzés
> Azonos típusú Gyorsbeállítások csempéből csak egyet adhatsz hozzá.

A csempék ugyanazokat a beállításokat használják, mint a megfelelő widgetek. A **Jegyzet megnyitása** csempe tartalmazza a **Széf**, **Jegyzet** és **Megnyitás itt** beállításokat, de nem tartalmazza a Jegyzet megtekintése megjelenítési lehetőségeit.

### Csempe hozzáadása

1. Nyisd meg az értesítési sávot, általában az állapotsorról lefelé húzással. Előfordulhat, hogy még egyszer le kell húznod a további lehetőségek megtekintéséhez.
2. Válaszd a **Szerkesztés** lehetőséget a Gyorsbeállítások csempéknél.
3. Keresd meg az Obsidian csempét, majd húzd a kívánt helyre.
4. Egy csempe konfigurálásához érintsd meg hosszan.

Az Új jegyzet, Napi jegyzet és Keresés csempék a hozzáadásuk után azonnal működnek. Az érintésükkor a műveletüket hajtják végre a konfigurációs képernyő megnyitása helyett, a jelenleg megnyitott széfet használva, hacsak nem választottál konkrét széfet. Egy csempe eltávolítása törli annak beállításait.

![[android-tiles.png|400]]

## Alkalmazás-parancsikonok

Android 7.1 vagy újabb szükséges.

Az Obsidian alkalmazás-parancsikonokat biztosít, amelyek többféleképpen elérhetők:

- Az Obsidian alkalmazásikon hosszú megérintésével.
- Egy parancsikon kezdőképernyőre húzásával.
- Az Obsidian keresésével az indítóban.

Elérhető parancsikonok:

- **Új jegyzet** — Új jegyzet létrehozása a széfben.
- **Széfek kezelése** — A széfválasztó megnyitása a széfek közötti váltáshoz.
- **Ma** — A mai napi jegyzet megnyitása. (A Napi jegyzetek alap bővítmény szükséges)
- **Új egyedi jegyzet** — Új egyedi jegyzet létrehozása. (Az Egyedi jegyzet készítő alap bővítmény szükséges)

![[android-app-shortcuts.png|400]]

> [!note] Megjegyzés
> Az Obsidian 1.11 parancsikonjai nem konfigurálhatók, és a későbbi verziókban átdolgozásra kerülnek, hogy dinamikusabb, a jegyzeteidre szabott lehetőségeket kínáljanak.
