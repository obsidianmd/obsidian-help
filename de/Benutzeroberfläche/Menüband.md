---
permalink: ribbon
publish: true
mobile: true
description: 'Erfahre, wie du die Werkzeugleiste nutzt, einen Bereich für häufige Befehle in Obsidian, und wie du sie auf Desktop und Mobilgeräten anpasst.'
---
Die Werkzeugleiste dient als Bereich für häufige Befehle in Obsidian.

Auf dem Desktop befindet sie sich in der [[Seitenleiste#Nicht sichtbare Seitenleisten öffnen|linken Seitenleiste]] und bleibt sichtbar, auch wenn die linke Seitenleiste geschlossen ist. Neue Vaults blenden die Werkzeugleiste auf dem Desktop aus. Um sie einzuschalten, siehe [[#Werkzeugleiste anzeigen]].

Auf Tablets befindet sie sich links, wie auf dem Desktop, wenn **Werkzeugleiste anzeigen** aktiviert ist. Auf Smartphones gibt es standardmäßig keine Werkzeugleiste. Führe ihre Aktionen über die [[Befehlspalette]] aus oder füge sie zur [[Navigation#Navigationsleiste|Navigationsleiste]] hinzu.

## Aktionen

Jede Aktion wird durch ein Symbol in der Werkzeugleiste dargestellt. Wenn du mit der Maus über diese Symbole fährst, wird ein Tooltip angezeigt, und durch Auswählen wird die zugehörige Aktion ausgelöst. Auf Mobilgeräten kannst du diese Symbole antippen, um sie zu aktivieren.

Wenn die Werkzeugleiste ausgeblendet ist, kannst du die meisten ihrer Aktionen über die [[Befehlspalette]] ausführen. Die Vault-Schnellauswahl, die Hilfe und die [[Einstellungen]] befinden sich im [[Vaults verwalten|Vault-Profil]] am unteren Rand der linken Seitenleiste.

## Werkzeugleiste anpassen

Dein angepasstes Werkzeugleisten-Layout wird sitzungsübergreifend gespeichert. Es wird mit anderen Geräten und der mobilen App synchronisiert, wenn die App-Einstellungen (in den Dateien `workspace.json` und `workspace-mobile.json`) synchronisiert werden.

### Desktop

In der Desktop-Version kannst du die Werkzeugleiste wie folgt anpassen:

- Ordne die Reihenfolge der Werkzeugleisten-Aktionen durch Ziehen und Ablegen der Symbole neu an.
- Um bestimmte Aktionen auszublenden, klicke mit der rechten Maustaste auf einen leeren Bereich innerhalb der Werkzeugleiste und deaktiviere die Aktionen, die du ausblenden möchtest.

#### Werkzeugleiste ausblenden

Du kannst die Werkzeugleiste auf folgende Arten ausblenden:

- Klicke mit der rechten Maustaste auf die Werkzeugleiste und wähle **Werkzeugleiste ausblenden**.
- Wähle im App-Menü **Ansicht** → **Werkzeugleiste**.
- Öffne **[[Einstellungen]]** → **Oberfläche** und deaktiviere **Werkzeugleiste anzeigen**.

#### Werkzeugleiste anzeigen

Um die Werkzeugleiste auf der linken Seite des Fensters anzuzeigen, verwende eine der folgenden Möglichkeiten:

- Wähle im App-Menü **Ansicht** → **Werkzeugleiste**.
- Klicke mit der rechten Maustaste auf das Symbol zum Umschalten der linken Seitenleiste ![[obsidian-icon-side-bar-left.svg#icon]] und wähle **Werkzeugleiste**.
- Öffne **[[Einstellungen]]** → **Oberfläche** und aktiviere **Werkzeugleiste anzeigen**.

> [!tip] Benutzerdefiniertes CSS
> Wenn du ein Community-Thema oder benutzerdefiniertes CSS verwendest, stelle sicher, dass es die Werkzeugleiste nicht durch benutzerdefinierte Stilregeln ausblendet.

### Mobil

> [!note] Native Benutzeroberfläche
> Auf Smartphones werden diese Einstellungen nur angezeigt, wenn die [[Mobile App#Native Benutzeroberfläche|native Benutzeroberfläche]] deaktiviert ist. Um die Werkzeugleisten-Konfiguration zu öffnen, wähle **Menü öffnen** ![[lucide-menu.svg#icon]] am Ende der Navigationsleiste.

In der mobilen Version von Obsidian kannst du Schnellzugriffsaktionen durchführen, Elemente neu anordnen und die Werkzeugleisten-Konfiguration anpassen. Um auf diese Anpassungen zuzugreifen, gehe wie folgt vor:

1. Öffne die **[[Einstellungen]]** von Obsidian ![[lucide-cog.svg#icon]].
2. Wähle **Oberfläche**.
3. Wähle **Werkzeugleiste**.

#### Schnellzugriff

Standardmäßig ist die Schnellzugriffsoption auf „Werkzeugleiste öffnen“ bei einem *kurzen Drücken* eingestellt. Wenn du eine andere Option als Schnellzugriff wählst:

- Die ausgewählte Option wird durch *kurzes Drücken* ausgelöst.
- Der Zugriff auf die Werkzeugleisten-Konfiguration wechselt zu *langem Drücken*.

> [!info] Die Schnellzugriffsoptionen hängen von den Obsidian-Einstellungen und den integrierten Erweiterungen ab, die du aktiviert hast.

#### Anordnung und Sichtbarkeit

Um die Reihenfolge der Elemente in der Werkzeugleisten-Konfiguration zu ändern, halte die **Ziehen-und-Ablegen**-Schaltfläche ![[lucide-menu.svg#icon]] gedrückt und verschiebe das ausgewählte Element nach oben oder unten.

Du kannst Elemente in der Werkzeugleisten-Konfiguration ein- oder ausblenden, indem du die rote **Entfernen**-Schaltfläche ![[lucide-minus-circle.svg#icon]] oder die grüne **Hinzufügen**-Schaltfläche ![[lucide-plus-circle.svg#icon]] verwendest, um deren Sichtbarkeit umzuschalten.

 ![[ribbon-rearrange-visibility.jpeg#interface]]
