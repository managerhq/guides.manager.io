---
title: "Lieferscheine"
description: "Erfassen Sie Waren, die Ihr Haus verlassen, getrennt von der Rechnungsstellung."
sourceHash: "e7ca13e9f2eb"
---
Ein Lieferschein führt die Waren auf, die einem Kunden übergeben wurden. Er enthält Mengen und keine Preise. Er begleitet die Ware, und der Kunde unterschreibt ihn.

In Manager ändert ein Lieferschein nur Lagermengen. Ihre Konten berührt er nie.

## Brauche ich Lieferscheine?

| Ihre Situation | Lieferscheine verwenden? |
|---|---|
| Sie verkaufen Dienstleistungen | Nein |
| Die Ware geht hinaus, wenn Sie die Rechnung stellen, oder ungefähr dann | Nein. Haken Sie stattdessen auf Ihren Rechnungen `Also acts as delivery note` an |
| Sie liefern vor oder nach der Rechnungsstellung und müssen wissen, was noch zu liefern ist | Ja |
| Sie haben mehrere Lager und müssen festhalten, aus welchem die Ware kam | Ja |

::: warning Wenn Sie Lagerartikel verkaufen, entscheiden Sie sich für eines von beiden
Eine Rechnung über Lagerartikel nimmt in Manager für sich allein keine Ware aus Ihrem Regal. Sie hält fest, dass Sie dem Kunden Ware schulden (`Qty to deliver`). Die Ware verlässt `Qty on hand`, wenn Sie einen Lieferschein erfassen oder wenn auf der Rechnung `Also acts as delivery note` angehakt ist.

Wenn Sie keines von beiden tun, sinkt `Qty on hand` nie. Wenn Sie keine Lieferscheine möchten, haken Sie `Also acts as delivery note` unter `Form Defaults` für Ausgangsrechnungen an, damit die Option bei jeder neuen Rechnung gesetzt ist.
:::

## Einen Lieferschein erstellen

Schalten Sie `Delivery Notes` ein. Üblicherweise gehen Sie von der Rechnung oder der Auftragsbestätigung aus: Öffnen Sie sie, dann `Copy to` → `New Delivery Note`.

| Feld | Was Sie eintragen |
|---|---|
| `Delivery date` | Wann die Ware hinausging |
| `Reference` | Die Lieferscheinnummer |
| `From` | Der Lagerort, aus dem die Ware kam |
| `To` | Der Kunde |
| `Order number`, `Invoice number` | Verknüpfungen mit der Auftragsbestätigung und der Ausgangsrechnung |
| `Delivery address` | Aus dem Kundendatensatz |
| Positionen | `Item`, `Description`, `Qty` |

Was Sie über das Formular wissen sollten:

- `Delivery address` wird nur ausgefüllt, wenn beim Kunden unter `Delivery address` etwas hinterlegt ist. Manager greift nicht ersatzweise auf die Rechnungsadresse zurück. Tippen Sie die Adresse also ein, wenn das Feld leer ist.
- Ein Lieferschein entnimmt Ware aus genau einem Lagerort. Für Ware, die aus zwei Lagerorten kommt, brauchen Sie zwei Lieferscheine.
- Erst die Verknüpfung mit der Auftragsbestätigung ermöglicht es Manager, deren Menge unter `Qty reserved` freizugeben und ihren Wert für `Status` zu ermitteln. `Copy to` trägt die Verknüpfungen für Sie ein. Wenn Sie einen Lieferschein von Grund auf neu eingeben, wählen Sie Auftragsbestätigung und Rechnung selbst aus.
- `Custom title` benennt den Beleg um, zum Beispiel in „Packliste“.
- Ware, die vom Kunden zurückkommt: Erfassen Sie zur [Gutschriftsanzeige](/sales/credit-notes/) einen Lieferschein mit negativem Wert bei `Qty`, es sei denn, auf der Gutschriftsanzeige ist `Also acts as delivery note` angehakt.

## Was er bewirkt

Für jeden Lagerartikel auf dem Lieferschein gilt:

- `Qty on hand` sinkt.
- `Qty to deliver` sinkt, wenn dem Kunden die Ware bereits berechnet wurde.
- `Qty to invoice` steigt, wenn nicht. Der Wert sinkt wieder, wenn Sie die Rechnung stellen.

`Qty owned` ändert sich nicht: Das Eigentum geht mit der Rechnung auf den Kunden über, nicht mit der Lieferung. Das wird unter [Die Mengen, die Manager führt](/inventory/quantities/) an einem Beispiel zum Ausprobieren erklärt.

## Sehen, was noch zu liefern ist

- Registerkarte `Customers`, Spalte `Qty to deliver`: Ein Klick auf eine Zahl zeigt die Artikel.
- Registerkarte `Inventory Items`, Spalte `Qty to deliver`: Ein Klick auf eine Zahl zeigt die Kunden.
- Registerkarte `Sales Orders`, Spalte `Qty reserved`: Ware in Auftragsbestätigungen, die weder berechnet noch geliefert ist.

## Sehen, was noch zu berechnen ist

Ware, die Sie vor der Rechnung geliefert haben, gerät leicht in Vergessenheit. Manager behält sie im Blick:

- Registerkarte `Customers`, Spalte `Qty to invoice`: Ein Klick auf eine Zahl zeigt die Artikel.
- Registerkarte `Inventory Items`, Spalte `Qty to invoice`: Ein Klick auf eine Zahl zeigt die Kunden.
