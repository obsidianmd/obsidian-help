---
permalink: settings
publish: true
mobile: true
description: 'Ismerd meg, hogyan szabhatod testre az Obsidiant a Beállítások felületen keresztül.'
---
A Beállítások lehetővé teszik az Obsidian élményének testreszabását. Konfigurálhatja az általános opciókat, a szerkesztő beállításait, a megjelenést, a gyorsbillentyűket, valamint kezelheti az alap és közösségi bővítményeket.

## Beállítások megnyitása

### Asztali verzió

Az [[Oldalsáv#Rejtett oldalsávok megnyitása|oldalsávban]] válassza a **[[Beállítások]]** ![[lucide-cog.svg#icon]] lehetőséget. A Beállításokat a [[Parancspaletta]] segítségével is megnyithatja.

### Mobil

Az oldalsávban válassza a **[[Beállítások]]** ![[lucide-cog.svg#icon]] lehetőséget. A Beállítások egy panelen nyílnak meg az alkalmazás felett.

## A beállítások felépítése

A beállítások az alábbi kategóriákba vannak rendezve:

- **Beállítások** — Az alkalmazás alapbeállításai, beleértve az [[#Általános]], [[#Szerkesztő]], [[#Fájlok és hivatkozások]], [[#Megjelenés]], [[#Felület]] és [[#Gyorsbillentyűk]] részeket.
- **[[Alap bővítmények]]** — Az Obsidianhoz mellékelt beépített bővítmények.
- **[[Közösségi bővítmények]]** — A közösség kínálatából telepített, harmadik féltől származó bővítmények.

## Általános

Az Általános oldal tartalmazza a verzióinformációkat, a frissítési beállításokat, a nyelvi beállításokat és a fiókkezelést.

### Verzió és frissítések

Az oldal tetején tekintheti meg az aktuális Obsidian verziót és a telepítő verzióját. Válassza a **Frissítések ellenőrzése** lehetőséget az új verziók kézi ellenőrzéséhez, vagy válassza a **[Változásnapló megtekintése](<https://obsidian.md/changelog/>)** lehetőséget a kiadási jegyzetek megtekintéséhez.

**Automatikus frissítések**

Ha engedélyezve van, az Obsidian automatikusan ellenőrzi az új verziókat, és értesíti, amikor frissítés érhető el.

**Korai hozzáférésű verziók telepítése**

Automatikus frissítés a legújabb [[Korai hozzáférésű verziók|korai hozzáférésű verziókra]]. Ezek a verziók új funkciókat tartalmaznak, de kevésbé lehetnek stabilak.

> [!info]+ Catalyst licenc szükséges
> Ez a beállítás csak [[Catalyst licenc|Catalyst licenccel]] rendelkező felhasználók számára érhető el.

### Nyelv

Válassza ki a kívánt nyelvet az Obsidian felületéhez. Válassza az **[[Fordítások|Ismerje meg, hogyan adhat hozzá új nyelvet az Obsidianhoz]]** lehetőséget, ha szeretne fordítással hozzájárulni.

### Súgó

Válassza a **[[Kezdőlap|Megnyitás]]** lehetőséget a súgó erőforrások eléréséhez, beleértve a dokumentációt, a közösségi fórumokat és a hibaelhárítási útmutatókat.

### Fiók

Kezelje Obsidian fiókját és licenceit.

**Saját fiók**

Tekintse meg a fiókadatait, beleértve a felhasználónevet és az e-mail-címet. Válassza a **[Kezelés](https://obsidian.md/account)** lehetőséget a fiókbeállítások eléréséhez, vagy válassza a **Kilépés** lehetőséget a kijelentkezéshez az alkalmazásból.

**Catalyst licenc**

Tekintse meg Catalyst-licencének állapotát. Ha rendelkezik aktív [[Catalyst licenc|Catalyst-licenccel]], itt jelenik meg a licenc szintje.

**Kereskedelmi licenc**

Ha támogatja az [Obsidian munkára való használatát](<https://obsidian.md/blog/free-for-work/>), válassza az **Aktiválás** lehetőséget a kereskedelmi licenckulcs megadásához, vagy válassza a **[Vásárlás](https://obsidian.md/account/commercial)** lehetőséget a licenc megvásárlásához. Válassza a **[[Kereskedelmi licenc|További információk]]** lehetőséget a kereskedelmi licencekről szóló tájékoztatáshoz.

### Formátumok

Válassza ki, hogyan jelenjenek meg a dátumok és az időpontok az alkalmazásban, például a dátum típusú [[Tulajdonságok|tulajdonságokban]].

- **Dátumformátum** — A dátumok megjelenítési formátuma. Alapértelmezés szerint a rendszer területi beállításait követi.
- **A hét első napja** — A naptárakban ezen a napon kezdődik a hét. Csak asztali verzióban érhető el, mert a mobilalkalmazás a rendszer dátumválasztóját használja.
- **24 órás időformátum** — Az időpontokat `2:00 PM` helyett `14:00` formában jeleníti meg.
- **Számjegyek** — A napi jegyzetek nevében, a sablonokban és más formázott dátumokban használt számjegyek. Ez a beállítás akkor jelenik meg, ha a választott nyelv saját számjegyeket használ, például az arab vagy a bengáli.

### Speciális

#### Jelezze, ha az indítás az általánosnál több időt vesz igénybe

Ha engedélyezve van, az Obsidian értesítést jelenít meg, ha az indítás szokatlanul lassú. Az értesítés diagnosztikai információkat tartalmaz arról, mi okozza a késleltetést. Válassza az időzítő ikont ![[lucide-timer.svg#icon]] a beállítás mellett az [[Súgó és támogatás#Indítási idő ellenőrzése|indítási idő ellenőrzéséhez]].

#### Hardveres gyorsítás

Engedélyezi a hardveres gyorsítást, amely a GPU-t használja az Obsidian simábbá tételéhez. Ha kikapcsolja, az alkalmazás teljesítménye jelentősen romolhat, de néhány ritka problémát megoldhat.

## Szerkesztő

A Szerkesztő oldal a jegyzetek megtekintésének és szerkesztésének beállításait tartalmazza.

### Az új lapot mindig előtérbe helyezi

Amikor új lapot nyit meg egy linkkel, azonnal előtérbe helyezi azt.

### Új lapok alapértelmezett nézete

Az alapértelmezett nézet, amelyben egy új Markdown fájl lapja megnyílik. A lehetőségek:

- **Olvasás** — A jegyzetet a Markdown szintaxis megjelenítése nélkül mutatja. Lásd az [[Nézetek és szerkesztési mód#Olvasási nézet|olvasási nézetet]].
- **Szerkesztés** — Gépelés közben megjeleníti a Markdown-formázást. Lásd az [[Nézetek és szerkesztési mód#Élő előnézet|élő előnézetet]].
- **Forrás** — A teljes Markdown szintaxist megjeleníti. Lásd a [[Nézetek és szerkesztési mód#Forrás mód|forrás módot]].

### Megjeleníti a szerkesztési módot az állapotsorban

Megjeleníti a szerkesztési mód váltóját az [[Állapotsor|állapotsorban]].

### Megjelenítés

#### Beágyazott cím

A fájlnevet szerkeszthető címként jeleníti meg a fájl tartalmával egyvonalban. A beágyazott cím címsorként működik az Obsidianon belül, de nem ad címsort a jegyzetéhez.

#### Olvasható sorhossz

A maximális sorhossz korlátozása. Így kevesebb tartalom fér el a képernyőn, de a hosszú bekezdések olvashatóbbá válnak.

#### Szigorú sortörés

A Markdown specifikáció figyelmen kívül hagyja az egyszeres [[Alapvető formázási szintaxis#Sortörések|sortöréseket]] az olvasási nézetben. Kapcsolja ki ezt, hogy az egyszeres sortörések láthatóak legyenek.

#### Tulajdonságok a dokumentumban

Válassza ki, hogyan jelenjenek meg a [[Tulajdonságok|tulajdonságok]] a jegyzetek tetején. Válassza a **Forrás** lehetőséget a tulajdonságok nyers YAML formátumban való megjelenítéséhez.

#### Címsor összecsukása

Egy címsor alatti összes tartalom [[Összecsukás|összecsukása]] a mellette lévő összecsukás ikon kiválasztásával.

### Behúzás összecsukása

Egy behúzás részének [[Összecsukás|összecsukása]], például listák esetén, az összecsukás ikon kiválasztásával.

#### Sorszámok

A sorszámok megjelenítése a margóban.

#### Behúzási segédvonalak

Függőleges vonalak megjelenítése a listaelemek közötti kapcsolatok jelzésére.

#### Jobbról-balra (RTL)

A jegyzetek szövegirányának beállítása jobbról-balra (RTL) megjelenítéshez.

#### Zárójelek automatikus párosítása

Zárójelek és idézőjelek automatikus párosítása.

#### Markdown szintaxis automatikus párosítása

Szimbólumok automatikus párosítása félkövér, dőlt, kódszövegek és mások esetén.

#### Okos listák

Automatikusan gondoskodik a behúzásról, és a listaelemek helyes elhelyezéséről.

#### Behúzás tabulátorokkal

Tabulátorok használata behúzáshoz a Tab billentyű lenyomásakor. Kapcsolja ki, ha 4 szóközzel szeretne behúzni.

#### Beillesztett HTML automatikus konvertálása Markdown-ba

A weboldalakról beillesztett vagy behúzott HTML automatikus konvertálása Markdown-ba.

Használja a `Ctrl/Cmd+Shift+V` billentyűkombinációt HTML konvertálás nélküli beillesztéséhez.

### Viselkedés

#### Helyesírás-ellenőrzés

Engedélyezi a helyesírás-ellenőrzést. Válassza a fogaskerék ikont a mentett elemek eltávolításához az egyéni szótárból.

#### Helyesírás-ellenőrzés nyelvei

**Windows és Linux:**

Kiválaszthatja a helyesírás-ellenőrző nyelveit. Válassza a plusz (+) ikont nyelvek hozzáadásához. Egy nyelv eltávolításához válassza az X-et mellette.

**macOS:**

A natív helyesírás-ellenőrző automatikusan felismeri az operációs rendszer által használt nyelvet.

#### A behúzás szélessége

Egy tabulátorkarakter megjelenítéséhez használt szóközök száma.

### Speciális

#### Vim billentyűparancsok

Vim billentyűparancsok használata szerkesztéskor.

## Fájlok és hivatkozások

A Fájlok és hivatkozások oldal a fájlkezelés, a hivatkozások és a széf viselkedésének beállításait tartalmazza.

### Új jegyzetek alapértelmezett helye

Az új jegyzetek létrehozásának helye. A lehetőségek:

- **Széf mappája** — A jegyzetek a széf gyökerében jönnek létre.
- **Ugyanabban a mappában, ahol az aktuális fájl található** — A jegyzetek az aktuálisan aktív jegyzettel azonos mappában jönnek létre.
- **A lent megadott mappában** — A jegyzetek egy Ön által kiválasztott megadott mappában jönnek létre.

Ez a beállítás nem érvényes, ha egy [[Belső hivatkozások|belső hivatkozás]] mappa útvonalat tartalmaz. Például a `[[Projektek/A mozgás három törvénye]]` létrehozása a jegyzetet a széf gyökeréhez képest a `Projektek` mappában hozza létre.

### Alapértelmezett sablon az új jegyzetekhez

Válasszon egy jegyzetet, amelynek tartalma minden új üres jegyzetbe bekerül, például ha az **Új jegyzet** paranccsal, a fájlkezelőből, a Canvas felületéről vagy egy még nem létező jegyzetre mutató hivatkozásból hozza létre. A [[Napi jegyzetek]] és az [[Egyedi jegyzet készítő|egyedi jegyzetek]] saját sablont használnak.

### Új melléklet alapértelmezett helye

Az újonnan hozzáadott [[Csatolmányok|csatolmányok]] elhelyezésének helye. A lehetőségek:

- **Széf mappája** — A csatolmányok a széf gyökerébe kerülnek.
- **A lent megadott mappában** — A csatolmányok egy Ön által kiválasztott megadott mappába kerülnek.
- **Ugyanabban a mappában, ahol az aktuális fájl található** — A csatolmányok az aktuálisan aktív jegyzettel azonos mappába kerülnek.
- **Almappában az aktuális mappa alatt** — A csatolmányok az aktuális jegyzet mappáján belüli almappába kerülnek.

### Hivatkozások

#### Új hivatkozás formátuma

Milyen hivatkozások kerüljenek beillesztésre [[Belső hivatkozások|belső hivatkozások]] automatikus létrehozásakor. A lehetőségek:

- **Lehetőség szerint legrövidebb útvonal** — A hivatkozott fájlhoz vezető legrövidebb egyedi útvonalat használja.
- **Relatív útvonal a fájlhoz** — Az aktuális fájlhoz viszonyított relatív útvonalat használja.
- **Abszolút útvonal a széfben** — A széf gyökerétől számított teljes útvonalat használja.

#### Belső hivatkozások automatikus frissítése

Ha engedélyezve van, az Obsidian automatikusan frissíti a belső hivatkozásokat fájl átnevezésekor. Kapcsolja ki, ha azt szeretné, hogy átnevezés után az Obsidian rákérdezzen a hivatkozások frissítésére.

#### Wikihivatkozások használata

Wikihivatkozások automatikus létrehozása `[[hivatkozásokhoz]]` és `![[képekhez]]` Markdown hivatkozások és képek helyett. Tiltsa le ezt a beállítást Markdown hivatkozások létrehozásához.

#### Minden fájltípus megjelenítése

Bármilyen kiterjesztésű fájl megjelenítése akkor is, ha az Obsidian nem képes natív módon megnyitni. Így hivatkozhat rájuk, és megtekintheti azokat a Fájlkezelőben és a Gyors váltóban.

### Lomtár

#### Fájl törlésének megerősítése

Megerősítést kér fájl törlése előtt.

#### Törölt fájlok

Ez történjen a fájlokkal törlés után. A lehetőségek:

- **Áthelyezés a rendszer lomtárába** — A fájlok az operációs rendszer lomtárába kerülnek.
- **Áthelyezés az Obsidian lomtárába** — A fájlok a széfben lévő `.trash` mappába kerülnek.
- **Végleges törlés** — A fájlok véglegesen törlődnek és nem állíthatók vissza.

### Speciális

#### Kizárt fájlok

A kizárt fájlok nem jelennek meg a [[Keresés]] és a [[Gráf nézet]] felületén, illetve a Nem kapcsolt említések között ([[Visszahivatkozások]] és [[Kimenő kapcsolatok]]), és kevésbé feltűnőek a [[Gyors váltó]] találatai és a hivatkozási javaslatok között. Válassza a **Kezelés** lehetőséget a kizárt fájlok konfigurálásához.

#### Konfigurációs mappa felülbírálása

Az alapértelmezettől eltérő [[Konfigurációs mappa|konfigurációs mappa]] használata. Ponttal kell kezdődnie.

#### URI-visszahívások engedélyezése

Engedélyezi az x-callback-url használatát x-success vagy x-error segítségével az [[Obsidian URI|Obsidian URI-k]] kezelésénél.

#### A széf gyorsítótárának újraépítése

Újraépíti a széf [[Hogyan tárolja az Obsidian az adatokat#Metaadat-gyorsítótár|metaadat-gyorsítótárát]]. A széf méretétől függően az újraépítés pár másodperctől akár pár percig is eltarthat. Válassza az **Újraépítés** lehetőséget a folyamat elindításához.

## Megjelenés

A Megjelenés oldal az Obsidian kinézetének testreszabási beállításait tartalmazza.

### Alap színséma

Válassza ki az Obsidian alapértelmezett színsémáját. A lehetőségek:

- **Igazítás az operációs rendszerhez** — Igazodik az operációs rendszer világos vagy sötét módjához.
- **Világos** — Világos módot használ.
- **Sötét** — Sötét módot használ.

### Hangsúlyszín

Válassza ki az alkalmazásban használt hangsúlyszínt. Válassza a színválasztót vagy a visszaállítás ikont a testreszabáshoz.

### Témák

Kezelheti a telepített [[Témák|témákat]] és böngészheti a közösségi témákat. Válassza a **Kezelés** lehetőséget a témák megtekintéséhez és telepítéséhez. A legördülő menü az aktuálisan aktív témát mutatja. A mappa ikon ![[lucide-folder-open.svg#icon]] megnyitja a témák mappáját a [[Konfigurációs mappa|konfigurációs mappában]].

### Aktuális közösségi témák

Megjeleníti a telepített közösségi témák számát.

### Betűtípus

#### Felület betűtípusa

Beállítja az alap betűtípust az Obsidian minden területére. Válassza a **Kezelés** lehetőséget egyéni betűtípus kiválasztásához vagy betűtípus név megadásához.

#### Szöveg betűtípusa

Beállítja a szerkesztési és olvasási nézet betűtípusát. Válassza a **Kezelés** lehetőséget egyéni betűtípus kiválasztásához vagy betűtípus név megadásához.

#### Rögzített szélességű betűtípus

Beállítja az olyan helyek, mint a kódblokkok és a metaadatok, betűtípusát. Válassza a **Kezelés** lehetőséget egyéni betűtípus kiválasztásához vagy betűtípus név megadásához.

#### Betűméret

A szerkesztő és az olvasási nézet betűmérete pixelben. A módosításhoz válassza a **−** vagy a **+** gombot.

A betűméret minden eszközön külön kerül mentésre, és nem szinkronizálódik az [[Bevezetés az Obsidian Sync használatába|Obsidian Sync]] segítségével. Mobilon a szöveg és a felület elemeinek mérete a rendszerben beállított szövegmérethez is igazodik, beleértve az akadálymentességi beállításokban megadott méreteket.

#### Betűméret gyors állítása

A betűméret állítása `Ctrl+Görgetés` (Windows/Linux) vagy `Cmd+Görgetés` (macOS) használatával, illetve az érintőpadon két ujjal végzett nagyító mozdulattal. Használhatja a **Betűméret növelése** és **Betűméret csökkentése** parancsokat is a [[Parancspaletta]], vagy rendelhet hozzájuk [[Gyorsbillentyűk|billentyűparancsokat]].

### Speciális

#### Egyedi alkalmazásikon

Egyedi ikont adhat meg az alkalmazás számára. Válassza a **Kiválasztás** lehetőséget ikonfájl (`.icns`, `.ico`, `.png` vagy `.svg`) kiválasztásához. Tudjon meg többet az [[Megjelenés#Egyedi alkalmazásikon|egyedi alkalmazásikonokról]].

#### Áttetsző ablak

Az áttetsző hatás bekapcsolása a térérzet fokozásához. Legjobban sötét mód használatával érvényesül. Linuxon nem támogatott.

> [!info]+ Csak macOS
> Ez a funkció elsősorban macOS-re készült. Tudjon meg többet az [[Megjelenés#Átlátszóság|átlátszóságról]].

### CSS kódrészletek

A széfben tárolt [[CSS kódrészletek|CSS kódrészletek]] kezelése és megtekintése. A CSS kódrészletek a `/széf/.obsidian/snippets/` mappában tárolódnak. Válassza a frissítés ikont a kódrészletek újratöltéséhez, vagy a mappa ikont ![[lucide-folder-open.svg#icon]] a kódrészletek mappájának megnyitásához.

## Felület

A Felület oldal az alkalmazásban a jegyzetek körül megjelenő elemek beállításait tartalmazza.

### Lap címsávjának megjelenítése

A címsáv megjelenítése minden lap tetején.

### Szalag megjelenítése

Megjelenít egy függőleges eszköztárat az ablak oldalsó részén. Az új széfekben a szalag rejtve van. Tudjon meg többet a [[Szalag|szalagról]].

### Szalagmenü konfigurációja

Állítsa be, hogy mely parancsok jelenjenek meg a szalagmenüben. Asztali verzióban ez a beállítás akkor jelenik meg, ha a **Szalag megjelenítése** be van kapcsolva. Mobilon táblagépeken, valamint azokon a telefonokon jelenik meg, amelyeken a **Natív felület** ki van kapcsolva.

> [!info]+ Mobil szalagkonfiguráció
> Mobilon a szalag testreszabása másképp működik. A részleteket a [[Szalag#Mobil|Szalag testreszabása mobilon]] szakaszban találja.

### Mobil

#### Natív felület

Az operációs rendszer saját gombjait, menüit és párbeszédablakait használja. Az iOS 26-os vagy újabb, illetve az Android 12-es vagy újabb verzióját futtató telefonokon alapértelmezés szerint be van kapcsolva. Tudjon meg többet a [[Mobilalkalmazás#Natív felület|natív felületről]].

#### Teljes képernyő

Olvasás közben automatikusan elrejti a felület elemeit. Csak telefonokon érhető el.

#### Lebegő navigáció

A navigációs gombok a tartalom felett lebegnek, nem rögzítettek. A natív felületen a gombok mindig lebegnek, így ez a beállítás rejtve van.

#### Navigáció

Válassza ki a képernyő alján megjelenő gombokat. A **Natív felület** bekapcsolásakor érhető el telefonokon, az iPhone Duo kivételével. Ismerje meg a [[Navigáció#Navigációs sáv|navigációs sáv testreszabását]].

#### Szerkesztő eszköztára

Válassza ki a billentyűzet fölött megjelenő gombokat. Ismerje meg a [[Billentyűzet#A szerkesztő eszköztárának testreszabása|szerkesztő eszköztárának testreszabását]].

#### Szerkesztőparancsok

Válassza ki, mely parancsok jelenjenek meg elsőként a szerkesztő eszköztárának **Parancsok** menüjében. Ismerje meg a [[Billentyűzet#A parancslista testreszabása|parancslista testreszabását]].

#### Lehúzással indítható parancs

Válassza ki, melyik parancs fusson le, amikor a képernyő tetejéről lefelé húzza az ujját. Tudjon meg többet a [[Mobilalkalmazás#Lehúzásos parancs|lehúzással indítható parancsról]].

### Speciális

#### Nagyítás mértéke

Vezérli az alkalmazás teljes nagyítási mértékét. Állítsa be a csúszkával.

#### Natív menük

Az alkalmazásban lévő menük igazodnak az operációs rendszerhez. Ezt a témák nem befolyásolják.

#### Ablakkeret stílusa

Meghatározza az Obsidian ablakok címsávjának stílusát. Teljes újraindítás szükséges az életbeléptetéshez. A lehetőségek:

- **Obsidian keret** — Az Obsidian egyéni ablakkeretét használja.
- **Natív keret** — Az operációs rendszer alapértelmezett ablakkeretét használja.
- **Rejtett keret** — Teljesen elrejti a címsávot.

#### Beállítások megnyitása új ablakban

A beállítások megnyitása saját ablakban, az alkalmazásba ágyazás helyett.

## Gyorsbillentyűk

A [[Gyorsbillentyűk]] oldal lehetővé teszi az Obsidian parancsaihoz tartozó [[Szerkesztési gyorsbillentyűk|billentyűparancsok]] megtekintését, beállítását és testreszabását.

Használja a keresősávot a parancsok szűréséhez, és válassza a szűrő ikont, hogy csak a hozzárendelt gyorsbillentyűkkel rendelkező parancsok jelenjenek meg. Gyorsbillentyű hozzáadásához válassza a plusz (+) ikont a parancs mellett. Gyorsbillentyű eltávolításához válassza az X ikont a billentyűkombináció mellett.

## Alap bővítmények

Az [[Alap bővítmények]] az Obsidianhoz mellékelt beépített bővítmények. Minden bővítmény meghatározott funkciót ad az alkalmazáshoz.

Egy alap bővítmény engedélyezéséhez vagy letiltásához válassza a bővítmény neve melletti kapcsolót. Válassza a plusz ![[lucide-plus-circle.svg#icon]] ikont a bővítmény [[Gyorsbillentyűk|gyorsbillentyűinek]] megtekintéséhez. Válassza a beállítások ![[lucide-settings.svg#icon]] ikont a bővítmény beállítási oldalának megnyitásához.

Használja a keresősávot a bővítmények név szerinti szűréséhez.

## Közösségi bővítmények

A [[Közösségi bővítmények]] az Obsidian közössége által készített harmadik féltől származó bővítmények. Bővítmények böngészéséhez és telepítéséhez válassza a **Tallózás** lehetőséget.

### Korlátozott mód

A [[Bővítmények biztonsága#Korlátozott mód|korlátozott mód]] biztonsági okokból letiltja az összes közösségi bővítményt. Válassza a **Bekapcsolás és újratöltés** lehetőséget a korlátozott mód engedélyezéséhez.

### Jelenlegi bővítmények

Megjeleníti a telepített közösségi bővítmények számát. Válassza a **Frissítések ellenőrzése** lehetőséget a bővítményfrissítések ellenőrzéséhez.

### Telepített bővítmények

Tekintse meg és kezelje telepített közösségi bővítményeit. Használja a keresősávot a bővítmények név szerinti szűréséhez. Minden bővítmény mellett ikonok tartoznak a beállításokhoz, a gyorsbillentyűkhöz, a támogatáshoz és az eltávolításhoz, valamint egy kapcsoló az engedélyezéshez vagy letiltáshoz.
