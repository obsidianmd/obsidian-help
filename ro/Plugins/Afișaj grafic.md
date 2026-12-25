---
permalink: plugins/graph
publish: true
mobile: true
description: Graph view este un modul integrat care îți permite să vizualizezi relațiile dintre notele din seiful tău.
aliases:
  - Graph view
---
Vizualizarea grafică este un [[Module de bază|modul integrat]] care îți permite să vizualizezi relațiile dintre notele din seiful tău.

Pentru a deschide vizualizarea grafică, deschide [[Paleta de comenzi]] și execută comanda **Vizualizare grafică: Deschide graficul**.

- Cercurile reprezintă notele, sau _nodurile_.
- Liniile reprezintă [[Legături interne|legăturile interne]] dintre două noduri.

Cu cât mai multe noduri fac referire la un anumit nod, cu atât acesta devine mai mare.

Pentru a interacționa cu notele din grafic:

- Plasează cursorul deasupra fiecărui cerc pentru a evidenția conexiunile acelei note.
- Dă clic pe o notă din grafic pentru a o deschide.
- Dă clic dreapta pe o notă pentru a deschide un meniu contextual cu acțiunile disponibile pentru acea notă.

Pentru a naviga în jurul graficului:

- Mărește și micșorează folosind rotița mouse-ului, sau folosind tastele `+` și `-`.
- Mută graficul trăgându-l cu cursorul mouse-ului, sau folosind săgețile de la tastatură.

Poți ține apăsat Shift în timp ce folosești tastatura pentru a accelera mișcările.

## Setări

Pentru a deschide setările graficului, dă clic pe pictograma roată dințată din colțul din dreapta sus al vizualizării grafice.

Dă clic pe **Restaurați setările implicite** în colțul din dreapta sus al panoului de setări pentru a reseta orice modificări făcute.

### Filtre

Această secțiune controlează ce noduri sunt afișate în grafic.

- **Căutare în fișiere** îți permite să filtrezi notele pe baza unui termen de căutare. Pentru a afla cum poți scrie termeni de căutare mai avansați, consultă [[Caută]].
- **Etichete** comută afișarea etichetelor în grafic.
- **Atașamente** comută afișarea atașamentelor în grafic.
- **Doar fișierele care există** comută afișarea notelor care există în seiful tău. Deoarece o notă nu trebuie să existe pentru a face legătura către ea, acest lucru te poate ajuta să limitezi graficul la notele pe care le ai efectiv în seiful tău.
- **Orfane** comută afișarea notelor fără nicio legătură.

> [!info] Alegeți fișierele care să fie excluse
> Fișierele care corespund tiparelor tale din [[Setări#Alegeți fișierele care să fie excluse|Alegeți fișierele care să fie excluse]] nu vor apărea în vizualizarea grafică.

### Grupuri

Creează grupuri de note pentru a le distinge unele de altele folosind culoarea.

Pentru a crea un grup nou:

1. Dă clic pe **Grup nou**.
2. În câmpul de căutare, scrie un termen de căutare pentru notele pe care vrei să le adaugi în grup.
3. Dă clic pe cercul colorat pentru a da o culoare grupului.

Pentru a afla cum poți scrie termeni de căutare mai avansați, consultă [[Caută]].

### Afișare

Această secțiune controlează cum sunt vizualizate nodurile și legăturile în grafic.

- **Săgeți** comută afișarea direcției fiecărei legături.
- **Pragul de estompare a textului** controlează transparența textului pentru numele fiecărei note.
- **Mărimea nodului** controlează mărimea cercului care reprezintă fiecare notă.
- **Grosimea legăturii** controlează grosimea liniei pentru fiecare legătură.
- **Animează** pornește o [[#Pornește o animație de tip time-lapse|animație de tip time-lapse]].

### Forțele

Această secțiune controlează forțele care acționează asupra fiecărui nod din grafic.

- **Forța centrului** controlează cât de compact este graficul. O valoare mai mare creează un grafic mai circular.
- **Forța de respingere** controlează cât de mult respinge un nod celelalte noduri.
- **Forța legăturii** controlează tracțiunea pe fiecare legătură. Dacă legătura ar fi o bandă de cauciuc, forța legăturii controlează cât de strânsă sau de lejeră este banda.
- **Distanța legăturii** controlează lungimea liniilor dintre fiecare notă.

## Pornește o animație de tip time-lapse

Notele și atașamentele apar în ordine cronologică, pe baza momentului creării lor.

![[obsidian-graph-view.png#interface]]

## Grafic local

Pentru a deschide un grafic local, folosește comanda **Deschide graficul local**. În timp ce vizualizarea grafică arată toate notele din seiful tău, un grafic local îți arată notele conectate la nota activă.

Graficul local poate folosi toate [[#Setări|setările]] disponibile pentru vizualizarea grafică globală. În plus, poți schimba adâncimea graficului local. Fiecare nivel de adâncime va afișa notele conectate la notele dezvăluite la nivelul anterior. Pentru a controla adâncimea graficului local, folosește cursorul din partea de sus a panoului de setări pentru filtrele graficului local.
