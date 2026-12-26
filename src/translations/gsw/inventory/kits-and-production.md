---
title: "Sets und Produktionsaufträge"
description: "Mehrere Artikel als ein Paket verkaufen und aus Material fertige Ware herstellen."
sourceHash: "874ed90b192b"
---
Zwei Funktionen sind für Artikel da, die aus anderen Artikeln bestehen. Sie unterscheiden sich in einem Punkt: Ein **Set** ist selbst nie an Lager, ein **Produktionsauftrag** dagegen erzeugt einen neuen Artikel, der an Lager ist.

| | Inventar-Set | Produktionsauftrag |
|---|---|---|
| Was es ist | Ein Paket, das als eine Zeile verkauft wird | Die Aufzeichnung, dass etwas hergestellt wurde |
| Hat einen eigenen Lagerbestand | Nein | Ja: der fertiggestellte Artikel |
| Wann die Bestandteile das Lager verlassen | Im Moment des Verkaufs | Im Moment der Produktion |
| Geeignet für | Geschenksets, Starterpakete, Pakete, die erst beim Verkauf zusammengestellt werden | Herstellung, Montage auf Lager, Umpacken |

## Inventar-Sets

### Ein Set anlegen

Gehen Sie zu `Settings` → `Inventory Kits` und klicken Sie auf `New Inventory Kit`.

| Feld | Was Sie eingeben |
|---|---|
| `Item code`, `Item name` | Wie das Set auf Dokumenten erscheint |
| `Unit Name` | Optional |
| `Bill of materials` | Die Inventarartikel in einem Set und die Menge von jedem |
| Felder unter `Autofill` | Vorgaben für Beschreibung, Verkaufspreis und Steuerkennzeichen |
| `Custom income account` | Wenn Verkäufe des Sets auf ein anderes Konto als `Inventory - sales` gehen sollen |

### Ein Set verkaufen

Wählen Sie das Set im Feld `Item` einer Debitorenrechnung, eines Verkaufsauftrags oder einer Offerte. Der Kunde sieht eine Zeile mit einem Preis.

Im Hintergrund sinkt die Menge jedes Bestandteils um seine Menge pro Set mal die Anzahl der verkauften Sets, und die Kosten jedes Bestandteils gehen in den Warenaufwand.

::: example
Ein «Kaffee-Starterset» enthält 1 Mühle und 2 Säcke Bohnen und wird für 90 verkauft. Sie verkaufen 3 Sets.

- Ertrag: 270.
- Bestand: 3 Mühlen weniger, 6 Säcke Bohnen weniger.
- Warenaufwand: 3 × die Stückkosten der Mühle + 6 × die Stückkosten der Bohnen.
:::

Es gibt keinen Montageschritt, und für das Set selbst gibt es nichts zu zählen.

## Produktionsaufträge

Ein Produktionsauftrag besagt: «An diesem Datum haben wir dieses Material verbraucht und so viele Stück von jenem Artikel hergestellt.»

### Einrichten

1. Legen Sie Inventarartikel für das Material und für das fertige Produkt an.
2. Schalten Sie den Reiter `Production Orders` über `Customize` ein.

### Die Produktion erfassen

Klicken Sie auf `New Production Order`.

| Feld | Was Sie eingeben |
|---|---|
| `Date` | Wann die Produktion abgeschlossen wurde |
| `Reference` | Optional |
| `Inventory Location` | Wo es geschah. Das Material wird diesem Lagerort entnommen, und die fertige Ware wird dort eingelagert |
| `Description` | Optional |
| `Finished item`, `Qty` | Was Sie hergestellt haben und wie viele |
| `Bill of materials` | Jedes Material und die **gesamte** Menge, die für das ganze Los verbraucht wurde, nicht die Menge pro Stück |
| `Add non-inventory cost into production` | Aktivieren Sie das Kästchen, um Kosten hinzuzufügen, die kein Material sind. Jede Zeile hat ein `Account` und einen `Amount` |

### Was er bewirkt

- Die Menge jedes Materials sinkt.
- Die Menge des fertiggestellten Artikels steigt.
- Die Kosten des Materials, zu seinen Stückkosten an diesem Datum, plus alle Kosten, die Sie hinzugefügt haben, werden zu den Kosten der fertigen Ware.

::: example
Sie stellen 100 Gläser Konfitüre aus 40 kg Früchten (Stückkosten 2.00), 30 kg Zucker (Stückkosten 1.00) und 100 Gläsern (Stückkosten 0.50) her. Sie fügen 60 für Arbeit hinzu.

| | Anzahl | Stückkosten | Kosten |
|---|--:|--:|--:|
| Früchte | 40 | 2.00 | 80.00 |
| Zucker | 30 | 1.00 | 30.00 |
| Gläser | 100 | 0.50 | 50.00 |
| Arbeit (hinzugefügte Kosten) | | | 60.00 |
| **100 Gläser Konfitüre** | | | **220.00** |

Jedes Glas Konfitüre kostet 2.20.
:::

### Arbeit und Gemeinkosten hinzufügen

`Add non-inventory cost into production` verschiebt einen Betrag aus einem anderen Konto in die Kosten der fertigen Ware. Im Beispiel werden 60 dem Konto gutgeschrieben, das Sie wählen, typischerweise Ihrem Lohnaufwandkonto, und werden Teil des Kontos `Inventory on hand`. Diese Lohnkosten gelangen dann als Warenaufwand in die Erfolgsrechnung, wenn die Konfitüre verkauft wird, und nicht als Lohn, als er bezahlt wurde.

### Danach die Bestandskostenkorrektur ausführen

Die Kosten eines fertiggestellten Artikels hängen von den Stückkosten seines Materials ab, und die Stückkosten des fertiggestellten Artikels selbst werden von der Funktion `Inventory Cost Correction` festgelegt. Führen Sie sie aus, nachdem Sie Produktionsaufträge erfasst haben. Sie kommt auch mit Ketten zurecht, bei denen das Erzeugnis eines Produktionsauftrags das Material eines anderen ist. Siehe [Bewertung des Lagerbestands](/inventory/costing/).

### Reparaturen und Aufwertungen an einem Artikel an Lager

Ein Produktionsauftrag kann auch Kosten auf einen Artikel schlagen, den Sie bereits haben, ohne mehr davon herzustellen. Tragen Sie den Artikel im Feld `Finished item` ein, mit 0 im Feld `Qty`. Führen Sie die verwendeten Teile unter `Bill of materials` auf und fügen Sie die Arbeit mit `Add non-inventory cost into production` hinzu.

Die Teile verlassen das Lager. Ihre Kosten und die Arbeit werden zum Wert des fertiggestellten Artikels addiert. Seine Menge bleibt gleich, also steigen seine Durchschnittskosten.

::: example
Ein Autohändler führt jedes Auto, das zum Verkauf steht, als Inventarartikel, und Ersatzteile ebenfalls als Inventarartikel. Bevor ein Occasionswagen verkauft wird, montiert die Werkstatt zwei neue Reifen ab Lager und wendet Arbeit für 80 auf. Der Produktionsauftrag hat das Auto als fertiggestellten Artikel mit der Menge 0, zwei Reifen in der Materialliste und 80 hinzugefügte Kosten. Die Reifen verlassen das Lager, und die Kosten des Autos steigen um die Kosten der Reifen plus 80. Wenn das Auto verkauft wird, werden diese gesamten Kosten zu Warenaufwand.
:::

### Gut zu wissen

- Die Produktion wird in einem Schritt erfasst. Es gibt keine separate Stufe «Ware in Arbeit»: Erfassen Sie den Produktionsauftrag, wenn die Ware fertig ist.
- Wenn das tatsächlich verbrauchte Material von der Rezeptur abweicht, geben Sie ein, was tatsächlich verbraucht wurde.
- Zum Umpacken, zum Beispiel um einen 25-kg-Sack in 1-kg-Beutel aufzuteilen, verwenden Sie einen Produktionsauftrag: Das Material ist 1 Sack, und der fertiggestellte Artikel sind 25 Beutel.

## Was soll ich verwenden?

- Sie haben fertige Ware im Regal und wollen wissen, wie viel: Produktionsauftrag.
- Sie stellen das Paket erst zusammen, wenn es bestellt wird: Set.
