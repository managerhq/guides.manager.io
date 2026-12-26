---
title: "Quellensteuer"
description: "Wenn Kunden einen Teil dessen, was sie Ihnen schulden, zurückbehalten und dem Staat abliefern müssen, oder wenn Sie dasselbe bei Lieferanten tun müssen."
sourceHash: "342a3184fd9f"
---
In manchen Ländern muss, wer eine Rechnung zahlt, einen Prozentsatz zurückbehalten und im Namen des Lieferanten der Steuerbehörde abliefern. Der Lieferant erhält weniger Geld und bekommt eine Bescheinigung, mit der er die Steuer als Guthaben anrechnen lassen kann. Das ist die Quellensteuer; auf dem Bildschirm nennt Manager sie teils «Abgeltungssteuer».

Das ist etwas anderes als Umsatzsteuer, MWST oder GST, die mit [Steuerkennzeichen](/tax/tax-codes/) abgewickelt werden. Wenn es bei Ihnen keine Quellensteuer gibt, überspringen Sie diese Seite.

Es ist auch etwas anderes als die Steuer, die vom Lohn der Angestellten abgezogen wird. Diese ist ein Abzug auf der [Lohnabrechnung](/payroll/payslips/).

Manager deckt beide Richtungen ab.

| Richtung | Wer zurückbehält | Einstellung |
|---|---|---|
| Forderung | Ihre Kunden behalten einen Teil dessen zurück, was sie Ihnen zahlen | `Withholding tax receivable` |
| Verbindlichkeit | Sie behalten einen Teil dessen zurück, was Sie Lieferanten zahlen | `Withholding tax payable` |

## Einschalten

Gehen Sie zu `Settings` → `Withholding tax` und aktivieren Sie eine oder beide Optionen. Jede fügt ihr Bilanzkonto hinzu und auf Rechnungen ein Kontrollkästchen `Withholding tax`.

Quellensteuer wird nur auf Rechnungen erfasst. Eine Quittung oder eine Zahlung hat kein solches Kontrollkästchen. Ein Verkauf mit Quellensteuer muss deshalb als Debitorenrechnung erfasst werden, auch wenn er sofort bezahlt wird.

## Wenn Kunden bei Ihnen zurückbehalten

### Auf der Rechnung

Aktivieren Sie auf einer Debitorenrechnung `Withholding tax` und geben Sie unter `Rate` einen Satz in Prozent oder unter `Amount` einen Betrag ein.

Ein Satz unter `Rate` wird auf das Rechnungstotal angewendet, einschliesslich allfälliger Umsatzsteuer, MWST oder GST darauf. Wenn Ihre Regel anders lautet, zum Beispiel ein Prozentsatz des Betrags vor Steuer oder verschiedene Sätze für verschiedene Zeilen, berechnen Sie die Zahl selbst und geben Sie sie unter `Amount` ein.

Das Rechnungstotal bleibt unverändert. Der zurückbehaltene Teil wird aus dem herausgenommen, was der Kunde Ihnen schuldet, und auf einen getrennten Saldo verschoben, der ebenfalls pro Kunde geführt wird: `Withholding tax receivable`.

::: example
Rechnung über 1,000. Der Kunde muss 10% zurückbehalten.

| Konto | Soll | Haben |
|---|--:|--:|
| Debitoren (Kunde) | 900.00 | |
| Abgeltungssteuer Forderungen (Kunde) | 100.00 | |
| Verkäufe | | 1,000.00 |

Der Kunde zahlt Ihnen 900, und die Rechnung ist vollständig bezahlt.
:::

Der Reiter `Customers` hat eine Spalte `Withholding tax receivable`, die zeigt, was jeder Kunde zurückbehalten und noch nicht bescheinigt hat.

Eine [Gutschrift](/sales/credit-notes/) hat dasselbe Kontrollkästchen `Withholding tax`. Verwenden Sie es, wenn Sie eine Rechnung gutschreiben, bei der Steuer zurückbehalten wurde, damit auch der zurückbehaltene Betrag vermindert wird.

### Wenn die Bescheinigung eintrifft

Der Kunde gibt Ihnen eine Bescheinigung, die belegt, dass er die 100 der Steuerbehörde gezahlt hat.

Am schnellsten geht es im Reiter `Customers`: Klicken Sie in der Spalte `Withholding tax receivable` auf die Zahl des Kunden und dann auf `New Receipt`. Der Kunde ist bereits eingetragen. Geben Sie `Date`, `Amount` und eine `Description` ein, etwa die Nummer der Bescheinigung.

Oder schalten Sie den Reiter `Withholding Tax Receipts` mit `Customize` ein und klicken Sie auf `New Withholding Tax Receipt`. Der Reiter führt alle Bescheinigungen auf, die Sie erfasst haben.

| Konto | Soll | Haben |
|---|--:|--:|
| Abgeltungssteuer | 100.00 | |
| Abgeltungssteuer Forderungen (Kunde) | | 100.00 |

`Withholding tax` ist ein Aktivum: Steuer, die bereits in Ihrem Namen gezahlt wurde und die Sie mit Ihrer eigenen Steuerschuld verrechnen können. Das Konto erscheint, sobald Sie Ihre erste Quellensteuerquittung erfasst haben.

### Wenn Sie das Guthaben in Ihrer Steuererklärung verwenden

Das Guthaben machen Sie in der Steuererklärung geltend, nicht in Manager. Gleichen Sie danach den geltend gemachten Betrag mit einem [Journaleintrag](/accountants/journal-entries/) aus, der `Withholding tax` im Haben bucht. Was im Soll zu buchen ist, hängt davon ab, wessen Steuer damit bezahlt wurde:

| Die Steuer ist | Soll |
|---|---|
| Eine Steuer des Unternehmens, etwa die Gewinnsteuer einer Gesellschaft | Das Steueraufwand- oder Steuerschuldkonto, das sie vermindert |
| Die persönliche Einkommenssteuer des Inhabers, wie bei einem Einzelunternehmen oder einer Personengesellschaft | Das Kapitalkonto des Inhabers, als Privatbezug |

| Konto | Soll | Haben |
|---|--:|--:|
| Gewinnsteueraufwand | 100.00 | |
| Abgeltungssteuer | | 100.00 |

Ihr Treuhänder sagt Ihnen, was für Sie gilt.

## Wenn Sie bei Lieferanten zurückbehalten

### Auf der Kreditorenrechnung

Erfassen Sie die Kreditorenrechnung zu den vollen Kosten, mit den üblichen Konten und Steuerkennzeichen. Aktivieren Sie dann `Withholding tax` und geben Sie den Satz oder den Betrag ein. Die Quellensteuer ist kein Aufwand von Ihnen: Der Aufwand bleibt beim vollen Betrag, und nur das, was Sie dem Lieferanten schulden, nimmt ab.

::: example
Rechnung eines Lieferanten über 2,000. Sie müssen 5% zurückbehalten.

| Konto | Soll | Haben |
|---|--:|--:|
| Beratungsaufwand | 2,000.00 | |
| Kreditoren (Lieferant) | | 1,900.00 |
| Zu zahlende Quellensteuer (Lieferant) | | 100.00 |

Sie zahlen dem Lieferanten 1,900.
:::

Der Reiter `Suppliers` hat eine Spalte `Withholding tax payable`.

### Der Steuerbehörde abliefern

Klicken Sie im Reiter `Suppliers` in der Spalte `Withholding tax payable` auf die Zahl des Lieferanten und dann auf `New Payment`. Die Zahlung öffnet sich mit einer Zeile, auf der `Withholding tax payable`, der Lieferant und der geschuldete Betrag bereits eingetragen sind. Wählen Sie das Bankkonto und speichern Sie.

Sie können auch von `Payments` ausgehen: Wählen Sie auf der Zeile das Konto `Withholding tax payable` und dann den Lieferanten.

| Konto | Soll | Haben |
|---|--:|--:|
| Zu zahlende Quellensteuer (Lieferant) | 100.00 | |
| Bargeld & Bargeld nahes Vermögen | | 100.00 |

Das ändert nichts an dem, was Sie dem Lieferanten schulden. Zahlen Sie ihm die verbleibenden 1,900 wie gewohnt.

Wenn Sie Lieferanten eine Bescheinigung ausstellen oder sie in einer Abrechnung auflisten müssen, führt der Bildschirm hinter jeder Zahl in der Spalte `Withholding tax payable` jeden Betrag auf, der für diesen Lieferanten zurückbehalten und abgeliefert wurde.

## Was Sie vor Ort abklären sollten

Die Sätze, welche Zahlungen betroffen sind, ob der Prozentsatz vor oder nach der Umsatzsteuer gilt und wie Bescheinigungen aussehen, hängt alles von Ihrem Land ab. Fragen Sie Ihren Treuhänder oder die Steuerbehörde, und geben Sie unter `Amount` einen Betrag statt unter `Rate` einen Satz ein, wenn die Berechnung kein einfacher Prozentsatz der Rechnung ist.
