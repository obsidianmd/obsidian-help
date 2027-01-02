---
permalink: publish/sites
aliases:
  - Manage sites
---
Această pagină explică cum să administrezi siteurile [[Introducere în Obsidian Publish|Obsidian Publish]].

Un site este o colecție de note găzduită de Obsidian Publish și disponibilă online, fie printr-o adresă Obsidian Publish, fie printr-un [[Domenii personalizate|domeniu personalizat]].

## Creează un site nou

> [!note] Numărul de siteuri pe care le poți avea în același timp este determinat de abonamentul tău Obsidian Publish. Înainte de a crea un site nou, asigură-te că abonamentul tău îl permite.

1. Deschide [[Paleta de comenzi]] și rulează **Publică: Publică schimbările**.
2. Dacă ai deja un site existent, apasă pe **Comută la alt site** ![[lucide-repeat.svg#icon]].
3. La **ID-ul siteului**, introdu calea pe care o vrei pentru site-ul tău. De exemplu, un site cu ID-ul `my-amazing-site` este disponibil la publish.obsidian.md/my-amazing-site.
4. Apasă pe **Creează**.

## Șterge un site existent

> [!note] Notele rămân în seiful tău chiar și după ce ștergi un site.

1. Deschide [[Paleta de comenzi]] și rulează **Publică: Publică schimbările**.
2. Apasă pe **Comută la alt site** ![[lucide-repeat.svg#icon]].
3. Apasă pe **Șterge siteul** ![[lucide-x.svg#icon]] din dreapta siteului pe care vrei să-l ștergi.
4. Apasă pe **Șterge** pentru a confirma.

## Comută între siteuri

1. Deschide [[Paleta de comenzi]] și rulează **Publică: Publică schimbările**.
2. Apasă pe **Comută la alt site** ![[lucide-repeat.svg#icon]].
3. Apasă pe **Alege** din dreapta siteului la care vrei să comuți.

## Schimbă ID-ul siteului

1. Deschide [[Paleta de comenzi]] și rulează **Publică: Publică schimbările**.
2. Apasă pe **Comută la alt site** ![[lucide-repeat.svg#icon]].
3. Apasă pe **Editați ID-ul siteului** ![[lucide-edit-3.svg#icon]] din dreapta siteului pe care vrei să-l editezi.
4. La **ID-ul siteului**, introdu noul ID pentru site-ul tău.
5. Apasă pe **Schimbă**.

## Vizualizează opțiunile siteului

1. Deschide [[Paleta de comenzi]] și rulează **Publică: Publică schimbările**.
2. În fereastra de dialog **Publică schimbările**, apasă pe **Schimbă opțiunile siteului** ![[lucide-cog.svg#icon]].

## Opțiunile siteului

### General

| Opțiune                          | Tip   | Descriere                                                                                                                |
| ------------------------------- | ------ | -------------------------------------------------------------------------------------------------------------------------- |
| Numele siteului                       | Câmp  | Numele public și titlul site-ului tău Obsidian Publish.                                                                   |
| Pagina principală                   | Câmp  | Locația fișierului Markdown pe care vrei să îl folosești ca pagină de start. |
| Siglă                            | Câmp  | Imaginea pe care vrei să o folosești ca banner pentru site-ul tău. Imaginea trebuie [[Publică-ți conținutul#Publică note\|să fie publicată]]. |
| Colaborare pe site              | Buton | Declară alți utilizatori cărora vrei să le acorzi acces pentru a-ți edita notele publicate. Utilizatorii trebuie să aibă un cont Obsidian.             |
| Domeniu personalizat                   | Buton | [[Domenii personalizate]] |
| Nu permite indexarea de către motoarele de căutare | Comutator | Împiedică motoarele de căutare care respectă regulile din fișierul `robots.txt` să îți acceseze paginile, prin adăugarea acestui fișier. |

### Aspect

| Opțiune            | Tip     | Descriere                                                                               |
|-------------------|----------|-------------------------------------------------------------------------------------------|
| Tema             | Meniu derulant | Alege cum este afișată tema pe site-ul tău dintre **Schema luminoasă**, **Schema întunecată** și **Adaptează la sistem**. |
| Comutator luminos/întunecat | Comutator   | Permite utilizatorilor să comute între **Schema luminoasă** și **Schema întunecată** cu un buton de pe site-ul tău. |

## Experiența de citire

| Opțiune               | Tip   | Descriere                                                                                |
|----------------------|--------|--------------------------------------------------------------------------------------------|
| Afișează previzualizarea plutitoare   | Comutator | Activează sau dezactivează previzualizarea paginii la trecerea cursorului peste o legătură internă activă. |
| Ascunde titlul paginii      | Comutator | Activează sau dezactivează afișarea titlului în linie al unei note publicate. |
| Lungimea rândului | Comutator | Activează sau dezactivează lungimea lizibilă a rândului pe site-ul tău. |
| Întreruperi de rând stricte   | Comutator | Activează sau dezactivează afișarea întreruperilor de rând simple pe site-ul tău. |
| Stivuiește paginile          | Comutator | Activează sau dezactivează [[File#Stivuirea grupurilor de file\|filele stivuite]] pe site-ul tău. |

### Componente

| Opțiune                 | Tip   | Descriere                                                                                                                          |
|------------------------|--------|--------------------------------------------------------------------------------------------------------------------------------------|
| Arată navigarea        | Comutator | Activează sau dezactivează vizualizarea [[Exploratorul de fișiere\|exploratorului de fișiere]] pe site-ul tău Obsidian Publish. |
| Personalizează navigarea   | Buton | [[Personalizează-ți site-ul#Personalizează navigarea\|Personalizează]] ordinea în care sunt listate fișierele tale, dacă opțiunea **Arată navigarea** este activată. |
| Afișează bara de căutare        | Comutator | Activează sau dezactivează o bară de căutare pe site-ul tău.                                                                         |
| Afișează graficul        | Comutator | Activează sau dezactivează vizualizarea grafică din bara laterală dreaptă a site-ului tău. |
| Afișează cuprinsul | Comutator | Activează sau dezactivează afișajul [[Sumar\|cuprinsului]] pe site-ul tău.                                                              |
| Afișează referințele         | Comutator | Activează sau dezactivează [[Referințe\|referințele]] pe site-ul tău.                                                                        |

### Alte setări ale site-ului

| Opțiune                         | Tip   | Descriere                                            |
| ------------------------------ | ------ | ------------------------------------------------------ |
| Parole                      | Buton | [[Securitate și confidențialitate#Add a site password\|Setează o parolă]] pentru a restricționa accesul la întregul tău site. |
| Cod de tracking Google Analytics | Câmp  | **Doar pentru URL-ul domeniului personalizat**. Introdu aici codul tău de tracking Google Analytics.                                                       |
