---
permalink: plugins/graph
aliases:
  - plugins/grafvisning
  - Plugins/Grafvisning
publish: true
mobile: true
---
Grafvisning er et [[Kerneplugins|kerneplugin]], der lader dig visualisere sammenhængene mellem dine noter i din boks.

For at åbne grafvisning skal du åbne [[Fastgjorte kommandoer|kommandopaletten]] og køre **Grafvisning: Åbn grafvisning**.

- Cirkler repræsenterer noter eller _noder_.
- Linjer repræsenterer [[Interne links|interne links]] mellem to noder.

Jo flere noder, der refererer til en given node, jo større vises den.

Sådan interagerer du med noter i grafen:

- Før musemarkøren over hver cirkel for at fremhæve notens forbindelser.
- Klik på en note i grafen for at åbne noten.
- Højreklik på en note for at åbne kontekstmenuen med de funktioner, der er tilgængelige for den note.

For at navigere rundt i grafen:

- Zoom ind og ud ved at benytte musens hjul eller med tasterne `+` og `-`.
- Flyt grafen ved at trække den med musen eller benytte tastaturets piletaster.

Hvis du holder Skift inde, når du navigerer via tastaturet, øges hastigheden.

## Indstillinger

Klik på tandhjulsikonet i øverste højre hjørne af grafvisningen for at åbne grafens indstillinger.

Klik på **Gendan standardindstillinger** i øverste højre hjørne af indstillingspanelet for at nulstille dine ændringer.

### Filtre

Denne sektion kontrollerer de noder, som skal vises i grafen.

- **Søg filer** lader dig filtrere noter baseret på en søgeforespørgsel. For at lære hvordan du kan skrive mere avancerede søgeforespørgsler, så kan du læse mere under [[Søg|søg]].
- Med **Tags** vælger du, om du vil vise tags i grafen eller ej.
- Med **Vedhæftninger** vælger du, om du vil vise vedhæftninger i grafen eller ej.
- Med **Kun eksisterende filer** vælger du, om du kun vil vise noter, som eksisterer i din boks. Da du kan linke til en note, der endnu ikke findes, kan det hjælpe med at begrænse grafen til de noter, du faktisk har i din boks.
- Med **Forældreløse** vælger du, om noter uden links skal vises.

> [!info] Ekskluderede filer
> Filer, der matcher dine mønstre under [[Indstillinger#Ekskluderede filer|Ekskluderede filer]], vises ikke i grafvisningen.

### Grupper

Du kan oprette grupper af noter med forskellige farver, så du kan skelne mellem dem.

Du opretter en ny gruppe ved at:

1. Klikke på **Ny gruppe**.
2. Skrive en søgeforespørgsel i søgefeltet for at finde de noter, du vil tilføje til gruppen.
3. Klikke på den farvede cirkel for at give gruppen en farve.

For at lære hvordan du kan skrive mere avancerede søgeforespørgsler, så kan du læse mere under [[Søg|søg]].

### Visning

Denne sektion kontrollerer, hvordan noder og links skal visualiseres i grafen.

- Med **Pile** vælger du, om retningen for hvert link skal vises.
- Med **Tærskel for tekstudtoning** kontrollerer du, hvor gennemsigtigt navnet på hver note vises.
- Med **Nodestørrelse** kontrollerer du størrelsen af den cirkel, som repræsenterer hver note.
- Med **Linktykkelse** kontrollerer du bredden på linjen for hvert link.
- Med **Animer** starter du en [[#Start en tidsforløbsanimation|tidsforløbsanimation]].

### Kræfter

Denne sektion kontrollerer de kræfter, som påvirker hver node i grafen.

- **Centreringskraft** kontrollerer, hvor kompakt grafen er. Jo højere værdi, jo mere cirkulær bliver grafen.
- **Frastødningskraft** kontrollerer, hvor meget en node skubber andre noder væk fra sig.
- **Linkkraft** kontrollerer trækket i hvert link. Hvis linket var en elastik, ville linkkraften kontrollere, hvor stram eller løs elastikken var.
- **Linkafstand** kontrollerer længden af linjerne mellem noterne.

## Start en tidsforløbsanimation

Noter og vedhæftninger vises i kronologisk rækkefølge efter deres oprettelsestidspunkt.

![[obsidian-graph-view.png#interface]]

## Lokal graf

Brug kommandoen **Åbn lokal graf** for at åbne en lokal grafvisning. Grafvisningen viser alle noter i din boks, mens en lokal grafvisning viser de noter, der er forbundet med den aktive note.

Den lokale grafvisning kan bruge alle de [[#Indstillinger|indstillinger]], der er tilgængelige i den globale grafvisning. Du kan også ændre dybden af den lokale graf. Hvert dybdeniveau viser noter, der er forbundet med de noter, som blev vist på det forrige niveau. Brug skyderen øverst i den lokale grafs filterpanel til at ændre dybden.
