---
permalink: embeds
cssclasses:
  - soft-embed
aliases:
  - Embed files
---
I file incorporati mostrano il loro contenuto direttamente nella nota e si aggiornano quando il file di origine cambia.

Per incorporare un file nel tuo vault, aggiungi un punto esclamativo (`!`) davanti a un [[Collegamenti interni|collegamento interno]]. Puoi incorporare file in uno qualsiasi dei [[Formati di file accettati]].

> [!tip]- Incorpora con trascina e rilascia
> Su desktop, puoi anche trascinare e rilasciare i file supportati direttamente nella tua nota per incorporarli automaticamente.

## Incorporare una nota in un'altra nota

Per incorporare una nota:

```md
![[Collegamenti interni]]
```

Puoi anche incorporare [[Collegamenti interni#Collegare un'intestazione in una nota|intestazioni]] e [[Collegamenti interni#Collegare un blocco in una nota|blocchi]] specifici.

```md
![[Collegamenti interni#^b15695]]
```

Il testo seguente è un esempio di un blocco incorporato:

![[Collegamenti interni#^b15695]]

## Incorporare un'immagine in una nota

Per incorporare un'immagine:

```md
![[Engelbart.jpg]]
```

![[Engelbart.jpg#outline]]

Puoi modificare le dimensioni dell'immagine aggiungendo `|640x480` alla destinazione del collegamento, dove 640 è la larghezza e 480 è l'altezza.

```md
![[Engelbart.jpg|100x145]]
```

Se specifichi solo la larghezza, l'immagine viene ridimensionata in base alle sue proporzioni originali. Ad esempio, `![[Engelbart.jpg|100]]`.

![[Engelbart.jpg#outline|100]]

Puoi anche incorporare un'immagine ospitata esternamente utilizzando un collegamento Markdown. Puoi controllare la larghezza e l'altezza allo stesso modo di un collegamento wiki.

```md
![250](https://publish-01.obsidian.md/access/f786db9fac45774fa4f0d8112e232d67/Attachments/Engelbart.jpg)
```

![250](https://publish-01.obsidian.md/access/f786db9fac45774fa4f0d8112e232d67/Attachments/Engelbart.jpg)

### Invertire un'immagine in modalità scura

Aggiungi `#invert` alla destinazione del collegamento per invertire i colori di un'immagine in modalità scura. Questo mantiene leggibile l'inchiostro nero su sfondo trasparente, ad esempio in un disegno o un diagramma.

```md
![[Drawing.png#invert]]
```

Per impostare anche la larghezza, aggiungila dopo `#invert`. Ad esempio, `![[Drawing.png#invert|300]]`.

## Incorporare un file audio in una nota

Per incorporare un file audio:

```md
![[Excerpt from Mother of All Demos (1968).ogg]]
```

![[Excerpt from Mother of All Demos (1968).ogg]]

## Incorporare un PDF in una nota

Per incorporare un PDF:

```md
![[Document.pdf]]
```

Puoi anche aprire una pagina specifica del PDF aggiungendo `#page=N` alla destinazione del collegamento, dove `N` è il numero della pagina:

```md
![[Document.pdf#page=3]]
```

Puoi anche specificare l'altezza in pixel per il visualizzatore PDF incorporato aggiungendo `#height=[number]` al collegamento. Ad esempio:

```md
![[Document.pdf#height=400]]
```

Per combinare le opzioni di pagina e altezza, separale con `&`:

```md
![[Document.pdf#page=3&height=400]]
```

Per ulteriori informazioni sulla visualizzazione e la ricerca nei PDF, consulta [[PDF]].

## Incorporare un canvas in una nota

Per incorporare un [[Lavagna|canvas]]:

```md
![[My canvas.canvas]]
```

> [!info]+ I canvas incorporati mostrano solo le forme
> I canvas incorporati mostrano le forme ma non il testo all'interno delle card. Per visualizzare il canvas completo, aprilo direttamente.

## Incorporare un elenco in una nota

Per incorporare un elenco da una nota diversa, aggiungi prima un [[Collegamenti interni#Collegare un blocco in una nota|identificatore di blocco]] al tuo elenco:

```md

- elemento elenco 1
- elemento elenco 2

^my-list-id
```

Poi collega all'elenco usando l'identificatore di blocco:

```md
![[La mia nota#^my-list-id]]
```

## Incorporare risultati di ricerca

![[Cerca#Incorporare i risultati di ricerca in una nota]]
