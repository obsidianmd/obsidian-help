---
permalink: settings
publish: true
mobile: true
description: Aflați cum să personalizați Obsidian prin interfața de Setări.
aliases:
  - Settings
---
Setările vă permit să personalizați experiența dvs. Obsidian. Configurați opțiuni generale, preferințele editorului, personalizarea, combinațiile de taste și gestionați atât modulele de bază, cât și cele comunitare.

## Deschiderea Setărilor

### Desktop

În [[Bara laterală#Deschiderea barelor laterale ascunse|bara laterală]], selectați **[[Setări]]** ![[lucide-cog.svg#icon]]. De asemenea, puteți deschide Setările folosind [[Paleta de comenzi]].

### Mobil

În bara laterală, selectați **[[Setări]]** ![[lucide-cog.svg#icon]]. Setările se deschid într-un panou peste aplicație.

## Organizarea setărilor

Setările sunt organizate în următoarele categorii:

- **Opțiuni** — Setările de bază ale aplicației, incluzând [[#General]], [[#Editor]], [[#Fișiere și legături]], [[#Aspect]], [[#Interfață]] și [[#Combinații de taste]].
- **[[Module de bază]]** — Module încorporate, incluse implicit în Obsidian.
- **[[Module comunitare]]** — Module terțe instalate din comunitate.

## General

Pagina General conține informații despre versiune, setări de actualizare, preferințe de limbă și gestionarea contului.

### Versiune și actualizări

Vizualizați versiunea curentă a Obsidian și versiunea programului de instalare în partea de sus a paginii. Selectați **Căutați actualizări** pentru a căuta manual versiuni noi, sau selectați **[Citiți jurnalul de modificări](<https://obsidian.md/changelog/>)** pentru a vedea notele de versiune.

**Permiteți actualizările automate**

Atunci când este activată, Obsidian verifică automat versiunile noi și vă notifică atunci când sunt disponibile actualizări.

**Alegeți să primiți versiuni cu acces anticipat**

Actualizare automată la cele mai recente [[Versiuni cu acces timpuriu]]. Aceste versiuni includ funcționalități noi, dar pot fi mai puțin stabile.

> [!info]+ Necesită licență Catalyst
> Această opțiune este disponibilă doar pentru utilizatorii cu o [[Licența Catalyst]].

### Alegeți limba interfeței

Selectați limba preferată pentru interfața Obsidian. Selectați **[[Traduceri|Aflați cum să adăugați o limbă nouă în Obsidian]]** pentru a contribui cu o traducere.

### Ajutor

Selectați **[[Acasă|Deschideți]]** pentru a accesa resurse de ajutor, inclusiv documentație, forumuri ale comunității și ghiduri de depanare.

### Cont

Gestionați contul și licențele dvs. Obsidian.

**Contul dvs.**

Vizualizați informațiile contului dvs., inclusiv numele de utilizator și adresa de e-mail. Selectați **[Gestionează](https://obsidian.md/account)** pentru a accesa setările contului, sau selectați **Deconectați-vă** pentru a vă deconecta din aplicație.

**Licență Catalyst**

Vizualizați starea licenței dvs. Catalyst. Dacă aveți o [[Licența Catalyst]] activă, nivelul licenței dvs. apare aici.

**Licență comercială**

Dacă susțineți [utilizarea Obsidian la serviciu](<https://obsidian.md/blog/free-for-work/>), selectați **Activați** pentru a introduce o cheie de licență comercială, sau selectați **[Cumpără](https://obsidian.md/account/commercial)** pentru a achiziționa o licență. Selectați **[[Licență comercială|Aflați mai multe]]** pentru informații despre licențele comerciale.

### Formate

Alegeți cum sunt afișate datele și orele în aplicație, de exemplu în [[Proprietăți|proprietățile]] de tip dată.

- **Formatul datei** — Stabilește cum sunt afișate datele. Implicit, se folosesc setările regionale ale sistemului.
- **Prima zi a săptămânii** — Stabilește ziua cu care începe săptămâna în calendare. Opțiunea este disponibilă doar pe desktop, deoarece pe mobil se folosește selectorul de dată al sistemului.
- **Format orar de 24 de ore** — Afișează orele ca `14:00` în loc de `2:00 PM`.
- **Cifre** — Stabilește cifrele folosite în numele notelor zilnice, în șabloane și în alte date formatate. Această setare apare dacă limba dvs. are cifre proprii, cum este cazul limbilor arabă și bengaleză.

### Setări avansate

#### Notifică dacă pornirea durează mai mult decât era de așteptat

Atunci când este activată, Obsidian afișează o notificare dacă pornirea este neobișnuit de lentă. Notificarea include informații de diagnosticare despre cauza întârzierii. Selectați pictograma de cronometru ![[lucide-timer.svg#icon]] de lângă această setare pentru a [[Ajutor și suport#Verifică timpul de pornire|verifica timpul de pornire]].

#### Activați accelerarea grafică la nivel hardware

Permiteți folosirea unității de procesare grafică pentru a face interfața aplicației Obsidian mai fluidă. Dacă dezactivați această opțiune, performanța aplicației poate fi grav afectată, dar acest lucru poate rezolva unele probleme rare.

## Editor

Pagina Editor conține setări pentru modul în care vizualizați și editați notele.

### Comutați întotdeauna la filele nou create

Atunci când deschideți o legătură într-o filă nouă, comutați imediat la aceasta.

### Alegeți modul implicit al filelor nou create

Modul implicit în care se deschide o filă nouă cu un fișier Markdown. Opțiunile includ:

- **Citire** — Afișează nota fără sintaxa Markdown. Consultați [[Moduri de vizualizare și editare#Modul de citire|Modul de citire]].
- **Editare** — Formatează textul Markdown pe măsură ce scrieți. Consultați [[Moduri de vizualizare și editare#Live Preview|Live Preview]].
- **Sursă** — Afișează întreaga sintaxă Markdown. Consultați [[Moduri de vizualizare și editare#Modul sursă|Modul sursă]].

### Afișează modul de editare în bara de stare

Afișați comutatorul modului de editare în [[Bara de status|bara de stare]].

### Afișare

#### Titlu în linie

Afișează numele fișierului ca titlu editabil, integrat cu conținutul fișierului. Titlul în linie funcționează ca un titlu în cadrul Obsidian, dar nu adaugă un titlu în nota dvs.

#### Lungimea rândului

Limitați lungimea maximă a liniei. Mai puțin conținut încape pe ecran, dar blocurile lungi de text sunt mai lizibile.

#### Întreruperi de rând stricte

Specificațiile Markdown ignoră [[Sintaxă de bază pentru formatare#Întreruperi de rând|întreruperile de rând]] simple în modul de citire. Dezactivați această opțiune pentru a face vizibile întreruperile de rând simple.

#### Alegeți modul de afișare al proprietăților

Alegeți modul în care sunt afișate [[Proprietăți|proprietățile]] în partea de sus a notelor. Selectați **Sursă** pentru a afișa proprietățile ca YAML brut.

#### Permiteți plierea titlurilor

[[Pliere|Pliați]] tot conținutul aflat sub un titlu selectând pictograma de restrângere de lângă acesta.

### Permiteți plierea indentărilor

[[Pliere|Pliați]] o parte a unei indentări, precum listele, selectând pictograma de restrângere.

#### Numerele liniilor

Afișați numărul liniilor de text.

#### Ghiduri de indentare

Afișați linii verticale de relație între elementele listelor.

#### Setați afișarea de la dreapta la stânga (RTL)

Setați direcția implicită a textului din note de la dreapta la stânga.

#### Grupați automat perechile de paranteze

Grupați automat parantezele și ghilimelele.

#### Grupați automat elementele de sintaxă Markdown

Împerecheați automat simbolurile pentru text îngroșat, cursiv, cod și altele.

#### Indentați listele în mod inteligent

Setați automat indentarea și poziționați corect elementele listelor.

#### Folosiți caracterele de tabulație

Apăsați tasta Tab pentru a indenta folosind caractere de tabulație. Dezactivați pentru a indenta folosind 4 spații.

#### Permiteți conversia automată a conținutului HTML

Convertește automat codul HTML în Markdown atunci când este lipit sau tras și plasat de pe pagini web. 

Folosiți `Ctrl/Cmd+Shift+V` pentru a lipi codul HTML fără a-l converti.

### Comportament

#### Verificatorul ortografic

Porniți verificatorul ortografic. Selectați pictograma roată dințată pentru a elimina elementele salvate din dicționarul personalizat.

#### Limbi pentru verificatorul ortografic

**Windows și Linux:**

Alegeți limbile pentru care să fie utilizat verificatorul ortografic. Selectați pictograma plus (+) pentru a adăuga limbi. Pentru a elimina o limbă, selectați X-ul de lângă aceasta.

**macOS:**

Verificatorul ortografic nativ detectează automat limba folosită de sistemul de operare.

#### Setați dimensiunea caracterului de tabulație

Setați numărul de spații echivalente unui caracter de tabulație.

### Setări avansate

#### Activați modul Vim

Permiteți utilizarea combinațiilor de taste din Vim în editor.

## Fișiere și legături

Pagina Fișiere și legături conține setări pentru gestionarea fișierelor, legături și comportamentul seifului.

### Alegeți locul implicit al unei note noi

Stabiliți unde vor fi puse notele nou create. Opțiunile includ:

- **În directorul rădăcină al seifului** — Notele sunt create în rădăcina seifului dvs.
- **În același director cu fișierul curent** — Notele sunt create în același director ca nota activă curentă.
- **În directorul menționat mai jos** — Notele sunt create într-un director specific ales de dvs.

Această setare nu se aplică atunci când o [[Legături interne|legătură internă]] include o cale de director. De exemplu, crearea `[[Projects/Three laws of motion]]` creează nota în directorul `Projects`, relativ la rădăcina seifului.

### Șablon implicit pentru notele noi

Alegeți o notă al cărei conținut va fi adăugat la fiecare notă goală pe care o creați, de exemplu cu **Notă nouă**, din exploratorul de fișiere, din Canvas sau dintr-o legătură către o notă care încă nu există. [[Note zilnice|Notele zilnice]] și [[Creator de note unice|notele unice]] folosesc propriile șabloane.

### Alegeți directorul implicit pentru atașamente noi

Unde sunt plasate [[Atașamente|atașamentele]] nou adăugate. Opțiunile includ:

- **În directorul rădăcină al seifului** — Atașamentele sunt plasate în rădăcina seifului dvs.
- **În directorul menționat mai jos** — Atașamentele sunt plasate într-un director specific ales de dvs.
- **În același director cu fișierul curent** — Atașamentele sunt plasate în același director ca nota activă curentă.
- **Într-un subdirector al directorului actual** — Atașamentele sunt plasate într-un subdirector din directorul notei curente.

### Legături

#### Alegeți formatul legăturilor noi

Ce legături se inserează la generarea automată a [[Legături interne|legăturilor interne]]. Opțiunile includ:

- **Calea cea mai scurtă dacă este posibil** — Folosește cea mai scurtă cale unică către fișierul legat.
- **Cale relativă la fișier** — Folosește o cale relativă la fișierul curent.
- **Cale absolută în seif** — Folosește calea completă de la rădăcina seifului.

#### Permiteți actualizarea automată a legăturilor interne

Atunci când este activată, Obsidian actualizează automat legăturile interne atunci când redenumiți un fișier. Dezactivați pentru a fi întrebat dacă doriți să actualizați legăturile după redenumire.

#### Permiteți utilizarea legăturilor wiki

Generați automat legături wiki pentru `[[legături]]` și `![[imagini]]` în locul legăturilor și imaginilor Markdown. Dezactivați această opțiune pentru a genera în schimb legături Markdown.

#### Afișează toate tipurile de fișiere

Afișați fișierele cu orice extensie, chiar dacă Obsidian nu le poate deschide nativ, astfel încât să puteți crea legături către ele și să le vedeți în Exploratorul de fișiere și în Comutatorul rapid.

### Coș de gunoi

#### Confirmați ștergerea fișierelor

Cereți confirmare înainte de a șterge un fișier.

#### Fișiere șterse

Alegeți ce se întâmplă cu fișierele după ce le ștergeți. Opțiunile includ:

- **Se mută în coșul de gunoi al sistemului de operare** — Fișierele sunt mutate în coșul de gunoi al sistemului dvs. de operare.
- **Se mută în coșul de gunoi al aplicației Obsidian** — Fișierele sunt mutate în directorul `.trash` din seiful dvs.
- **Se șterg permanent** — Fișierele sunt șterse definitiv și nu pot fi recuperate.

### Setări avansate

#### Alegeți fișierele care să fie excluse

Fișierele excluse vor fi ascunse în [[Caută]], [[Afișaj grafic]] și în Mențiuni fără legătură ([[Referințe]] și [[Legături de ieșire]]), și mai puțin vizibile în [[Comutare rapidă]] și în sugestiile de legături. Selectați **Gestionează** pentru a configura fișierele excluse.

#### Suprascrieți directorul configurației

Folosiți un [[Directorul de configurare|director de configurare]] diferit de cel implicit. Trebuie să înceapă cu un punct.

#### Permiteți callback-uri URI

Activați utilizarea x-callback-url prin x-success sau x-error la gestionarea [[Obsidian URI|URI-urilor Obsidian]]. 

#### Reconstruiți cache-ul seifului

Reconstruiește [[Cum stochează Obsidian datele#Cache-ul de metadate|cache-ul de metadate]] al seifului. Reconstruirea cache-ului poate dura de la câteva secunde până la câteva minute, în funcție de dimensiunea seifului dvs. Selectați **Reconstruiți** pentru a începe procesul.

## Aspect

Pagina Aspect conține setări pentru a personaliza aspectul Obsidian.

### Alegeți schema de culoare implicită

Alegeți schema de culoare implicită a aplicației Obsidian. Opțiunile includ:

- **Adaptează la sistem** — Se potrivește cu modul deschis sau întunecat al sistemului dvs. de operare.
- **Schema luminoasă** — Folosește modul deschis.
- **Schema întunecată** — Folosește modul întunecat.

### Alegeți culoarea de accent

Alegeți culoarea de accent utilizată în cadrul aplicației. Selectați selectorul de culoare sau pictograma de resetare pentru a personaliza.

### Gestionați temele

Gestionați [[Teme|temele]] instalate și răsfoiți temele comunitare. Selectați **Gestionează** pentru a vizualiza și instala teme. Meniul derulant afișează tema activă curentă. Pictograma de director ![[lucide-folder-open.svg#icon]] deschide directorul temelor din [[Directorul de configurare|directorul de configurare]] al dvs.

### Teme comunitare actuale

Afișează numărul de teme comunitare pe care le aveți instalate.

### Setări de font

#### Alegeți fontul interfeței

Alegeți fontul pentru interfața aplicației. Selectați **Gestionează** pentru a alege un font personalizat sau a introduce un nume de font.

#### Alegeți fontul editorului

Alegeți fontul pentru modurile de editare și citire. Selectați **Gestionează** pentru a alege un font personalizat sau a introduce un nume de font.

#### Alegeți fontul monospațiat

Alegeți fontul utilizat atât pentru blocurile de cod cât și pentru proprietățile notelor. Selectați **Gestionează** pentru a alege un font personalizat sau a introduce un nume de font.

#### Alegeți dimensiunea fontului

Alegeți dimensiunea fontului în pixeli. Această setare afectează modurile de editare și citire. Selectați **−** sau **+** pentru a o modifica.

Dimensiunea fontului este salvată separat pe fiecare dispozitiv și nu se sincronizează prin [[Introducere în Obsidian Sync|Obsidian Sync]]. Pe mobil, textul și elementele interfeței se scalează, de asemenea, cu dimensiunea de text preferată a sistemului dvs., inclusiv dimensiunile de accesibilitate.

#### Reglați rapid dimensiunea fontului

Ajustați dimensiunea fontului folosind `Ctrl+Scroll` (Windows/Linux) sau `Cmd+Scroll` (macOS), sau folosind gestul de zoom cu ciupire pe trackpad. De asemenea, puteți folosi **Mărește dimensiunea fontului** și **Micșorează dimensiunea fontului** din [[Paleta de comenzi]], sau le puteți atribui [[Combinații de taste|combinații de taste]].

### Setări avansate

#### Alegeți o pictogramă personalizată

Alegeți o pictogramă personalizată pentru aplicația Obsidian. Selectați **Alege** pentru a selecta un fișier de pictogramă (`.icns`, `.ico`, `.png` sau `.svg`). Aflați mai multe despre [[Personalizare#Pictogramă personalizată a aplicației|pictogramele personalizate ale aplicației]].

#### Fereastră translucidă

Activați efectul de translucență pentru a spori senzația de profunzime. Se folosește cel mai bine cu modul întunecat. Nu este acceptat pe Linux.

> [!info]+ Doar pe macOS
> Această funcționalitate este concepută în principal pentru macOS. Aflați mai multe despre [[Personalizare#Translucență|translucență]].

### Fragmente CSS

Gestionați și vizualizați [[Fragmente CSS|fragmentele CSS]] stocate în seiful dvs. Fragmentele CSS sunt stocate în `/vault/.obsidian/snippets/`. Selectați pictograma de reîmprospătare pentru a reîncărca fragmentele, sau pictograma de director ![[lucide-folder-open.svg#icon]] pentru a deschide directorul fragmentelor.

## Interfață

Pagina Interfață conține setări pentru elementele aplicației din jurul notelor.

### Afișați bara de titlu a filei

Afișați antetul în partea de sus a fiecărei file.

### Afișează panglica

Afișează bara de instrumente verticală pe partea laterală a ferestrei. În seifurile noi, panglica este ascunsă. Aflați mai multe despre [[Panglică|panglică]].

### Configurați meniul panglică

Configurați ce comenzi apar în meniul panglică. Pe desktop, această setare apare când opțiunea **Afișează panglica** este activată. Pe mobil, apare pe tablete și pe telefoanele pe care opțiunea **Interfață nativă** este dezactivată.

> [!info]+ Configurarea panglicii pe mobil
> Pe mobil, personalizarea panglicii funcționează diferit. Consultați [[Panglică#Mobil|Personalizarea panglicii pe mobil]] pentru detalii.

### Mobil

#### Interfață nativă

Folosiți butoanele, meniurile și casetele de dialog ale sistemului. Opțiunea este activată implicit pe telefoanele cu iOS 26, Android 12 sau versiuni ulterioare ale acestor sisteme. Aflați mai multe despre [[Aplicația mobilă#Interfață nativă|interfața nativă]].

#### Ecran complet

Ascunde automat elementele interfeței în timpul citirii. Disponibil doar pe telefoane.

#### Navigare flotantă

Butoanele de navigare plutesc peste conținut, în loc să fie ancorate. Când interfața nativă este activată, butoanele plutesc întotdeauna, iar setarea este ascunsă.

#### Navigare

Alegeți butoanele din partea de jos a ecranului. Opțiunea este disponibilă pe telefoanele pe care **Interfață nativă** este activată, cu excepția iPhone Duo. Aflați cum să [[Navigare#Bara de navigare|personalizați bara de navigare]].

#### Bara de instrumente a editorului

Alegeți butoanele de deasupra tastaturii. Aflați cum să [[Tastatură#Personalizează bara de instrumente a editorului|personalizați bara de instrumente a editorului]].

#### Comenzile editorului

Alegeți comenzile care apar primele sub **Comenzi** în bara de instrumente a editorului. Aflați cum să [[Tastatură#Personalizează lista de comenzi|personalizați lista de comenzi]].

#### Comandă la glisarea în jos

Alegeți comanda care se execută când glisați în jos din partea de sus a ecranului. Aflați mai multe despre [[Aplicația mobilă#Comanda prin tragere în jos|comanda la glisarea în jos]].

### Setări avansate

#### Alegeți nivelul de zoom

Alegeți nivelul de zoom al aplicației. Ajustați folosind cursorul.

#### Utilizați meniurile native

Meniurile din întreaga aplicație se vor potrivi cu sistemul de operare. Nu vor fi afectate de tema dvs.

#### Alegeți stilul cadrului ferestrei

Stabilește stilul barei de titlu a ferestrelor Obsidian. Necesită o repornire completă pentru a avea efect. Opțiunile includ:

- **Cadrul Obsidian** — Folosește cadrul de fereastră personalizat al Obsidian.
- **Cadrul nativ** — Folosește cadrul de fereastră implicit al sistemului dvs. de operare.
- **Cadru ascuns** — Ascunde complet bara de titlu.

#### Deschide setările într-o fereastră nouă

Deschide setările în propria fereastră, în loc să fie încorporate în aplicație.

## Combinații de taste

Pagina [[Combinații de taste]] vă permite să vizualizați, să setați și să personalizați [[Comenzi rapide de editare|combinațiile de taste]] pentru comenzile din Obsidian.

Folosiți bara de căutare pentru a filtra comenzile și selectați pictograma de filtrare pentru a afișa doar comenzile cu combinații de taste asociate. Pentru a adăuga o combinație de taste, selectați pictograma plus (+) de lângă o comandă. Pentru a elimina o combinație de taste, selectați pictograma X de lângă combinația de taste.

## Module integrate

[[Module de bază]] sunt module încorporate, incluse implicit în Obsidian. Fiecare modul adaugă o funcționalitate specifică aplicației.

Pentru a activa sau dezactiva un modul de bază, selectați comutatorul de lângă numele modulului. Selectați pictograma plus ![[lucide-plus-circle.svg#icon]] pentru a vizualiza [[Combinații de taste]] pentru modul. Selectați pictograma de setări ![[lucide-settings.svg#icon]] pentru a deschide pagina de setări a modulului.

Folosiți bara de căutare pentru a filtra modulele după nume.

## Module comunitare

[[Module comunitare]] sunt module terțe create de comunitatea Obsidian. Răsfoiți și instalați module selectând **Răsfoiți**.

### Modul restricționat

[[Securitatea modulelor#Modul restricționat|Modul restricționat]] dezactivează toate modulele comunitare, din motive de securitate. Selectați **Activați și reîncărcați** pentru a activa modul restricționat.

### Modulele actuale

Afișează numărul de module comunitare pe care le aveți instalate. Selectați **Căutați actualizări** pentru a căuta actualizări ale modulelor.

### Modulele instalate

Vizualizați și gestionați modulele comunitare instalate. Folosiți bara de căutare pentru a filtra modulele după nume. Fiecare modul are pictograme pentru setări, combinații de taste, finanțare, dezinstalare, precum și un comutator pentru activare sau dezactivare.
