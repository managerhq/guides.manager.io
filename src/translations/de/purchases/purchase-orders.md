---
title: "Anfragen, Bestellungen und Wareneingänge"
navTitle: "Bestellungen und Wareneingänge"
description: "Fragen Sie bei Lieferanten Preise an, lösen Sie Bestellungen aus und erfassen Sie eintreffende Ware getrennt von der Rechnung."
sourceHash: "5aa6aea78fda"
---
Diese drei Belege umrahmen die Eingangsrechnung. Keiner von ihnen wirkt sich auf Ihre Konten aus.

| Beleg | Aussage | Wirkt auf Konten | Wirkt auf Lagermengen |
|---|---|---|---|
| Anfrage | „Was würde das kosten?“ oder „Das hat der Lieferant angeboten“ | Nein | Nein |
| Bestellung | „Wir bestellen das“ | Nein | `Qty on order` |
| Eingangsrechnung | „Wir schulden dem Lieferanten etwas“ | Ja | Ja |
| Wareneingang | „Die Ware ist eingetroffen“ | Nein | Ja |

Verwenden Sie nur, was Sie brauchen. Ein Unternehmen, das direkt im Laden einkauft, braucht keinen dieser Belege.

## Die Kette

Jeder Beleg lässt sich mit `Copy to` in den nächsten kopieren:

1. Anfrage → `New Purchase Order`
2. Bestellung → `New Goods Receipt`, wenn die Ware eintrifft
3. Bestellung → `New Purchase Invoice`, wenn die Rechnung eintrifft

Der neue Beleg ist mit dem verknüpft, aus dem er entstanden ist.

`Copy to` führt auch vom Verkauf in den Einkauf. Wenn Sie Ware erst einkaufen, nachdem ein Kunde sie bestellt hat, öffnen Sie das Angebot, die Auftragsbestätigung oder die Ausgangsrechnung und wählen Sie `Copy to` → `New Purchase Order`. Die Zeilen werden übernommen, und Sie wählen den Lieferanten. Stammen die Zeilen von mehreren Lieferanten, kopieren Sie für jeden einmal und löschen Sie die Zeilen, die nicht dazugehören.

## Anfragen

Schalten Sie `Purchase Quotes` ein. Damit halten Sie Angebote von Lieferanten fest oder versenden eine Anfrage.

Setzen Sie das Häkchen bei `Request for quotation`, um einen Beleg zu erzeugen, der ohne Preise auflistet, was Sie wünschen, und den Sie an Lieferanten schicken können.

Wenn der Lieferant antwortet, haben Sie zwei Möglichkeiten: Sie bearbeiten die Anfrage, entfernen das Häkchen bei `Request for quotation` und tragen seine Preise ein. Oder Sie lassen die Anfrage unverändert und erfassen sein Angebot als zweite Anfrage. Beim zweiten Weg bleibt beides dokumentiert.

| Status | Wann |
|---|---|
| `Active` | Offen |
| `Accepted` | Daraus wurde eine Bestellung oder Eingangsrechnung erstellt |
| `Cancelled` | Sie haben das Häkchen bei `Cancelled` gesetzt |

## Bestellungen

Schalten Sie `Purchase Orders` ein. Klicken Sie auf `New Purchase Order`, geben Sie den Lieferanten und die Zeilen ein und senden Sie die Bestellung mit `Email`, `PDF` oder `Print` an den Lieferanten.

| Spalte | Bedeutung |
|---|---|
| `Order Amount` | Der Wert der Bestellung |
| `Invoice Amount` | Die Summe der Eingangsrechnungen, die mit ihr verknüpft sind |
| `Invoice Status` | `Uninvoiced`, `Partially Invoiced` oder `Invoiced` |
| `Qty on order` | Bei Lagerartikeln: was bisher weder berechnet noch eingegangen ist |
| `Status` | `Pending`, `Completed` oder `Cancelled` |

Eine Bestellung über Lagerartikel erhöht bei diesen Artikeln den Wert `Qty on order`. So sehen Sie, dass Ware unterwegs ist, bevor Sie versehentlich nachbestellen.

`Status` zeigt Ihnen, ob die Bestellung noch Aufmerksamkeit braucht:

- `Pending`, solange irgendein Lagerartikel darin weder berechnet noch eingegangen ist.
- `Completed`, sobald jeder Lagerartikel darin entweder berechnet oder eingegangen ist, je nachdem, was zuerst geschieht.
- `Cancelled`, wenn Sie das Häkchen bei `Cancelled` gesetzt haben.

Eines von beiden genügt, denn von da an verfolgt Manager die Ware für den Lieferanten, nicht für die Bestellung. Berechnete, aber noch nicht eingegangene Ware erscheint unter `Qty to receive`. Eingegangene, aber noch nicht berechnete Ware erscheint unter `Qty awaiting invoice`. Beides sind Spalten in den Tabs `Suppliers` und `Inventory Items`. Bei einer Bestellung mit dem Status `Completed` können also noch Ware oder eine Rechnung ausstehen, und dort sehen Sie danach. Die Gründe dafür finden Sie unter [Warum es so funktioniert](/inventory/quantities/#why-it-works-this-way).

Eine Bestellung ohne Lagerartikel erhält den Status `Completed`, sobald ihre verknüpften Rechnungen zusammen den Wert unter `Order Amount` erreichen. Wenn eine Bestellung sowohl Lagerartikel als auch andere Zeilen enthält, richtet sich `Status` nur nach den Lagerartikeln. Prüfen Sie deshalb auch `Invoice Status`.

Bestellzeilen können im Feld `Project` einem Projekt zugeordnet werden. Der Tab [Projekte](/accountants/divisions-and-projects/) zeigt nicht fakturierte Bestellungen als zugesagte Kosten.

Setzen Sie bei einer Bestellung, die nicht mehr ausgeführt wird, das Häkchen bei `Cancelled`.

## Wareneingänge

Ein Wareneingang hält fest, dass Ware tatsächlich eingetroffen ist. Er enthält Mengen und keine Preise.

### Brauche ich Wareneingänge?

| Ihre Situation | Wareneingänge verwenden? |
|---|---|
| Sie führen kein Lager | Nein |
| Ware und Rechnung treffen zusammen ein oder beinahe | Nein. Setzen Sie in Eingangsrechnungen das Häkchen bei `Also acts as goods receipt` |
| Die Ware trifft vor oder nach der Rechnung ein, und Sie müssen wissen, was noch nicht angekommen ist | Ja |
| Sie haben mehrere Lagerorte und müssen festhalten, wohin die Ware gegangen ist | Ja |

::: warning Wenn Sie Lagerartikel einkaufen, entscheiden Sie sich für eines von beiden
Eine Eingangsrechnung über Lagerartikel macht die Ware in Manager zu Ihrem Eigentum, stellt sie aber noch nicht in Ihr Regal. Sie wartet unter `Qty to receive`, bis ein Wareneingang erfasst wird oder in der Rechnung das Häkchen bei `Also acts as goods receipt` gesetzt ist.

Wenn Sie keine Wareneingänge möchten, setzen Sie das Häkchen bei `Also acts as goods receipt` unter `Form Defaults` für Eingangsrechnungen.
:::

### Einen Wareneingang erstellen

Schalten Sie `Goods Receipts` ein. Kopieren Sie aus der Bestellung oder der Rechnung, oder klicken Sie auf `New Goods Receipt`.

| Feld | Was Sie eintragen |
|---|---|
| `Date` | Wann die Ware eingetroffen ist |
| `Reference` | Ihre eigene Nummer oder die Lieferscheinnummer des Lieferanten |
| `From` | Der Lieferant |
| `To` | Der Lagerort, an den die Ware gegangen ist |
| Verknüpfungen zu Bestellung und Rechnung | Die Bestellung und die Eingangsrechnung |
| Zeilen | `Item`, `Qty` |

Der Wareneingang erhöht `Qty on hand`. Wenn der Lieferant die Ware schon berechnet hat, verringert er `Qty to receive`. Wenn nicht, erhöht er `Qty awaiting invoice`, und dieser Wert sinkt wieder, wenn Sie die Eingangsrechnung erfassen. Siehe [Die Mengen, die Manager verfolgt](/inventory/quantities/).

## Teillieferungen

Der Lieferant schickt 80 von 100 bestellten Stück.

1. Wareneingang über 80. `Qty on hand` steigt um 80, und `Qty awaiting invoice` zeigt 80, bis die Rechnung erfasst ist.
2. Wenn er alle 100 berechnet, zeigt `Qty to receive` 20, bis der Rest eintrifft.
3. Wenn er nur 80 berechnet, zeigt die Bestellung `Partially Invoiced`, und `Qty on order` zeigt 20.
