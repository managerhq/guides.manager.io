---
title: "Bewertung des Lagerbestands"
description: "Wie Manager ermittelt, was die verkaufte Ware Sie gekostet hat. Durchschnittskosten, Stückkosten und die Bestandskostenkorrektur, die Sie ausführen müssen."
sourceHash: "88594c6d35e8"
---
Wenn Sie einen Artikel verkaufen, muss Manager wissen, was dieser Artikel Sie gekostet hat, damit der Gewinn ausgewiesen werden kann. Wenn Sie denselben Artikel im Lauf der Zeit zu unterschiedlichen Preisen eingekauft haben: Welcher Preis gilt dann?

## Durchschnittskosten

Manager verwendet einen **gleitenden gewichteten Durchschnitt**. Alle Stücke eines Artikels werden als ein gemeinsamer Bestand behandelt. Jeder Einkauf fügt diesem Bestand seine Menge und seine Kosten hinzu. Die Kosten eines Stücks sind die Gesamtkosten des Bestands geteilt durch seine Menge. Jeder Verkauf entnimmt Stücke zu diesem Durchschnitt.

::: example
Sie kaufen 10 Stück zu 5.00 und danach 10 Stück zu 7.00. Sie haben 20 Stück, die 120.00 gekostet haben, der Durchschnitt beträgt also 6.00. Sie verkaufen 8 Stück: Deren Kosten betragen 48.00. Ihnen bleiben 12 Stück zu 6.00 im Wert von 72.00.
:::

Probieren Sie es aus. Kaufen Sie zu unterschiedlichen Preisen ein, verkaufen Sie und beobachten Sie den Durchschnitt.

<div data-widget="average-cost"></div>

Darauf sollten Sie achten:

- Ein Einkauf zu einem neuen Preis verändert den Durchschnitt für den ganzen Bestand.
- Ein Verkauf verändert den Durchschnitt nicht.
- Der Verkaufspreis hat mit den Kosten nichts zu tun.

## Wo Manager die Kosten speichert: Stückkosten

Manager speichert die Kosten pro Stück für jeden Artikel als Liste mit Datumsangaben unter `Settings` → `Inventory Unit Costs`. Jeder Eintrag hat die Felder `Date`, `Inventory Item` und `Unit cost`, Letzteres in Ihrer Basiswährung.

Wenn Sie einen Artikel verkaufen, abschreiben oder in der Produktion verbrauchen, sucht Manager die Stückkosten des Artikels **am oder vor dem Datum der Transaktion** und verwendet den jüngsten Eintrag. Ein Eintrag gilt so lange, bis ihn ein Eintrag mit späterem Datum ablöst.

| Wenn | Dann |
|---|---|
| Der Artikel hat am oder vor dem Verkaufsdatum Stückkosten | Kosten des Verkaufs = Menge × diese Stückkosten |
| Der Artikel hat überhaupt keine Stückkosten | Kosten des Verkaufs = null. Die Mengen ändern sich trotzdem. Ihr Gewinn ist zu hoch ausgewiesen, bis Sie das beheben |

## Bestandskostenkorrektur

Die Stückkosten werden **nicht** bei jedem Einkauf automatisch aktualisiert. Sie aktualisieren sie, indem Sie die Funktion `Inventory Cost Correction` ausführen.

Sie geht für jeden Artikel alle Einkäufe, Verkäufe, Abschreibungen und Produktionsaufträge in zeitlicher Reihenfolge durch, berechnet zu jedem Zeitpunkt den gleitenden Durchschnitt und vergleicht das Ergebnis mit den vorhandenen Stückkosten. Dann zeigt sie Ihnen, welche Änderungen sie vorschlägt.

### Ausführen

1. Gehen Sie zu `Settings` → `Inventory Unit Costs` und klicken Sie auf `Inventory Cost Correction`. Oder klicken Sie im Reiter `Inventory Items` auf `Recalculate` über der Spalte `Total cost`.
2. Manager listet Artikel für Artikel die Stückkosten auf, die angelegt, geändert oder gelöscht würden.
3. Lassen Sie das Häkchen bei den Einträgen stehen, die Sie übernehmen möchten, und klicken Sie auf `Apply Changes`.

Ihre Berichte ändern sich sofort: Warenaufwand, Gewinn und Wert des Bestands verwenden die neuen Stückkosten.

### Wann Sie sie ausführen sollten

- Bevor Sie sich den Gewinn eines Zeitraums ansehen: mindestens monatlich.
- Nachdem Sie Einkäufe mit einem Datum in der Vergangenheit erfasst oder korrigiert haben.
- Nachdem Sie Produktionsaufträge erfasst haben.
- Am Jahresende, bevor Sie den Zeitraum sperren.

### Warum sie nicht automatisch läuft

Eine Änderung an einem einzigen Einkauf kann die Kosten jedes späteren Verkaufs dieses Artikels verändern und die Kosten von allem, was daraus hergestellt wurde. Geschähe das stillschweigend bei jedem Speichern eines Dokuments, würden sich Zahlen der Vergangenheit ohne Vorwarnung verschieben. Wenn Sie die Korrektur selbst ausführen, bestimmen Sie, wann sich die Zahlen ändern.

Sie beachtet das [Sperrdatum](/accountants/lock-date/): Stückkosten in einem gesperrten Zeitraum bleiben unangetastet.

### Sie können Stückkosten auch von Hand festlegen

`Settings` → `Inventory Unit Costs` → `New Inventory Unit Cost`. Das ist nützlich für eine Standardkostenrechnung oder um einem Artikel am Tag, an dem Sie beginnen, seine ersten Kosten zu geben.

## Dasselbe Beispiel mit Datumsangaben

| Datum | Dokument | Anzahl | Wert | Anzahl im Besitz | Total Kosten | Durchschnitt |
|---|---|--:|--:|--:|--:|--:|
| 1. März | Kreditorenrechnung, 10 zu 5.00 | +10 | +50.00 | 10 | 50.00 | 5.00 |
| 8. März | Kreditorenrechnung, 10 zu 7.00 | +10 | +70.00 | 20 | 120.00 | 6.00 |
| 15. März | Debitorenrechnung, 8 zu 12.00 | −8 | −48.00 | 12 | 72.00 | 6.00 |

Die Funktion `Inventory Cost Correction` legt für den Artikel einen Stückkosteneintrag an: 15. März, 6.00. Der Verkauf vom 15. März wird dann so gebucht:

| Konto | Soll | Haben |
|---|--:|--:|
| Debitoren | 96.00 | |
| Inventar Verkäufe | | 96.00 |
| Inventar Kosten | 48.00 | |
| Lagerbestand | | 48.00 |

Solange Sie die Korrektur nicht ausführen, hat der Artikel keine Stückkosten, und die letzten beiden Zeilen betragen null.

## Was in die Kosten einfliesst

| Dokument | Auswirkung auf die Kosten |
|---|---|
| Kreditorenrechnung, Zahlung oder Spesenabrechnung mit dem Artikel | Erhöht das Konto `Inventory on hand` um den Zeilenbetrag, umgerechnet in die Basiswährung zum Wechselkurs des Dokuments |
| Das Kästchen `Freight-in` für Bezugskosten in einer Kreditorenrechnung | Schlägt Fracht, Zoll und ähnliche Kosten auf die Inventarartikel dieser Rechnung, verteilt im Verhältnis der Zeilenwerte |
| Eine Einkaufszeile mit dem Artikel und leerem Feld `Qty` | Erhöht den Wert des Artikels um den Betrag, ohne die Menge zu ändern. Siehe [Fracht, die jemand anderes in Rechnung stellt](#freight-billed-by-someone-else) |
| Belastungsanzeige | Nimmt den zurückgegebenen Betrag heraus |
| Produktionsauftrag | Die Kosten des fertiggestellten Artikels sind das verbrauchte Material plus alle weiteren Kosten, die Sie hinzufügen. Siehe [Sets und Produktionsaufträge](/inventory/kits-and-production/) |
| Anfangsbestand | Anzahl im Besitz × die Durchschnittskosten, die Sie eingeben |

Steuer, die Sie zurückfordern können, gehört nicht zu den Kosten.

### Beispiel für Bezugskosten

Eine Kreditorenrechnung hat zwei Zeilen: Artikel A für 600 und Artikel B für 400. Die Fracht beträgt 100. Aktivieren Sie das Kästchen `Freight-in` und fügen Sie eine Zeile über 100 hinzu. Manager zeigt für dieses Kästchen dasselbe Wort wie für den Wareneingang; gemeint sind die Bezugskosten.

- Die Kosten von Artikel A betragen neu 600 + 60 = 660.
- Die Kosten von Artikel B betragen neu 400 + 40 = 440.

### Fracht, die jemand anderes in Rechnung stellt

Das Kästchen `Freight-in` funktioniert nur, wenn die Fracht auf derselben Kreditorenrechnung steht wie die Ware. Oft ist das nicht der Fall: Ein Spediteur, ein Zolldeklarant oder das Zollamt stellt Ihnen separat Rechnung, oder Sie bezahlen sofort.

Schlagen Sie diese Kosten selbst auf die Artikel. In der Kreditorenrechnung oder der Zahlung für die Fracht:

1. Fügen Sie eine Zeile hinzu und wählen Sie den Inventarartikel, zu dem die Kosten gehören.
2. Leeren Sie das Feld `Qty`, sodass nichts darin steht.
3. Geben Sie die Kosten als Betrag ein und schreiben Sie in die Beschreibung, worum es sich handelt.

Der Betrag erhöht den Wert des Artikels auf dem Konto `Inventory on hand`. Die Menge ändert sich nicht, also steigen die Durchschnittskosten des Artikels. Fügen Sie für jeden Artikel, der einen Teil der Kosten trägt, eine Zeile hinzu.

::: example
Sie kaufen bei einem Lieferanten 100 Stück zu 4.00. Ein Kurierdienst stellt Ihnen 20.00 für die Zustellung in Rechnung. Fügen Sie in der Rechnung des Kurierdienstes eine Zeile mit dem Artikel, ohne Menge und mit 20.00 hinzu. Der Artikel umfasst nun 100 Stück, die 420.00 gekostet haben: ein Durchschnitt von 4.20.
:::

Dieselbe Art von Zeile funktioniert auch in der Rechnung des Lieferanten selbst, anstelle von `Freight-in`, wenn die Kosten nicht im Verhältnis der Werte verteilt werden sollen. Ein schwerer, billiger Artikel sollte vielleicht mehr von der Fracht tragen als ein leichter, teurer. Sie entscheiden über die Aufteilung.

Die beiden Dokumente können unterschiedliche Daten tragen. Die zusätzlichen Kosten zählen ab dem Datum des Frachtdokuments. Führen Sie danach die Funktion `Inventory Cost Correction` aus.

## Wann die Kosten erfasst werden

Der Warenaufwand wird am **Rechnungsdatum** gebucht (oder, bei einem Barverkauf, am Datum der Quittung), nicht am Lieferdatum. Der Ertrag und die zugehörigen Kosten fallen in dieselbe Periode.

## Auch ein Anfangsbestand braucht Stückkosten

Ein Anfangsbestand legt die Menge und den Wert fest, mit denen Sie beginnen. Er legt keine Stückkosten an. Nachdem Sie Anfangsbestände erfasst haben, führen Sie entweder die Funktion `Inventory Cost Correction` aus, sobald es einige Transaktionen gibt, oder Sie legen für jeden Artikel Stückkosten mit Ihrem Startdatum an, in der Höhe seiner anfänglichen Durchschnittskosten.

## Das Feld «Bewärtigsmethod»

Jeder Artikel hat ein Feld `Valuation method` (Bewertungsmethode) mit den Auswahlmöglichkeiten `First in, first out`, `Weighted average cost` und `Manual`. Es hält fest, welche Methode Sie für den Artikel anwenden, und kann als Spalte angezeigt werden. Die Funktion `Inventory Cost Correction` berechnet einen gleitenden gewichteten Durchschnitt.

Der Bericht `Inventory Costing Calculation Worksheet` kann Ihren Endbestand auf einen Stichtag entweder nach dem FIFO-Verfahren («first in, first out») oder zum gewichteten Durchschnitt bewerten. Er ist eine Rechenhilfe und ändert Ihre Konten nicht.

## Für Treuhänder

::: accountant
- Das System führt den Bestand laufend nach (permanente Inventur). Einkäufe werden auf dem Kontrollkonto des Inventars aktiviert; der Warenaufwand wird am Verkaufsdatum zu den an diesem Datum gültigen Stückkosten gebucht.
- Die Stückkosten sind eine Zeitreihe in den Stammdaten, keine Schicht auf der Ebene einzelner Transaktionen. Wird ein Stückkosteneintrag geändert oder gelöscht, werden alle Abgänge in seinem Zeitfenster neu bewertet.
- Die Korrektur geht jeden Artikel chronologisch durch, führt Menge und Wert laufend mit, setzt die Stückkosten an jedem Tag mit Abgängen auf Wert ÷ Menge und fasst aufeinanderfolgende gleiche Kosten zusammen. Sie iteriert, damit Ketten von Produktionsaufträgen konvergieren.
- Abgänge, die die Menge unter null drücken würden, werden bewertet, sobald spätere Zugänge wieder eine nicht negative Menge herstellen.
- Bei der Berichtserstellung wird für jeden Artikel, dessen Anzahl im Besitz null oder negativ ist und der noch einen Restwert hat, dieser Wert auf das Konto `Negative inventory clearing` umgebucht. Siehe [Probleme mit dem Inventar](/inventory/troubleshooting/).
- Der Bericht `Inventory Value Summary` sollte mit den Kontrollkonten des Inventars in der Bilanz übereinstimmen.
:::
