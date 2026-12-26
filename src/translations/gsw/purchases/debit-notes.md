---
title: "Belastungsanzeigen"
description: "Erfassen Sie eine Reduktion dessen, was Sie einem Lieferanten schulden: bei Retouren, zu hohen Rechnungsbeträgen und Rückvergütungen."
sourceHash: "c7f8e7cf32bd"
---
Eine Belastungsanzeige ist das Gegenstück zur Gutschrift auf der Einkaufsseite. Sie reduziert, was Sie einem Lieferanten schulden, und reduziert den Aufwand oder den Lagerbestand, den Sie erfasst haben.

Lieferanten nennen das Dokument, das sie Ihnen schicken, meist «Gutschrift», denn aus ihrer Sicht ist es eine. In Manager erfassen Sie es als Belastungsanzeige.

Verwenden Sie eine Belastungsanzeige, wenn:

- Sie Ware an den Lieferanten zurücksenden,
- der Lieferant zu viel verrechnet hat und dies korrigiert oder
- der Lieferant Ihnen nach der Rechnungsstellung eine Rückvergütung gewährt.

Schalten Sie `Debit Notes` über `Customize` ein.

## Eine Belastungsanzeige erstellen

Aus der Kreditorenrechnung heraus: `Copy to` → `New Debit Note`. Entfernen Sie die Zeilen, die nicht betroffen sind, und passen Sie die übrigen an.

Oder klicken Sie auf `New Debit Note`.

| Feld | Was Sie eingeben |
|---|---|
| `Issue date` | Das Datum auf der Gutschrift des Lieferanten |
| `Reference` | Die Belegnummer des Lieferanten |
| `Supplier` | Von wem sie stammt |
| `Purchase Invoice` | Die Rechnung, auf die sie sich bezieht, oder lassen Sie das Feld auf `Automatic` |
| Zeilen | Dieselben Artikel oder Konten wie auf der Rechnung, mit den Mengen und Preisen, die rückgängig gemacht werden |
| `Also acts as goods receipt` | Für zurückgesandte Inventarartikel: Die Ware verlässt mit dieser Belastungsanzeige Ihr Lager |

Geben Sie positive Zahlen ein.

Wenn Sie Wareneingänge verwenden und die zurückgesandte Ware mit einem Wareneingang erfasst worden ist, können Sie stattdessen das Häkchen bei `Also acts as goods receipt` weglassen und den Abgang der Ware mit einem Wareneingang mit negativer Menge erfassen.

Eine Belastungsanzeige ist für Ihre eigenen Unterlagen bestimmt. Normalerweise schicken Sie sie nicht an den Lieferanten.

## Was sie bewirkt

Eine Belastungsanzeige über 100 plus 10% Steuer:

| Konto | Soll | Haben |
|---|--:|--:|
| Kreditoren (der Lieferant) | 110.00 | |
| Das Aufwandkonto oder Lagerbestand | | 100.00 |
| Steuerschuld | | 10.00 |

- Ist die Rechnung noch unbezahlt, sinkt ihr offener Betrag.
- Haben Sie bereits bezahlt, schuldet Ihnen der Lieferant Geld. Sein Status wechselt auf `Overpaid`. Das Guthaben wird mit seiner nächsten Rechnung verrechnet.

Wenn Sie unter `Purchase Invoice` eine bezahlte Rechnung gewählt haben, bleibt das Guthaben auf dieser Rechnung, und die Rechnung selbst zeigt `Overpaid`. Lassen Sie das Feld auf `Automatic`, wenn das Guthaben an die nächste Rechnung gehen soll. Siehe [Kreditorenrechnungen](/purchases/purchase-invoices/).

::: note Wenn der Einkauf keine Rechnung war
Eine Belastungsanzeige reduziert `Accounts payable`. Haben Sie mit einer einfachen Zahlung eingekauft, ist nichts über `Accounts payable` gelaufen. Verwenden Sie dann keine Belastungsanzeige. Wenn das Geld zurückkommt, erfassen Sie eine Quittung auf dasselbe Aufwandkonto oder denselben Artikel wie beim Einkauf.
:::

## Geld zurückerhalten

Wenn der Lieferant Ihnen das Geld zurückzahlt, statt ein Guthaben stehen zu lassen:

1. `Receipts` → `New Receipt`.
2. `Paid by`: `Supplier`, und wählen Sie den Lieferanten.
3. Zeile: `Accounts payable` → der Lieferant. Betrag: die Rückzahlung.
