---
title: "Gewinn ist nicht Geld"
description: "Warum einem rentablen Unternehmen das Geld ausgehen kann, was Periodenabgrenzung und Kassenprinzip bedeuten und wie Manager Ihnen beides zeigt."
sourceHash: "eaab2c916b02"
---
Wer neu ein Unternehmen führt, beurteilt dessen Lage oft nach dem Banksaldo. Dafür ist das die falsche Zahl. Ein Unternehmen kann Gewinn machen und knapp bei Kasse sein, oder Verlust machen und einen gesunden Banksaldo haben.

## Warum die beiden voneinander abweichen

Vier Dinge bewegen Geld, ohne den Gewinn zu berühren, oder den Gewinn, ohne Geld zu berühren:

| Vorgang | Geld | Gewinn |
|---|---|---|
| Sie stellen einem Kunden Rechnung, der nächsten Monat bezahlt | Noch keine Änderung | Steigt sofort |
| Ein Lieferant stellt Ihnen Rechnung, und Sie bezahlen nächsten Monat | Noch keine Änderung | Sinkt sofort |
| Sie kaufen Geräte oder Waren | Sinkt sofort | Noch keine Änderung (es wird später zu Aufwand, als Abschreibung oder wenn die Waren verkauft werden) |
| Sie nehmen ein Darlehen auf, zahlen ein Darlehen zurück, oder der Inhaber legt Geld ein oder bezieht welches | Ändert sich | Ändert sich nie |

## Zwei Arten zu rechnen

Die **Periodenabgrenzung** zählt Ertrag, wenn Sie ihn erwirtschaften (am Rechnungsdatum), und Aufwand, wenn er Ihnen entsteht (am Datum der Kreditorenrechnung). So messen Treuhänder den Erfolg, und so führt Manager Ihre Bücher.

Das **Kassenprinzip** zählt Ertrag, wenn das Geld eingeht, und Aufwand, wenn das Geld hinausgeht. Manche Steuerbehörden erlauben kleinen Unternehmen, so abzurechnen.

Das Beispiel unten zeigt dasselbe Unternehmen, auf beide Arten gerechnet. Es beginnt mit einer Rechnung: Ändern Sie den Monat, in dem sie ausgestellt wird, und den Monat, in dem sie bezahlt wird. Fügen Sie dann mit der Schaltfläche «+ Hinzufügen» oben Teilzahlungen hinzu und danach eine Kreditorenrechnung und die Miete.

<div data-widget="cash-accrual"></div>

## Dasselbe Beispiel als Tabelle

Einem Kunden werden im Januar 4,000 in Rechnung gestellt. Er bezahlt die Hälfte im Februar und den Rest im März. Eine Kreditorenrechnung über 1,500 ist auf Januar datiert und wird im Februar bezahlt. Die Miete beträgt 500 pro Monat.

| Monat | Abgrenzung: Ertrag | Abgrenzung: Aufwand | Abgrenzung: Gewinn | Kasse: Ertrag | Kasse: Aufwand | Kasse: Gewinn |
|---|--:|--:|--:|--:|--:|--:|
| Januar | 4,000 | 2,000 | 2,000 | 0 | 500 | (500) |
| Februar | 0 | 500 | (500) | 2,000 | 2,000 | 0 |
| März | 0 | 500 | (500) | 2,000 | 500 | 1,500 |
| April | 0 | 500 | (500) | 0 | 500 | (500) |
| **Total** | **4,000** | **3,500** | **500** | **4,000** | **3,500** | **500** |

Die Summen stimmen überein. Nur der Zeitpunkt ist verschieden.

## In Manager wählen Sie pro Bericht

Sie sagen Manager nie: «Dieses Unternehmen rechnet nach dem Kassenprinzip.» Sie erfassen Rechnungen immer mit dem Datum, an dem sie ausgestellt wurden, und Quittungen mit dem Datum, an dem das Geld eingegangen ist. Danach wählen Sie in jedem Bericht unter `Accounting method` entweder `Accrual basis` oder `Cash basis`.

- `Profit and Loss Statement`, `Balance Sheet`, `Trial Balance` und die Steuerberichte haben alle diese Option.
- Der Reiter `Summary` hat in seinem Formular `Edit` ein Kontrollkästchen `Show balances on cash basis`.

Nach dem Kassenprinzip zählt Manager jede Rechnung in dem Verhältnis, in dem sie bezahlt ist. Eine Rechnung, die zur Hälfte bezahlt ist, zeigt die Hälfte ihres Ertrags und die Hälfte ihrer Steuer. Unbezahlte Rechnungen fallen aus `Accounts receivable` und `Accounts payable` heraus.

::: tip Welche soll ich verwenden?
Führen Sie das Unternehmen nach der Periodenabgrenzung: Sie zeigt Ihnen, ob Sie wirklich Geld verdienen. Verwenden Sie das Kassenprinzip nur dort, wo Ihre Steuervorschriften es verlangen. Wenn Sie unsicher sind, was für Sie gilt, fragen Sie Ihren Treuhänder oder die Steuerbehörde.
:::

## Das Geld im Auge behalten

Um zu sehen, wohin das Geld gegangen ist, verwenden Sie Folgendes:

- Der Reiter `Bank and Cash Accounts` zeigt den Saldo jedes Kontos.
- Der Bericht `Cash Flow Statement` erklärt die Veränderung der flüssigen Mittel in einem Zeitraum, aufgeteilt in Geschäftstätigkeit, Investitionstätigkeit und Finanzierungstätigkeit.
- Der Bericht `Aged Receivables` zeigt, wer Ihnen Geld schuldet und seit wann. Unbezahlte Rechnungen sind Gewinn, den Sie noch nicht ausgeben können.

Mehr dazu unter [Finanzberichte](/reports/financial-statements/).
