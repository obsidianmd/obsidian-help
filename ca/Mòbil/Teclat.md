---
permalink: keyboard
publish: true
mobile: true
description: 'Utilitzeu i personalitzeu la barra d''eines de l''editor, el teclat de formatació i el Markdown Gamepad al mòbil.'
---
A [[iOS i iPadOS|iOS]] i [[Android]], Obsidian afegeix una barra d'eines per sobre del teclat del sistema, i dos teclats per editar Markdown:

- La [[#Barra d'eines de l'editor|barra d'eines de l'editor]] insereix enllaços i adjunts, i executa ordres.
- El [[#Teclat de format|teclat de format]] dona estil al text.
- El [[#Markdown Gamepad]] mou el cursor, selecciona text i edita blocs i taules.

## Barra d'eines de l'editor

La barra d'eines de l'editor és la fila de botons per sobre del teclat. Llisca cap a l'esquerra o la dreta a la barra d'eines per veure més botons.

![[ios-editor-toolbar.png|386]]

Per defecte, té aquests botons:

- ![[lucide-paperclip.svg#icon]] **Insereix un adjunt** afegeix un fitxer, dibuix, escaneig o foto. Consulta [[Fitxers adjunts#Afegir un adjunt al mòbil|Afegir un adjunt al mòbil]].
- ![[lucide-command.svg#icon]] **Ordres** obre una llista cercable d'ordres.
- ![[lucide-link.svg#icon]] **Afegir enllaç** afegeix un [[Enllaços interns|enllaç intern]]. Mantén-lo premut per afegir una incrustació o un enllaç extern.
- ![[lucide-undo-2.svg#icon]] **Desfés** i ![[lucide-redo-2.svg#icon]] **Refés** retrocedeixen i avancen entre les teves edicions.
- ![[obsidian-icon-upper-lowercase.svg#icon]] **Teclat de format** obre el [[#Teclat de format|teclat de format]].
- ![[lucide-list-plus.svg#icon]] **Teclat de blocs** obre el [[#Markdown Gamepad]].
- **Opcions contextuals** depenen d'on es trobi el cursor.

### Opcions contextuals

La barra d'eines afegeix botons quan el cursor es troba en un d'aquests blocs:

- **Llista** — Sagnar o treure sagnat de l'element, moure'l amunt o avall, o canviar el tipus de llista.
- **Taula** — Afegir o eliminar files i columnes, o moure una fila amunt o avall.
- **Bloc de codi** — Escollir el llenguatge.
- **Destacat** — Escollir el tipus.

### Personalitzar la barra d'eines de l'editor

1. Obre **[[Configuració]] → Interfície → Barra d'eines de l'editor**.
2. Arrossega un botó per moure'l, o elimina els que no facis servir.
3. Selecciona **Afegeix una ordre...** per afegir un botó per a una ordre.

Per recuperar un botó per defecte, selecciona'l a **Valors per defecte**. Per desfer tots els canvis, selecciona **Restaurar la configuració predeterminada**.

### Personalitzar la llista d'ordres

El botó **Ordres** mostra primer les ordres escollides, seguides de les altres que pots executar. Per escollir quines apareixen primer:

1. Obre **[[Configuració]] → Interfície → Ordres de l'editor**.
2. A **Ordres**, arrossega les ordres per reordenar-les, o elimina les que no facis servir.
3. Per afegir una ordre d'edició, selecciona-la a **Més ordres**. Per afegir qualsevol altra ordre, selecciona **Afegeix una ordre...**.

## Canviar de teclat

El teclat de format i el Markdown Gamepad ocupen el lloc del teclat del sistema. Mentre edites una nota, fes servir els botons de la barra d'eines de l'editor:

- Selecciona ![[obsidian-icon-upper-lowercase.svg#icon]] per obrir el teclat de format.
- Selecciona ![[lucide-list-plus.svg#icon]] per obrir el Markdown Gamepad. A la configuració, aquest botó es diu **Teclat de blocs**.
- Llisca cap a l'esquerra o la dreta sobre les tecles per moure't entre els dos. Al Gamepad, comença el lliscament fora dels pads.
- Selecciona el mateix botó una altra vegada per tornar al teclat del sistema.

Si no veus aquests botons, [[#Personalitzar la barra d'eines de l'editor|afegeix-los de nou a la barra d'eines]].

## Teclat de format

Selecciona text i després selecciona una tecla per donar-li format. Si no hi ha res seleccionat, el format s'aplica a la paraula on és el cursor, o al pròxim text que escriguis.

![[ios-formatting-keyboard.png|400]]

- **Encapçalaments** — Converteix la línia en un encapçalament, o torna-la a text de cos.
- **Text** — Negreta, cursiva, ratllat, codi i ressaltat. Escull el color de ressaltat amb la tecla del costat.
- **Llistes** — Llistes amb pics, numerades i de tasques. Sagnar o treure sagnat d'un element.
- **Enllaços** — Afegeix un [[Enllaços interns|enllaç intern]] o un enllaç extern. El teclat del sistema torna perquè puguis escriure.
- **Matemàtiques i notes a peu de pàgina** — Afegeix matemàtica en línia o una [[Sintaxi de format bàsic#Notes a peu de pàgina|nota a peu de pàgina]].

Selecciona una tecla ressaltada una altra vegada per eliminar aquell format.

## Markdown Gamepad

El Markdown Gamepad està disposat com un controlador de joc, amb un pad a cada costat i tecles al mig.

![[ios-markdown-gamepad.png|400]]

- **Pad dret** — Mou el cursor amunt, avall, esquerra o dreta. Mantén premuda una direcció per continuar movent-te.
- **Pad esquerre** — Mou la línia amunt o avall, i sagna o treu el sagnat.
- **Tecles del mig** — Converteix la línia en una llista o cita, o insereix un [[Destacats|destacat]], bloc de codi, bloc matemàtic, incrustació o taula. Escull el tipus de destacat o el llenguatge del codi amb la tecla del costat.
- **Paperera** — Suprimeix el paràgraf.
- **Selecciona** — Activa o desactiva la selecció. Aquesta tecla és al costat de **Paperera**.

### Seleccionar text

Quan la selecció està activada, els pads i les tecles canvien:

![[ios-markdown-gamepad-select.png|400]]

- El pad esquerre mou l'inici de la selecció, i el pad dret mou el final.
- Les tecles del mig retallen, copien i enganxen.
- **Selecciona el bloc** selecciona el bloc on és el cursor. La tecla canvia llavors a **Selecciona-ho tot** per a tota la nota, i després a **Desselecciona-ho tot**. En una cel·la de taula, selecciona el text de la cel·la.
- **Paperera** suprimeix el text seleccionat.

La selecció també es desactiva quan tanques el teclat.

### Editar taules

Quan el cursor és en una [[Sintaxi de format avançat#Taules|taula]], les tecles canvien a controls de taula:

![[ios-markdown-gamepad-table.png|400]]

- **Pad esquerre** — Mou la fila amunt o avall, o la columna a l'esquerra o la dreta.
- **Tecles del mig** — Afegeix, duplica o suprimeix una fila o columna, i alinea una columna a l'esquerra, al centre o a la dreta. Selecciona l'alineació activa una altra vegada per restablir-la.
- **Paperera** — Suprimeix la taula.
