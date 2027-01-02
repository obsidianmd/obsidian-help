---
permalink: ribbon
publish: true
mobile: true
description: 'Aprèn com utilitzar la cinta, un espai per a ordres habituals a Obsidian, i com personalitzar-la a l''escriptori i al mòbil.'
---
La cinta funciona com un espai per a ordres comunes dins d'Obsidian.

A l'escriptori, es troba a la [[Barra lateral#Obrir barres laterals ocultes|barra lateral esquerra]] i roman visible fins i tot quan la barra lateral esquerra està tancada. Les arques noves amaguen la cinta a l'escriptori. Per activar-la, consulta [[#Mostrar la cinta]].

A les tauletes, es troba a l'esquerra, com a l'escriptori, quan **Mostra la cinta** està activat. En canvi, els telèfons fan servir la [[Navegació#Barra de navegació|barra de navegació]], on pots afegir botons per a les ordres que més utilitzes.

## Accions

Cada acció està representada per una icona a la cinta. En passar el cursor per sobre d'aquestes icones es mostrarà una indicació emergent, mentre que seleccionar-les activarà l'acció associada. A les tauletes, pots tocar aquestes icones per activar-les.

Quan la cinta està amagada, pots executar la majoria de les seves accions des de la [[Paleta d'ordres]]. El selector d'arques, l'ajuda i la [[Configuració]] es troben al [[Gestiona les cambres fortes|Perfil de l'arca]] a la part inferior de la barra lateral esquerra.

## Personalitzar la cinta

La disposició personalitzada de la cinta es recorda entre sessions. Es sincronitza amb altres dispositius i l'aplicació mòbil quan la configuració de l'aplicació (als fitxers `workspace.json` i `workspace-mobile.json`) està sincronitzada.

### Escriptori

A la versió d'escriptori, pots personalitzar la cinta de la manera següent:

- Reordena les accions de la cinta arrossegant i deixant anar les icones.
- Per amagar accions específiques, fes clic dret en un espai buit dins de la cinta i desmarca les accions que vulguis amagar.

#### Amagar la cinta

Pots amagar la cinta de qualsevol d'aquestes maneres:

- Fes clic dret a la cinta i selecciona **Amaga la cinta**.
- Al menú de l'aplicació, selecciona **Vista** → **Cinta**.
- Obre la **[[Configuració]]** → **Interfície** i desactiva **Mostra la cinta**.

#### Mostrar la cinta

Per mostrar la cinta al costat esquerre de la finestra, utilitza qualsevol d'aquestes opcions:

- Al menú de l'aplicació, selecciona **Vista** → **Cinta**.
- Fes clic dret al commutador de la barra lateral esquerra ![[obsidian-icon-side-bar-left.svg#icon]] i selecciona **Cinta**.
- Obre la **[[Configuració]]** → **Interfície** i activa **Mostra la cinta**.

> [!tip] CSS personalitzat
> Si estàs utilitzant un tema de la comunitat o CSS personalitzat, assegura't que no amaga la cinta mitjançant regles d'estil personalitzades.

### Tauletes

1. Obre **[[Configuració]] → Interfície → Configuració del menú de la cinta**.
2. Arrossega ![[lucide-menu.svg#icon]] per moure una acció o selecciona ![[lucide-x.svg#icon]] per amagar-la.
3. Per mostrar una acció amagada, selecciona-la a **Altres elements de la cinta**.
