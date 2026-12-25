---
title: "Grundlagen des Warenlagers"
description: "Was ein Lagerartikel ist, wie Sie ihn anlegen und was beim Einkauf und Verkauf geschieht."
sourceHash: "8b1343ea0c40"
---
Ein Lagerartikel ist etwas Greifbares, das Sie einkaufen oder herstellen, lagern und verkaufen. Manager verfolgt dazu zwei Dinge: **wie viele** Sie haben und **was sie Sie gekostet haben**.

Verwenden Sie Lagerartikel, wenn Sie Mengen oder den Gewinn je Produkt kennen müssen. Wenn Sie nur Dienstleistungen verkaufen oder Waren einkaufen und sofort verbrauchen, brauchen Sie sie nicht. Für Dienstleistungen und Gebühren, die Sie immer wieder in Rechnung stellen, verwenden Sie Waren ohne Lagerbestand: siehe [Ausgangsrechnungen](/sales/sales-invoices/).

## Das Prinzip in einem Absatz

Der Einkauf von Ware ist kein Aufwand. Sie tauschen Geld gegen Ware, und die Ware steht in Ihrer Bilanz auf dem Konto `Inventory on hand`. Wenn Sie einen Artikel verkaufen, geschieht zweierlei: Der Verkaufspreis ist ein Ertrag (`Inventory - sales`), und die Kosten dieses Artikels wandern vom Konto `Inventory on hand` in den Aufwand (`Inventory - cost`). Die Differenz ist Ihr Rohgewinn aus dem Verkauf.

## Einen Artikel anlegen

Schalten Sie den Tab `Inventory Items` über `Customize` ein. Öffnen Sie ihn und klicken Sie auf `New Inventory Item`.

| Feld | Wozu es dient |
|---|---|
| `Item code` | Optional. Eine Artikel- oder Lagernummer (SKU). Wird als „Nummer - Name“ angezeigt. Verwenden Sie keine Seriennummern: Jedes einzelne Stück würde zu einem eigenen Artikel |
| `Item name` | Wie der Artikel auf Belegen heißt |
| `Unit Name` | Optional: Stück, Karton, kg, Meter. Wird hinter Mengen gedruckt. Ein Artikel hat genau eine Einheit, also kaufen, verkaufen und zählen Sie ihn in dieser Einheit |
| `Valuation method` | Ein Vermerk, welche Methode Sie anwenden. Wie Manager die Kosten berechnet, steht unter [Bewertung des Lagerbestands](/inventory/costing/) |
| `Division` | Wenn Sie Abteilungen verwenden |
| `Control account` | Wenn Sie benutzerdefinierte Bestandskonten für das Warenlager angelegt haben |
| `Reorder point` | Setzen Sie das Häkchen, um unter `Qty desired` den Bestand einzutragen, den Sie halten möchten. Manager sagt Ihnen dann, wie viel Sie bestellen sollten |
| `Custom income account` | Setzen Sie das Häkchen, um Verkäufe dieses Artikels auf ein anderes Konto als `Inventory - sales` zu buchen |
| `Custom expense account` | Setzen Sie das Häkchen, um seinen Wareneinsatz auf ein anderes Konto als `Inventory - cost` zu buchen |
| `Autofill` → `Line description` | Text, der in die Zeile eingesetzt wird, sobald der Artikel ausgewählt wird |
| `Autofill` → `Purchases` → `Unit price` | Ihr üblicher Einkaufspreis |
| `Autofill` → `Sales` → `Unit price` | Ihr üblicher Verkaufspreis |
| `Autofill` → `Tax Code` | Der Steuersatz, der in die Zeile eingesetzt wird |
| `Hide item name on printed documents` | Druckt nur die Artikelnummer |
| `Inactive` | Blendet einen Artikel aus, den Sie nicht mehr verkaufen |

Wenn Sie die automatisch ausgefüllten Preise oder Texte eines Artikels später ändern, wirkt sich das nur auf neue Belege aus. Bereits erfasste Belege behalten ihre Werte.

Ein neuer Artikel hat keine Menge. Für Ware, die Sie bereits auf Lager haben, erfassen Sie einen Anfangsbestand: siehe [Anfangsbestände](/accountants/starting-balances/).

Wenn Sie Ihren ersten Artikel anlegen, erscheinen vier Konten in Ihrem Kontenplan:

| Konto | Art | Inhalt |
|---|---|---|
| `Inventory on hand` | Vermögen | Die Kosten der Ware, die Ihnen gehört |
| `Inventory - sales` | Ertrag | Verkäufe von Lagerartikeln |
| `Inventory - cost` | Aufwand | Die Kosten der verkauften Artikel |
| `Negative inventory clearing` | Vermögen | Normalerweise leer. Siehe [Probleme im Warenlager](/inventory/troubleshooting/) |

## Ware einkaufen

Wählen Sie den Artikel in der Zeile einer Eingangsrechnung aus (oder eines Zahlungsausgangs, wenn Sie sofort bezahlen). Geben Sie die Menge und den gezahlten Preis ein.

Ein Einkauf von 10 Stück zu 5.00:

| Konto | Soll | Haben |
|---|--:|--:|
| Lagerbestand | 50.00 | |
| Verbindlichkeiten | | 50.00 |

Noch kein Aufwand.

## Ware verkaufen

Wählen Sie den Artikel in der Zeile einer Ausgangsrechnung aus (oder eines Zahlungseingangs bei einem Barverkauf). Geben Sie die Menge und den Verkaufspreis ein.

Ein Verkauf von 4 Stück zu 12.00, die je 5.00 gekostet haben:

| Konto | Soll | Haben |
|---|--:|--:|
| Forderungen | 48.00 | |
| Erlöse Warenverkauf | | 48.00 |
| Wareneinsatz | 20.00 | |
| Lagerbestand | | 20.00 |

Rohgewinn: 28.00. Das zweite Zeilenpaar geben Sie nie selbst ein. Manager fügt es hinzu und verwendet dafür die Stückkosten des Artikels am Tag des Verkaufs.

::: warning Zwei Dinge, die Sie tun müssen, damit das funktioniert
**1. Teilen Sie Manager mit, wann Ware tatsächlich eintrifft und Ihr Haus verlässt.** Eine Rechnung ändert, wem die Ware gehört. Sie bewegt die Ware nicht in Ihr Regal oder aus ihm heraus, es sei denn, Sie setzen das Häkchen bei `Also acts as goods receipt` (Eingangsrechnungen) oder `Also acts as delivery note` (Ausgangsrechnungen) oder Sie erfassen eigene Wareneingänge und Lieferscheine. Siehe [Die Mengen, die Manager verfolgt](/inventory/quantities/).

**2. Halten Sie die Stückkosten aktuell.** Die Kosten eines Verkaufs ergeben sich aus den Stückkosten des Artikels, und die Stückkosten werden aktualisiert, wenn Sie die Funktion `Inventory Cost Correction` ausführen. Hat ein Artikel keine Stückkosten, werden seine Verkäufe mit Kosten von null gebucht. Siehe [Bewertung des Lagerbestands](/inventory/costing/).
:::

## Rücksendungen und Umtausch

Ware, die ein Kunde zurückgibt, dem Sie eine Rechnung gestellt haben, erfassen Sie mit einer [Gutschriftsanzeige](/sales/credit-notes/). Ware, die Sie an einen Lieferanten zurückschicken, der Ihnen eine Rechnung gestellt hat, erfassen Sie mit einer [Belastungsanzeige](/purchases/debit-notes/).

Wenn keine Rechnung im Spiel ist, weil die Ware sofort bezahlt wurde, können Sie einen Umtausch in einem einzigen Beleg erfassen. Geben Sie jedem Artikel eine eigene Zeile und tragen Sie für den zurückgegebenen Artikel eine **negative** Menge ein.

| Wer | Beleg | Positive Menge | Negative Menge |
|---|---|---|---|
| Ein Kunde tauscht einen Artikel um | Zahlungseingang | Der Artikel, den der Kunde mitnimmt | Der Artikel, den der Kunde zurückbringt |
| Sie tauschen einen Artikel bei einem Lieferanten um | Zahlungsausgang | Der Artikel, den Sie erhalten | Der Artikel, den Sie zurückschicken |

Verwenden Sie für den zurückgegebenen Artikel denselben Preis und denselben Steuersatz wie beim ursprünglichen Verkauf oder Einkauf. Die Summe ist die Preisdifferenz. Eine negative Summe bedeutet, dass das Geld in die andere Richtung fließt: Bei einem Zahlungseingang erstatten Sie dem Kunden Geld.

::: example
Ein Kunde, der 195 in bar für eine Lampe bezahlt hat, bringt sie zurück und nimmt stattdessen einen Lampenbausatz zum Preis von 87 mit. Erfassen Sie einen Zahlungseingang mit zwei Zeilen: Lampenbausatz, Menge 1, Preis 87, und Lampe, Menge −1, Preis 195. Die Summe beträgt −108, das ist der Betrag, den Sie zurückgeben. Der Bestand an Lampen steigt um eins, der an Lampenbausätzen sinkt um eins.
:::

Verwenden Sie einen Zahlungseingang für einen Kunden und einen Zahlungsausgang für einen Lieferanten, nicht umgekehrt. Ein Zahlungseingang behandelt seine Zeilen als Verkäufe, sodass der zurückgegebene Artikel Ertrag und Wareneinsatz storniert. Ein Zahlungsausgang behandelt seine Zeilen als Einkäufe, sodass der zurückgegebene Artikel mit dem von Ihnen eingegebenen Preis aus dem Konto `Inventory on hand` ausgebucht wird.

## Den Tab „Warenlager“ lesen

Die Liste beginnt mit diesen Spalten:

| Spalte | Bedeutung |
|---|---|
| `Item name` | |
| `Qty owned` | Wie viele Ihnen gehören |
| `Average cost` | `Total cost` ÷ `Qty owned` |
| `Total cost` | Was die Ware, die Ihnen gehört, Sie gekostet hat. Die Summe dieser Spalte ist der Saldo Ihres Kontos `Inventory on hand` |

Es gibt viele weitere Mengenspalten. Fügen Sie sie über `Edit columns` hinzu. Sie alle werden unter [Die Mengen, die Manager verfolgt](/inventory/quantities/) erklärt.

Klicken Sie auf eine beliebige Zahl, um die Geschäftsfälle dahinter zu sehen.

## Eine einfache Einrichtung, die funktioniert

Für ein kleines Geschäft oder einen Händler, der keine Lieferscheine oder Wareneingänge braucht:

1. Schalten Sie die Tabs `Inventory Items`, `Suppliers` und `Purchase Invoices` ein, außerdem `Customers` und `Sales Invoices`, wenn Sie auf Rechnung verkaufen.
2. Setzen Sie unter `Form Defaults` für Eingangsrechnungen das Häkchen bei `Also acts as goods receipt`. Setzen Sie unter `Form Defaults` für Ausgangsrechnungen das Häkchen bei `Also acts as delivery note`.
3. Legen Sie Ihre Artikel mit Verkaufspreisen an.
4. Erfassen Sie Einkäufe und Verkäufe, sobald sie anfallen.
5. Führen Sie einmal im Monat, oder bevor Sie sich den Gewinn ansehen, die Funktion `Inventory Cost Correction` aus.
6. Zählen Sie Ihren Bestand von Zeit zu Zeit und schreiben Sie die Differenz ab. Siehe [Lagerorte, Umlagerungen und Abschreibungen](/inventory/locations-and-write-offs/).

## Berichte

| Bericht | Zeigt |
|---|---|
| `Inventory Value Summary` | Für jeden Artikel über einen Zeitraum: Anfangswert, Einkäufe, Produktion, Anpassungen, Wareneinsatz, Endwert |
| `Inventory Quantity Summary` | Dasselbe in Stück |
| `Inventory Profit Margin` | Verkäufe, Wareneinsatz, Gewinn und Gewinnspanne je Artikel |
| `Inventory Price List` | Ihre Verkaufspreise |
| `Inventory Quantity by Location` | Den physisch vorhandenen Bestand an jedem Lagerort |
