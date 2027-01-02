---
permalink: import/notion
aliases:
  - Import from Notion
cssclasses:
  - soft-embed
---
Obsidian îți permite să îți migrezi cu ușurință datele din Notion folosind [[Importator|modulul Importator]]. Acest lucru îți convertește spațiul de lucru Notion în fișiere Markdown durabile, pe care le poți folosi offline cu Obsidian și cu multe alte aplicații.

Obsidian oferă două moduri de a-ți importa datele din Notion:

1. **Contul Notion (recomandat)** se conectează direct la spațiul tău de lucru și îți permite să păstrezi bazele de date și formulele, care sunt convertite în [[Introducere în Baze|Baze]]. Necesită un token de integrare Notion și o conexiune la internet.
2. **Importul de fișiere** folosește fișierele de export `.zip` din Notion. Nu păstrează bazele de date, dar nu necesită un token de API sau o conexiune la internet.

## Personalizarea paginilor importate

Ambele metode de import afișează o previzualizare înainte de începerea importului. Poți edita șablonul generat sau alege un șablon Markdown din seiful tău. Setările precum coperta și numele proprietăților bazei de date actualizează proprietățile generate afișate în previzualizare. Vezi [[Șabloane pentru importator]].

## Importul din contul tău Notion

### Creează un token de acces API Notion

Pentru a accesa datele tale din Notion prin API, ai nevoie de un token de acces. Acest pas durează aproximativ două minute.

Token-ul este un șir lung de cifre și litere, care de obicei începe cu `ntn_...`, care îți va permite să îți descarci datele din Notion.

1. Conectează-te la panoul tău [Notion Connections](https://app.notion.com/developers/connections).
2. Alege **Conexiune nouă**.
	1. Dă conexiunii tale un nume, de exemplu „Personal”. Poate fi folosit orice nume.
	2. Alege **Token de acces** ca metodă de autentificare.
	3. La **Se poate instala în**, alege spațiul de lucru pe care dorești să îl exporți.

![[notion-integration.png#interface]]

3. Apasă **Creează conexiunea**.
4. În fila **Configurare**, token-ul tău API este accesibil în câmpul **Token de acces**.
5. Selectează **Afișează**, apoi **Copiază**.
6. Salvează token-ul într-un loc sigur, precum administratorul tău de parole.

![[notion-token.png#interface]]

Apoi, acordă conexiunii tale acces la paginile și bazele de date Notion pe care dorești să le imporți.

1. Mergi la fila **Acces la conținut** a conexiunii pe care tocmai ai creat-o.
2. Adaugă paginile și bazele de date pe care dorești să le imporți.

![[notion-content.png#interface]]

Acum îți poți converti datele folosind modulul Importator pentru Obsidian.

### Importă-ți datele din Notion prin API

Vei avea nevoie de modulul oficial Obsidian [[Importator]], pe care îl poți [instala aici](obsidian://show-plugin?id=obsidian-importer).

1. Deschide **[[Setări]]**.
2. Mergi la **Module comunitare** și [instalează Importatorul](obsidian://show-plugin?id=obsidian-importer).
3. Activează modulul Importator.
4. Deschide Importatorul din Setări sau din [[Paleta de comenzi|paleta de comenzi]].
5. La **Format fișier** selectează **Notion (API)**
6. La **Token API**, apasă **Legați...** pentru a adăuga un secret nou. Pentru **ID**, dă-i un nume precum `notion`, iar în câmpul **Secret** lipește valoarea din câmpul **Token de acces** din Notion.
7. Apasă **Încarcă** pentru a alege bazele de date și paginile pe care dorești să le imporți.
8. Revizuiește și modifică opțiunile de import.
9. Selectează **Importă** pentru a revizui șablonul generat și a previzualiza exemple din paginile tale.
10. Selectează **Importă** din nou și așteaptă finalizarea importului.

### Limitări

> [!info] Importul prin API este nou
> Importul prin API din Notion este nou. Din cauza complexității spațiilor de lucru Notion, este posibil ca unele cazuri limită să nu fi fost luate în considerare. Dacă întâmpini probleme cu conversia, [trimite un raport de eroare](https://github.com/obsidianmd/obsidian-importer/issues) ca să îl putem îmbunătăți. 

Din cauza limitelor de rată ale API-ului Notion, importul spațiilor de lucru mari poate dura considerabil. Te rugăm să ai răbdare.

Din cauza limitărilor API-ului Notion, unele date nu sunt disponibile sau nu pot fi convertite:

- Vizualizările bazelor de date altele decât cele de tip panou nu sunt importate, iar panourile nu își păstrează filtrele, sortările sau subgrupurile.
- Pe un panou grupat după o proprietate de tip selecție multiplă, persoană sau relație, un card cu mai multe valori ajunge într-o singură coloană pentru acea combinație de valori.
- [Sursele de date conectate](https://developers.notion.com/docs/working-with-databases#additional-types-of-databases) nu sunt importate: *„API-ul Notion nu acceptă în prezent sursele de date conectate. Când partajezi o bază de date cu integrarea ta, asigură-te că aceasta conține sursa de date originală!”*
- Funcțiile `People`: `name()` și `email()`
- Funcțiile `Text`: `style()` și `unstyle()`

În plus, Importatorul va face următoarele modificări:

- Paginile fără pagini sau baze de date subordonate vor fi importate ca `[nume-fișier].md` în loc de `[nume-fișier]/[nume-fișier].md`.
- Bazele de date sunt întotdeauna reprezentate ca directoare numite `[nume bază de date]`, cu un fișier `[nume bază de date].base` în interior. Baza conține o vizualizare tabel cu fiecare proprietate și, în Obsidian 1.14 și versiunile ulterioare, o [[Vizualizare Kanban|vizualizare Kanban]] pentru fiecare panou Notion, grupată după aceeași proprietate.

## Importul fișierelor Notion (.zip)

Importul de fișiere este o metodă alternativă de a-ți importa datele din Notion. Această metodă nu păstrează bazele de date, dar nu necesită un token de API sau o conexiune la internet.

### Exportă-ți datele din Notion

Pentru a-ți pregăti datele pentru import, va trebui să îți exporți întregul spațiu de lucru folosind formatul de export HTML al Notion. Îți recomandăm să nu folosești exportul Markdown al Notion, deoarece omite date importante. Trebuie să ai acces de administrator la spațiul de lucru Notion pentru a exporta tot conținutul spațiului de lucru.

1. Mergi la **Setări** din partea de sus a barei laterale Notion.
2. La **Spațiu de lucru** selectează **General**.
3. Găsește și selectează **Exportă tot conținutul spațiului de lucru**.
4. La **Format de export** selectează **HTML**.
5. Alege **Include totul**.
6. Activează **Creează directoare pentru subpagini**.
7. Vei primi un fișier `.zip` prin e-mail sau direct în browser.

![[notion-export.png#interface]]

![[notion-export-2.png#interface]]

### Importă-ți fișierul .zip din Notion

Vei avea nevoie de modulul oficial Obsidian [[Importator]], pe care îl poți [instala aici](obsidian://show-plugin?id=obsidian-importer).

1. Deschide **[[Setări]]**.
2. Mergi la **Module comunitare** și [instalează Importatorul](obsidian://show-plugin?id=obsidian-importer).
3. Activează modulul Importator.
4. Deschide Importatorul din Setări sau din [[Paleta de comenzi|paleta de comenzi]].
5. La **Format fișier** selectează **Notion (.zip)**
6. Alege fișierul `.zip` cu fișierele Notion pe care dorești să le imporți. *Este recomandat să îți imporți tot conținutul din Notion o singură dată, astfel încât legăturile interne să poată fi reconciliate corect.*
7. _Opțional_, selectează un director pentru import. Paginile și bazele de date Notion vor fi imbricate în acest director.
8. Activează **Salvează paginile părinte în subdirectoare** pentru a păstra structura Notion. *Reține că în Notion poți scrie conținut în directoare, ceea ce nu este posibil în Obsidian, iar aceste pagini vor fi adăugate ca subpagini în cadrul directorului.*
9. Selectează **Importă** pentru a revizui șablonul generat și a previzualiza exemple din paginile tale.
10. Selectează **Importă** din nou și așteaptă finalizarea importului.

### Depanare

Dacă întâmpini probleme la importul din Notion:

- Asigură-te că folosești **HTML** ca format de export în Notion, **nu Markdown**.
- Dacă Obsidian pare să se blocheze în timpul importului, dezactivează modulele comunitare și încearcă din nou.

Ai întâmpinat altceva? Caută în [depozitul Importatorului](https://github.com/obsidianmd/obsidian-importer/issues) pentru a vedea dacă alții au întâmpinat aceeași problemă.

#### Importul spațiilor de lucru mari

Dacă imporți un spațiu de lucru cu mai mulți gigaocteți de date, exportul din Notion poate conține fișiere `.zip` imbricate. În acest caz, poți vedea un mesaj de eroare de import care arată cam așa:

```
Import failed {id}.zip/{id}-Part-1.zip undefined.
```

Dacă vezi această eroare, poți dezarhiva fișierul din Notion și apoi poți importa fișierele `Export-{id}-Part-1.zip` imbricate.

## Șabloane

Folosește [[Șabloane pentru importator|șabloanele pentru importator]] pentru a configura complet modul în care sunt importate datele tale din Notion.

![[Șabloane pentru importator#Variabile]]
