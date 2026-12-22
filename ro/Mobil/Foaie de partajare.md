---
permalink: share-sheet
description: Capturează conținut din pagini web și alte aplicații în seiful tău Obsidian folosind foaia de partajare (Share Sheet).
---
Foaia de partajare din Obsidian îți permite să capturezi conținut din pagini web. Funcționează și cu aplicații precum YouTube și alte rețele sociale.

## iOS

> [!note]
> - Foaia de partajare nativă este disponibilă pe iOS și iPadOS 18 și versiuni ulterioare.
> - Funcționalitățile Foii de partajare descrise în această secțiune necesită Obsidian 1.13.0 sau o versiune ulterioară.

Folosește Foaia de partajare pentru a trimite rapid conținut dintr-o altă aplicație către Obsidian:

1. Într-o altă aplicație, apasă butonul **Partajare**.
2. Selectează **Obsidian**.
3. Alege o Destinație.
4. Verifică sau editează conținutul capturat.
5. Apasă **Salvează**.

![[ios-share-sheet-extension.png#phone|300]]

### Destinații

Destinațiile îți permit să decizi unde ar trebui să ajungă conținutul partajat înainte de a-l salva.

Destinațiile pot captura către:

- **Notă nouă** — Creează o notă nouă într-un seif sau director.
- **Notă zilnică** — Adaugă conținut la sfârșitul sau la începutul notiței zilnice de astăzi.
- **Notă marcată** — Adaugă conținut la sfârșitul sau la începutul unei notițe marcate.
- **Notă** — Alege o notă existentă din seiful tău.
- **Marcaj nou** — Salvează un URL partajat în marcajele Obsidian.

![[ios-share-sheet-locations.png#phone|300]]

### Personalizarea destinațiilor

Poți crea Destinații pentru fluxuri de lucru obișnuite, cum ar fi salvarea articolelor într-un inbox, adăugarea citatelor la nota zilnică sau adăugarea legăturilor la marcaje.

Pentru a personaliza Destinațiile:

1. Deschide Obsidian din Foaia de partajare iOS.
2. Apasă pe Destinația curentă din bara de instrumente.
3. Apasă butonul **+** pentru a crea o Destinație nouă sau selectează o Destinație existentă pentru a o edita.
4. Alege seiful, comportamentul și setările opționale.

În funcție de tipul de `Comportament`, poți configura opțiuni precum:

- Director
- Șablon
- Grup de marcaje
- Poziția de adăugare la sfârșit sau la început
- Dacă legăturile partajate capturează **Text complet** sau doar **URL-ul**

![[ios-share-sheet-add-location.png#phone|300]]

### Utilizarea unui șablon la partajare

Poți folosi un șablon atunci când partajezi conținut din Foaia de partajare. Șabloanele îți permit să formatezi conținutul web capturat cu detalii precum titlul paginii, autorul, site-ul sursă și data publicării.

Pentru a configura o Destinație cu un șablon:

1. Deschide Obsidian din Foaia de partajare iOS.
2. Apasă pe Destinația curentă din bara de instrumente.
3. Apasă butonul **+** pentru a crea o Destinație nouă.
4. Introdu un nume pentru Destinație.
5. Selectează un seif.
6. Setează **Comportament** la **Notă nouă**.
7. În secțiunea **Opțional**, apasă **Șablon**.
8. Selectează o notă din seiful tău pentru a o folosi ca șablon.
9. Apasă **Salvează** pentru a salva Destinația.

![[ios-share-sheet-set-template.png#phone|300]]

Când partajezi o legătură folosind această Destinație, Obsidian aplică mai întâi șablonul, apoi adaugă conținutul partajat.

Substituenți de șablon acceptați:

| Substituent | Descriere |
| --- | --- |
| `{{author}}` | Autorul articolului |
| `{{description}}` | Descrierea sau rezumatul articolului |
| `{{domain}}` | Numele de domeniu al site-ului web |
| `{{favicon}}` | URL-ul favicon-ului site-ului web |
| `{{image}}` | URL-ul imaginii principale a articolului |
| `{{published}}` | Data publicării articolului, folosind formatul implicit de dată |
| `{{published: YYYY-MM-DD}}` | Data publicării folosind un format personalizat de dată |
| `{{site}}` | Numele site-ului web |
| `{{title}}` | Titlul articolului |
| `{{url}}` | URL-ul articolului |
| `{{wordCount}}` | Numărul total de cuvinte din conținutul extras |

Poți folosi și substituenții standard de dată și oră din șabloane:

| Substituent | Descriere |
| --- | --- |
| `{{date}}` | Data curentă |
| `{{date: YYYY-MM-DD}}` | Data curentă folosind un format personalizat |
| `{{time}}` | Ora curentă |
| `{{time: HH:mm}}` | Ora curentă folosind un format personalizat |
