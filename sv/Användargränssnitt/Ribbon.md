---
permalink: ribbon
publish: true
mobile: true
description: 'Lär dig hur du använder menyfliksområdet, ett utrymme för vanliga kommandon i Obsidian, och anpassar det på dator och mobil.'
---
Ribbon fungerar som ett utrymme för vanliga kommandon i Obsidian.

På skrivbordet finns det i [[Sidofält#Öppna dolda sidofält|vänstra sidofältet]] och förblir synligt även när det vänstra sidofältet är stängt. Nya valv döljer ribbon på skrivbordet. För att aktivera det, se [[#Visa ribbon]].

På surfplattor finns det till vänster, precis som på skrivbordet, när **Visa ribbon** är aktiverat. På telefoner används i stället [[Navigering#Navigeringsfält|navigeringsfältet]], där du kan lägga till knappar för de kommandon du använder mest.

## Åtgärder

Varje åtgärd representeras av en ikon i ribbon. Hovring över dessa ikoner visar en inforuta, medan val av dem aktiverar den associerade åtgärden. På surfplattor kan du trycka på dessa ikoner för att aktivera dem.

När ribbon är dolt kan du köra de flesta av dess åtgärder från [[Kommandopalett|kommandopaletten]]. Valvväxlaren, hjälp och [[Inställningar]] finns i [[Hantera valv|Valvprofilen]] längst ned i det vänstra sidofältet.

## Anpassa ribbon

Din anpassade ribbon-layout sparas mellan sessioner. Den synkroniseras med andra enheter och mobilappen när appinställningar (i filerna `workspace.json` och `workspace-mobile.json`) synkroniseras.

### Skrivbord

I skrivbordsversionen kan du anpassa ribbon på följande sätt:

- Ändra ordningen på ribbon-åtgärder genom att dra och släppa ikonerna.
- För att dölja specifika åtgärder, högerklicka på ett tomt utrymme i ribbon och avmarkera de åtgärder du vill dölja.

#### Dölj ribbon

Du kan dölja ribbon på något av dessa sätt:

- Högerklicka på ribbon och välj **Dölj ribbon**.
- I appmenyn, välj **Vy** → **Ribbon**.
- Öppna **[[Inställningar]]** → **Gränssnitt** och inaktivera **Visa ribbon**.

#### Visa ribbon

För att visa ribbon på vänstra sidan av fönstret, använd något av dessa:

- I appmenyn, välj **Vy** → **Ribbon**.
- Högerklicka på knappen för att växla vänster sidofält ![[obsidian-icon-side-bar-left.svg#icon]] och välj **Ribbon**.
- Öppna **[[Inställningar]]** → **Gränssnitt** och aktivera **Visa ribbon**.

> [!tip] Anpassad CSS
> Om du använder ett gemenskapstema eller anpassad CSS, se till att det inte döljer ribbon genom anpassade stilregler.

### Surfplattor

1. Öppna **[[Inställningar]] → Gränssnitt → Konfiguration av ribbon-menyn**.
2. Dra i ![[lucide-menu.svg#icon]] för att flytta en åtgärd, eller tryck på ![[lucide-x.svg#icon]] för att dölja den.
3. Visa en dold åtgärd genom att välja den under **Övriga ribbon-element**.
