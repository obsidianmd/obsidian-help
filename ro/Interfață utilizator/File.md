---
permalink: tabs
publish: true
mobile: true
description: 'Aflați cum să deschideți, organizați și gestionați filele în Obsidian, inclusiv fixarea, stivuirea și vizualizările legate.'
aliases:
  - Tabs
---
Filele din Obsidian funcționează la fel ca filele din alte aplicații, precum browserele web.

Puteți deschide oricâte file doriți în Obsidian. Puteți, de asemenea, să rearanjați filele pentru a crea aranjamente personalizate care persistă până data viitoare când deschideți aplicația.

> [!note] File pe mobil
> Pe telefoane, deschideți comutatorul de file folosind butonul pentru file din [[Navigare#Bara de navigare|bara de navigare]] sau [[Navigare#Comutarea filelor|glisați pe bara de navigare]] pentru a comuta între file. Pe tablete, filele se află în partea de sus a ecranului, la fel ca pe desktop.

## Deschiderea unei file noi

În partea de sus a ferestrei aplicației, lângă ultima filă din dreapta, selectați **Filă nouă** ![[lucide-plus.svg#icon]]. Sau, folosiți o combinație de taste:

- **Windows și Linux:** `Ctrl+t`
- **macOS:** `Cmd+t`

## Deschiderea unei legături

Selectați o legătură în Obsidian pentru a o deschide în fila activă.

Pentru a deschide o legătură într-o filă nouă, apăsați `Ctrl` (sau `Cmd` pe macOS) și selectați legătura.

Următoarele sunt toate tastele modificatoare pe care le puteți folosi pentru a deschide legături în diverse moduri:

|Acțiune|MacOS|Windows/Linux|
|---|---|---|
|**Navigare**|_Fără_|_Fără_|
|**Filă nouă**|`⌘` (+ `Shift` în modul sursă)|`Ctrl` (+ `Shift` în modul sursă)|
|**Grup de file nou**|`⌘` `⌥`| `Ctrl` `Alt`|
|**Fereastră nouă**|`⌘` `⌥` `Shift`|`Ctrl` `Alt` `Shift`|

## Organizarea filelor și ferestrelor

Fiecare filă aparține unui _grup de file_. Puteți trage și plasa filele pentru a le rearanja în cadrul unui grup de file, pentru a le muta într-un alt grup de file sau pentru a crea un grup de file nou. Pe desktop, puteți trage filele în afara ferestrei lor pentru a le deschide într-o [[Ferestre desprinse|fereastră detașabilă]] separată.

Filele din barele laterale afișează doar pictograma. Treceți cursorul peste pictogramă pentru a afișa un indiciu cu titlul filei.

### Rearanjarea filelor

Pentru a schimba ordinea filelor dvs., trageți fila de-a lungul filelor din grupul de file.

Pe măsură ce trageți o filă, _zonele de plasare_ — zonele în care puteți muta fila — devin evidențiate. Zona de plasare determină unde va fi inserată fila. Unele file pot fi doar în una dintre barele laterale.

### Împărțirea unui grup de file

Faceți clic dreapta pe o filă și selectați **Împărțiți la dreapta** sau **Împărțiți în jos** pentru a crea un grup de file nou cu acea filă.

Puteți, de asemenea, împărți un grup de file trăgând o filă în partea de jos a altei file.

### Redimensionarea unui grup de file

Pentru a redimensiona un grup de file, treceți cursorul peste marginea grupului de file. Marginea devine evidențiată atunci când poate fi trasă pentru redimensionare.

Puteți redimensiona barele laterale în mod similar, pentru a face mai mult loc grupurilor de file din mijloc.

### Mutarea unei file într-o fereastră nouă

**Tragere și plasare:**

- Selectați și trageți fila în afara ferestrei aplicației pentru a o deschide într-o fereastră nouă.

**Paleta de comenzi:**

- Deschideți Paleta de comenzi și selectați **Mută fila curentă într-o fereastră nouă**.

### Mutarea unei file într-o altă fereastră

Pentru a muta o filă într-o altă fereastră existentă, trageți fila către fereastra în care doriți să o mutați.

### Fixarea unei file

Pentru a fixa o filă în editorul principal, faceți clic dreapta pe filă și selectați **Fixați**. Legăturile dintr-o filă fixată se deschid întotdeauna într-o filă separată.

Pentru a anula fixarea unei file fixate în editorul principal, faceți clic dreapta pe filă și selectați **Anulați fixarea**.

Pentru a fixa sau anula fixarea unei file în bara laterală, consultați [[Bara laterală#Fixarea filelor|fixarea filelor în bara laterală]].

## Comutarea la o altă filă

Selectați o filă pentru a comuta la ea. Sau, folosiți o combinație de taste:

| Comutați la                | MacOS            | Windows/Linux        |
|---------------------------|------------------|----------------------|
| **Fila următoare**              | `⌃`+`⇥`         | `Ctrl`+`Tab`         |
| **Fila anterioară**          | `⌃`+`⇧`+`⇥`    | `Ctrl`+`Shift`+`Tab` |
| **Prima filă din stânga** | `⌘`+`1`          | `Ctrl`+`1`           |
| **A 2-a până la a 8-a filă**        | `⌘`+`2`..`8`     | `Ctrl`+`2`..`8`      |
| **Ultima filă din dreapta** | `⌘`+`9`          | `Ctrl`+`9`           |
| **Fila închisă recent**   | `⌘`+`⇧`+`t`     | `Ctrl`+`Shift`+`t`   |

## Stivuirea grupurilor de file

Puteți stivui filele pentru a le face să alunece peste alte file din același grup de file.

Pentru a stivui notele, selectați săgeata în jos din colțul din dreapta sus al grupului de file, apoi selectați **Stivuiește notele**.

![tab-stacks](https://user-images.githubusercontent.com/693981/188205363-0f24b2a5-3706-4a8c-b38b-7a66baa68ce6.gif)

Stivele de file sunt inspirate de [notele glisante ale lui Andy Matuschak](https://notes.andymatuschak.org/).

## Vizualizări legate

_Vizualizările legate_ sunt file care fac referire la o altă filă. Atunci când conținutul filei referite se schimbă, vizualizarea legată se schimbă și ea.

Pentru filele de note, puteți folosi următoarele module ca vizualizări legate:

- [[Afișaj grafic]] (locală)
- [[Referințe]]
- [[Sumar]]

Pentru a deschide o vizualizare legată pentru o filă de notă:

1. Selectați **Mai multe opțiuni** ![[lucide-more-horizontal.svg#icon]] din colțul din dreapta sus al notei.
2. Sub **Deschide vizualizarea legată**, selectați vizualizarea legată pe care doriți să o deschideți.

## Salvarea aranjamentelor

Puteți salva și restaura aranjamentele ferestrelor folosind modulul [[Spații de lucru]].
