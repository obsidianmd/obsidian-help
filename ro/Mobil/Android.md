---
permalink: android
aliases:
  - Obsidian for Android
  - Obsidian pentru Android
---
Aplicația mobilă Obsidian pentru Android aduce funcții puternice de luare de notițe pe dispozitivul tău Android. O poți descărca din [Google Play](https://play.google.com/store/apps/details?id=md.obsidian) sau ca [fișier APK](https://obsidian.md/download).
Suportă versiunile Android 6.0 și mai noi.

Această pagină acoperă funcțiile specifice Android, inclusiv opțiunile de stocare a seifului, plăcuțele din Setările rapide și scurtăturile de aplicație. Vezi și [[Widgeturi]] și [[Captură rapidă]].

## Sync

Pentru a sincroniza notele tale cu Obsidian pe Android, vezi [[Sincronizează-ți notițele pe toate dispozitivele]].

## Locația seifului

Când lansezi Obsidian pe Android, ți se va cere să alegi unde ar trebui stocate datele seifului tău. Poți alege **stocare pe dispozitiv** (recomandat) sau **stocare a aplicației**.

### Stocare pe dispozitiv

Cu opțiunea **stocare pe dispozitiv**, datele tale sunt stocate într-o locație partajată pe dispozitivul tău. Acest lucru permite ca seiful tău Obsidian să fie accesat de alte aplicații și servicii, cum ar fi instrumentele terțe de [[Sincronizează-ți notițele pe toate dispozitivele|sincronizare]].

Aceasta este opțiunea recomandată, deoarece oferă o compatibilitate mai bună cu instrumentele de sincronizare și asigură că datele tale persistă chiar dacă dezinstalezi aplicația. Totuși, această opțiune necesită permisiuni suplimentare pentru a accesa fișierele dispozitivului tău.

Din cauza limitărilor Android, Obsidian va solicita acces la „Toate fișierele” pentru a funcționa în mod fiabil. Google recomandă acest lucru pentru aplicații precum Obsidian, considerate „aplicații de gestionare a documentelor”. [Aflați mai multe](https://developer.android.com/training/data-storage/manage-all-files).

Aplicația folosește această permisiune doar pentru a te ajuta să-ți accesezi datele de pe dispozitiv. Datele tale nu ne sunt niciodată accesibile nouă. Pentru a afla mai multe despre cum îți protejăm datele și îți asigurăm confidențialitatea, vizitează pagina noastră de [Securitate](https://obsidian.md/security).

### Stocare a aplicației

Cu opțiunea **stocare a aplicației**, datele tale sunt stocate în spațiul de stocare privat al aplicației Obsidian. Astfel, datele tale rămân izolate de alte aplicații, pentru confidențialitate sporită.

Aceasta este o opțiune bună dacă nu folosești niciun instrument extern de sincronizare și preferi o izolare mai strictă la nivel de aplicație pentru notele tale.

Cu această opțiune poți folosi [[Introducere în Obsidian Sync|Obsidian Sync]] și module de sincronizare terțe disponibile prin [[Module comunitare]], dar nu poți folosi instrumente precum Syncthing, care se bazează pe stocare partajată.

> [!warning] Dezinstalarea Obsidian îți va șterge notele locale dacă folosești stocarea în aplicație
> Dacă folosești opțiunea **Stocare a aplicației**, datele locale ale seifului tău vor fi șterse dacă dezinstalezi aplicația. Datele seifului tău Obsidian de pe alte dispozitive nu vor fi șterse.

## Plăcuțe Setări rapide

Necesită Android 7.0 sau o versiune mai nouă.

Adaugă o plăcuță Obsidian în Setările rapide pentru acces rapid la aplicație din zona de notificări.

- **Captură rapidă 1–4** — Deschide [[Captură rapidă]] folosind o destinație sau un tip de captură configurat.
- **Deschide o notă** — Deschide o notă anume.
- **Notă nouă** — Creează o notă nouă.
- **Notă zilnică** — Deschide nota zilnică de astăzi.
- **Căutare** — Deschide căutarea.
- **Deschide Obsidian** — Lansează aplicația Obsidian.

> [!note] Notă
> Poți adăuga o singură plăcuță Setări rapide de fiecare tip.

Plăcuțele folosesc aceleași opțiuni ca widget-urile corespunzătoare. Plăcuța **Deschide o notă** include **Seif**, **Notă** și **Deschide în**, dar nu opțiunile de afișare ale widget-ului Vizualizare notă.

### Adaugă o plăcuță

1. Deschide zona de notificări, de obicei trăgând în jos din bara de stare. S-ar putea să fie nevoie să tragi încă o dată pentru a vedea mai multe opțiuni.
2. Selectează **Editare** în plăcuțele Setări rapide.
3. Găsește o plăcuță Obsidian, apoi trage-o unde dorești.
4. Pentru a configura o plăcuță, atinge și menține apăsat pe ea.

Plăcuțele Notă nouă, Notă zilnică și Căutare funcționează imediat ce le adaugi. Apăsarea uneia execută acțiunea sa în loc să deschidă configurarea, folosind seiful deschis curent, cu excepția cazului în care ai ales un seif anume. Eliminarea unei plăcuțe îi șterge setările.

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
