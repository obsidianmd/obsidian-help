---
permalink: sidebar
publish: true
mobile: true
description: Lär dig om Obsidians vänstra och högra sidofält och hur du hanterar flikar och flikgrupper.
---
Obsidian har två sidofält: ett vänster sidofält och ett höger sidofält. Sidofält innehåller flikar som skapats av tillägg, som [[Bakåtlänkar]], [[Utgående länkar]] och [[Filutforskare|Filutforskaren]]. På datorer kan du även dra anteckningar till sidofältet för att hålla dem synliga bredvid din huvudredigerare.

På datorer och större surfplattor kan det vänstra sidofältet även visa [[Ribbon]]. På mobiler och mindre surfplattor är sidofälten [[#Öppna dolda sidofält|kollapsade som standard]].

## Öppna dolda sidofält

### Datorer och större surfplattor

På datorer och större surfplattor öppnar du ett kollapsat sidofält genom att välja ikonen för vänster expandering ![[obsidian-icon-side-bar-left.svg#icon]] eller höger expandering ![[obsidian-icon-side-bar-right.svg#icon]].

### Mobiler och mindre surfplattor

På mobiler och mindre surfplattor kan du öppna dolda sidofält på följande sätt:

- Svep åt höger för att öppna vänster sidofält eller åt vänster för att öppna höger sidofält
- Välj ikonen för vänster expandering ![[obsidian-icon-side-bar-left.svg#icon]] eller höger expandering ![[obsidian-icon-side-bar-right.svg#icon]] högst upp på skärmen
- Använd alternativen *Växla vänster sidofält* eller *Växla höger sidofält* i [[Kommandopalett|Kommandopaletten]].

## Flikar

Som standard skapar tillägg nya flikar istället för nya [[#Flikgrupper]].

Du kan växla mellan flikar genom att välja ikonen. Ett verktygstips visas för att hjälpa dig identifiera flikar.

I varje panel kan du bara se en flik åt gången. Vissa åtgärder visar automatiskt en flik. Till exempel, när du väljer en tagg, öppnas dess flik.

### Öppna eller återöppna flikar

Det finns flera sätt att lägga till flikar i dina sidofält:

- **Aktivera ett tillägg**: Många tillägg skapar automatiskt sidofältsflikar när de aktiveras. Gå till **Inställningar → Användartillägg** (eller **Grundtillägg**) och aktivera tillägget för den flik du vill ha.
- **Kör ett kommando**: Använd [[Kommandopalett|Kommandopaletten]] för att söka efter kommandon som öppnar specifika flikar. Sök till exempel efter "Bakåtlänkar" eller "Utgående länkar" för att öppna dessa flikar.
- **Dra en anteckning** (endast dator): På datorer kan du dra en anteckning från [[Filutforskare|Filutforskaren]] eller från en redigeringsflik till sidofältet för att öppna den där.

Om du har stängt en flik och vill få tillbaka den, kan samma metoder återöppna den.

### Stäng flikar

Vissa flikar kan stängas via högerklicksmenyn, medan andra inte kan det. Om du inte vill se en flik som inte kan stängas, överväg att inaktivera det relevanta tillägget eller kollapsa sidofältet genom att välja pilikonen.

### Ordna om flikar

Du kan dra och släppa flikikoner för att ordna om dem inom en grupp av flikar.

På datorer kan du även dra flikar från sidofältet till huvudredigeringsområdet för att öppna dem där.

### Fäst flikar

Du kan fästa en flik i sidofältet för att styra hur den uppdateras när du interagerar med andra delar av appen.

För att fästa eller lossa en flik i sidofältet, dra fliken till eller från sidofältet.

Beteendet för en fäst flik i sidofältet beror på dess innehållstyp:

- **Anteckningar och Bases**: En fäst flik med en anteckning eller en base stannar på plats. Nya anteckningar öppnas som separata flikar i huvudredigeraren istället för att ersätta den fästa fliken.
- **Paneler** (som [[Bakåtlänkar]] eller [[Utgående länkar]]): En fäst panel förblir fokuserad på den senast valda anteckningen. Att välja en annan anteckning uppdaterar inte den fästa panelen.

För information om att fästa flikar i huvudredigeraren, se [[Flikar#Fäst en flik|Fäst en flik]].

## Flikgrupper

Du kan ha flera flikgrupper i sidofältet.

### Skapa flikgrupper

För att skapa en ny flikgrupp, dra ikonen för en flik ovanför eller under en befintlig flikgrupp. Det markerade området visar var den nya flikgruppen kommer att skapas.

### Stäng flikgrupper

För att stänga en flikgrupp kan du [[#Stäng flikar|stänga alla flikar i den]], eller dra alla flikar i gruppen via deras ikoner och släppa dem i befintliga flikgrupper.

När bara flikområdet i en flikgrupp är markerat, kommer den dragna fliken att sammanfogas med andra flikar i den gruppen.
