---
title: "Lieferscheine"
description: "Erfassen Sie Ware, die Ihr Unternehmen verlässt, getrennt von der Rechnungsstellung."
sourceHash: "e7ca13e9f2eb"
---
Ein Lieferschein führt die Ware auf, die einem Kunden übergeben wird. Er enthält Mengen und keine Preise. Er begleitet die Ware, und der Kunde unterschreibt ihn.

In Manager ändert ein Lieferschein nur Lagermengen. Ihre Konten berührt er nie.

## Brauche ich Lieferscheine?

| Ihre Situation | Lieferscheine verwenden? |
|---|---|
| Sie verkaufen Dienstleistungen | Nein |
| Die Ware geht hinaus, wenn Sie die Rechnung stellen, oder fast gleichzeitig | Nein. Kreuzen Sie stattdessen auf Ihren Rechnungen `Also acts as delivery note` an |
| Sie liefern vor oder nach der Rechnungsstellung und müssen wissen, was noch zu liefern ist | Ja |
| Sie haben mehrere Lager und müssen festhalten, aus welchem die Ware hinausgegangen ist | Ja |

::: warning Wenn Sie Inventarartikel verkaufen, entscheiden Sie sich für eines von beiden
Eine Rechnung über Inventarartikel nimmt in Manager für sich allein keine Ware aus Ihrem Regal. Sie hält fest, dass Sie dem Kunden Ware schulden (`Qty to deliver`). Der Wert unter `Qty on hand` (am Lager) sinkt erst, wenn Sie einen Lieferschein erfassen oder wenn auf der Rechnung `Also acts as delivery note` angekreuzt ist.

Tun Sie keines von beiden, sinkt `Qty on hand` (am Lager) nie. Wenn Sie keine Lieferscheine wollen, kreuzen Sie `Also acts as delivery note` unter `Form Defaults` für Debitorenrechnungen an, damit es auf jeder neuen Rechnung gesetzt ist.
:::

## Einen Lieferschein erstellen

Schalten Sie den Reiter `Delivery Notes` ein. Der übliche Weg führt über die Rechnung oder den Verkaufsauftrag: Öffnen Sie das Dokument und wählen Sie `Copy to` → `New Delivery Note`.

| Feld | Was Sie eintragen |
|---|---|
| `Delivery date` | Wann die Ware hinausgegangen ist |
| `Reference` | Die Nummer des Lieferscheins |
| `From` | Der Lagerort, den die Ware verlassen hat |
| `To` | Der Kunde |
| `Order number`, `Invoice number` | Verknüpfungen mit dem Verkaufsauftrag und der Debitorenrechnung |
| `Delivery address` | Aus dem Kundeneintrag |
| Zeilen | `Item`, `Description`, `Qty` |

Gut zu wissen zum Formular:

- Das Feld `Delivery address` wird nur ausgefüllt, wenn beim Kunden unter `Delivery address` eine Adresse erfasst ist. Manager weicht nicht auf die Rechnungsadresse aus. Tippen Sie die Adresse also ein, wenn das Feld leer ist.
- Ein Lieferschein nimmt Ware aus einem einzigen Lagerort. Geht Ware von zwei Lagerorten hinaus, braucht es zwei Lieferscheine.
- Dank der Verknüpfung mit dem Verkaufsauftrag kann Manager den Wert unter `Qty reserved` des Auftrags freigeben und den Wert in seiner Spalte `Status` ermitteln. `Copy to` füllt die Verknüpfungen für Sie aus. Wenn Sie einen Lieferschein von Grund auf eintippen, wählen Sie Auftrag und Rechnung selbst.
- `Custom title` benennt das Dokument um, zum Beispiel in «Packliste».
- Ware, die vom Kunden zurückkommt: Erfassen Sie zur [Gutschrift](/sales/credit-notes/) einen Lieferschein mit negativer Menge im Feld `Qty`, ausser auf der Gutschrift ist `Also acts as delivery note` angekreuzt.

## Was der Lieferschein bewirkt

Für jeden Inventarartikel auf dem Lieferschein:

- `Qty on hand` (am Lager) sinkt.
- `Qty to deliver` sinkt, wenn dem Kunden die Ware bereits in Rechnung gestellt wurde.
- `Qty to invoice` steigt, wenn nicht. Der Wert sinkt wieder, wenn Sie dem Kunden Rechnung stellen.

`Qty owned` ändert sich nicht: Das Eigentum geht mit der Rechnung auf den Kunden über, nicht mit der Lieferung. Das wird mit einem Beispiel zum Ausprobieren unter [Die Mengen, die Manager nachführt](/inventory/quantities/) erklärt.

## Sehen, was noch zu liefern ist

- Reiter `Customers`, Spalte `Qty to deliver`: Ein Klick auf eine Zahl zeigt die Artikel.
- Reiter `Inventory Items`, Spalte `Qty to deliver`: Ein Klick auf eine Zahl zeigt die Kunden.
- Reiter `Sales Orders`, Spalte `Qty reserved`: Ware in Aufträgen, die weder fakturiert noch geliefert ist.

## Sehen, was noch zu fakturieren ist

Ware, die Sie vor der Rechnung geliefert haben, geht leicht vergessen. Manager behält sie im Blick:

- Reiter `Customers`, Spalte `Qty to invoice`: Ein Klick auf eine Zahl zeigt die Artikel.
- Reiter `Inventory Items`, Spalte `Qty to invoice`: Ein Klick auf eine Zahl zeigt die Kunden.
