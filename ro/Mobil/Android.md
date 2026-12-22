---
permalink: android
aliases:
  - Obsidian for Android
  - Obsidian pentru Android
---
Aplicația mobilă Obsidian pentru Android aduce funcții puternice de luare de notițe pe dispozitivul tău Android. O poți descărca din [Google Play](https://play.google.com/store/apps/details?id=md.obsidian) sau ca [fișier APK](https://obsidian.md/download).
Suportă versiunile Android 6.0 și mai noi.

Această pagină acoperă funcțiile specifice Android, inclusiv widget-uri, plăcuțe Setări rapide și scurtăturile.

## Sync

Pentru a sincroniza notele tale cu Obsidian pe Android, vezi [[Sincronizează-ți notițele pe toate dispozitivele]].

## Locația seifului

Când lansezi Obsidian pe Android, ți se va cere să alegi unde ar trebui stocate datele seifului tău. Poți alege **stocarea pe dispozitiv** (recomandat) sau **stocarea în aplicație**.

### Stocarea pe dispozitiv

Cu opțiunea **stocare pe dispozitiv**, datele tale sunt stocate într-o locație partajată pe dispozitivul tău. Acest lucru permite ca seiful tău Obsidian să fie accesat de alte aplicații și servicii, cum ar fi instrumentele terțe de [[Sincronizează-ți notițele pe toate dispozitivele|sincronizare]].

Aceasta este opțiunea recomandată, deoarece oferă o compatibilitate mai bună cu instrumentele de sincronizare și asigură că datele tale persistă chiar dacă dezinstalezi aplicația. Totuși, această opțiune necesită permisiuni suplimentare pentru a accesa fișierele dispozitivului tău.

Din cauza limitărilor Android, Obsidian va solicita acces „Toate fișierele" pentru a funcționa în mod fiabil. Google recomandă acest lucru pentru aplicații precum Obsidian, considerate „aplicații de gestionare a documentelor". [Află mai multe](https://developer.android.com/training/data-storage/manage-all-files).

Aplicația folosește această permisiune doar pentru a te ajuta să-ți accesezi datele de pe dispozitiv. Datele tale nu ne sunt niciodată accesibile nouă. Pentru a afla mai multe despre cum îți protejăm datele și îți asigurăm confidențialitatea, vizitează pagina noastră de [Securitate](https://obsidian.md/security).

### Stocarea în aplicație

Cu opțiunea **stocare în aplicație**, datele tale sunt stocate în spațiul de stocare privat al aplicației Obsidian. Astfel, datele tale rămân izolate de alte aplicații, pentru confidențialitate sporită.

Aceasta este o opțiune bună dacă nu folosești niciun instrument extern de sincronizare și preferi o izolare mai strictă la nivel de aplicație pentru notele tale.

Cu această opțiune poți folosi [[Introducere în Obsidian Sync|Obsidian Sync]] și module de sincronizare terțe disponibile prin [[Module comunitare]], dar nu poți folosi instrumente precum Syncthing, care se bazează pe stocare partajată.

> [!warning] Dezinstalarea Obsidian îți va șterge notele locale dacă folosești stocarea în aplicație
> Dacă folosești opțiunea **Stocare în aplicație**, datele locale ale seifului tău vor fi șterse dacă dezinstalezi aplicația. Datele seifului tău Obsidian de pe alte dispozitive nu vor fi șterse.

## Widget-uri

Obsidian pentru Android oferă mai multe opțiuni de widget-uri pentru a accesa rapid seifurile și notele tale de pe ecranul de start. Widget-urile disponibile includ:

- **Vizualizare notă** — Afișează o notă și conținutul ei pe ecranul de start. Widget-ul redă formatarea Markdown obișnuită, ascunde metadatele inițiale și se limitează la 500 de rânduri. Apasă pe widget pentru a deschide nota selectată.
- **Notă nouă** — Creează o notă nouă într-un seif.
- **Notă zilnică** — Deschide nota zilnică de astăzi.
- **Caută** — Deschide căutarea într-un seif.
- **Deschide Obsidian** — Lansează aplicația Obsidian.

### Adaugă un widget

1. Atinge și menține apăsată o zonă liberă pe ecranul tău de start.
2. Selectează **Widget-uri**.
3. Găsește Obsidian, apoi selectează widget-ul pe care vrei să-l adaugi.

> [!note] Notă
> Widget-urile Obsidian pot fi redimensionate și au dimensiunea implicită 2x1. Pentru a redimensiona un widget, atinge și menține apăsat pe el, apoi trage mânerele de redimensionare.

Poți adăuga mai multe widget-uri de același tip pentru a deschide note diferite sau a rula căutări diferite.

### Personalizarea widget-urilor

Pentru a configura un widget, atinge și menține apăsat pe el pe ecranul tău de start, apoi selectează **Editează** sau **Configurează**.

> [!note] Notă
> Când selectezi un seif, alege unul din listă sau selectează **Seiful deschis curent** pentru a folosi orice seif este deschis când folosești widget-ul.
>
> **Seiful deschis curent** este disponibil pentru widget-urile Notă nouă, Notă zilnică și Caută.
>
> ![[android-currently-open-vault-selection.png|400]]

Opțiuni de configurare pentru widget-ul **Vizualizare notă**:

![[android-view-note-configuration.png|400]]

Opțiuni de configurare pentru widget-ul **Notă nouă**:

![[android-new-note-configuration.png|400]]

Opțiuni de configurare pentru widget-ul **Notă zilnică**:

![[android-daily-note-configuration.png|400]]

Opțiuni de configurare pentru widget-ul **Caută**:

![[android-search-configuration.png|400]]

> [!note] Actualizare de la o versiune anterioară
> Widget-urile create într-o versiune anterioară pot afișa **Apasă pentru a deschide Obsidian o dată pentru a actualiza**. Deschide Obsidian pentru a finaliza actualizarea lor.

## Plăcuțe Setări rapide

Necesită Android 7.0 sau o versiune mai nouă.

Adaugă o plăcuță Obsidian în Setările rapide pentru acces rapid la aplicație din zona de notificări.

- **Deschide o notă** — Deschide o notă anume.
- **Notă nouă** — Creează o notă nouă.
- **Notă zilnică** — Deschide nota zilnică de astăzi.
- **Caută** — Deschide căutarea.
- **Deschide Obsidian** — Lansează aplicația Obsidian.

> [!note] Notă
> Poți adăuga o singură plăcuță Setări rapide de fiecare tip.

Plăcuțele folosesc aceleași opțiuni ca widget-urile corespunzătoare. Plăcuța **Deschide o notă** include **Seif**, **Notă** și **Deschide în**, dar nu opțiunile de afișare ale widget-ului Vizualizare notă.

### Adaugă o plăcuță

1. Deschide zona de notificări, de obicei trăgând în jos din bara de stare. S-ar putea să fie nevoie să tragi încă o dată pentru a vedea mai multe opțiuni.
2. Selectează **Editează** în plăcuțele Setări rapide.
3. Găsește o plăcuță Obsidian, apoi trage-o unde dorești.
4. Pentru a configura o plăcuță, atinge și menține apăsat pe ea.

Plăcuțele Notă nouă, Notă zilnică și Caută funcționează imediat ce le adaugi. Apăsarea uneia execută acțiunea sa în loc să deschidă configurarea, folosind seiful deschis curent, cu excepția cazului în care ai ales un seif anume. Eliminarea unei plăcuțe îi șterge setările.

![[android-tiles.png|400]]

## Scurtături de aplicație

Necesită Android 7.1 sau o versiune mai nouă.

Obsidian oferă scurtături de aplicație pe care le poți accesa în mai multe moduri:

- Atinge și menține apăsat pe pictograma aplicației Obsidian.
- Trage o scurtătură pe ecranul tău de start.
- Caută Obsidian în lansatorul tău.

Scurtături disponibile:

- **Notă nouă** — Creează o notă nouă în seiful tău.
- **Gestionează seifurile** — Deschide selectorul de seifuri pentru a comuta între seifuri.
- **Astăzi** — Deschide nota zilnică de astăzi. (Necesită modulul integrat Note zilnice)
- **Notă unică nouă** — Creează o notă unică nouă. (Necesită modulul integrat Creator de note unice)

![[android-app-shortcuts.png|400]]

> [!note] Notă
> Scurtăturile din Obsidian 1.11 nu sunt configurabile și vor fi revizuite în versiuni ulterioare pentru a oferi opțiuni mai dinamice, adaptate notelor tale specifice.
