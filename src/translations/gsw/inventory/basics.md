---
title: "Grundlagen der Lagerführung"
description: "Was ein Inventarartikel ist, wie Sie ihn anlegen und was beim Einkauf und beim Verkauf geschieht."
sourceHash: "8b1343ea0c40"
---
Ein Inventarartikel ist etwas Greifbares, das Sie einkaufen oder herstellen, lagern und verkaufen. Manager führt darüber zwei Dinge nach: **wie viele** Sie haben und **was sie Sie gekostet haben**.

Verwenden Sie Inventarartikel, wenn Sie Mengen oder den Gewinn pro Produkt kennen müssen. Wenn Sie nur Dienstleistungen verkaufen oder Waren einkaufen und sofort verbrauchen, brauchen Sie sie nicht. Für Dienstleistungen und Gebühren, die Sie immer wieder in Rechnung stellen, verwenden Sie nicht inventarisierte Artikel: siehe [Debitorenrechnungen](/sales/sales-invoices/).

## Das Prinzip in einem Absatz

Der Einkauf von Ware ist kein Aufwand. Sie tauschen Geld gegen Ware, und die Ware steht in Ihrer Bilanz auf dem Konto `Inventory on hand`. Wenn Sie einen Artikel verkaufen, geschieht zweierlei: Der Verkaufspreis ist Ertrag (`Inventory - sales`), und die Kosten dieses Artikels wandern vom Konto `Inventory on hand` in den Aufwand (`Inventory - cost`). Die Differenz ist Ihr Bruttogewinn aus dem Verkauf.

## Einen Artikel anlegen

Schalten Sie den Reiter `Inventory Items` über `Customize` ein. Öffnen Sie ihn und klicken Sie auf `New Inventory Item`.

| Feld | Wozu es dient |
|---|---|
| `Item code` | Optional. Eine Artikel- oder Lagernummer (SKU). Wird als «Code - Name» angezeigt. Verwenden Sie keine Seriennummern: Jedes einzelne Stück würde zu einem eigenen Artikel |
| `Item name` | Wie der Artikel auf Dokumenten heisst |
| `Unit Name` | Optional: Stück, Schachtel, kg, Meter. Wird hinter den Mengen gedruckt. Ein Artikel hat genau eine Einheit, kaufen, verkaufen und zählen Sie ihn also in dieser Einheit |
| `Valuation method` | Ein Vermerk, welche Methode Sie anwenden. Wie Manager die Kosten berechnet, steht unter [Bewertung des Lagerbestands](/inventory/costing/) |
| `Division` | Wenn Sie Abteilungen verwenden |
| `Control account` | Wenn Sie für das Inventar eigene Kontrollkonten angelegt haben |
| `Reorder point` | Aktivieren Sie das Kästchen, um unter `Qty desired` den Bestand einzutragen, den Sie halten möchten. Manager sagt Ihnen dann, wie viel Sie bestellen sollten |
| `Custom income account` | Aktivieren Sie das Kästchen, um Verkäufe dieses Artikels auf ein anderes Konto als `Inventory - sales` zu buchen |
| `Custom expense account` | Aktivieren Sie das Kästchen, um seinen Warenaufwand auf ein anderes Konto als `Inventory - cost` zu buchen |
| `Autofill` → `Line description` | Text, der in die Zeile eingesetzt wird, sobald der Artikel gewählt wird |
| `Autofill` → `Purchases` → `Unit price` | Ihr üblicher Einkaufspreis |
| `Autofill` → `Sales` → `Unit price` | Ihr üblicher Verkaufspreis |
| `Autofill` → `Tax Code` | Das Steuerkennzeichen, das in die Zeile eingesetzt wird |
| `Hide item name on printed documents` | Druckt nur den Code |
| `Inactive` | Blendet einen Artikel aus, den Sie nicht mehr verkaufen |

Wenn Sie die automatisch ausgefüllten Preise oder Texte eines Artikels später ändern, wirkt sich das nur auf neue Dokumente aus. Bereits erfasste Dokumente behalten ihre Werte.

Ein neuer Artikel hat keine Menge. Für Ware, die Sie bereits an Lager haben, erfassen Sie einen Anfangsbestand: siehe [Eröffnungssaldi](/accountants/starting-balances/).

Wenn Sie Ihren ersten Artikel anlegen, erscheinen vier Konten in Ihrem Kontenplan:

| Konto | Art | Inhalt |
|---|---|---|
| `Inventory on hand` | Vermögen | Die Kosten der Ware, die Ihnen gehört |
| `Inventory - sales` | Ertrag | Verkäufe von Inventarartikeln |
| `Inventory - cost` | Aufwand | Die Kosten der verkauften Artikel |
| `Negative inventory clearing` | Vermögen | Normalerweise leer. Siehe [Probleme mit dem Inventar](/inventory/troubleshooting/) |

## Ware einkaufen

Wählen Sie den Artikel in der Zeile einer Kreditorenrechnung (oder einer Zahlung, wenn Sie sofort bezahlen). Geben Sie die Menge und den bezahlten Preis ein.

Ein Einkauf von 10 Stück zu 5.00:

| Konto | Soll | Haben |
|---|--:|--:|
| Lagerbestand | 50.00 | |
| Kreditoren | | 50.00 |

Noch kein Aufwand.

## Ware verkaufen

Wählen Sie den Artikel in der Zeile einer Debitorenrechnung (oder, bei einem Barverkauf, einer Quittung: So nennt Manager eine Quittung). Geben Sie die Menge und den Verkaufspreis ein.

Ein Verkauf von 4 Stück zu 12.00, die je 5.00 gekostet haben:

| Konto | Soll | Haben |
|---|--:|--:|
| Debitoren | 48.00 | |
| Inventar Verkäufe | | 48.00 |
| Inventar Kosten | 20.00 | |
| Lagerbestand | | 20.00 |

Bruttogewinn: 28.00. Das zweite Zeilenpaar geben Sie nie selbst ein. Manager fügt es hinzu und verwendet dafür die Stückkosten des Artikels am Tag des Verkaufs.

::: warning Zwei Dinge, die Sie tun müssen, damit das funktioniert
**1. Teilen Sie Manager mit, wann Ware tatsächlich eintrifft und wann sie Ihr Haus verlässt.** Eine Rechnung ändert, wem die Ware gehört. Sie bewegt die Ware nicht in Ihr Regal oder aus ihm heraus, ausser Sie aktivieren das Kästchen `Also acts as goods receipt` (Kreditorenrechnungen) oder `Also acts as delivery note` (Debitorenrechnungen) oder Sie erfassen separate Wareneingänge und Lieferscheine. Siehe [Die Mengen, die Manager nachführt](/inventory/quantities/).

**2. Halten Sie die Stückkosten aktuell.** Die Kosten eines Verkaufs ergeben sich aus den Stückkosten des Artikels, und die Stückkosten werden aktualisiert, wenn Sie die Funktion `Inventory Cost Correction` ausführen. Hat ein Artikel keine Stückkosten, werden seine Verkäufe mit Kosten von null gebucht. Siehe [Bewertung des Lagerbestands](/inventory/costing/).
:::

## Rückgaben und Umtausch

Ware, die ein Kunde zurückgibt, dem Sie eine Rechnung gestellt haben, erfassen Sie mit einer [Gutschrift](/sales/credit-notes/). Ware, die Sie einem Lieferanten zurückschicken, der Ihnen eine Rechnung gestellt hat, erfassen Sie mit einer [Belastungsanzeige](/purchases/debit-notes/).

Wenn keine Rechnung im Spiel ist, weil die Ware sofort bezahlt wurde, können Sie einen Umtausch in einem einzigen Dokument erfassen. Geben Sie jedem Artikel eine eigene Zeile und tragen Sie für den zurückgegebenen Artikel eine **negative** Menge ein.

| Wer | Dokument | Positive Menge | Negative Menge |
|---|---|---|---|
| Ein Kunde tauscht einen Artikel um | Quittung | Der Artikel, den der Kunde mitnimmt | Der Artikel, den der Kunde zurückbringt |
| Sie tauschen einen Artikel bei einem Lieferanten um | Zahlung | Der Artikel, den Sie erhalten | Der Artikel, den Sie zurückschicken |

Verwenden Sie für den zurückgegebenen Artikel denselben Preis und dasselbe Steuerkennzeichen wie beim ursprünglichen Verkauf oder Einkauf. Das Total ist die Preisdifferenz. Ein negatives Total bedeutet, dass das Geld in die andere Richtung fliesst: Bei einer Quittung erstatten Sie dem Kunden Geld zurück.

::: example
Ein Kunde, der 195 bar für eine Lampe bezahlt hat, bringt sie zurück und nimmt stattdessen einen Lampenbausatz zum Preis von 87 mit. Erfassen Sie eine Quittung mit zwei Zeilen: Lampenbausatz, Menge 1, Preis 87, und Lampe, Menge −1, Preis 195. Das Total beträgt −108, das ist der Betrag, den Sie zurückgeben. Der Bestand an Lampen steigt um eins, der Bestand an Lampenbausätzen sinkt um eins.
:::

Verwenden Sie eine Quittung für einen Kunden und eine Zahlung für einen Lieferanten, nicht umgekehrt. Eine Quittung behandelt ihre Zeilen als Verkäufe, sodass der zurückgegebene Artikel Ertrag und Warenaufwand storniert. Eine Zahlung behandelt ihre Zeilen als Einkäufe, sodass der zurückgegebene Artikel zum eingegebenen Preis aus dem Konto `Inventory on hand` ausgebucht wird.

## Den Reiter «Inventarartikel» lesen

Die Liste beginnt mit diesen Spalten:

| Spalte | Bedeutung |
|---|---|
| `Item name` | |
| `Qty owned` | Wie viele Ihnen gehören |
| `Average cost` | `Total cost` ÷ `Qty owned` |
| `Total cost` | Was die Ware, die Ihnen gehört, Sie gekostet hat. Das Total dieser Spalte ist der Saldo Ihres Kontos `Inventory on hand` |

Es gibt viele weitere Mengenspalten. Fügen Sie sie über `Edit columns` hinzu. Alle werden unter [Die Mengen, die Manager nachführt](/inventory/quantities/) erklärt.

Klicken Sie auf eine beliebige Zahl, um die Transaktionen dahinter zu sehen.

## Eine einfache Einrichtung, die funktioniert

Für einen kleinen Laden oder einen Händler, der keine Lieferscheine und keine Wareneingänge braucht:

1. Schalten Sie die Reiter `Inventory Items`, `Suppliers` und `Purchase Invoices` ein, dazu `Customers` und `Sales Invoices`, wenn Sie auf Rechnung verkaufen.
2. Aktivieren Sie unter `Form Defaults` für Kreditorenrechnungen das Kästchen `Also acts as goods receipt`. Aktivieren Sie unter `Form Defaults` für Debitorenrechnungen das Kästchen `Also acts as delivery note`.
3. Legen Sie Ihre Artikel mit Verkaufspreisen an.
4. Erfassen Sie Einkäufe und Verkäufe laufend.
5. Führen Sie einmal im Monat, oder bevor Sie sich den Gewinn ansehen, die Funktion `Inventory Cost Correction` aus.
6. Zählen Sie Ihren Bestand von Zeit zu Zeit und schreiben Sie die Differenz ab. Siehe [Lagerorte, Umlagerungen und Abschreibungen](/inventory/locations-and-write-offs/).

## Berichte

| Bericht | Zeigt |
|---|---|
| `Inventory Value Summary` | Für jeden Artikel über einen Zeitraum: Anfangswert, Einkäufe, Produktion, Anpassungen, Warenaufwand, Endwert |
| `Inventory Quantity Summary` | Dasselbe in Stück |
| `Inventory Profit Margin` | Verkäufe, Warenaufwand, Gewinn und Marge für jeden Artikel |
| `Inventory Price List` | Ihre Verkaufspreise |
| `Inventory Quantity by Location` | Die an jedem Lagerort vorhandene Menge |
