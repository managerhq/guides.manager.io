---
title: "Quellensteuer"
description: "Wenn Kunden einen Teil dessen, was sie Ihnen schulden, einbehalten und an den Staat abführen müssen, oder wenn Sie dasselbe bei Lieferanten tun müssen."
sourceHash: "342a3184fd9f"
---
In manchen Ländern muss derjenige, der eine Rechnung bezahlt, einen Prozentsatz einbehalten und im Namen des Lieferanten an die Finanzbehörde abführen. Der Lieferant erhält weniger Geld und bekommt eine Bescheinigung, mit der er die Steuer als Guthaben anrechnen lassen kann.

Das ist etwas anderes als Umsatzsteuer, Mehrwertsteuer oder GST, die mit [Steuersätzen](/tax/tax-codes/) abgebildet werden. Wenn es bei Ihnen keine Quellensteuer gibt, überspringen Sie diese Seite.

Es ist auch etwas anderes als die Steuer, die vom Entgelt der Mitarbeiter abgezogen wird. Diese ist ein Abzug auf der [Entgeltabrechnung](/payroll/payslips/).

Manager bildet beide Richtungen ab.

| Richtung | Wer einbehält | Einstellung |
|---|---|---|
| Forderung | Ihre Kunden behalten von dem ein, was sie Ihnen zahlen | `Withholding tax receivable` |
| Verbindlichkeit | Sie behalten von dem ein, was Sie Lieferanten zahlen | `Withholding tax payable` |

## Einschalten

Gehen Sie zu `Settings` → `Withholding tax` und aktivieren Sie eine oder beide Optionen. Jede fügt ihr Bilanzkonto hinzu und ein Kontrollkästchen `Withholding tax` auf Rechnungen.

Quellensteuer wird nur auf Rechnungen erfasst. Ein Zahlungseingang oder Zahlungsausgang hat kein solches Kontrollkästchen. Ein Verkauf mit Quellensteuer muss deshalb als Ausgangsrechnung erfasst werden, auch wenn er sofort bezahlt wird.

## Wenn Kunden bei Ihnen einbehalten

### Auf der Rechnung

Aktivieren Sie auf einer Ausgangsrechnung `Withholding tax` und geben Sie unter `Rate` einen Prozentsatz ein oder unter `Amount` einen Betrag.

Der Wert unter `Rate` wird auf den Gesamtbetrag der Rechnung angewendet, einschließlich darin enthaltener Umsatzsteuer, Mehrwertsteuer oder GST. Wenn Ihre Regel anders lautet, zum Beispiel ein Prozentsatz vom Betrag vor Steuer oder unterschiedliche Sätze für unterschiedliche Positionen, rechnen Sie die Zahl selbst aus und geben sie unter `Amount` ein.

Der Gesamtbetrag der Rechnung bleibt unverändert. Der einbehaltene Teil wird aus dem herausgenommen, was der Kunde Ihnen schuldet, und auf einen eigenen Saldo übertragen, der ebenfalls je Kunde geführt wird: `Withholding tax receivable`.

::: example
Rechnung über 1,000. Der Kunde muss 10% einbehalten.

| Konto | Soll | Haben |
|---|--:|--:|
| Forderungen (Kunde) | 900.00 | |
| Quellensteuer-Forderungen (Kunde) | 100.00 | |
| Verkäufe | | 1,000.00 |

Der Kunde zahlt Ihnen 900, und die Rechnung ist vollständig bezahlt.
:::

Der Tab `Customers` hat eine Spalte `Withholding tax receivable`. Sie zeigt, was jeder Kunde einbehalten und noch nicht bescheinigt hat.

Eine [Gutschriftsanzeige](/sales/credit-notes/) hat dasselbe Kontrollkästchen `Withholding tax`. Verwenden Sie es, wenn Sie eine Rechnung gutschreiben, bei der Steuer einbehalten wurde, damit auch der einbehaltene Betrag verringert wird.

### Wenn die Bescheinigung eintrifft

Der Kunde gibt Ihnen eine Bescheinigung, die belegt, dass er die 100 an die Finanzbehörde abgeführt hat.

Am schnellsten geht es über den Tab `Customers`: Klicken Sie auf die Zahl des Kunden in der Spalte `Withholding tax receivable` und dann auf `New Receipt`. Der Kunde ist bereits eingetragen. Geben Sie `Date`, `Amount` und eine `Description` ein, etwa die Nummer der Bescheinigung.

Oder schalten Sie den Tab `Withholding Tax Receipts` mit `Customize` ein und klicken Sie auf `New Withholding Tax Receipt`. Der Tab führt alle Bescheinigungen auf, die Sie erfasst haben.

| Konto | Soll | Haben |
|---|--:|--:|
| Quellensteuer | 100.00 | |
| Quellensteuer-Forderungen (Kunde) | | 100.00 |

`Withholding tax` ist ein Vermögenswert: Steuer, die bereits in Ihrem Namen gezahlt wurde und die Sie mit Ihrer eigenen Steuerschuld verrechnen können. Das Konto erscheint, sobald Sie Ihre erste erhaltene Quellensteuer erfasst haben.

### Wenn Sie das Guthaben in Ihrer Steuererklärung anrechnen

Das Guthaben machen Sie in der Steuererklärung geltend, nicht in Manager. Gleichen Sie danach den geltend gemachten Betrag mit einer [Buchung](/accountants/journal-entries/) aus, die `Withholding tax` im Haben bucht. Was im Soll zu buchen ist, hängt davon ab, wessen Steuer damit bezahlt wurde:

| Die Steuer ist | Soll |
|---|---|
| Eine Steuer der Firma, etwa Körperschaftsteuer | Das Steueraufwands- oder Steuerverbindlichkeitskonto, das dadurch verringert wird |
| Die persönliche Einkommensteuer des Inhabers, wie bei einem Einzelunternehmen oder einer Personengesellschaft | Das Kapitalkonto des Inhabers, als Entnahmen |

| Konto | Soll | Haben |
|---|--:|--:|
| Ertragsteueraufwand | 100.00 | |
| Quellensteuer | | 100.00 |

Ihr Steuerberater sagt Ihnen, was für Sie gilt.

## Wenn Sie bei Lieferanten einbehalten

### Auf der Eingangsrechnung

Erfassen Sie die Eingangsrechnung mit ihren vollen Kosten, mit den üblichen Konten und Steuersätzen. Aktivieren Sie dann `Withholding tax` und geben Sie den Prozentsatz oder Betrag ein. Die einbehaltene Steuer ist kein Aufwand von Ihnen: Der Aufwand bleibt beim vollen Betrag, und nur das, was Sie dem Lieferanten schulden, sinkt.

::: example
Die Rechnung eines Lieferanten über 2,000. Sie müssen 5% einbehalten.

| Konto | Soll | Haben |
|---|--:|--:|
| Beratungskosten | 2,000.00 | |
| Verbindlichkeiten (Lieferant) | | 1,900.00 |
| Quellensteuer-Verbindlichkeit (Lieferant) | | 100.00 |

Sie zahlen dem Lieferanten 1,900.
:::

Der Tab `Suppliers` hat eine Spalte `Withholding tax payable`.

### An die Finanzbehörde abführen

Klicken Sie auf dem Tab `Suppliers` auf die Zahl des Lieferanten in der Spalte `Withholding tax payable` und dann auf `New Payment`. Der Zahlungsausgang öffnet sich mit einer Position, in der `Withholding tax payable`, der Lieferant und der offene Betrag bereits eingetragen sind. Wählen Sie das Bankkonto und speichern Sie.

Sie können auch bei `Payments` beginnen: Wählen Sie in der Position das Konto `Withholding tax payable` und dann den Lieferanten.

| Konto | Soll | Haben |
|---|--:|--:|
| Quellensteuer-Verbindlichkeit (Lieferant) | 100.00 | |
| Bargeld & Bargeldnahes Vermögen | | 100.00 |

Das ändert nichts an dem, was Sie dem Lieferanten schulden. Zahlen Sie ihm die restlichen 1,900 wie gewohnt.

Wenn Sie Lieferanten eine Bescheinigung ausstellen oder sie in einer Steuererklärung auflisten müssen: Der Bildschirm hinter jeder Zahl in der Spalte `Withholding tax payable` führt jeden Betrag auf, der für diesen Lieferanten einbehalten und abgeführt wurde.

## Was Sie vor Ort klären sollten

Die Sätze, die betroffenen Zahlungen, ob der Prozentsatz vor oder nach Umsatzsteuer gilt und wie Bescheinigungen aussehen, hängt alles von Ihrem Land ab. Fragen Sie Ihren Steuerberater oder Ihre Finanzbehörde, und geben Sie einen Wert unter `Amount` statt unter `Rate` ein, wenn die Berechnung kein einfacher Prozentsatz der Rechnung ist.
