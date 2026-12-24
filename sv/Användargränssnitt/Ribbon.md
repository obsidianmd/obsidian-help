---
permalink: ribbon
publish: true
mobile: true
description: 'Lär dig hur du använder menyfliksområdet, ett utrymme för vanliga kommandon i Obsidian, och anpassar det på dator och mobil.'
---
Ribbon fungerar som ett utrymme för vanliga kommandon i Obsidian.

På skrivbordet finns det i [[Sidofält#Öppna dolda sidofält|vänstra sidofältet]] och förblir synligt även när det vänstra sidofältet är stängt. Nya valv döljer ribbon på skrivbordet. För att aktivera det, se [[#Visa ribbon]].

På surfplattor finns det till vänster, precis som på skrivbordet, när **Visa ribbon** är aktiverat. Telefoner har inget ribbon som standard. Kör dess åtgärder från [[Kommandopalett|kommandopaletten]], eller lägg till dem i [[Navigering#Navigeringsfält|navigeringsfältet]].

## Åtgärder

Varje åtgärd representeras av en ikon i ribbon. Hovring över dessa ikoner visar en inforuta, medan val av dem aktiverar den associerade åtgärden. På mobilen kan du trycka på dessa ikoner för att aktivera dem.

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
- I appmenyn, välj **Visa** → **Ribbon**.
- Öppna **[[Inställningar]]** → **Gränssnitt** och inaktivera **Visa ribbon**.

#### Visa ribbon

För att visa ribbon på vänstra sidan av fönstret, använd något av dessa:

- I appmenyn, välj **Visa** → **Ribbon**.
- Högerklicka på knappen för att växla vänster sidofält ![[obsidian-icon-side-bar-left.svg#icon]] och välj **Ribbon**.
- Öppna **[[Inställningar]]** → **Gränssnitt** och aktivera **Visa ribbon**.

> [!tip] Anpassad CSS
> Om du använder ett gemenskapstema eller anpassad CSS, se till att det inte döljer ribbon genom anpassade stilregler.

### Mobil

> [!note] Systemets gränssnitt
> På telefoner visas dessa inställningar bara när [[Mobilapp#Systemets gränssnitt|systemets gränssnitt]] är avstängt. För att öppna ribbon-menyn, välj **Öppna meny** ![[lucide-menu.svg#icon]] i slutet av navigeringsfältet.

I mobilversionen av Obsidian kan du utföra snabbåtkomståtgärder, ordna om objekt och anpassa ribbon-menyn. Följ dessa steg för att komma åt dessa anpassningar:

1. Öppna Obsidians **[[Inställningar]]** ![[lucide-cog.svg#icon]].
2. Välj **Gränssnitt**.
3. Välj **Konfiguration av ribbon-menyn**.

#### Snabbåtkomst

Som standard är snabbåtkomstalternativet inställt på "Öppna ribbon-menyn" vid ett *kort tryck*. Om du väljer ett annat alternativ som din snabbåtkomst:

- Det valda alternativet aktiveras med ett *kort tryck*.
- Åtkomsten till ribbon-menyn ändras till ett *långt tryck*.

> [!info] Snabbåtkomstalternativ beror på Obsidian-inställningarna och grundtilläggen du har aktiverat.

#### Ordna om och synlighet

För att ändra ordningen på objekt i ribbon-menyn, tryck och håll knappen **dra och släpp** ![[lucide-menu.svg#icon]] och flytta det valda objektet uppåt eller nedåt.

Du kan visa eller dölja objekt i ribbon-menyn med den röda knappen **ta bort** ![[lucide-minus-circle.svg#icon]] eller den gröna knappen **lägg till** ![[lucide-plus-circle.svg#icon]] för att växla deras synlighet.

 ![[ribbon-rearrange-visibility.jpeg#interface]]
