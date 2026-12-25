---
title: "Lieferanten bezahlen"
description: "Erfassen Sie die Bezahlung von Lieferantenrechnungen, Teilzahlungen, Vorauszahlungen und Verrechnungen."
sourceHash: "f6985db32757"
---
Wenn Sie die Rechnung eines Lieferanten bezahlen, erfassen Sie einen Zahlungsausgang auf `Accounts payable`. Der Aufwand wurde bereits gebucht, als Sie die Eingangsrechnung erfasst haben. Der Zahlungsausgang darf deshalb nicht noch einmal auf ein Aufwandskonto gehen.

## Der schnelle Weg

1. Öffnen Sie die Eingangsrechnung mit `View`.
2. Klicken Sie auf `Copy to` → `New Payment`.
3. Manager trägt den Lieferanten, das Konto, die Rechnung und den fälligen Betrag ein. Legen Sie das Datum im Feld `Date` fest und wählen Sie das Konto im Feld `Paid from`.
4. Klicken Sie auf `Create`.

## Der lange Weg

In einem neuen Zahlungsausgang:

1. `Payee`: `Supplier`, dann wählen Sie den Lieferanten.
2. In der Zeile bei `Account`: `Accounts payable`. Wählen Sie dann bei `Supplier` den Lieferanten und bei `Invoice` die Rechnung, oder lassen Sie dieses Feld auf `Automatic`.
3. Geben Sie den Betrag ein.

## Was dabei geschieht

| Konto | Soll | Haben |
|---|--:|--:|
| Verbindlichkeiten (der Lieferant) | 550.00 | |
| Bargeld & Bargeldnahes Vermögen (das Bankkonto) | | 550.00 |

## Mehrere Rechnungen mit einer Zahlung

Fügen Sie je Rechnung eine Zeile hinzu oder verwenden Sie eine einzige Zeile, bei der `Invoice` auf `Automatic` steht. Die automatische Zuordnung funktioniert wie bei Kunden: Das Geld wird in der Reihenfolge der Fälligkeit auf die unbezahlten Rechnungen des Lieferanten verteilt. Die Regel und ein Beispiel zum Ausprobieren finden Sie unter [Zahlungen erhalten](/sales/getting-paid/).

So bezahlen Sie alles, was Sie einem Lieferanten schulden, und führen dabei jede Rechnung einzeln auf: Öffnen Sie `Reports` → `Supplier Statements (Unpaid Invoices)`, zeigen Sie den Kontoauszug des Lieferanten an und klicken Sie auf `Copy to` → `New Payment`. Der Zahlungsausgang enthält eine Zeile für jede unbezahlte Rechnung. Entfernen Sie die Zeilen, die Sie nicht bezahlen, wählen Sie das Konto im Feld `Paid from` und klicken Sie auf `Create`.

## Teilzahlungen

Geben Sie ein, was Sie bezahlt haben. Bei der Rechnung bleibt der Rest unter `Balance due` offen.

## Vorauszahlungen

Manche Lieferanten verlangen eine Anzahlung, bevor sie liefern.

1. Erfassen Sie einen Zahlungsausgang auf `Accounts payable` → Lieferant, ohne Rechnung.
2. Der Status des Lieferanten wechselt zu `Overpaid`: Er schuldet Ihnen Ware oder das Geld.
3. Wenn seine Rechnung eintrifft und Sie sie erfassen, wird die Anzahlung automatisch damit verrechnet.

Bei der Anzahlung:

- Wählen Sie nichts im Feld `Item`, auch wenn die Anzahlung für Lagerware bestimmt ist. Es wurde noch nichts gekauft. Die Ware wird durch die Eingangsrechnung erfasst.
- Lassen Sie `Tax Code` leer, es sei denn, Ihre Steuervorschriften behandeln die Anzahlung selbst als steuerpflichtig. Fragen Sie Ihren Steuerberater, wenn Sie nicht sicher sind.

Dasselbe Vorgehen eignet sich für die Anzahlung an ein Hotel, die Vorauszahlung an einen Versorger oder die Kaution eines Mieters an den Vermieter, sofern der Lieferant Ihnen später eine Rechnung stellt. Die Anzahlung wird nur durch eine Eingangsrechnung aufgebraucht. Ein einfacher Zahlungsausgang auf ein Aufwandskonto lässt sie unberührt stehen.

## Skonto

Ein Lieferant bietet 5 % Nachlass, wenn Sie innerhalb von 10 Tagen zahlen. Sie nehmen das Angebot an. Das Skonto ist eine Preisminderung, und Manager muss davon erfahren, sonst bleiben 5 % der Rechnung unbezahlt.

Eine Rechnung über 300.00 zuzüglich 10 % Steuer beträgt 330.00. Sie zahlen 313.50. Das Skonto beträgt 16.50.

**Mit einer Belastungsanzeige.** Erfassen Sie eine [Belastungsanzeige](/purchases/debit-notes/) für den Lieferanten und wählen Sie die Rechnung im Feld `Purchase Invoice`:

- Zeile: dasselbe Aufwandskonto wie in der Rechnung oder ein eigenes Konto wie „Erhaltene Skonti“, wenn Sie sehen möchten, wie viel Sie sparen. `Unit price` 16.50, derselbe Eintrag bei `Tax Code` und ein Häkchen bei `Amounts are tax inclusive`.

Der offene Betrag der Rechnung sinkt auf 313.50. Diesen Betrag bezahlen Sie.

| Konto | Soll | Haben |
|---|--:|--:|
| Verbindlichkeiten (der Lieferant) | 16.50 | |
| Das Aufwandskonto | | 15.00 |
| Verbindlichkeiten gegenüber Finanzbehörden | | 1.50 |

**Ohne Belastungsanzeige.** Setzen Sie das Skonto direkt in den Zahlungsausgang, als zweite Zeile mit negativem Betrag:

| Zeile | Konto | Steuersatz | Betrag |
|---|---|---|--:|
| 1 | `Accounts payable` → Lieferant → Rechnung | | 330.00 |
| 2 | Das Aufwandskonto | 10% | −16.50 |

Der Zahlungsausgang beläuft sich auf 313.50, die Rechnung ist voll bezahlt, und die Buchungen sind dieselben.

Wenn die Rechnung Zeilen mit unterschiedlichen Steuersätzen hatte, verwenden Sie je Steuersatz eine Skontozeile.

::: warning Mindert das Skonto die Steuer?
An den meisten Orten senkt ein Skonto den Preis und damit auch die Steuer, die Sie geltend machen können, wie oben gezeigt. An manchen Orten ist das nicht so. Lassen Sie dann den Steuersatz in der Skontozeile weg. Prüfen Sie, welche Regel bei Ihnen gilt.
:::

## Ein Lieferant schreibt Ihnen etwas gut

Wenn der Lieferant den Betrag verringert, den Sie ihm schulden, erfassen Sie eine [Belastungsanzeige](/purchases/debit-notes/). Wenn er Geld zurückschickt, erfassen Sie einen Zahlungseingang vom Lieferanten auf `Accounts payable`.

## Verrechnung mit einem Kundensaldo

Wenn dieselbe Partei sowohl Kunde als auch Lieferant ist und Sie vereinbaren, die beiden Salden miteinander zu verrechnen, verwenden Sie eine Buchung:

| Konto | Soll | Haben |
|---|--:|--:|
| Verbindlichkeiten → der Lieferant | 300.00 | |
| Forderungen → der Kunde | | 300.00 |

## Zahlungen planen

`Reports` → `Aged Payables` zeigt die unbezahlten Rechnungen nach Alter. Im Tab `Purchase Invoices` können Sie nach `Due date` oder `Days overdue` sortieren.

## Zahlungen, die mit einem Bankimport hereinkommen

Wenn Sie per Onlinebanking zahlen und den Kontoauszug importieren, kommt der Zahlungsausgang ohne Zuordnung an. Ordnen Sie ihn `Accounts payable` → Lieferant zu. Bei Lieferanten, die Sie regelmäßig bezahlen, kann eine [Bankregel](/banking/bank-rules/) das übernehmen.
