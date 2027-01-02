---
permalink: keyboard
publish: true
mobile: true
description: 'Utilizați și personalizați bara de instrumente a editorului, tastatura de formatare și Markdown Gamepad pe dispozitivele mobile.'
---
Pe [[iOS și iPadOS|iOS]] și [[Android]], Obsidian adaugă o bară de instrumente deasupra tastaturii sistemului și două tastaturi pentru editarea Markdown:

- [[#Bara de instrumente a editorului|Bara de instrumente a editorului]] inserează legături și atașamente și rulează comenzi.
- [[#Tastatura de formatare|Tastatura de formatare]] stilizează textul.
- [[#Gamepad-ul Markdown]] mută cursorul, selectează text și editează blocuri și tabele.

## Bara de instrumente a editorului

Bara de instrumente a editorului este rândul de butoane de deasupra tastaturii. Glisează la stânga sau la dreapta pe bara de instrumente pentru a vedea mai multe butoane.

![[ios-editor-toolbar.png|386]]

Implicit, aceasta conține următoarele butoane:

- ![[lucide-paperclip.svg#icon]] **Inserați un atașament** adaugă un fișier, desen, scanare sau fotografie. Vezi [[Atașamente#Adăugați un atașament pe mobil|Adaugă un atașament pe mobil]].
- ![[lucide-command.svg#icon]] **Comenzi** deschide o listă de comenzi în care poți căuta.
- ![[lucide-link.svg#icon]] **Adăugați legătură** adaugă o [[Legături interne|legătură internă]]. Apasă lung pe buton pentru a adăuga în schimb o încorporare sau o legătură externă.
- ![[lucide-undo-2.svg#icon]] **Anulează** și ![[lucide-redo-2.svg#icon]] **Refă** navighează înapoi și înainte prin editările tale.
- ![[obsidian-icon-upper-lowercase.svg#icon]] **Tastatură de formatare** deschide [[#Tastatura de formatare|tastatura de formatare]].
- ![[lucide-list-plus.svg#icon]] **Tastatură pentru blocuri** deschide [[#Gamepad-ul Markdown]].
- **Opțiuni contextuale** depind de poziția cursorului.

### Opțiuni contextuale

Bara de instrumente adaugă butoane când cursorul se află într-unul dintre aceste blocuri:

- **Listă** — Indentează sau anulează indentarea elementului, mută-l în sus sau în jos, sau schimbă tipul listei.
- **Tabel** — Adaugă sau șterge rânduri și coloane, sau mută un rând în sus sau în jos.
- **Bloc de cod** — Alege limbajul.
- **Explicație** — Alege tipul.

### Personalizează bara de instrumente a editorului

1. Deschide **[[Setări]] → Interfață → Bara de instrumente a editorului**.
2. Trage un buton pentru a-l muta sau elimină-le pe cele pe care nu le folosești.
3. Selectează **Adaugă o comandă...** pentru a adăuga un buton pentru o comandă.

Pentru a readuce un buton implicit, selectează-l sub **Setări implicite**. Pentru a anula toate modificările, selectează **Restaurați varianta implicită**.

### Personalizează lista de comenzi

Butonul **Comenzi** listează mai întâi comenzile alese de tine, urmate de celelalte pe care le poți rula. Pentru a alege care apar primele:

1. Deschide **[[Setări]] → Interfață → Comenzile editorului**.
2. Sub **Comenzi**, trage comenzile pentru a le reordona sau elimină-le pe cele pe care nu le folosești.
3. Pentru a adăuga o comandă de editare, selecteaz-o sub **Mai multe comenzi**. Pentru a adăuga orice altă comandă, selectează **Adaugă o comandă...**.

## Comutare între tastaturi

Tastatura de formatare și Gamepad-ul Markdown iau locul tastaturii sistemului. În timp ce editezi o notă, folosește butoanele din bara de instrumente a editorului:

- Selectează ![[obsidian-icon-upper-lowercase.svg#icon]] pentru a deschide tastatura de formatare.
- Selectează ![[lucide-list-plus.svg#icon]] pentru a deschide Gamepad-ul Markdown. În setări, acest buton se numește **Tastatură pentru blocuri**.
- Glisează la stânga sau la dreapta pe taste pentru a comuta între cele două. Pe Gamepad, începe glisarea din afara pad-urilor.
- Selectează din nou același buton pentru a reveni la tastatura sistemului.

Dacă nu vezi aceste butoane, [[#Personalizează bara de instrumente a editorului|adaugă-le înapoi pe bara de instrumente]].

## Tastatura de formatare

Selectează text, apoi selectează o tastă pentru a-l formata. Dacă nimic nu este selectat, formatul se aplică cuvântului de la cursor sau următorului text pe care îl tastezi.

![[ios-formatting-keyboard.png|400]]

- **Titluri** — Transformă linia într-un titlu sau înapoi în text de corp.
- **Text** — Îngroșat, cursiv, tăiat, cod și evidențiere. Alege culoarea de evidențiere cu tasta de lângă.
- **Liste** — Liste cu marcatori, numerotate și de sarcini. Indentează sau anulează indentarea unui element.
- **Legături** — Adaugă o [[Legături interne|legătură internă]] sau o legătură externă. Tastatura sistemului revine pentru a putea tasta.
- **Matematică și note de subsol** — Adaugă matematică inline sau o [[Sintaxă de bază pentru formatare#Note de subsol|notă de subsol]].

Selectează din nou o tastă evidențiată pentru a elimina acel format.

## Gamepad-ul Markdown

Gamepad-ul Markdown este dispus ca un controller de joc, cu un pad pe fiecare parte și taste între ele.

![[ios-markdown-gamepad.png|400]]

- **Pad-ul drept** — Mută cursorul în sus, în jos, la stânga sau la dreapta. Ține apăsată o direcție pentru a continua mișcarea.
- **Pad-ul stâng** — Mută linia în sus sau în jos și indentează sau anulează indentarea.
- **Tastele din mijloc** — Transformă linia într-o listă sau citat, sau inserează o [[Explicații|explicație]], bloc de cod, bloc matematic, încorporare sau tabel. Alege tipul de explicație sau limbajul codului cu tasta de lângă.
- **Coș de gunoi** — Șterge paragraful.
- **Selectează** — Activează sau dezactivează selecția. Această tastă este lângă **Coș de gunoi**.

### Selectează text

Când selecția este activată, pad-urile și tastele se schimbă:

![[ios-markdown-gamepad-select.png|400]]

- Pad-ul stâng mută începutul selecției, iar pad-ul drept mută sfârșitul.
- Tastele din mijloc decupează, copiază și lipesc.
- **Selectează blocul** selectează blocul de la cursor. Tasta se schimbă apoi în **Selectează tot** pentru întreaga notă, și apoi în **Deselectează tot**. Într-o celulă de tabel, selectează în schimb textul celulei.
- **Coș de gunoi** șterge textul selectat.

Selecția se dezactivează și când închizi tastatura.

### Editează tabele

Când cursorul se află într-un [[Sintaxă avansată de formatare#Tabele|tabel]], tastele se schimbă în comenzi de interfață pentru tabele:

![[ios-markdown-gamepad-table.png|400]]

- **Pad-ul stâng** — Mută rândul în sus sau în jos, sau coloana la stânga sau la dreapta.
- **Tastele din mijloc** — Adaugă, duplică sau șterge un rând sau o coloană și aliniază o coloană la stânga, centru sau dreapta. Selectează din nou alinierea activă pentru a o reseta.
- **Coș de gunoi** — Șterge tabelul.
