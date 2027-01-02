---
permalink: install
aliases:
  - installation
  - Download og installer Obsidian
  - Kom i gang/Download og installer Obsidian
---
Obsidian er tilgængelig på alle større computer- og mobilplatforme. Her er alle de understøttede måder, du kan downloade og installere Obsidian på.

## Installation af Obsidian på Windows

1. Åbn din browser og gå til [Hent Obsidian](https://obsidian.md/download).
2. Under **Windows** klikker du på **Universal** for at downloade installationsfilen.
3. Åbn installationsfilen og følg instruktionerne.
4. Åbn Obsidian på samme måde som du ville åbne enhver anden applikation.

## Installation af Obsidian på macOS

1. Åbn din browser og gå til [Hent Obsidian](https://obsidian.md/download).
2. Under **macOS** klikker du på **Universal** for at downloade installationsfilen.
3. Åbn installationsfilen.
4. I vinduet der åbnes, trækker du Obsidian til Applikationsmappen.
5. Åbn Obsidian på samme måde som du ville åbne enhver anden applikation.

## Installation af Obsidian på Linux

Hvis du benytter Linux, kan du installere Obsidian på flere måder. Følg instruktionerne til det pakkesystem du anvender.

### Installation af Obsidian ved hjælp af Snap

1. Åbn din browser og gå til [Hent Obsidian](https://obsidian.md/download).
2. Under **Linux** klikker du på **Snap** for at downloade installationsfilen.
3. Åbn et terminalvindue og naviger til den mappe, hvor du har downloadet installationsfilen.
4. I terminalvinduet skal du køre nedenstående kommando for at installere Snap-pakken: (Flaget `--dangerous` er påkrævet, fordi Canonical, firmaet der udviklede Snap, ikke har gennemgået vores pakke. Flaget `--classic` giver Obsidian adgang uden for sandkassen, hvor dine noter er gemt.)

   ```bash
   snap install obsidian_<version>_<arch>.snap --dangerous --classic
   ```

5. Åbn Obsidian på samme måde som du ville åbne enhver anden applikation.

### Installation af Obsidian ved hjælp af AppImage

1. Åbn din browser og gå til [Hent Obsidian](https://obsidian.md/download).
2. Under **Linux** klikker du på **AppImage** for at downloade installationsfilen.
3. Åbn et terminalvindue og naviger til den mappe, hvor du har downloadet installationsfilen.
4. I terminalvinduet skal du køre nedenstående kommando for at åbne Obsidian:

   ```bash
   chmod u+x Obsidian-<version>.AppImage
   ./Obsidian-<version>.AppImage --no-sandbox
   ```
Note: På Chromebooks skal pakken `libnss3-dev` være installeret, ellers kan du få fejlbeskeden: `error while loading shared libraries: libnss3.so: cannot open shared object file: No such file or directory`.

### Installation af Obsidian ved hjælp af Flatpak

1. Kør følgende kommando i dit terminalvindue for at installere Obsidian:

   ```bash
   flatpak install flathub md.obsidian.Obsidian
   ```

2. Åbn Obsidian ved at køre følgende kommando:

   ```bash
   flatpak run md.obsidian.Obsidian
   ```

## Installation af Obsidian på Android

1. Find Obsidian i [Play Butikken](https://play.google.com/store/apps/details?id=md.obsidian).
2. Tryk på **Installer** for at downloade appen.
3. Åbn Obsidian på samme måde som du ville åbne enhver anden applikation.

Du kan også downloade APK-filen til Android fra siden [Hent Obsidian](https://obsidian.md/download).

## Installation af Obsidian på iPhone og iPad

1. Find Obsidian i [App Store](https://apps.apple.com/us/app/obsidian-connected-notes/id1557175442).
2. Tryk på **Hent** for at downloade appen.
3. Åbn Obsidian på samme måde som du ville åbne enhver anden applikation.
