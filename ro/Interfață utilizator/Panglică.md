---
permalink: ribbon
publish: true
mobile: true
description: 'Aflați cum să folosiți panglica, un spațiu pentru comenzile obișnuite din Obsidian, și cum să o personalizați pe desktop și pe mobil.'
aliases:
  - Ribbon
---
Panglica funcționează ca un spațiu pentru comenzile obișnuite din Obsidian.

Pe desktop, aceasta se află în [[Bara laterală#Deschiderea barelor laterale ascunse|bara laterală stângă]] și rămâne vizibilă chiar și atunci când bara laterală stângă este închisă. Seifurile noi ascund panglica pe desktop. Pentru a o activa, consultați [[#Afișarea panglicii]].

Pe tablete, aceasta se află în stânga, ca pe desktop, când **Afișează panglica** este activat. Telefoanele nu au panglică în mod implicit. Executați acțiunile acesteia din [[Paleta de comenzi]], sau adăugați-le în [[Navigare#Bara de navigare|bara de navigare]].

## Acțiuni

Fiecare acțiune este reprezentată printr-o pictogramă în panglică. Trecerea cursorului peste aceste pictograme va afișa un indiciu, iar selectarea lor va activa acțiunea asociată. Pe mobil, puteți atinge aceste pictograme pentru a le activa.

Când panglica este ascunsă, puteți executa majoritatea acțiunilor sale din [[Paleta de comenzi]]. Comutatorul de seifuri, ajutorul și [[Setări|Setările]] se găsesc în [[Gestionează seifurile|Profilul seifului]] din partea de jos a barei laterale stângi.

## Personalizarea panglicii

Aranjamentul personalizat al panglicii dvs. este reținut între sesiuni. Acesta se sincronizează cu celelalte dispozitive și cu aplicația mobilă atunci când setările aplicației (din fișierele `workspace.json` și `workspace-mobile.json`) sunt sincronizate.

### Desktop

În versiunea desktop, puteți personaliza panglica astfel:

- Reordonați acțiunile din panglică trăgând și plasând pictogramele.
- Pentru a ascunde anumite acțiuni, faceți clic dreapta pe un spațiu gol din panglică și debifați acțiunile pe care doriți să le ascundeți.

#### Ascunderea panglicii

Puteți ascunde panglica în oricare din aceste moduri:

- Faceți clic dreapta pe panglică și selectați **Ascunde panglica**.
- Din meniul aplicației, selectați **Vizualizare** → **Panglică**.
- Deschideți **[[Setări]]** → **Interfață**, și dezactivați **Afișează panglica**.

#### Afișarea panglicii

Pentru a afișa panglica în partea stângă a ferestrei, folosiți oricare din următoarele:

- Din meniul aplicației, selectați **Vizualizare** → **Panglică**.
- Faceți clic dreapta pe comutatorul barei laterale stângi ![[obsidian-icon-side-bar-left.svg#icon]] și selectați **Panglică**.
- Deschideți **[[Setări]]** → **Interfață**, și activați **Afișează panglica**.

> [!tip] CSS personalizat
> Dacă folosiți o temă comunitară sau CSS personalizat, asigurați-vă că acestea nu ascund panglica prin reguli de stil personalizate.

### Mobil

> [!note] Interfață nativă
> Pe telefoane, aceste setări apar doar când [[Aplicația mobilă#Interfață nativă|interfața nativă]] este dezactivată. Pentru a deschide meniul panglicii, selectați **Deschide meniul** ![[lucide-menu.svg#icon]] de la capătul barei de navigare.

În versiunea mobilă a Obsidian, puteți efectua acțiuni de acces rapid, puteți reordona elementele și puteți personaliza meniul panglicii. Pentru a accesa aceste personalizări, urmați acești pași:

1. Deschideți **[[Setări]]** ![[lucide-cog.svg#icon]] din Obsidian.
2. Selectați **Interfață**.
3. Selectați **Configurați meniul panglică**.

#### Acces rapid

Implicit, opțiunea de acces rapid este setată la „Deschide meniul panglică” la o *apăsare scurtă*. Dacă alegeți o altă opțiune ca acces rapid:

- Opțiunea selectată va fi declanșată printr-o *apăsare scurtă*.
- Accesul la meniul panglicii se va schimba într-o *apăsare lungă*.

> [!info] Opțiunile de acces rapid depind de setările Obsidian și de modulele integrate pe care le aveți activate.

#### Reordonare și vizibilitate

Pentru a schimba ordinea elementelor din meniul panglicii, apăsați și țineți butonul de **tragere și plasare** ![[lucide-menu.svg#icon]] și mutați elementul selectat în sus sau în jos.

Puteți afișa sau ascunde elemente din meniul panglicii folosind butonul roșu **Elimină** ![[lucide-minus-circle.svg#icon]] sau butonul verde **Adăugați** ![[lucide-plus-circle.svg#icon]] pentru a le comuta vizibilitatea.
 
 ![[ribbon-rearrange-visibility.jpeg#interface]]
