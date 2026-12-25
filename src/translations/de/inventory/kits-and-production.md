---
title: "Warenpakete und Produktionsaufträge"
description: "Mehrere Artikel als ein Paket verkaufen und aus Material Fertigerzeugnisse herstellen."
sourceHash: "874ed90b192b"
---
Zwei Funktionen sind für Artikel gedacht, die aus anderen Artikeln bestehen. Sie unterscheiden sich in einem Punkt: Ein **Warenpaket** ist selbst nie auf Lager, ein **Produktionsauftrag** dagegen erzeugt einen neuen Artikel, der auf Lager liegt.

| | Warenpaket | Produktionsauftrag |
|---|---|---|
| Was es ist | Ein Paket, das als eine Zeile verkauft wird | Ein Beleg darüber, dass etwas hergestellt wurde |
| Hat einen eigenen Lagerbestand | Nein | Ja: das Fertigerzeugnis |
| Wann die Bestandteile das Lager verlassen | Im Moment des Verkaufs | Im Moment der Produktion |
| Geeignet für | Geschenksets, Starterpakete, Pakete, die erst beim Verkauf zusammengestellt werden | Fertigung, Montage auf Lager, Umpacken |

## Warenpakete

### Ein Warenpaket anlegen

Gehen Sie zu `Settings` → `Inventory Kits` und klicken Sie auf `New Inventory Kit`.

| Feld | Was Sie eingeben |
|---|---|
| `Item code`, `Item name` | Wie das Warenpaket auf Belegen erscheint |
| `Unit Name` | Optional |
| `Bill of materials` | Die Lagerartikel in einem Warenpaket und die Menge jedes Artikels |
| Felder unter `Autofill` | Vorgabe für Beschreibung, Verkaufspreis und Steuersatz |
| `Custom income account` | Wenn Verkäufe des Warenpakets auf ein anderes Konto als `Inventory - sales` gebucht werden sollen |

### Ein Warenpaket verkaufen

Wählen Sie das Warenpaket im Feld `Item` einer Ausgangsrechnung, einer Auftragsbestätigung oder eines Angebots aus. Der Kunde sieht eine Zeile mit einem Preis.

Im Hintergrund sinkt die Menge jedes Bestandteils um seine Menge je Warenpaket mal die Anzahl der verkauften Warenpakete, und die Kosten jedes Bestandteils gehen in den Wareneinsatz.

::: example
Ein „Kaffee-Starterpaket“ enthält 1 Mühle und 2 Beutel Bohnen und wird für 90 verkauft. Sie verkaufen 3 Pakete.

- Ertrag: 270.
- Bestand: 3 Mühlen weniger, 6 Beutel Bohnen weniger.
- Wareneinsatz: 3 × die Stückkosten der Mühle + 6 × die Stückkosten der Bohnen.
:::

Es gibt keinen Montageschritt, und für das Warenpaket selbst gibt es nichts zu zählen.

## Produktionsaufträge

Ein Produktionsauftrag besagt: „An diesem Tag haben wir dieses Material verbraucht und so viele Stück von jenem Artikel hergestellt.“

### Einrichten

1. Legen Sie Lagerartikel für das Material und für das fertige Produkt an.
2. Schalten Sie den Tab `Production Orders` über `Customize` ein.

### Produktion erfassen

Klicken Sie auf `New Production Order`.

| Feld | Was Sie eingeben |
|---|---|
| `Date` | Wann die Produktion abgeschlossen wurde |
| `Reference` | Optional |
| `Inventory Location` | Wo sie stattgefunden hat. Das Material wird diesem Lagerort entnommen, die Fertigerzeugnisse werden dort eingelagert |
| `Description` | Optional |
| `Finished item`, `Qty` | Was Sie hergestellt haben und wie viel |
| `Bill of materials` | Jedes Material und die **gesamte** Menge, die für die ganze Charge verbraucht wurde, nicht je Stück |
| `Add non-inventory cost into production` | Setzen Sie das Häkchen, um Kosten hinzuzufügen, die kein Material sind. Jede Zeile hat die Felder `Account` und `Amount` |

### Was er bewirkt

- Die Menge jedes Materials sinkt.
- Die Menge des Fertigerzeugnisses steigt.
- Die Kosten des Materials zu seinen Stückkosten an diesem Datum, zuzüglich der von Ihnen hinzugefügten Kosten, werden zu den Kosten der Fertigerzeugnisse.

::: example
Sie stellen 100 Gläser Marmelade aus 40 kg Obst (Stückkosten 2.00), 30 kg Zucker (Stückkosten 1.00) und 100 Gläsern (Stückkosten 0.50) her. Sie fügen 60 für Arbeitslohn hinzu.

| | Menge | Stückkosten | Kosten |
|---|--:|--:|--:|
| Obst | 40 | 2.00 | 80.00 |
| Zucker | 30 | 1.00 | 30.00 |
| Gläser | 100 | 0.50 | 50.00 |
| Arbeitslohn (Zusatzkosten) | | | 60.00 |
| **100 Gläser Marmelade** | | | **220.00** |

Jedes Glas Marmelade kostet 2.20.
:::

### Arbeitslohn und Gemeinkosten hinzufügen

Mit `Add non-inventory cost into production` wird ein Betrag aus einem anderen Konto in die Kosten der Fertigerzeugnisse umgebucht. Im Beispiel werden 60 im Haben des von Ihnen gewählten Kontos gebucht, üblicherweise Ihres Aufwandskontos für Löhne, und werden Teil des Kontos `Inventory on hand`. Diese Lohnkosten gelangen dann als Wareneinsatz in die Gewinn- und Verlustrechnung, wenn die Marmelade verkauft wird, und nicht als Löhne zum Zeitpunkt der Zahlung.

### Danach die Lagerbestandskosten-Korrektur ausführen

Die Kosten eines Fertigerzeugnisses hängen von den Stückkosten seines Materials ab, und die Stückkosten des Fertigerzeugnisses selbst werden von der Funktion `Inventory Cost Correction` festgelegt. Führen Sie sie aus, nachdem Sie Produktionsaufträge erfasst haben. Sie kommt auch mit Ketten zurecht, bei denen das Ergebnis eines Produktionsauftrags das Material eines anderen ist. Siehe [Bewertung des Lagerbestands](/inventory/costing/).

### Reparaturen und Aufwertungen an einem Artikel auf Lager

Ein Produktionsauftrag kann auch die Kosten eines Artikels erhöhen, den Sie bereits auf Lager haben, ohne dass mehr davon hergestellt wird. Tragen Sie den Artikel unter `Finished item` ein und setzen Sie `Qty` auf 0. Führen Sie die verwendeten Teile unter `Bill of materials` auf und fügen Sie den Arbeitslohn mit `Add non-inventory cost into production` hinzu.

Die Teile verlassen das Lager. Ihre Kosten und der Arbeitslohn erhöhen den Wert des Fertigerzeugnisses. Seine Menge bleibt gleich, also steigen seine Durchschnittskosten.

::: example
Ein Autohändler führt jedes zum Verkauf stehende Auto als Lagerartikel, und Ersatzteile ebenfalls als Lagerartikel. Bevor ein Gebrauchtwagen verkauft wird, montiert die Werkstatt zwei neue Reifen aus dem Lager und wendet 80 an Arbeitslohn auf. Der Produktionsauftrag enthält das Auto als Fertigerzeugnis mit der Menge 0, zwei Reifen in der Stückliste und 80 Zusatzkosten. Die Reifen verlassen das Lager, und die Kosten des Autos steigen um die Kosten der Reifen plus 80. Wenn das Auto verkauft wird, werden diese gesamten Kosten zum Wareneinsatz.
:::

### Was Sie wissen sollten

- Die Produktion wird in einem Schritt erfasst. Es gibt keine eigene Stufe für „unfertige Erzeugnisse“: Erfassen Sie den Produktionsauftrag, wenn die Ware fertig ist.
- Weicht das tatsächlich verbrauchte Material von der Rezeptur ab, geben Sie ein, was tatsächlich verbraucht wurde.
- Zum Umpacken, etwa um einen 25-kg-Sack in 1-kg-Beutel aufzuteilen, verwenden Sie einen Produktionsauftrag: Das Material ist 1 Sack, und das Fertigerzeugnis sind 25 Beutel.

## Was soll ich verwenden?

- Sie haben Fertigerzeugnisse im Regal und möchten wissen, wie viele: Produktionsauftrag.
- Sie stellen das Paket erst zusammen, wenn es bestellt wird: Warenpaket.
