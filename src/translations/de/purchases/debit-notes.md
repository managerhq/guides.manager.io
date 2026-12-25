---
title: "Belastungsanzeigen"
description: "Erfassen Sie eine Minderung dessen, was Sie einem Lieferanten schulden: bei Rücksendungen, zu hoch berechneten Beträgen und Rückvergütungen."
sourceHash: "c7f8e7cf32bd"
---
Eine Belastungsanzeige ist das Gegenstück zur Gutschriftsanzeige auf der Einkaufsseite. Sie verringert, was Sie einem Lieferanten schulden, und verringert den Aufwand oder den Lagerbestand, den Sie erfasst haben.

Lieferanten nennen den Beleg, den sie Ihnen schicken, meist „Gutschrift“, denn aus ihrer Sicht ist es eine. In Manager erfassen Sie ihn als Belastungsanzeige.

Verwenden Sie eine Belastungsanzeige, wenn:

- Sie Ware an den Lieferanten zurückschicken,
- der Lieferant zu viel berechnet hat und das korrigiert oder
- der Lieferant Ihnen nach der Rechnungsstellung eine Rückvergütung gewährt.

Schalten Sie `Debit Notes` über `Customize` ein.

## Eine Belastungsanzeige erstellen

Aus der Eingangsrechnung heraus: `Copy to` → `New Debit Note`. Entfernen Sie die Zeilen, die nicht betroffen sind, und passen Sie die übrigen an.

Oder klicken Sie auf `New Debit Note`.

| Feld | Was Sie eintragen |
|---|---|
| `Issue date` | Das Datum auf der Gutschrift des Lieferanten |
| `Reference` | Die Belegnummer des Lieferanten |
| `Supplier` | Von wem sie stammt |
| `Purchase Invoice` | Die Rechnung, auf die sie sich bezieht, oder lassen Sie das Feld auf `Automatic` |
| Zeilen | Dieselben Artikel oder Konten wie in der Rechnung, mit den Mengen und Preisen, die rückgängig gemacht werden |
| `Also acts as goods receipt` | Für zurückgeschickte Lagerartikel: Die Ware verlässt mit dieser Belastungsanzeige Ihr Lager |

Geben Sie positive Zahlen ein.

Wenn Sie Wareneingänge verwenden und die zurückgeschickte Ware mit einem Wareneingang erfasst wurde, können Sie das Häkchen bei `Also acts as goods receipt` auch weglassen und den Abgang der Ware mit einem Wareneingang mit negativer Menge erfassen.

Eine Belastungsanzeige ist für Ihre eigenen Unterlagen bestimmt. Normalerweise schicken Sie sie nicht an den Lieferanten.

## Was dabei geschieht

Eine Belastungsanzeige über 100 zuzüglich 10 % Steuer:

| Konto | Soll | Haben |
|---|--:|--:|
| Verbindlichkeiten (der Lieferant) | 110.00 | |
| Das Aufwandskonto oder Lagerbestand | | 100.00 |
| Verbindlichkeiten gegenüber Finanzbehörden | | 10.00 |

- Ist die Rechnung unbezahlt, sinkt ihr offener Betrag.
- Hatten Sie bereits bezahlt, schuldet der Lieferant Ihnen etwas. Sein Status wechselt zu `Overpaid`. Das Guthaben wird mit seiner nächsten Rechnung verrechnet.

Wenn Sie im Feld `Purchase Invoice` eine bezahlte Rechnung gewählt haben, bleibt das Guthaben bei dieser Rechnung, und die Rechnung selbst zeigt `Overpaid`. Lassen Sie das Feld auf `Automatic`, wenn das Guthaben auf die nächste Rechnung übergehen soll. Siehe [Eingangsrechnungen](/purchases/purchase-invoices/).

::: note Wenn der Einkauf keine Rechnung war
Eine Belastungsanzeige verringert `Accounts payable`. Wenn Sie mit einem einfachen Zahlungsausgang eingekauft haben, ist nichts über `Accounts payable` gelaufen. Verwenden Sie dann keine Belastungsanzeige. Wenn das Geld zurückkommt, erfassen Sie einen Zahlungseingang auf dasselbe Aufwandskonto oder denselben Artikel wie beim Einkauf.
:::

## Geld zurückbekommen

Wenn der Lieferant Ihnen den Betrag erstattet, statt ein Guthaben stehen zu lassen:

1. `Receipts` → `New Receipt`.
2. `Paid by`: `Supplier`, dann wählen Sie den Lieferanten.
3. Zeile: `Accounts payable` → Lieferant. Betrag: die Erstattung.
