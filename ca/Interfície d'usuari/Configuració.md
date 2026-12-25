---
permalink: settings
publish: true
mobile: true
description: Aprèn com personalitzar Obsidian a través de la interfície de Configuració.
---
La configuració et permet personalitzar la teva experiència amb Obsidian. Configura opcions generals, preferències de l'editor, aparença, dreceres de teclat i gestiona tant els connectors principals com els de la comunitat.

## Obrir la Configuració

### Escriptori

A la [[Barra lateral#Obrir barres laterals ocultes|barra lateral]], selecciona **[[Configuració]]** ![[lucide-cog.svg#icon]]. També pots obrir la Configuració amb la [[Paleta d'ordres]].

### Mòbil

A la barra lateral, selecciona **[[Configuració]]** ![[lucide-cog.svg#icon]]. La configuració s'obre en un full sobre l'aplicació.

## Organització de la configuració

La configuració s'organitza en les categories següents:

- **Opcions** — Configuració bàsica de l'aplicació incloent [[#General]], [[#Editor]], [[#Fitxers i Enllaços]], [[#Aparença]], [[#Interfície]] i [[#Dreceres de teclat]].
- **[[Connectors principals]]** — Connectors integrats que vénen amb Obsidian.
- **[[Connectors de la comunitat]]** — Connectors de tercers instal·lats des de la comunitat.

## General

La pàgina General conté informació de la versió, configuració d'actualitzacions, preferències d'idioma i gestió del compte.

### Versió i actualitzacions

Consulta la teva versió actual d'Obsidian i la versió de l'instal·lador a la part superior de la pàgina. Selecciona **Comprovar actualitzacions** per comprovar manualment si hi ha noves versions, o selecciona **[Llegeix el registre de canvis](<https://obsidian.md/changelog/>)** per veure les notes de la versió.

**Actualitzacions automàtiques**

Quan està activat, Obsidian comprova automàticament si hi ha noves versions i et notifica quan hi ha actualitzacions disponibles.

**Rebre versions d'accés anticipat**

Actualitza automàticament a les últimes [[Versions d'accés anticipat]]. Aquestes versions inclouen noves funcionalitats però poden ser menys estables.

> [!info]+ Cal llicència Catalyst
> Aquesta opció només està disponible per a usuaris amb una [[Llicència Catalyst]].

### Idioma

Selecciona el teu idioma preferit per a la interfície d'Obsidian. Selecciona **[[Traduccions|Aprèn com afegir un nou idioma a Obsidian]]** per contribuir una traducció.

### Ajuda

Selecciona **[[Inici|Obrir]]** per accedir als recursos d'ajuda, incloent documentació, fòrums de la comunitat i guies de resolució de problemes.

### Compte

Gestiona el teu compte d'Obsidian i les llicències.

**El teu compte**

Consulta la informació del teu compte, incloent nom d'usuari i correu electrònic. Selecciona **[Gestionar](https://obsidian.md/account)** per accedir a la configuració del compte, o selecciona **Tanca la sessió** per tancar la sessió a l'aplicació.

**Llicència Catalyst**

Consulta l'estat de la teva llicència Catalyst. Si tens una [[Llicència Catalyst]] activa, el teu nivell de llicència apareix aquí.

**Llicència comercial**

Si dones suport a [Obsidian per a la feina](<https://obsidian.md/blog/free-for-work/>), selecciona **Activar** per introduir una clau de llicència comercial, o selecciona **[Compra](https://obsidian.md/account/commercial)** per comprar una llicència. Selecciona **[[Llicència comercial|Aprèn-ne més]]** per obtenir informació sobre les llicències comercials.

### Formats

Tria com es mostren les dates i les hores a tota l'aplicació, per exemple a les [[Propietats|propietats]] de data.

- **Format de data** — Com es mostren les dates. Per defecte, les dates segueixen la configuració regional del sistema.
- **Primer dia de la setmana** — Dia en què comença la setmana als calendaris. Només a l'escriptori, perquè al mòbil s'utilitza el selector de dates del sistema.
- **Format horari de 24 hores** — Mostra les hores com a `14:00` en lloc de `2:00 PM`.
- **Dígits** — Dígits que s'utilitzen als noms de les notes diàries, a les plantilles i en altres dates amb format. Aquesta opció apareix quan el teu idioma té dígits propis, com ara l'àrab o el bengalí.

### Avançat

#### Notifica si l'inici triga més del que s'espera

Quan està activat, Obsidian mostra una notificació si l'inici és inusualment lent. La notificació inclou informació de diagnòstic sobre què està causant el retard. Selecciona la icona del temporitzador ![[lucide-timer.svg#icon]] al costat d'aquesta configuració per [[Ajuda i suport#Comprovar el temps d'inici|comprovar el teu temps d'inici]].

#### Acceleració de maquinari

Activa l'acceleració de maquinari, que utilitza la GPU per fer que Obsidian sigui més fluïda. Si la desactives, el rendiment de l'aplicació pot degradar-se severament però pot resoldre alguns problemes poc freqüents.

## Editor

La pàgina Editor conté configuració per a com visualitzes i edites les notes.

### Mantén sempre les pestanyes noves en primer pla

Quan obres un enllaç en una nova pestanya, canvia immediatament a aquesta.

### Vista per defecte per a pestanyes noves

La vista per defecte amb què s'obre una pestanya nova d'un fitxer Markdown. Les opcions inclouen:

- **Lectura** — Mostra la nota sense la sintaxi Markdown. Consulta [[Vistes i mode d'edició#Vista de lectura|Vista de lectura]].
- **Edita** — Aplica el format Markdown mentre escrius. Consulta [[Vistes i mode d'edició#Previsualització en viu|Previsualització en viu]].
- **Codi font** — Mostra tota la sintaxi Markdown. Consulta [[Vistes i mode d'edició#Mode de codi font|Mode de codi font]].

### Mostra el mode d'edició a la barra d'estat

Mostra el commutador del mode d'edició a la [[Barra d'estat|barra d'estat]].

### Visualització

#### Títol en línia

Mostra el nom del fitxer com a títol editable en línia amb el contingut del fitxer. El títol en línia actua com un encapçalament dins d'Obsidian però no afegeix un encapçalament a la teva nota.

#### Longitud de línia llegible

Limita la longitud màxima de la línia. Redueix la quantitat de contingut a la pantalla, però fa que els blocs de text llargs siguin més llegibles.

#### Trencament de línia estricte

Les especificacions Markdown ignoren els [[Sintaxi de format bàsic#Salts de línia|salts de línia]] simples a la vista de lectura. Desactiva això per fer visibles els salts de línia simples.

#### Propietats en el document

Tria com es mostren les [[Propietats|propietats]] a la part superior de les notes. Selecciona **Codi font** per mostrar les propietats com a YAML en brut.

#### Plega l'encapçalament

[[Plegat|Plega]] tot el contingut sota un encapçalament seleccionant la icona de contraure al seu costat.

### Plega el sagnat

[[Plegat|Plega]] part del sagnat, com ara llistes, seleccionant la icona de contraure.

#### Números de línia

Mostra el número de línia a la vora.

#### Guies de sagnat

Mostra línies verticals de relació entre els elements de la llista.

#### Dreta a esquerra (RTL)

Defineix la direcció per defecte del text de les notes com a de dreta a esquerra.

#### Autoemparella els parèntesis

Autoemparella els parèntesis i les cometes automàticament.

#### Autoemparella la sintaxi Markdown

Autoemparella els símbols automàticament per a negreta, cursiva, codi i més.

#### Llistes intel·ligents

Defineix automàticament el sagnat i col·loca correctament els elements de la llista.

#### Utilitza tabulacions per al sagnat

Utilitza tabulacions per sagnar en prémer la tecla Tab. Desactiva-ho per sagnar amb 4 espais.

#### Converteix l'HTML enganxat a Markdown

Converteix automàticament HTML a Markdown en enganxar i arrossegar i deixar anar des de pàgines web.

Utilitza `Ctrl/Cmd+Shift+V` per enganxar HTML sense convertir.

### Comportament

#### Corrector ortogràfic

Activa el corrector ortogràfic. Selecciona la icona d'engranatge per eliminar elements desats del diccionari personalitzat.

#### Idiomes del corrector ortogràfic

**Windows i Linux:**

Tria els idiomes que el corrector ortogràfic ha d'utilitzar. Selecciona la icona de més (+) per afegir idiomes. Per eliminar un idioma, selecciona la X al seu costat.

**macOS:**

El corrector ortogràfic nadiu detecta automàticament l'idioma utilitzat pel sistema operatiu.

#### Amplada visual del sagnat

Nombre d'espais amb què es mostra un caràcter de tabulació.

### Avançat

#### Assignacions de tecles de Vim

Utilitza les assignacions de tecles de Vim en editar.

## Fitxers i Enllaços

La pàgina Fitxers i Enllaços conté configuració per a la gestió de fitxers, enllaços i comportament de l'arca.

### Ubicació predeterminada de les notes noves

On es col·loquen les notes noves creades. Les opcions inclouen:

- **Carpeta de l'arca** — Les notes es creen a l'arrel de l'arca.
- **Mateixa carpeta que el fitxer actual** — Les notes es creen a la mateixa carpeta que la nota activa actual.
- **Dins la carpeta especificada a continuació** — Les notes es creen en una carpeta específica que tries.

Aquesta configuració no s'aplica quan un [[Enllaços interns|enllaç intern]] inclou un camí de carpeta. Per exemple, crear `[[Projectes/Tres lleis del moviment]]` crea la nota a la carpeta `Projectes` relativa a l'arrel de l'arca.

### Plantilla per defecte per a les notes noves

Tria una nota per afegir-ne el contingut a cada nota buida que creïs, per exemple des de **Nota nova**, l'explorador de fitxers, Canvas o un enllaç a una nota que encara no existeix. Les [[Notes diàries]] i les [[Creador de notes úniques|notes úniques]] utilitzen les seves pròpies plantilles.

### Ubicació predeterminada per a nous fitxers adjunts

On es col·loquen els [[Fitxers adjunts|fitxers adjunts]] acabats d'afegir. Les opcions inclouen:

- **Carpeta de l'arca** — Els fitxers adjunts es col·loquen a l'arrel de l'arca.
- **Dins la carpeta especificada a continuació** — Els fitxers adjunts es col·loquen en una carpeta específica que tries.
- **Mateixa carpeta que el fitxer actual** — Els fitxers adjunts es col·loquen a la mateixa carpeta que la nota activa actual.
- **En una subcarpeta sota la carpeta actual** — Els fitxers adjunts es col·loquen en una subcarpeta dins la carpeta de la nota actual.

### Enllaços

#### Nou format d'enllaç

Quins enllaços inserir quan es generen automàticament [[Enllaços interns|enllaços interns]]. Les opcions inclouen:

- **Camí més curt quan sigui possible** — Utilitza el camí únic més curt cap al fitxer enllaçat.
- **Camí relatiu al fitxer** — Utilitza un camí relatiu al fitxer actual.
- **Camí absolut a l'arca** — Utilitza el camí complet des de l'arrel de l'arca.

#### Actualitza automàticament els enllaços interns

Quan està activat, Obsidian actualitza automàticament els enllaços interns quan canvies el nom d'un fitxer. Desactiva-ho per rebre una sol·licitud d'actualització d'enllaços després de canviar el nom.

#### Utilitza Wikilinks

Genera automàticament Wikilinks per a `[[enllaços]]` i `![[imatges]]` en lloc d'enllaços i imatges Markdown. Desactiva aquesta opció per generar enllaços Markdown en el seu lloc.

#### Mostra tots els tipus de fitxer

Mostra fitxers amb qualsevol extensió, fins i tot si Obsidian no els pot obrir nativament, perquè puguis enllaçar-hi i veure'ls a l'explorador de fitxers i al selector ràpid.

### Paperera

#### Confirma l'eliminació de fitxers

Pregunta abans d'eliminar un fitxer.

#### Fitxers eliminats

Què fer amb els fitxers després d'eliminar-los. Les opcions inclouen:

- **Moure a la paperera del sistema** — Els fitxers es mouen a la paperera del sistema operatiu.
- **Moure a la paperera d'Obsidian** — Els fitxers es mouen a la carpeta `.trash` de l'arca.
- **Eliminar permanentment** — Els fitxers s'eliminen permanentment i no es poden recuperar.

### Avançat

#### Fitxers exclosos

Els fitxers exclosos s'amagaran a la [[Cerca]], la [[Vista gràfica]] i les Mencions sense enllaçar ([[Retroenllaços]] i [[Enllaços sortints]]), i seran menys visibles al [[Selector ràpid]] i els suggeriments d'enllaços. Selecciona **Gestionar** per configurar els fitxers exclosos.

#### Ubicació de configuració personalitzada

Utilitza una [[Carpeta de configuració|carpeta de configuració]] diferent de la predeterminada. Ha de començar amb un punt.

#### Permet callbacks d'URI

Habilita l'ús de x-callback-url mitjançant x-success o x-error en gestionar [[Obsidian URI|URIs d'Obsidian]].

#### Reconstrueix la memòria cau de l'Arca

Reconstrueix la [[Com Obsidian emmagatzema les dades#Memòria cau de metadades|memòria cau de metadades]] de l'arca. Reconstruir la memòria cau pot trigar d'uns segons a uns quants minuts segons la mida de l'arca. Selecciona **Reconstrueix** per iniciar el procés.

## Aparença

La pàgina Aparença conté configuració per personalitzar l'aspecte d'Obsidian.

### Esquema de colors base

Tria l'esquema de colors per defecte d'Obsidian. Les opcions inclouen:

- **Adaptar-se al del sistema** — Coincideix amb el mode clar o fosc del teu sistema operatiu.
- **Clar** — Utilitza el mode clar.
- **Fosc** — Utilitza el mode fosc.

### Color d'accent

Tria el color d'accent utilitzat a tota l'aplicació. Selecciona el selector de color o la icona de restablir per personalitzar.

### Temes

Gestiona els [[Temes|temes]] instal·lats i navega pels temes de la comunitat. Selecciona **Gestionar** per veure i instal·lar temes. El desplegable mostra el teu tema actiu actual. La icona de carpeta ![[lucide-folder-open.svg#icon]] obre la carpeta de temes a la teva [[Carpeta de configuració|carpeta de configuració]].

### Temes comunitaris actuals

Mostra el nombre de temes de la comunitat que tens instal·lats.

### Tipus de lletra

#### Font d'interfície

Estableix la font base per a tot l'Obsidian. Selecciona **Gestionar** per triar una font personalitzada o introdueix un nom de font.

#### Font de text

Estableix la font per a les vistes d'edició i lectura. Selecciona **Gestionar** per triar una font personalitzada o introdueix un nom de font.

#### Font monoespaiada

Estableix la font per a llocs com ara blocs de codi i metadades inicials. Selecciona **Gestionar** per triar una font personalitzada o introdueix un nom de font.

#### Mida de la font

Mida de la font en píxels que afecta les vistes d'edició i de lectura. Selecciona **−** o **+** per canviar-la.

La mida de la font es desa per separat a cada dispositiu i no es sincronitza mitjançant [[Introducció a Obsidian Sync|Obsidian Sync]]. Al mòbil, el text i els elements de la interfície també s'escalen amb la mida de text preferida del teu sistema, incloent les mides d'accessibilitat.

#### Ajust ràpid de la mida de la font

Ajusta la mida de la font amb `Ctrl+Desplaçar` (Windows/Linux) o `Cmd+Desplaçar` (macOS), o amb el gest de pinçar del trackpad. També pots utilitzar **Augmenta la mida de la lletra** i **Redueix la mida de la lletra** a la [[Paleta d'ordres]], o assignar-los [[Tecles d'accés ràpid|dreceres de teclat]].

### Avançat

#### Icona personalitzada de l'aplicació

Estableix una icona personalitzada per a l'aplicació. Selecciona **Escull** per triar un fitxer d'icona (`.icns`, `.ico`, `.png` o `.svg`). Aprèn-ne més sobre les [[Aparença#Icona personalitzada de l'aplicació|icones personalitzades de l'aplicació]].

#### Finestra translúcida

Activa l'efecte de translucidesa per millorar la sensació de profunditat. Funciona millor amb el mode fosc. No és compatible amb Linux.

> [!info]+ Només macOS
> Aquesta funcionalitat està dissenyada principalment per a macOS. Aprèn-ne més sobre la [[Aparença#Translucidesa|translucidesa]].

### Fragments CSS

Gestiona i visualitza els [[Pedaços de CSS|fragments CSS]] emmagatzemats a la teva arca. Els fragments CSS s'emmagatzemen a `/vault/.obsidian/snippets/`. Selecciona la icona d'actualitzar per recarregar els fragments, o la icona de carpeta ![[lucide-folder-open.svg#icon]] per obrir la carpeta de fragments.

## Interfície

La pàgina Interfície conté configuració per a les parts de l'aplicació que envolten les notes.

### Mostra la barra de títol de les pestanyes

Mostra la capçalera a la part superior de cada pestanya.

### Mostra la cinta

Mostra la barra d'eines vertical en un lateral de la finestra. Les arques noves amaguen la cinta. Aprèn-ne més sobre la [[Cinta|cinta]].

### Configuració del menú de la cinta

Configura quines ordres apareixen al menú de la cinta. A l'escriptori, aquesta opció apareix quan **Mostra la cinta** està activat. Als dispositius mòbils, apareix a les tauletes i als telèfons amb l'opció **Interfície nativa** desactivada.

> [!info]+ Configuració de la cinta al mòbil
> Al mòbil, la personalització de la cinta funciona de manera diferent. Consulta [[Cinta#Mòbil|Personalització de la cinta al mòbil]] per a més detalls.

### Mòbil

#### Interfície nativa

Utilitza els botons, els menús i els quadres de diàleg del sistema. Aquesta opció està activada per defecte als telèfons amb iOS 26 o Android 12, o amb versions posteriors. Aprèn-ne més sobre la [[Aplicació mòbil#Interfície nativa|interfície nativa]].

#### Pantalla completa

Amaga automàticament elements de la interfície mentre llegeixes. Només als telèfons.

#### Navegació flotant

Els botons de navegació floten sobre el contingut en lloc d'estar ancorats. Amb la interfície nativa, sempre floten i per això aquesta opció s'amaga.

#### Navegació

Tria els botons de la part inferior de la pantalla. Disponible als telèfons amb l'opció **Interfície nativa** activada, excepte a l'iPhone Duo. Aprèn a [[Navegació#Barra de navegació|personalitzar la barra de navegació]].

#### Barra d'eines de l'editor

Tria els botons que apareixen damunt del teclat. Aprèn a [[Teclat#Personalitzar la barra d'eines de l'editor|personalitzar la barra d'eines de l'editor]].

#### Ordres de l'editor

Tria les ordres que apareixen primer a **Ordres** a la barra d'eines de l'editor. Aprèn a [[Teclat#Personalitzar la llista d'ordres|personalitzar la llista d'ordres]].

#### Ordre en lliscar cap avall

Tria l'ordre que s'executa quan llisques cap avall des de la part superior de la pantalla. Aprèn-ne més sobre l'[[Aplicació mòbil#Ordre en estirar cap avall|ordre en lliscar cap avall]].

### Avançat

#### Nivell de zoom

Controla el nivell de zoom global de l'aplicació. Ajusta amb el control lliscant.

#### Menús nadius

Els menús a tota l'aplicació coincidiran amb el sistema operatiu. No es veuran afectats pel teu tema.

#### Estil del marc de finestra

Determina l'estil de la barra de títols de les finestres d'Obsidian. Cal reiniciar completament l'aplicació perquè tingui efecte. Les opcions inclouen:

- **Marc d'Obsidian** — Utilitza el marc de finestra personalitzat d'Obsidian.
- **Marc nadiu** — Utilitza el marc de finestra per defecte del teu sistema operatiu.
- **Marc amagat** — Amaga la barra de títol completament.

#### Obre la configuració en una finestra nova

Obre la configuració en una finestra pròpia en lloc d'incrustada a l'aplicació.

## Dreceres de teclat

La pàgina de [[Tecles d'accés ràpid]] et permet veure, establir i personalitzar [[Dreceres d'edició|dreceres de teclat]] per a les ordres d'Obsidian.

Utilitza la barra de cerca per filtrar ordres, i selecciona la icona de filtre per mostrar només les ordres amb dreceres assignades. Per afegir una drecera, selecciona la icona de més (+) al costat d'una ordre. Per eliminar una drecera, selecciona la icona X al costat de la combinació de teclat.

## Connectors bàsics

Els [[Connectors principals]] són connectors integrats que vénen amb Obsidian. Cada connector afegeix funcionalitat específica a l'aplicació.

Per activar o desactivar un connector principal, selecciona el commutador al costat del nom del connector. Selecciona la icona de més ![[lucide-plus-circle.svg#icon]] per veure les [[Tecles d'accés ràpid]] del connector. Selecciona la icona de configuració ![[lucide-settings.svg#icon]] per obrir la pàgina de configuració del connector.

Utilitza la barra de cerca per filtrar connectors per nom.

## Connectors de la comunitat

Els [[Connectors de la comunitat]] són connectors de tercers creats per la comunitat d'Obsidian. Navega i instal·la connectors seleccionant **Navegar**.

### Mode restringit

El [[Seguretat dels connectors#Mode restringit|mode restringit]] desactiva tots els connectors de la comunitat per seguretat. Selecciona **Activar i recarregar** per habilitar el mode restringit.

### Connectors actuals

Mostra el nombre de connectors de la comunitat que tens instal·lats. Selecciona **Comprovar actualitzacions** per comprovar si hi ha actualitzacions de connectors.

### Connectors instal·lats

Visualitza i gestiona els teus connectors de la comunitat instal·lats. Utilitza la barra de cerca per filtrar connectors per nom. Cada connector té icones per a configuració, dreceres de teclat, finançament, desinstal·lació i un commutador per activar-lo o desactivar-lo.
