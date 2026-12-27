---
title: "Kaufangebote, Kaufaufträge und Wareneingänge"
description: "Holen Sie bei Lieferanten Preise ein, geben Sie Bestellungen auf und erfassen Sie eintreffende Ware getrennt von der Rechnung."
navTitle: "Kaufaufträge und Wareneingänge"
sourceHash: "5aa6aea78fda"
---
Diese drei Dokumente stehen rund um die Kreditorenrechnung. Keines von ihnen wirkt sich auf Ihre Konten aus.

| Dokument | Sagt | Wirkt auf Konten | Wirkt auf Lagermengen |
|---|---|---|---|
| Kaufangebot | «Was würde das kosten?» oder «Das hat der Lieferant offeriert» | Nein | Nein |
| Kaufauftrag | «Wir bestellen das» | Nein | `Qty on order` |
| Kreditorenrechnung | «Wir schulden dem Lieferanten Geld» | Ja | Ja |
| Wareneingang | «Die Ware ist eingetroffen» | Nein | Ja |

Verwenden Sie nur, was Sie brauchen. Ein Unternehmen, das direkt im Laden einkauft, braucht keines davon.

## Die Kette

Jedes Dokument lässt sich mit `Copy to` ins nächste kopieren:

1. Kaufangebot → `New Purchase Order`
2. Kaufauftrag → `New Goods Receipt`, wenn die Ware eintrifft
3. Kaufauftrag → `New Purchase Invoice`, wenn die Rechnung eintrifft

Das neue Dokument ist mit dem verknüpft, aus dem es entstanden ist.

`Copy to` führt auch vom Verkauf zum Einkauf. Wenn Sie Ware erst einkaufen, nachdem ein Kunde sie bestellt hat, öffnen Sie die Offerte, den Verkaufsauftrag oder die Debitorenrechnung und verwenden Sie `Copy to` → `New Purchase Order`. Die Zeilen werden übernommen, und Sie wählen den Lieferanten. Stammen die Zeilen von mehreren Lieferanten, kopieren Sie einmal pro Lieferant und löschen Sie die Zeilen, die nicht dazugehören.

## Kaufangebote

Schalten Sie `Purchase Quotes` ein. Erfassen Sie damit Offerten von Lieferanten, oder verschicken Sie damit eine Anfrage.

Setzen Sie das Häkchen bei `Request for quotation`, um ein Dokument zu erzeugen, das ohne Preise auflistet, was Sie wünschen, und das Sie an Lieferanten schicken können.

Wenn der Lieferant antwortet, bearbeiten Sie entweder die Anfrage, entfernen das Häkchen bei `Request for quotation` und tragen seine Preise ein, oder Sie lassen die Anfrage, wie sie ist, und erfassen seine Offerte als zweites Kaufangebot. Auf dem zweiten Weg bleibt beides festgehalten.

| Status | Wann |
|---|---|
| `Active` | Offen |
| `Accepted` | Daraus wurde ein Kaufauftrag oder eine Kreditorenrechnung erstellt |
| `Cancelled` | Sie haben das Häkchen bei `Cancelled` gesetzt |

## Kaufaufträge

Schalten Sie `Purchase Orders` ein. Klicken Sie auf `New Purchase Order`, geben Sie den Lieferanten und die Zeilen ein und senden Sie den Auftrag mit `Email`, `PDF` oder `Print` an den Lieferanten.

| Spalte | Bedeutung |
|---|---|
| `Order Amount` | Der Wert des Kaufauftrags |
| `Invoice Amount` | Das Total der damit verknüpften Kreditorenrechnungen |
| `Invoice Status` | `Uninvoiced`, `Partially Invoiced` oder `Invoiced` |
| `Qty on order` | Bei Inventarartikeln: was weder fakturiert noch eingegangen ist |
| `Status` | `Pending`, `Completed` oder `Cancelled` |

Ein Kaufauftrag für Inventarartikel erhöht bei diesen Artikeln `Qty on order`. So sehen Sie, dass Ware unterwegs ist, bevor Sie versehentlich nachbestellen.

`Status` zeigt Ihnen, ob Sie sich noch um den Auftrag kümmern müssen:

- `Pending`, solange irgendein Inventarartikel darauf weder fakturiert noch eingegangen ist.
- `Completed`, sobald jeder Inventarartikel darauf entweder fakturiert oder eingegangen ist, je nachdem, was zuerst geschieht.
- `Cancelled`, wenn Sie das Häkchen bei `Cancelled` gesetzt haben.

Eines von beiden genügt, denn von da an führt Manager die Ware für den Lieferanten nach, nicht für den Auftrag. Ware, die fakturiert, aber noch nicht eingegangen ist, erscheint unter `Qty to receive`. Ware, die eingegangen, aber noch nicht fakturiert ist, erscheint unter `Qty awaiting invoice`. Beides sind Spalten in den Reitern `Suppliers` und `Inventory Items`. Bei einem Auftrag mit dem Status `Completed` kann also noch Ware oder eine Rechnung ausstehen, und dort schauen Sie danach. Die Gründe dafür finden Sie unter [Warum es so funktioniert](/inventory/quantities/#why-it-works-this-way).

Ein Auftrag ohne Inventarartikel erhält den Status `Completed`, sobald die damit verknüpften Rechnungen zusammen den Betrag unter `Order Amount` erreichen. Wenn ein Auftrag sowohl Inventarartikel als auch andere Zeilen enthält, richtet sich `Status` nur nach den Inventarartikeln. Prüfen Sie deshalb auch `Invoice Status`.

Zeilen eines Kaufauftrags können unter `Project` ein Projekt tragen. Der Reiter [Projekte](/accountants/divisions-and-projects/) zeigt nicht verrechnete Kaufaufträge als eingegangene Verpflichtungen.

Setzen Sie das Häkchen bei `Cancelled`, wenn ein Auftrag nicht ausgeführt wird.

## Wareneingänge

Ein Wareneingang hält fest, dass Ware tatsächlich eingetroffen ist. Er enthält Mengen und keine Preise.

### Brauche ich Wareneingänge?

| Ihre Situation | Wareneingänge verwenden? |
|---|---|
| Sie führen kein Lager | Nein |
| Ware und Rechnung treffen zusammen ein, oder beinahe | Nein. Setzen Sie auf Kreditorenrechnungen das Häkchen bei `Also acts as goods receipt` |
| Die Ware trifft vor oder nach der Rechnung ein, und Sie müssen wissen, was noch nicht eingetroffen ist | Ja |
| Sie haben mehrere Lagerorte und müssen festhalten, wohin die Ware gegangen ist | Ja |

::: warning Wenn Sie Inventarartikel einkaufen, entscheiden Sie sich für eines von beiden
Eine Kreditorenrechnung für Inventarartikel macht die Ware in Manager zu Ihrer, legt sie aber nicht in Ihr Regal. Sie wartet unter `Qty to receive`, bis ein Wareneingang erfasst wird oder auf der Rechnung das Häkchen bei `Also acts as goods receipt` gesetzt ist.

Wenn Sie keine Wareneingänge wollen, setzen Sie das Häkchen bei `Also acts as goods receipt` in `Form Defaults` für Kreditorenrechnungen.
:::

### Einen Wareneingang erstellen

Schalten Sie `Goods Receipts` ein. Kopieren Sie aus dem Kaufauftrag oder der Rechnung, oder klicken Sie auf `New Goods Receipt`.

| Feld | Was Sie eingeben |
|---|---|
| `Date` | Wann die Ware eingetroffen ist |
| `Reference` | Ihre Nummer oder die Lieferscheinnummer des Lieferanten |
| `From` | Der Lieferant |
| `To` | Der Lagerort, an den die Ware gegangen ist |
| Verknüpfungen mit Auftrag und Rechnung | Der Kaufauftrag und die Kreditorenrechnung |
| Zeilen | `Item`, `Qty` |

Er erhöht `Qty on hand` (am Lager). Wenn der Lieferant die Ware bereits verrechnet hat, reduziert er `Qty to receive`. Wenn nicht, erhöht er `Qty awaiting invoice`, und dieser Wert sinkt wieder, wenn Sie die Kreditorenrechnung erfassen. Siehe [Die Mengen, die Manager nachführt](/inventory/quantities/).

## Teillieferungen

Der Lieferant schickt 80 von 100 bestellten Stück.

1. Wareneingang über 80. `Qty on hand` (am Lager) steigt um 80, und `Qty awaiting invoice` zeigt 80, bis die Rechnung erfasst ist.
2. Wenn er alle 100 verrechnet, zeigt `Qty to receive` 20, bis der Rest eintrifft.
3. Wenn er nur 80 verrechnet, zeigt der Auftrag `Partially Invoiced`, und `Qty on order` zeigt 20.
