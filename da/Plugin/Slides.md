---
permalink: plugins/slides
aliases:
  - Plugins/Slides
---
Slides er et [[Kerneplugins|kerneplugin]], der lader dig oprette præsentationer fra dine noter. Sådan starter du en præsentation:

**Filmenu:**

- Højreklik på notens fane og klik på **Start præsentation**.

**Kommandopalet:**

1. Tryk på `Ctrl+P` (eller `Cmd+P` på macOS) for at åbne [[Fastgjorte kommandoer|kommandopaletten]].
2. Søg efter kommandoen **Start præsentation**.
3. Tryk på `Enter`, mens kommandoen er valgt, for at starte en præsentation ud fra den aktive note.

For at navigere mellem slides kan du klikke på venstre- og højrepilene i nederste højre hjørne eller trykke på venstre- og højrepiletasterne på dit tastatur.

Du kan også gå til næste slide ved at trykke på mellemrumstasten.

For at afslutte præsentationen kan du trykke på `Escape` eller klikke på krydsikonet i øverste højre hjørne af præsentationen.

Du kan anvende enhver gyldig Markdown-fil som en præsentation. For at adskille slides skal du skrive `---` i starten af en linje med et linjeskift både før og efter.

```md
# Præsentationer med Slides

Denne demo viser, hvordan man laver præsentationer ved hjælp af Slides.

---

## Formatering

Du kan anvende almindelig Markdown-formatering, fx *fremhævet* og **fed** tekst.

---

## Slides

Benyt `---` for at adskille slides.
```
