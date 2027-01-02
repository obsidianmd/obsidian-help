---
permalink: publish/customize
publish: true
aliases:
  - Obsidian Publish/Tilpas dit websted
---
Denne side forklarer, hvordan du kan tilpasse udseendet og oplevelsen af dit [[Introduktion til Obsidian Publish|Obsidian Publish]] websted.

## Statiske aktiver

Du kan tilpasse dit websted ved at [[Udgiv dit indhold#Udgiv noter|udgive]] følgende filer på dit websted:

- `publish.css` for at tilføje brugerdefineret CSS
- `publish.js` for at tilføje brugerdefineret JavaScript
- `favicon-32x32.png` for at sætte webstedets favicon

**Noter:**

- [CSS-variabler til Publish](https://docs.obsidian.md/Reference/CSS+variables/Publish/Publish) kan findes på vores dokumentationsside.
- Da Obsidian ikke understøtter CSS- eller JavaScript-filer, har du brug for et andet program for at oprette og redigere dem.
- Både `publish.css` og `publish.js` skal placeres i rodmappen (`/`) af din boks.
- Som standard vil `publish.css` og `publish.js` ikke blive vist i stifinderen, men du kan stadig udgive dem fra dialogen **Udgiv ændringer**.
- Du skal bruge et [[Brugerdefinerede domæner|brugerdefineret domæne]], hvis du vil anvende brugerdefineret JavaScript med `publish.js`.

Obsidian Publish understøtter de følgende navnekonventioner for favicons, hvor `32` angiver ikonets størrelse i pixels:

- `favicon-32.png`
- `favicon-32x32.png`
- `favicon.ico`

Vi anbefaler, at du anvender en eller flere af de følgende størrelser:

- `favicon-32x32.png`
- `favicon-128x128.png`
- `favicon-152x152.png`
- `favicon-167x167.png`
- `favicon-180x180.png`
- `favicon-192x192.png`
- `favicon-196x196.png`

Du kan frit placere favicons hvor som helst i boksen, så længe de er udgivet på dit websted.

## Brug af fællesskabstema

Sådan anvender du et fællesskabstema på dit websted:

1. Åbn din boks med dit operativsystems standardstifinder.
2. Gå til mappen med indstillinger for din boks (standard: `.obsidian`).
3. Åbn mappen `themes`.
4. Kopiér CSS-filen for det tema, som du ønsker for dit websted.
5. Indsæt filen i din boks rodmappe.
6. Omdøb CSS-filen til `publish.css`.
7. [[Udgiv dit indhold#Udgiv noter|Udgiv]] `publish.css`.

**Noter:**

- Hvis stilen på dit websted ikke ændrer sig inden for nogle minutter, kan du prøve at opdatere browserens cache.
- Du kan skifte mellem lys og mørk tilstand i [[Administrer sider#Vis indstillinger for et websted|webstedsindstillingerne]].
- Mange fællesskabstemaer bruger **Style Settings** til brugerdefineret styling, men disse indstillinger virker ikke på Obsidian Publish.

> [!tip] Udvikling af temaer
> Kan du ikke finde det rette tema? Lær hvordan du selv kan [bygge et Publish-tema](https://docs.obsidian.md/Themes/Obsidian+Publish+themes/Build+a+Publish+theme).

## Aktivér funktioner i brugergrænsefladen

Du kan slå flere funktioner i brugergrænsefladen til eller fra på dit websted, f.eks. grafvisningen eller en indholdsfortegnelse.

Du kan se de tilgængelige funktioner i brugergrænsefladen under sektionerne **Læseoplevelse** og **Komponenter** i [[Administrer sider#Vis indstillinger for et websted|webstedsindstillingerne]]

### Tilpas navigation

I Obsidian Publish har du mulighed for at tilpasse navigationsrækkefølgen og visningen af filer og mapper i Publish-[[Filstifinder|stifinderen]]. Navigationselementer vises som standard i udgivelsesrækkefølge. Noter, der ikke er udgivet, vises ikke i dette panel.

#### Adgang til tilpasning af navigation

1. Åbn [[Fastgjorte kommandoer|kommandopaletten]], og kør **Udgiv: Udgiv ændringer...**.
2. I dialogen **Udgiv ændringer** skal du vælge **Ændr webstedsindstillinger** ![[lucide-cog.svg#icon]].
3. Under **Komponentindstillinger** skal du vælge knappen **Administrer** ud for **Tilpas navigation**.

Et nyt pop op-vindue med titlen **Navigation** vises oven på dit vindue med **Ændr webstedsindstillinger**.

#### Juster navigationselementer

I sektionen **Navigationsforhåndsvisning** kan du justere visningsrækkefølgen af dit udgivne indhold.

1. Vælg den mappe eller note, du vil justere.
2. Træk noten eller mappen op eller ned til den ønskede placering.
3. Nederst til højre i vinduet **Navigation** vælg **Færdig**.

Publish sender dine navigationsændringer til dit websted.

#### Skjul og vis navigationselementer

Hvis der er noter eller mapper, du har udgivet, men ikke ønsker synlige i din navigation, kan du vælge at skjule disse elementer i stedet.

1. Vælg den mappe eller note, du vil justere.
2. Højreklik og vælg **Skjul i navigation**. Elementet bør nu forsvinde fra **Navigationsforhåndsvisning**.
3. Nederst til højre i vinduet **Navigation** vælg **Færdig**.

Publish sender dine navigationsændringer til dit websted.

> [!tip] Du kan vise skjulte filer ved at markere afkrydsningsfeltet **Vis skjulte** til højre for titlen **Navigationsforhåndsvisning**

## FAQ

**Kan jeg flytte filer fra en mappe til en anden i navigationen?**

Nej. Filnavigationsstrukturen for noter inden i mapper skal bevares. Du kan justere noterækkefølgen inden i mapper (inklusive boksens rod) og mapperækkefølgen inden i andre mapper.

**Kan jeg redigere rækkefølgen af flere noter og mapper, før jeg vælger Færdig?**

Ja.

**Hvordan fortryder jeg disse ændringer?**

- **Visningsrækkefølge**: Vælg ikonet **Gendan standard** (pil der roterer mod uret) ud for **Visningsrækkefølge for navigationspunkter**. Dette gendanner dine navigationselementer til alfabetisk rækkefølge.
- **Skjult status**: Vælg ikonet **Gendan standard** (pil der roterer mod uret) ud for **Skjul sider eller mapper fra navigation**. Dette gendanner dine skjulte navigationselementer til en synlig tilstand.
