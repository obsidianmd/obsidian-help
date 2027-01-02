---
permalink: import/evernote
aliases:
  - Import from Evernote
cssclasses:
  - soft-embed
---
Obsidian îți permite să îți migrezi cu ușurință notele din Evernote folosind [[Importator|modulul Importator]]. Acest lucru îți va converti datele din Evernote în fișiere Markdown durabile pe care le poți folosi cu Obsidian și cu multe alte aplicații.

## Exportă-ți datele din Evernote

Obsidian folosește formatul de export al Evernote, fișiere `.enex`.

Poți găsi instrucțiunile Evernote pentru exportul datelor tale [pe site-ul Evernote](https://help.evernote.com/hc/en-us/articles/209005557-Export-notes-and-notebooks-as-ENEX-or-HTML). Această metodă îți permite să exporți notebook-uri întregi din clientul desktop.

1. Mergi la ecranul Blocnotesuri.
2. Apasă pe **Mai multe acțiuni** ( `•••` ) și alege **Exportă blocnotesul...**
3. Selectează **ENEX** ca format de fișier.
3. Alege o locație pentru fișierul `.enex` exportat.

## Importă-ți datele din Evernote în Obsidian

Vei avea nevoie de modulul oficial Obsidian [[Importator]], pe care îl poți [instala aici](obsidian://show-plugin?id=obsidian-importer).

1. Deschideți **[[Setări]]**.
2. Mergi la **Module comunitare** și [instalează Importatorul](obsidian://show-plugin?id=obsidian-importer).
3. Activați modulul Importator.
4. Deschideți Importatorul din Setări sau folosind [[Paleta de comenzi]].
5. La **Format fișier** alege **Evernote (.enex)**.
6. Selectează locația fișierului tău de rezervă Evernote.
7. Selectează **Importă** pentru a examina șablonul generat și a previzualiza exemple din notele tale.
8. Selectează **Importă** din nou și așteaptă finalizarea importului.

## Opțiuni de import

### Menține ierarhia etichetelor

Exportul din Evernote nu păstrează ierarhia etichetelor. Pentru a păstra ierarhia etichetelor tale, poți „aplatiza” etichetele separate prin „/”. De exemplu, presupunând că ai următoarea structură de etichete:

```
ParentTag
    ChildTag
```

Ce trebuie să faci pentru a păstra etichetele asociate în Obsidian este:

1. Apasă clic dreapta pe ChildTag.
2. Selectează „Redenumește”.
3. Redenumește-o `ParentTag/ChildTag`.

### Gestionarea stivelor de notebook-uri

Deoarece procesul de export este limitat la notebook-uri individuale, fișierul de export implicit nu conține informații despre stivele de notebook-uri. Totuși, modulul de import poate recunoaște tipare în numele fișierului enex pentru a recrea stivele de notebook-uri sub formă de directoare.

Presupunând că ai un notebook numit ```NotebookA``` într-o stivă numită ```Stack1```, poți recrea o stivă de notebook-uri redenumind fișierul enex în ```Stack1@@@NotebookA```.

Rezultatul este că notele convertite vor fi generate în directorul Stack1/NotebookA.

## Șabloane

Folosește [[Șabloane pentru importator|șabloanele pentru importator]] pentru a configura complet modul în care datele tale din Evernote sunt importate.

![[Șabloane pentru importator#Variabile]]
