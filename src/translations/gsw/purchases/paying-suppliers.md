---
title: "Lieferanten bezahlen"
description: "Erfassen Sie die Zahlung von Kreditorenrechnungen, Teilzahlungen, Vorauszahlungen und Verrechnungen."
sourceHash: "f6985db32757"
---
Wenn Sie die Rechnung eines Lieferanten bezahlen, erfassen Sie eine Zahlung auf `Accounts payable`. Der Aufwand wurde schon gebucht, als Sie die Kreditorenrechnung erfasst haben. Die Zahlung darf deshalb nicht noch einmal auf ein Aufwandkonto gehen.

## Der schnelle Weg

1. Öffnen Sie die Kreditorenrechnung mit `View`.
2. Klicken Sie auf `Copy to` → `New Payment`.
3. Manager füllt den Lieferanten, das Konto, die Rechnung und den offenen Betrag aus. Setzen Sie das Datum unter `Date` und wählen Sie das Konto unter `Paid from`.
4. Klicken Sie auf `Create`.

## Der lange Weg

In einer neuen Zahlung:

1. `Payee`: `Supplier`, und wählen Sie den Lieferanten.
2. Auf der Zeile, `Account`: `Accounts payable`. Wählen Sie dann unter `Supplier` den Lieferanten und unter `Invoice` die Rechnung, oder lassen Sie dieses Feld auf `Automatic`.
3. Geben Sie den Betrag ein.

## Was sie bewirkt

| Konto | Soll | Haben |
|---|--:|--:|
| Kreditoren (der Lieferant) | 550.00 | |
| Bargeld & Bargeld nahes Vermögen (das Bankkonto) | | 550.00 |

## Mehrere Rechnungen mit einer Zahlung

Fügen Sie pro Rechnung eine Zeile hinzu, oder verwenden Sie eine einzige Zeile und lassen Sie `Invoice` auf `Automatic`. Die automatische Zuordnung funktioniert wie bei Kunden: Das Geld geht in der Reihenfolge der Fälligkeit an die unbezahlten Rechnungen des Lieferanten. Die Regel und ein Beispiel zum Ausprobieren finden Sie unter [Zahlungen von Kunden erfassen](/sales/getting-paid/).

So bezahlen Sie alles, was Sie einem Lieferanten schulden, und nennen dabei jede Rechnung einzeln: Öffnen Sie `Reports` → `Supplier Statements (Unpaid Invoices)`, sehen Sie den Auszug des Lieferanten an und klicken Sie auf `Copy to` → `New Payment`. Die Zahlung hat eine Zeile für jede unbezahlte Rechnung. Entfernen Sie die Zeilen, die Sie nicht bezahlen, wählen Sie das Konto unter `Paid from` und klicken Sie auf `Create`.

## Teilzahlungen

Geben Sie ein, was Sie bezahlt haben. Der Rest bleibt auf der Rechnung unter `Balance due` offen.

## Vorauszahlungen

Manche Lieferanten verlangen eine Anzahlung, bevor sie liefern.

1. Erfassen Sie eine Zahlung auf `Accounts payable` → der Lieferant, ohne Rechnung.
2. Der Status des Lieferanten wechselt auf `Overpaid`: Er schuldet Ihnen die Ware oder das Geld.
3. Wenn seine Rechnung eintrifft und Sie sie erfassen, wird die Anzahlung automatisch damit verrechnet.

Bei der Anzahlung gilt:

- Wählen Sie nichts unter `Item`, auch wenn die Anzahlung für Lagerware ist. Es ist noch nichts gekauft worden. Die Ware wird mit der Kreditorenrechnung erfasst.
- Lassen Sie `Tax Code` leer, ausser Ihre Steuervorschriften behandeln die Anzahlung selbst als steuerbar. Fragen Sie Ihren Treuhänder, wenn Sie nicht sicher sind.

Dasselbe Vorgehen passt für die Anzahlung an ein Hotel, eine Vorauszahlung an ein Versorgungsunternehmen oder ein Mietzinsdepot, das ein Mieter dem Vermieter bezahlt, solange der Lieferant Ihnen später eine Rechnung stellt. Die Anzahlung wird nur durch eine Kreditorenrechnung aufgebraucht. Eine einfache Zahlung auf ein Aufwandkonto lässt sie unberührt stehen.

## Skonto bei früher Zahlung

Ein Lieferant bietet 5% Skonto, wenn Sie innert 10 Tagen bezahlen. Sie nutzen es. Das Skonto ist eine Preisreduktion, und Manager muss davon erfahren, sonst bleiben 5% der Rechnung unbezahlt.

Eine Rechnung über 300.00 plus 10% Steuer ergibt 330.00. Sie bezahlen 313.50. Das Skonto beträgt 16.50.

**Mit einer Belastungsanzeige.** Erfassen Sie für den Lieferanten eine [Belastungsanzeige](/purchases/debit-notes/) und wählen Sie die Rechnung unter `Purchase Invoice`:

- Zeile: dasselbe Aufwandkonto wie auf der Rechnung, oder ein eigenes Konto wie «Erhaltene Skonti», wenn Sie sehen wollen, wie viel Sie sparen. `Unit price` 16.50, dasselbe Steuerkennzeichen unter `Tax Code`, und ein Häkchen bei `Amounts are tax inclusive`.

Der offene Betrag der Rechnung sinkt auf 313.50. Bezahlen Sie diesen.

| Konto | Soll | Haben |
|---|--:|--:|
| Kreditoren (der Lieferant) | 16.50 | |
| Das Aufwandkonto | | 15.00 |
| Steuerschuld | | 1.50 |

**Ohne Belastungsanzeige.** Setzen Sie das Skonto direkt auf die Zahlung, als zweite Zeile mit negativem Betrag:

| Zeile | Konto | Steuerkennzeichen | Betrag |
|---|---|---|--:|
| 1 | `Accounts payable` → der Lieferant → die Rechnung | | 330.00 |
| 2 | Das Aufwandkonto | 10% | −16.50 |

Die Zahlung beläuft sich auf 313.50, die Rechnung ist vollständig bezahlt, und die Buchungen sind dieselben.

Hatte die Rechnung Zeilen mit unterschiedlichen Steuersätzen, verwenden Sie pro Satz eine Skontozeile.

::: warning Reduziert das Skonto die Steuer?
An den meisten Orten senkt ein Skonto den Preis und damit auch die Steuer, die Sie zurückfordern können, wie oben gezeigt. An manchen Orten ist das nicht so. Lassen Sie dann das Steuerkennzeichen auf der Skontozeile weg. Klären Sie ab, welche Regel bei Ihnen gilt.
:::

## Ein Lieferant gewährt Ihnen eine Gutschrift

Wenn der Lieferant reduziert, was Sie ihm schulden, erfassen Sie eine [Belastungsanzeige](/purchases/debit-notes/). Wenn er Geld zurückschickt, erfassen Sie eine Quittung vom Lieferanten auf `Accounts payable`.

## Verrechnung mit einem Kundenguthaben

Wenn dieselbe Partei zugleich Kunde und Lieferant ist und Sie vereinbaren, die beiden Saldi miteinander zu verrechnen, verwenden Sie einen Journaleintrag:

| Konto | Soll | Haben |
|---|--:|--:|
| Kreditoren → der Lieferant | 300.00 | |
| Debitoren → der Kunde | | 300.00 |

## Zahlungen planen

`Reports` → `Aged Payables` zeigt die unbezahlten Rechnungen nach Alter. Im Reiter `Purchase Invoices` können Sie nach `Due date` oder `Days overdue` sortieren.

## Zahlungen, die über einen Bankimport hereinkommen

Wenn Sie im E-Banking bezahlen und den Bankauszug importieren, kommt die Zahlung unkategorisiert herein. Kategorisieren Sie sie auf `Accounts payable` → der Lieferant. Für Lieferanten, die Sie regelmässig bezahlen, kann das eine [Bankregel](/banking/bank-rules/) übernehmen.
