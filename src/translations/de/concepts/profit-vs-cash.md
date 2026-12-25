---
title: "Gewinn ist nicht Geld"
description: "Warum einem profitablen Unternehmen das Geld ausgehen kann, was Betriebsvermögensvergleich und Einnahmen-Überschuss-Rechnung bedeuten und wie Manager Ihnen beides zeigt."
sourceHash: "eaab2c916b02"
---
Wer neu ein Unternehmen führt, beurteilt dessen Lage oft nach dem Banksaldo. Dafür ist das die falsche Zahl. Ein Unternehmen kann Gewinn machen und trotzdem knapp bei Kasse sein, oder Verlust machen und einen gut gefüllten Banksaldo haben.

## Warum die beiden voneinander abweichen

Vier Dinge bewegen Geld, ohne den Gewinn zu berühren, oder den Gewinn, ohne Geld zu berühren:

| Vorgang | Geld | Gewinn |
|---|---|---|
| Sie stellen einem Kunden eine Rechnung, die er im nächsten Monat bezahlt | Noch keine Änderung | Steigt sofort |
| Ein Lieferant stellt Ihnen eine Rechnung, die Sie im nächsten Monat bezahlen | Noch keine Änderung | Sinkt sofort |
| Sie kaufen Ausstattung oder Waren | Sinkt sofort | Noch keine Änderung (es wird später zu Aufwand, als Abschreibung oder wenn die Waren verkauft werden) |
| Sie nehmen ein Darlehen auf, zahlen ein Darlehen zurück, oder der Inhaber legt Geld ein oder entnimmt es | Ändert sich | Ändert sich nie |

## Zwei Arten zu rechnen

Der **Betriebsvermögensvergleich** zählt Erträge, wenn Sie sie erwirtschaften (zum Rechnungsdatum), und Aufwendungen, wenn sie Ihnen entstehen (zum Datum der Lieferantenrechnung). So messen Buchhalter den Erfolg, und so führt Manager Ihre Bücher.

Die **Einnahmen-Überschuss-Rechnung** (EÜR) zählt Erträge, wenn das Geld eingeht, und Aufwendungen, wenn das Geld abfließt. Manche Finanzbehörden erlauben kleinen Unternehmen, so zu berichten.

Das Beispiel unten zeigt dasselbe Unternehmen, auf beide Arten gerechnet. Es beginnt mit einer Rechnung: Ändern Sie den Monat, in dem sie ausgestellt wird, und den Monat, in dem sie bezahlt wird. Fügen Sie danach mit der Schaltfläche „+ Hinzufügen“ oben Teilzahlungen hinzu, und anschließend eine Lieferantenrechnung und Miete.

<div data-widget="cash-accrual"></div>

## Dasselbe Beispiel als Tabelle

Ein Kunde erhält im Januar eine Rechnung über 4,000, zahlt im Februar die Hälfte und im März den Rest. Eine Lieferantenrechnung über 1,500 ist auf Januar datiert und wird im Februar bezahlt. Die Miete beträgt 500 im Monat.

| Monat | Vermögensvergleich: Erträge | Vermögensvergleich: Aufwendungen | Vermögensvergleich: Gewinn | EÜR: Erträge | EÜR: Aufwendungen | EÜR: Gewinn |
|---|--:|--:|--:|--:|--:|--:|
| Januar | 4,000 | 2,000 | 2,000 | 0 | 500 | (500) |
| Februar | 0 | 500 | (500) | 2,000 | 2,000 | 0 |
| März | 0 | 500 | (500) | 2,000 | 500 | 1,500 |
| April | 0 | 500 | (500) | 0 | 500 | (500) |
| **Summe** | **4,000** | **3,500** | **500** | **4,000** | **3,500** | **500** |

Die Summen stimmen überein. Nur der Zeitpunkt ist verschieden.

## In Manager wählen Sie für jeden Bericht

Sie teilen Manager nie mit, „diese Firma rechnet nach Einnahmen-Überschuss“. Sie erfassen Rechnungen immer zu dem Datum, an dem sie ausgestellt wurden, und Zahlungseingänge zu dem Datum, an dem das Geld eingegangen ist. In jedem Bericht wählen Sie dann im Feld `Accounting method` zwischen `Accrual basis` und `Cash basis`.

- Die Berichte `Profit and Loss Statement`, `Balance Sheet`, `Trial Balance` und die Steuerberichte haben alle diese Option.
- Der Tab `Summary` hat in seinem Formular `Edit` ein Kontrollkästchen, `Show balances on cash basis`.

Bei der Einnahmen-Überschuss-Rechnung zählt Manager jede Rechnung in dem Verhältnis, in dem sie bezahlt ist. Eine Rechnung, die zur Hälfte bezahlt ist, zeigt die Hälfte ihres Ertrags und die Hälfte ihrer Steuer. Unbezahlte Rechnungen fallen aus den Konten `Accounts receivable` und `Accounts payable` heraus.

::: tip Welche soll ich verwenden?
Verwenden Sie den Betriebsvermögensvergleich, um das Unternehmen zu führen: Er zeigt Ihnen, ob Sie wirklich Geld verdienen. Verwenden Sie die Einnahmen-Überschuss-Rechnung nur dort, wo Ihre Steuervorschriften sie verlangen. Wenn Sie nicht sicher sind, was für Sie gilt, fragen Sie Ihren Steuerberater oder das Finanzamt.
:::

## Das Geld im Blick behalten

Um zu sehen, wohin das Geld geflossen ist, verwenden Sie Folgendes:

- Der Tab `Bank and Cash Accounts` zeigt den Saldo jedes Kontos.
- Der Bericht `Cash Flow Statement` erklärt die Veränderung des Geldbestands in einem Zeitraum, gegliedert nach laufender Geschäftstätigkeit, Investitionstätigkeit und Finanzierungstätigkeit.
- Der Bericht `Aged Receivables` zeigt, wer Ihnen Geld schuldet und seit wann. Unbezahlte Rechnungen sind Gewinn, den Sie noch nicht ausgeben können.

Mehr dazu in [Geschäftsberichte](/reports/financial-statements/).
