# Faltkern für das Spritzgießen

[English](README.md) | **Deutsch**

Studienprojekt, Technische Hochschule Deggendorf, Deutschland  
März 2025 bis Juli 2025  
Teamprojekt, Note: 2,0

Beim Spritzgießen formt ein Kern die Innenseite von einem Kunststoffteil. Manche Teile haben innen Kanten. Einen normalen Kern kann man dann nicht herausziehen, ohne das Teil zu beschädigen. Ein Faltkern löst dieses Problem: Er wird kleiner und gibt das Teil frei.

In diesem Teamprojekt wurde ein quadratischer Faltkern mit acht beweglichen Teilen konstruiert und ein Prototyp hergestellt. Das Vorbild war der DME S-Core.

**Programme und Verfahren:** SolidWorks, IceSL, Lua, technische Zeichnungen, FDM-3D-Druck

![Der fertige Faltkern](images/core-assembly-cad.png)

## Bauteile

Der Kern hat einen Kernstift in der Mitte, vier Seitenteile, vier Führungen und eine Grundplatte aus zwei Teilen.

![Kernstift, Seitenteil, Führung und Grundplatte](images/core-parts-cad.png)

Von links nach rechts: Kernstift, Seitenteil, Führung und Grundplatte.

## So funktioniert es

Der Kernstift bewegt sich zurück. Er hat schräge Flächen und zieht die Seitenteile und Führungen nach innen. Der Kern soll dabei 20 Prozent kleiner werden.

| Großer Zustand | Kleiner Zustand |
|---|---|
| ![Der Kern ist groß](images/core-expanded-cad.png) | ![Der Kern ist klein](images/core-collapsed-cad.png) |

Die Bilder zeigen die Öffnungen, in denen sich die Teile bewegen.

Danach kann man das fertige Teil leicht herausnehmen. So ist die Produktion schneller, und die Oberfläche bleibt gut.

<img src="images/core-ejection-cad.png" width="480" alt="Das fertige Teil löst sich vom Kern">

## Prototyp und Prüfung

Der Prototyp wurde mit einem FDM-3D-Drucker gedruckt. Die Funktion vom Kern wurde in SolidWorks geprüft. Dafür wurde die Bewegung mit einer Baugruppe aus mehreren Teilen simuliert.

## Code

Die Bauteile sind mit Lua-Skripten modelliert. IceSL ist eine Slicing-Software. Sie bereitet das Lua-Modell vor und teilt es für den 3D-Druck in Schichten. Alle Maße sind Parameter. Man kann die Größe vom Kern mit Reglern ändern.

| Datei | Inhalt |
|---|---|
| `Assembly.lua` | Ganze Baugruppe mit Reglern für die Bewegung, die Kappe und eine Schnittansicht |
| `Parameters.lua` | Maße, Schrumpfung in Prozent und Funktionen für die Form |
| `Sides.lua`, `Corners.lua` | Seitenteile und Führungen in den Ecken |
| `CentrePinTrial.lua` | Kernstift |
| `SidesScaledUp.lua`, `CornersScaledUp.lua` | Etwas größere Formen für die Aussparungen im Kernstift |
| `UnderCut.lua` | Kappe mit Hinterschneidung, das ist das fertige Teil |
| `New_Base.lua` | Grundplatte aus zwei Teilen mit Löchern für Schrauben |

So sieht man die Bewegung: Den Ordner `code` herunterladen, `Assembly.lua` in IceSL öffnen und die Regler "Movement" und "Remove Cap" benutzen.

## Anwendungen

- Gehäuse für Schalter mit Verriegelung innen
- Gehäuse für Geräte mit Gewinde
- Halterungen für Handys
