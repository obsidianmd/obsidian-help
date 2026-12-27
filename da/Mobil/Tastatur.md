---
permalink: keyboard
publish: true
mobile: true
description: 'Brug og tilpas redigeringsværktøjslinjen, formateringstastaturet og Markdown-gamepadden på mobil.'
---
På [[iOS og iPadOS|iOS]] og [[Android]] tilføjer Obsidian en værktøjslinje over systemtastaturet samt to tastaturer til redigering af Markdown:

- [[#Editorens værktøjslinje|Editorens værktøjslinje]] indsætter links og vedhæftninger og kører kommandoer.
- [[#Formateringstastaturet|Formateringstastaturet]] formaterer tekst.
- [[#Markdown Gamepad]] flytter markøren, markerer tekst og redigerer blokke og tabeller.

## Editorens værktøjslinje

Editorens værktøjslinje er rækken af knapper over tastaturet. Stryg til venstre eller højre på værktøjslinjen for at se flere knapper.

![[ios-editor-toolbar.png|386]]

Som standard har den disse knapper:

- ![[lucide-paperclip.svg#icon]] **Indsæt vedhæftning** tilføjer en fil, tegning, scanning eller foto. Se [[Vedhæftninger#Tilføj en vedhæftning på mobil|Tilføj en vedhæftning på mobil]].
- ![[lucide-command.svg#icon]] **Kommandoer** åbner en søgbar liste over kommandoer.
- ![[lucide-link.svg#icon]] **Tilføj link** tilføjer et [[Interne links|internt link]]. Tryk og hold for i stedet at tilføje en indlejring eller et eksternt link.
- ![[lucide-undo-2.svg#icon]] **Fortryd** og ![[lucide-redo-2.svg#icon]] **Annuller fortryd** går frem og tilbage gennem dine redigeringer.
- ![[obsidian-icon-upper-lowercase.svg#icon]] **Formateringstastatur** åbner [[#Formateringstastaturet|formateringstastaturet]].
- ![[lucide-list-plus.svg#icon]] **Bloktastatur** åbner [[#Markdown Gamepad]].
- **Kontekstafhængige valgmuligheder** afhænger af, hvor din markør er.

### Kontekstafhængige valgmuligheder

Værktøjslinjen tilføjer knapper, når din markør er i en af disse blokke:

- **Liste** — Indryk eller fjern indrykning af elementet, flyt det op eller ned, eller skift listetype.
- **Tabel** — Tilføj eller slet rækker og kolonner, eller flyt en række op eller ned.
- **Kodeblok** — Vælg sproget.
- **Callout** — Vælg typen.

### Tilpas editorens værktøjslinje

1. Åbn **[[Indstillinger]] → Brugerflade → Editorens værktøjslinje**.
2. Træk en knap for at flytte den, eller fjern dem, du ikke bruger.
3. Vælg **Tilføj en kommando...** for at tilføje en knap til en kommando.

For at gendanne en standardknap skal du vælge den under **Standarder**. For at fortryde alle dine ændringer skal du vælge **Gendan standard**.

### Tilpas kommandolisten

Knappen **Kommandoer** viser dine valgte kommandoer først, efterfulgt af de øvrige, du kan køre. For at vælge, hvilke der kommer først:

1. Åbn **[[Indstillinger]] → Brugerflade → Editorkommandoer**.
2. Under **Kommandoer** kan du trække kommandoer for at ændre rækkefølgen eller fjerne dem, du ikke bruger.
3. For at tilføje en redigeringskommando skal du vælge den under **Flere kommandoer**. For at tilføje en hvilken som helst anden kommando skal du vælge **Tilføj en kommando...**.

## Skift tastatur

Formateringstastaturet og Markdown Gamepad erstatter systemtastaturet. Mens du redigerer en note, skal du bruge knapperne i editorens værktøjslinje:

- Vælg ![[obsidian-icon-upper-lowercase.svg#icon]] for at åbne formateringstastaturet.
- Vælg ![[lucide-list-plus.svg#icon]] for at åbne Markdown Gamepad. I indstillinger hedder denne knap **Bloktastatur**.
- Stryg til venstre eller højre på tasterne for at skifte mellem de to. På Gamepad skal du starte stryget uden for pads'ene.
- Vælg den samme knap igen for at vende tilbage til systemtastaturet.

Hvis du ikke kan se disse knapper, kan du [[#Tilpas editorens værktøjslinje|tilføje dem til værktøjslinjen igen]].

## Formateringstastaturet

Markér tekst, og vælg derefter en tast for at formatere den. Hvis intet er markeret, anvendes formateringen på ordet ved markøren eller på den næste tekst, du skriver.

![[ios-formatting-keyboard.png|400]]

- **Overskrifter** — Gør linjen til en overskrift eller tilbage til brødtekst.
- **Tekst** — Fed, kursiv, gennemstreget, kode og fremhævning. Vælg fremhævningsfarven med tasten ved siden af.
- **Lister** — Punkt-, nummererede og opgavelister. Indryk eller fjern indrykning af et element.
- **Links** — Tilføj et [[Interne links|internt link]] eller eksternt link. Systemtastaturet kommer tilbage, så du kan skrive.
- **Matematik og fodnoter** — Tilføj inline-matematik eller en [[Grundlæggende formateringssyntaks#Fodnoter|fodnote]].

Vælg en fremhævet tast igen for at fjerne den formatering.

## Markdown Gamepad

Markdown Gamepad er udformet som en spilcontroller med en pad på hver side og taster imellem.

![[ios-markdown-gamepad.png|400]]

- **Højre pad** — Flyt markøren op, ned, til venstre eller højre. Hold en retning nede for at blive ved med at flytte.
- **Venstre pad** — Flyt linjen op eller ned, og indryk eller fjern indrykning.
- **Midtertaster** — Gør linjen til en liste eller et citat, eller indsæt en [[Bobler|callout]], kodeblok, matematisk blok, indlejring eller tabel. Vælg callout-typen eller kodesproget med tasten ved siden af.
- **Papirkurv** — Slet afsnittet.
- **Markér** — Slå markering til eller fra. Denne tast er ved siden af **Papirkurv**.

### Markér tekst

Når markering er slået til, ændres pads og taster:

![[ios-markdown-gamepad-select.png|400]]

- Venstre pad flytter starten af markeringen, og højre pad flytter slutningen.
- Midtertasterne klipper, kopierer og indsætter.
- **Markér blok** markerer blokken ved markøren. Tasten ændres derefter til **Vælg alle** for hele noten og derefter til **Fravælg alle**. I en tabelcelle markerer den cellens tekst i stedet.
- **Papirkurv** sletter den markerede tekst.

Markering slås også fra, når du lukker tastaturet.

### Rediger tabeller

Når din markør er i en [[Avanceret formateringssyntaks#Tabeller|tabel]], ændres tasterne til tabelbetjening:

![[ios-markdown-gamepad-table.png|400]]

- **Venstre pad** — Flyt rækken op eller ned, eller kolonnen til venstre eller højre.
- **Midtertaster** — Tilføj, duplikér eller slet en række eller kolonne, og juster en kolonne til venstre, centreret eller højre. Vælg den aktive justering igen for at nulstille den.
- **Papirkurv** — Slet tabellen.
