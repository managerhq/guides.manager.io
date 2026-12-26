---
title: "Bank- und Kassenkonten"
description: "Erfassen Sie Ihre Bankkonten, Kassen und Kreditkarten und verstehen Sie die Saldi, die Manager für jedes Konto anzeigt."
sourceHash: "cf1b30d7cb99"
---
Ein Bank- oder Kassenkonto ist in Manager jeder Ort, an dem das Unternehmen Geld aufbewahrt: ein Kontokorrent, ein Sparkonto, eine Ladenkasse, eine Portokasse, ein Zahlungsdienst wie PayPal oder eine Kreditkarte. Manager behandelt sie alle gleich.

Schalten Sie den Reiter `Bank and Cash Accounts` über `Customize` ein, falls Sie das noch nicht getan haben.

## Ein Konto hinzufügen

1. Öffnen Sie `Bank and Cash Accounts` und klicken Sie auf `New Bank or Cash Account`.
2. Füllen Sie das Formular aus und klicken Sie auf `Create`.

| Feld | Was Sie eingeben |
|---|---|
| `Name` | Wie Sie das Konto nennen, zum Beispiel «ANZ Geschäftskonto» oder «Ladenkasse» |
| `Code` | Kurzes Kürzel, freiwillig |
| `Currency` | Erscheint nur, wenn Sie Fremdwährungen haben. Für Ihre Basiswährung leer lassen |
| `Division` | Erscheint nur, wenn Sie Abteilungen verwenden |
| `Control account` | Erscheint nur, wenn Sie eigene Kontrollkonten für Bankkonten angelegt haben. Damit weisen Sie eine Kreditkarte als Verbindlichkeit aus: siehe [Kontrollkonten](/accountants/control-accounts/) |
| `International Bank Account Number (IBAN)` | Aktivieren, um die IBAN zu erfassen |
| `Can have pending transactions` | Aktivieren bei Konten, bei denen eine Zahlung erfasst werden kann, bevor die Bank sie verarbeitet. Weiter unten erklärt |
| `Credit limit` | Aktivieren, um eine Überziehungs- oder Kartenlimite zu erfassen |
| `Inactive` | Blendet ein aufgelöstes Konto in den Listen aus |

Ein neues Konto hat den Saldo null. Um das Geld zu erfassen, das bereits darauf liegt, gehen Sie zu `Settings` → `Starting Balances` → `Bank and Cash Accounts`. Siehe [Eröffnungssaldi](/accountants/starting-balances/).

::: note Erfassen Sie nur Konten, die dem Unternehmen gehören
Erfassen Sie kein privates Bankkonto und keine private Karte, die nur ab und zu für das Unternehmen benutzt wird. Erfassen Sie stattdessen das, was damit gekauft wurde, als [Spesenabrechnung](/purchases/expense-claims/).
:::

Mit Ihrem ersten Konto entstehen in Ihrem Kontenplan zwei Konten: `Cash & cash equivalents`, das in der Bilanz die Summe aller Ihrer Bank- und Kassenkonten zeigt, und `Inter Account Transfers`, das unter [Überweisungen zwischen Konten](/banking/transfers/) erklärt wird.

## Geld herein, Geld hinaus

Drei Reiter erfassen die Bewegungen auf einem Bank- oder Kassenkonto:

| Reiter | Erfasst |
|---|---|
| `Receipts` | Erhaltenes Geld |
| `Payments` | Bezahltes Geld |
| `Inter Account Transfers` | Geld, das von einem Ihrer Konten auf ein anderes verschoben wurde |

Siehe [Quittungen und Zahlungen](/banking/receipts-and-payments/).

## Die Spalten

| Spalte | Bedeutung |
|---|---|
| `Uncategorized Receipts`, `Uncategorized Payments` | Importierte Transaktionen, denen noch ein Konto fehlt. Klicken Sie auf die Zahl, um sie zu bearbeiten |
| `Cleared balance` | Die Summe der Transaktionen, die die Bank verarbeitet hat. Sie sollte mit Ihrem Bankauszug übereinstimmen |
| `Pending deposits` | Geld, das Sie als erhalten erfasst haben, das die Bank aber noch nicht verarbeitet hat |
| `Pending withdrawals` | Zahlungen, die Sie erfasst haben, die die Bank aber noch nicht verarbeitet hat |
| `Actual balance` | `Cleared balance` + `Pending deposits` − `Pending withdrawals`. Was auf dem Konto liegen wird, sobald alles durchgelaufen ist. Das ist der Saldo in Ihrer Buchhaltung |
| `Last Bank Reconciliation` | Das Datum der letzten Bankabstimmung für das Konto |

Mit `Edit columns` wählen Sie, welche Spalten angezeigt werden.

## Pendent und von der Bank verbucht

Manche Transaktionen brauchen Zeit. Sie stellen am 28. einen Check aus, und der Lieferant löst ihn am 4. ein. Sie nehmen am Freitag Kartenzahlungen entgegen, und das Geld trifft am Montag auf Ihrem Konto ein.

Wenn beim Konto `Can have pending transactions` aktiviert ist, hat jede Quittung, jede Zahlung und jede Überweisung für dieses Konto ein Feld `Cleared` (von der Bank verbucht):

| Auswahl | Bedeutung |
|---|---|
| `On the same date` | Die Bank hat die Transaktion am Transaktionsdatum verarbeitet |
| `On a later date` | Geben Sie das Datum ein, an dem sie auf dem Bankauszug erschienen ist. Lassen Sie das Datum leer, solange Sie noch warten: Die Transaktion ist dann `Pending` |

In Ihrer Buchhaltung zählt die Transaktion ab ihrem eigenen Datum. Für den Abgleich mit dem Bankauszug zählt sie ab dem Datum, an dem die Bank sie verbucht hat. Auf diesem Unterschied beruht die [Bankabstimmung](/banking/reconciliation/).

Bei einer Ladenkasse lassen Sie `Can have pending transactions` deaktiviert. Bargeld ist nie pendent. Sie können die Option auch bei einem Bankkonto deaktiviert lassen, das Sie ausschliesslich durch den Import von Bankauszügen füllen: Importierte Transaktionen gelten immer an ihrem eigenen Datum als von der Bank verbucht.

### Wenn die Bank eine pendente Transaktion verbucht

Klicken Sie im Reiter `Bank and Cash Accounts` beim betreffenden Konto auf die Zahl unter `Pending deposits` oder `Pending withdrawals`. Manager listet die Transaktionen auf, die noch pendent sind. Klicken Sie bei derjenigen, die bei der Bank angekommen ist, auf `Edit` und geben Sie das Datum aus dem Bankauszug ein.

## Kassenkonten

Legen Sie für jeden Ort, an dem Sie Bargeld aufbewahren, ein Kassenkonto an: «Ladenkasse», «Portokasse». Erfassen Sie Barverkäufe als Quittungen in die Kasse und das Einzahlen der Tageseinnahmen bei der Bank als Interkonto-Überweisung von der Kasse auf das Bankkonto.

Zählen Sie das Bargeld regelmässig und vergleichen Sie es mit dem Saldo in Manager. Weichen die beiden voneinander ab, erfassen Sie eine Zahlung (Kassenmanko) oder eine Quittung (Kassenüberschuss) auf ein Konto wie «Kassendifferenzen».

## Kreditkarten

Eine Kreditkarte, die dem Unternehmen gehört, ist ein Bankkonto mit negativem Saldo. Einkäufe sind Zahlungen ab der Karte, der Saldo sinkt also. Rückerstattungen und das Begleichen der Kartenabrechnung bringen ihn wieder nach oben.

1. Erfassen Sie die Karte als Bankkonto. Aktivieren Sie `Credit limit`, um die Limite der Karte zu erfassen.
2. Erfassen Sie jeden Einkauf als Zahlung ab der Karte.
3. Erfassen Sie das Begleichen der Kartenabrechnung als Interkonto-Überweisung von Ihrem Bankkonto auf die Karte.

Wenn Sie auf der Karte bereits Geld schuldeten, als Sie mit Manager begonnen haben, geben Sie ihren Eröffnungssaldo als negativen Betrag ein.

Sie können die Karte in der Bilanz auf zwei Arten ausweisen. Beide sind richtig.

| Wo die Karte erscheint | Wie | Geeignet für |
|---|---|---|
| Innerhalb von `Cash & cash equivalents`, als Abzug | Nichts tun. Das ist die Voreinstellung | Auf einen Blick sehen, wie viel Geld Ihnen bleibt, wenn die Karte bezahlt ist |
| Als Verbindlichkeit | Legen Sie im Fremdkapital (in Manager «Passiven») ein eigenes Kontrollkonto für Bankkonten an, zum Beispiel mit dem Namen «Kreditkarten», und wählen Sie es bei der Karte unter `Control account`. Siehe [Kontrollkonten](/accountants/control-accounts/) | Getrennt sehen, was Sie besitzen und was Sie schulden. Besser, wenn Sie die Karte nicht jeden Monat vollständig begleichen |

Im Reiter `Bank and Cash Accounts` ist der Saldo der Karte in beiden Fällen negativ. Im Fremdkapital im Reiter `Summary` erscheint derselbe Saldo als positiver geschuldeter Betrag.

## Bankauszüge importieren statt abtippen

Wenn Sie bei Ihrer Bank Auszüge herunterladen können, können Sie diese importieren und die Zeilen kategorisieren, statt jede Quittung und jede Zahlung von Hand zu erfassen. Siehe [Bankauszüge importieren](/banking/import-bank-statements/).
