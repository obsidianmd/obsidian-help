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

- **Opțiuni** — Setările de bază ale aplicației, incluzând [[#General]], [[#Editor]], [[#Files and links]], [[#Appearance]] și [[#Hotkeys]].
- **[[Module de bază]]** — Module încorporate, incluse implicit în Obsidian.
- **[[Module comunitare]]** — Module terțe instalate din comunitate.

## General

Pagina General conține informații despre versiune, setări de actualizare, preferințe de limbă și gestionarea contului.

### Versiune și actualizări

Vizualizați versiunea curentă a Obsidian și versiunea programului de instalare în partea de sus a paginii. Selectați **Verificați actualizările** pentru a căuta manual versiuni noi, sau selectați **[Citiți jurnalul de modificări](<https://obsidian.md/changelog/>)** pentru a vedea notele de lansare.

**Actualizări automate**

Atunci când este activată, Obsidian verifică automat versiunile noi și vă notifică atunci când sunt disponibile actualizări.

**Primiți versiuni cu acces timpuriu**

Actualizare automată la cele mai recente [[Versiuni cu acces timpuriu]]. Aceste versiuni includ funcționalități noi, dar pot fi mai puțin stabile.

> [!info]+ Necesită licență Catalyst
> Această opțiune este disponibilă doar pentru utilizatorii cu o [[Licența Catalyst]].

### Limbă

Selectați limba preferată pentru interfața Obsidian. Selectați **[[Traduceri|Aflați cum să adăugați o limbă nouă în Obsidian]]** pentru a contribui cu o traducere.

### Ajutor

Selectați **[[Acasă|Deschide]]** pentru a accesa resurse de ajutor, inclusiv documentație, forumuri ale comunității și ghiduri de depanare.

### Cont

Gestionați contul și licențele dvs. Obsidian.

**Contul dvs.**

Vizualizați informațiile contului dvs., inclusiv numele de utilizator și adresa de e-mail. Selectați **[Gestionați](https://obsidian.md/account)** pentru a accesa setările contului, sau selectați **Deconectare** pentru a vă delogare din aplicație.

**Licență Catalyst**

Vizualizați starea licenței dvs. Catalyst. Dacă aveți o [[Licența Catalyst]] activă, nivelul licenței dvs. apare aici.

**Licență comercială**

Dacă susțineți [Obsidian pentru companii](<https://obsidian.md/blog/free-for-work/>), selectați **Activați** pentru a introduce o cheie de licență comercială, sau selectați **[Cumpărați](https://obsidian.md/account/commercial)** pentru a achiziționa o licență. Selectați **[[Licență comercială|Aflați mai multe]]** pentru informații despre licențele comerciale.

### Formate

Alegeți cum sunt afișate datele și orele în aplicație, de exemplu în [[Proprietăți|proprietățile]] de tip dată.

- **Formatul datei** — Stabilește cum sunt afișate datele. Implicit, se folosesc setările regionale ale sistemului.
- **Prima zi a săptămânii** — Stabilește ziua cu care începe săptămâna în calendare. Opțiunea este disponibilă doar pe desktop, deoarece pe mobil se folosește selectorul de dată al sistemului.
- **Format orar de 24 de ore** — Afișează orele ca `14:00` în loc de `2:00 PM`.
- **Cifre** — Stabilește cifrele folosite în numele notelor zilnice, în șabloane și în alte date formatate. Această setare apare dacă limba dvs. are cifre proprii, cum este cazul limbilor arabă și bengaleză.

### Avansat

#### Notifică dacă pornirea durează mai mult decât se așteaptă

Atunci când este activată, Obsidian afișează o notificare dacă pornirea este neobișnuit de lentă. Notificarea include informații de diagnosticare despre cauza întârzierii. Selectați pictograma de cronometru ![[lucide-timer.svg#icon]] de lângă această setare pentru a [[Ajutor și suport#Verificarea timpului de pornire|verifica timpul de pornire]].

## Editor

Pagina Editor conține setări pentru modul în care vizualizați și editați notele.

### Comutați întotdeauna la filele nou create

Atunci când deschideți o legătură într-o filă nouă, comutați imediat la aceasta.

### Alegeți modul implicit al filelor nou create

Modul implicit în care se deschide o filă nouă cu un fișier Markdown. Opțiunile includ:

- **Citire** — Afișează nota fără sintaxa Markdown. Consultați [[Moduri de vizualizare și editare#Modul de citire|Modul de citire]].
- **Editare** — Formatează textul Markdown pe măsură ce scrieți. Consultați [[Moduri de vizualizare și editare#Modul de previzualizare în direct|Modul de previzualizare în direct]].
- **Sursă** — Afișează întreaga sintaxă Markdown. Consultați [[Moduri de vizualizare și editare#Modul sursă|Modul sursă]].

### Afișați modul de editare în bara de stare

Afișați comutatorul modului de editare în [[Bara de status|bara de stare]].

### Afișaj

#### Lungimea lizibilă a liniei

Limitați lungimea maximă a liniei. Mai puțin conținut încape pe ecran, dar blocurile lungi de text sunt mai lizibile.

#### Întreruperi de linie stricte

Specificațiile Markdown ignoră [[Sintaxă de bază pentru formatare#Întreruperi de linie|întreruperile de linie]] simple în modul de citire. Dezactivați această opțiune pentru a face vizibile întreruperile de linie simple.

#### Proprietăți în document

Alegeți modul în care sunt afișate [[Proprietăți|proprietățile]] în partea de sus a notelor. Selectați **sursă** pentru a afișa proprietățile ca YAML brut.

#### Plierea titlurilor

[[Pliere|Pliați]] tot conținutul aflat sub un titlu selectând pictograma de restrângere de lângă acesta.

### Permiteți plierea indentărilor

[[Pliere|Pliați]] o parte a unei indentări, precum listele, selectând pictograma de restrângere.

#### Afișați numerele liniilor

Afișați numerele liniilor în marginea editorului.

#### Afișați ghidurile de indentare

Afișați liniile de relație verticală dintre elementele listei.

#### De la dreapta la stânga (RTL)

Setează direcția implicită a textului notelor de la dreapta la stânga.

#### Împerechere automată a parantezelor

Împerechează automat parantezele și ghilimelele.

#### Împerechere automată a sintaxei Markdown

Împerechează automat simbolurile pentru text îngroșat, cursiv, cod și altele.

#### Liste inteligente

Setează automat indentarea și plasează corect elementele listei.

#### Indentați folosind tab-uri

Folosiți taste de tabulare pentru a indenta atunci când apăsați tasta Tab. Dezactivați pentru a indenta folosind 4 spații.

#### Convertiți codul HTML lipit în Markdown

Convertește automat codul HTML în Markdown atunci când este lipit sau tras și plasat de pe pagini web. 

Folosiți `Ctrl/Cmd+Shift+V` pentru a lipi codul HTML fără a-l converti.

### Comportament

#### Verificatorul ortografic

Activați verificatorul ortografic. Selectați pictograma roată dințată pentru a elimina elementele salvate din dicționarul personalizat.

#### Limbile verificatorului ortografic

**Windows și Linux:**

Alegeți limbile pe care le va folosi verificatorul ortografic. Selectați pictograma plus (+) pentru a adăuga limbi. Pentru a elimina o limbă, selectați X-ul de lângă aceasta.

**macOS:**

Verificatorul ortografic nativ detectează automat limba folosită de sistemul de operare.

#### Setați dimensiunea caracterului de tabulație

Numărul de spații pe care îl va reprezenta un caracter de tabulație.

### Avansat

#### Activați modul Vim

Folosiți combinațiile de taste Vim la editare.

## Fișiere și legături

Pagina Fișiere și legături conține setări pentru gestionarea fișierelor, legături și comportamentul seifului.

### Locația implicită pentru notele noi

Unde sunt plasate notele nou create. Opțiunile includ:

- **Directorul seifului** — Notele sunt create în rădăcina seifului dvs.
- **Același director ca fișierul curent** — Notele sunt create în același director ca nota activă curentă.
- **În directorul specificat mai jos** — Notele sunt create într-un director specific ales de dvs.

Această setare nu se aplică atunci când o [[Legături interne|legătură internă]] include o cale de director. De exemplu, crearea `[[Projects/Three laws of motion]]` creează nota în directorul `Projects`, relativ la rădăcina seifului.

### Șablon implicit pentru notele noi

Alegeți o notă al cărei conținut va fi adăugat la fiecare notă goală pe care o creați, de exemplu cu **Notă nouă**, din exploratorul de fișiere, dintr-o pânză sau dintr-o legătură către o notă care încă nu există. [[Note zilnice|Notele zilnice]] și [[Creator de note unice|notele unice]] folosesc propriile șabloane.

### Locația implicită pentru atașamentele noi

Unde sunt plasate [[Atașamente|atașamentele]] nou adăugate. Opțiunile includ:

- **Directorul seifului** — Atașamentele sunt plasate în rădăcina seifului dvs.
- **În directorul specificat mai jos** — Atașamentele sunt plasate într-un director specific ales de dvs.
- **Același director ca fișierul curent** — Atașamentele sunt plasate în același director ca nota activă curentă.
- **Într-un subdirector din directorul curent** — Atașamentele sunt plasate într-un subdirector din directorul notei curente.

### Legături

#### Formatul noilor legături

Ce legături se inserează la generarea automată a [[Legături interne|legăturilor interne]]. Opțiunile includ:

- **Cea mai scurtă cale posibilă** — Folosește cea mai scurtă cale unică către fișierul legat.
- **Cale relativă la fișier** — Folosește o cale relativă la fișierul curent.
- **Cale absolută în seif** — Folosește calea completă de la rădăcina seifului.

#### Actualizați automat legăturile interne

Atunci când este activată, Obsidian actualizează automat legăturile interne atunci când redenumiți un fișier. Dezactivați pentru a fi întrebat dacă doriți să actualizați legăturile după redenumire.

#### Permiteți utilizarea legăturilor wiki

Generați automat legături wiki pentru `[[legături]]` și `![[imagini]]` în locul legăturilor și imaginilor Markdown. Dezactivați această opțiune pentru a genera în schimb legături Markdown.

#### Permiteți afișarea fișierelor indiferent de extensia acestora

Afișați fișierele cu orice extensie, chiar dacă Obsidian nu le poate deschide nativ, astfel încât să puteți crea legături către ele și să le vedeți în Exploratorul de fișiere și în Comutatorul rapid.

### Coș de gunoi

#### Confirmați ștergerea fișierelor

Cereți confirmare înainte de a șterge un fișier.

#### Alegeți destinația fișierelor șterse

Ce se întâmplă cu un fișier după ce îl ștergeți. Opțiunile includ:

- **Se mută în coșul de gunoi al sistemului de operare** — Fișierele sunt mutate în coșul de gunoi al sistemului dvs. de operare.
- **Se mută în coșul de gunoi al aplicației Obsidian** — Fișierele sunt mutate în directorul `.trash` din seiful dvs.
- **Se șterg permanent** — Fișierele sunt șterse definitiv și nu pot fi recuperate.

### Avansat

#### Alegeți fișierele care să fie excluse

Fișierele excluse vor fi ascunse în [[Caută]], [[Afișaj grafic]] și în Mențiunile nelegate ([[Referințe]] și [[Legături de ieșire]]), și mai puțin vizibile în [[Comutare rapidă]] și în sugestiile de legături. Selectați **Gestionați** pentru a configura fișierele excluse.

#### Suprascrieți directorul configurației

Folosiți un [[Directorul de configurare|director de configurare]] diferit de cel implicit. Trebuie să înceapă cu un punct.

#### Permiteți apelurile URI de retur

Activați utilizarea x-callback-url prin x-success sau x-error la gestionarea [[Obsidian URI|URI-urilor Obsidian]]. 

#### Reconstruiți cache-ul seifului

Reconstruiește [[Cum stochează Obsidian datele#Cache-ul de metadate|cache-ul de metadate]] al seifului. Reconstruirea cache-ului poate dura de la câteva secunde până la câteva minute, în funcție de dimensiunea seifului dvs. Selectați **Reconstruiți** pentru a începe procesul.

## Personalizare

Pagina Personalizare conține setări pentru a personaliza aspectul Obsidian.

### Alegeți schema de culoare implicită

Alegeți schema de culoare implicită a Obsidian. Opțiunile includ:

- **Se adaptează la sistem** — Se potrivește cu modul deschis sau întunecat al sistemului dvs. de operare.
- **Deschis** — Folosește modul deschis.
- **Întunecat** — Folosește modul întunecat.

### Alegeți culoarea de accent

Alegeți culoarea de accent folosită în întreaga aplicație. Selectați selectorul de culoare sau pictograma de resetare pentru a personaliza.

### Gestionați temele

Gestionați [[Teme|temele]] instalate și răsfoiți temele comunitare. Selectați **Gestionați** pentru a vizualiza și instala teme. Meniul derulant afișează tema activă curentă. Pictograma de director ![[lucide-folder-open.svg#icon]] deschide directorul temelor din [[Directorul de configurare|directorul de configurare]] al dvs.

### Numărul curent de teme comunitare

Afișează numărul de teme comunitare pe care le aveți instalate.

### Font

#### Fontul interfeței

Setează fontul de bază pentru întreaga aplicație Obsidian. Selectați **Gestionați** pentru a alege un font personalizat sau a introduce un nume de font.

#### Fontul textului

Setează fontul pentru vizualizările de editare și citire. Selectați **Gestionați** pentru a alege un font personalizat sau a introduce un nume de font.

#### Fontul monospațiat

Setează fontul pentru locuri precum blocurile de cod și proprietățile. Selectați **Gestionați** pentru a alege un font personalizat sau a introduce un nume de font.

#### Alegeți dimensiunea fontului

Dimensiunea fontului în pixeli, care afectează vizualizările de editare și citire. Selectați **−** sau **+** pentru a o modifica.

Dimensiunea fontului este salvată separat pe fiecare dispozitiv și nu se sincronizează prin [[Introducere în Obsidian Sync|Obsidian Sync]]. Pe mobil, textul și elementele interfeței se scalează, de asemenea, cu dimensiunea de text preferată a sistemului dvs., inclusiv dimensiunile de accesibilitate.

#### Reglați rapid dimensiunea fontului

Ajustați dimensiunea fontului folosind `Ctrl+Scroll` (Windows/Linux) sau `Cmd+Scroll` (macOS), sau folosind gestul de zoom cu ciupire pe trackpad. De asemenea, puteți folosi **Mărește dimensiunea fontului** și **Micșorează dimensiunea fontului** din [[Paleta de comenzi]], sau le puteți atribui [[Combinații de taste|combinații de taste]].

### Interfață

#### Afișați titlul inline

Afișează numele fișierului ca titlu editabil, integrat cu conținutul fișierului. Titlul inline funcționează ca un titlu în cadrul Obsidian, dar nu adaugă un titlu în nota dvs.

#### Afișați bara de titlu a filei

Afișează antetul din partea de sus a fiecărei file.

#### Afișează panglica

Afișează bara de instrumente verticală de pe partea laterală a ferestrei. Aflați mai multe despre [[Panglică|panglică]].

#### Configurarea meniului panglicii

Configurați ce comenzi apar în meniul panglicii. Pe desktop, această setare apare când opțiunea **Afișează panglica** este activată. Pe mobil, apare pe tablete și pe telefoanele pe care opțiunea **Interfață nativă** este dezactivată.

> [!info]+ Configurarea panglicii pe mobil
> Pe mobil, personalizarea panglicii funcționează diferit. Consultați [[Panglică#Mobil|Personalizarea panglicii pe mobil]] pentru detalii.

### Mobil

#### Interfață nativă

Folosiți butoanele, meniurile și casetele de dialog ale sistemului. Opțiunea este activată implicit pe telefoanele cu iOS 26, Android 12 sau versiuni ulterioare ale acestor sisteme. Aflați mai multe despre [[Aplicația mobilă#Interfață nativă|interfața nativă]].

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

### Avansat

#### Alegeți nivelul de zoom

Controlează nivelul general de zoom al aplicației. Ajustați folosind cursorul.

#### Utilizați meniurile native

Meniurile din întreaga aplicație se vor potrivi cu sistemul de operare. Nu vor fi afectate de tema dvs.

#### Alegeți stilul cadrului ferestrei

Stabilește stilul barei de titlu a ferestrelor Obsidian. Necesită o repornire completă pentru a avea efect. Opțiunile includ:

- **Cadru Obsidian** — Folosește cadrul de fereastră personalizat al Obsidian.
- **Cadru nativ** — Folosește cadrul de fereastră implicit al sistemului dvs. de operare.
- **Cadru ascuns** — Ascunde complet bara de titlu.

#### Pictogramă personalizată a aplicației

Setați o pictogramă personalizată pentru aplicație. Selectați **Alegeți** pentru a selecta un fișier de pictogramă (`.icns`, `.ico`, `.png` sau `.svg`). Aflați mai multe despre [[Personalizare#Pictogramă personalizată a aplicației|pictogramele personalizate ale aplicației]].

#### Fereastră translucidă

Activați efectul de translucență pentru a spori senzația de profunzime. Se folosește cel mai bine cu modul întunecat. Nu este acceptat pe Linux.

> [!info]+ Doar pe macOS
> Această funcționalitate este concepută în principal pentru macOS. Aflați mai multe despre [[Personalizare#Translucență|translucență]].

#### Activați accelerarea grafică la nivel hardware

Activează accelerarea hardware, care folosește GPU-ul dvs. pentru a face Obsidian mai fluid. Dacă dezactivați această opțiune, performanța aplicației poate fi grav afectată, dar acest lucru poate rezolva unele probleme rare.

### Fragmente CSS

Gestionați și vizualizați [[Fragmente CSS|fragmentele CSS]] stocate în seiful dvs. Fragmentele CSS sunt stocate în `/vault/.obsidian/snippets/`. Selectați pictograma de reîmprospătare pentru a reîncărca fragmentele, sau pictograma de director ![[lucide-folder-open.svg#icon]] pentru a deschide directorul fragmentelor.

## Combinații de taste

Pagina [[Combinații de taste]] vă permite să vizualizați, să setați și să personalizați [[Comenzi rapide de editare|combinațiile de taste]] pentru comenzile din Obsidian.

Folosiți bara de căutare pentru a filtra comenzile și selectați pictograma de filtrare pentru a afișa doar comenzile cu combinații de taste asociate. Pentru a adăuga o combinație de taste, selectați pictograma plus (+) de lângă o comandă. Pentru a elimina o combinație de taste, selectați pictograma X de lângă combinația de taste.

## Module de bază

[[Module de bază]] sunt module încorporate, incluse implicit în Obsidian. Fiecare modul adaugă o funcționalitate specifică aplicației.

Pentru a activa sau dezactiva un modul de bază, selectați comutatorul de lângă numele modulului. Selectați pictograma plus ![[lucide-plus-circle.svg#icon]] pentru a vizualiza [[Combinații de taste]] pentru modul. Selectați pictograma de setări ![[lucide-settings.svg#icon]] pentru a deschide pagina de setări a modulului.

Folosiți bara de căutare pentru a filtra modulele după nume.

## Module comunitare

[[Module comunitare]] sunt module terțe create de comunitatea Obsidian. Răsfoiți și instalați module selectând **Răsfoiți**.

### Modul restricționat

[[Securitatea modulelor#Modul restricționat|Modul restricționat]] dezactivează toate modulele comunitare, din motive de securitate. Selectați **Activați și reîncărcați** pentru a activa modul restricționat.

### Module curente

Afișează numărul de module comunitare pe care le aveți instalate. Selectați **Verificați actualizările** pentru a căuta actualizări ale modulelor.

### Module instalate

Vizualizați și gestionați modulele comunitare instalate. Folosiți bara de căutare pentru a filtra modulele după nume. Fiecare modul are pictograme pentru setări, combinații de taste, finanțare, dezinstalare, precum și un comutator pentru activare sau dezactivare.
