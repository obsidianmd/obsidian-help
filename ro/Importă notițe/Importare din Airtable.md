---
permalink: import/airtable
cssclasses:
  - soft-embed
---
Obsidian îți permite să migrezi datele din Airtable folosind [[Importator|modulul Importator]]. Acesta convertește bazele tale Airtable în fișiere Markdown durabile pe care le poți folosi offline cu Obsidian și multe alte aplicații.

Fiecare tabel devine un director de notițe cu o notiță per înregistrare, plus un fișier [[Introducere în Baze|Bază]] care recreează tabelul și vizualizările sale. Deoarece folosește API-ul Airtable, importul necesită un token de acces personal și o conexiune la internet.

## Creează un token de acces personal Airtable

Pentru a accesa datele tale Airtable prin API, ai nevoie de un token de acces personal. Acest pas durează aproximativ două minute.

Tokenul este un șir lung de numere și litere care începe de obicei cu `pat...` și care îți va permite să descarci datele din Airtable.

1. Autentifică-te în Airtable și mergi la pagina [Tokeni de acces personal](https://airtable.com/create/tokens) din setările contului tău.
2. Alege **Creează un token nou**.
3. Dă tokenului un nume, de ex. „Obsidian". Poate fi folosit orice nume.
4. La **Permisiuni**, adaugă `data.records:read` și `schema.bases:read`.
5. La **Acces**, adaugă bazele pe care vrei să le importi sau alege toate bazele dintr-un spațiu de lucru.
6. Alege **Creează tokenul**, apoi **Copiază** pentru a copia tokenul.
7. Salvează tokenul într-un loc sigur, cum ar fi managerul tău de parole.

Airtable afișează tokenul o singură dată. Dacă îl pierzi, creează unul nou.

## Importă datele tale Airtable

Vei avea nevoie de modulul oficial Obsidian [[Importator]], pe care îl poți [instala de aici](obsidian://show-plugin?id=obsidian-importer).

1. Deschide **[[Setări]]**.
2. Mergi la **Module comunitare** și [instalează Importator](obsidian://show-plugin?id=obsidian-importer).
3. Activează modulul Importator.
4. Deschide Importatorul din Setări sau folosind [[Paleta de comenzi|paleta de comenzi]].
5. La **Formatul fișierului** selectează **Airtable**.
6. La **Token de acces personal Airtable**, dă clic pe **Legați...** pentru a adăuga un secret nou. Pentru **ID**, dă-i un nume precum `airtable`, iar pentru **Secret** lipește tokenul tău de acces personal.
7. Dă clic pe **Încarcă** pentru a naviga prin bazele tale, apoi selectează tabelele pe care vrei să le importi.
8. Revizuiește și editează opțiunile de import.
9. Selectează **Import** pentru a configura cum vor fi convertite câmpurile tale în notițe cu [[Proprietăți|proprietăți]].
10. Selectează **Continuă** pentru a revizui șablonul generat și a previzualiza exemple din înregistrările tale.
11. Selectează **Import** și așteaptă finalizarea importului.

## Opțiuni de import

- **Convertește formulele** — alege dacă câmpurile de tip formulă, căutare, agregare și numărare sunt rescrise ca [[Formule|formule Baze]], cu revenire la valoarea calculată de Airtable când nu există un echivalent, sau importate doar ca valori statice.
- **Descarcă atașamentele** — salvează fișierele atașate în seiful tău, folosind setările tale pentru directorul de atașamente și formatul legăturilor. Când este dezactivat, sau când descărcarea eșuează, notița face legătura către URL-ul fișierului de pe Airtable.
- **Numele proprietății pentru vizualizări** — proprietatea care înregistrează căror vizualizări Airtable aparține o înregistrare. Fiecare vizualizare din Baza generată filtrează pe baza acestei proprietăți. Implicit este `Views`.
- **Salvează ID-ul înregistrării Airtable** — adaugă o proprietate `airtable-id` astfel încât importurile viitoare să poată recunoaște înregistrările după ce notițele lor au fost mutate sau redenumite.

## Configurează cum sunt importate câmpurile Airtable

În pasul de configurare a câmpurilor, poți alege cum este importat fiecare câmp.

Implicit, fiecare câmp Airtable devine o proprietate. Poți redenumi sau elimina proprietăți și le poți schimba valorile înainte de a continua la previzualizarea șablonului.

Câmpul primar al fiecărui tabel furnizează numele implicit al notiței. Poți edita șablonul numelui notiței din pasul de previzualizare. Înregistrările sunt întotdeauna plasate într-un director denumit după tabelul lor.

Consultă [[Șabloane pentru importator]] pentru a personaliza Markdown-ul generat.

## Ce se importă

Pentru o bază numită `Projects` cu un tabel `Tasks`, importatorul creează:

```
Airtable/
	Projects/
		Tasks.base
		Tasks/
			Write the proposal.md
			Review the draft.md
```

- O notiță per înregistrare, cu câmpul primar ca titlu al notiței și celelalte câmpuri ale înregistrării ca [[Proprietăți|proprietăți]].
- Un fișier `.base` per tabel, cu fiecare vizualizare Airtable mapată la o [[Afișaje|vizualizare Baze]]:
	- **Grilă** devine un [[Afișaj tabel]].
	- **Galerie** devine [[Afișaj carduri]].
	- **Listă** devine un [[Afișaj listă]].
	- **Kanban** devine o [[Vizualizare Kanban]] în Obsidian 1.14 și versiunile ulterioare. Airtable nu specifică după ce câmp este grupat un kanban, deci [[Vizualizare Kanban#Grupează cardurile în coloane|alege o proprietate după care să grupezi]] după import. Importul repetat păstrează alegerea ta.
- Tipurile de câmpuri Airtable sunt mapate la tipuri de proprietăți Obsidian, fără a suprascrie tipurile pe care le-ai setat deja.
- Înregistrările legate devin legături către notițele corespunzătoare.
- Atașamentele sunt descărcate în seiful tău folosind setările seifului.


## Limitări

Din cauza limitelor privind frecvența cererilor către API-ul Airtable, importul bazelor mari poate dura un timp considerabil. Te rugăm să ai răbdare.

Din cauza limitărilor API-ului Airtable, unele date nu sunt disponibile sau nu pot fi convertite:

- Valorile câmpurilor de agregare nu sunt importate. API-ul nu expune operația de agregare folosită pentru a calcula valoarea câmpului, deci doar numele proprietății este scris, împreună cu o formulă Baze acolo unde schema câmpului expune o expresie.
- Formulele care folosesc funcții pentru care Obsidian nu are echivalent, cum ar fi `SWITCH`, `FIND`, `REGEX_EXTRACT` și `SQRT`, revin la valoarea statică din Airtable.
- Doar vizualizările de tip grilă, galerie, listă și kanban sunt importate. Alte tipuri de vizualizări, cum ar fi calendarul, cronologia și diagrama Gantt, sunt ignorate.
- Legăturile către înregistrări din tabelele pe care nu le-ai selectat devin titlul simplu al înregistrării în loc de o legătură.
- Designurile de interfață, automatizările, comentariile și istoricul revizuirilor nu sunt importate.

## Depanare

Dacă întâmpini probleme cu conversia, [trimite un raport de eroare](https://github.com/obsidianmd/obsidian-importer/issues) pentru ca noi să îl putem îmbunătăți.
