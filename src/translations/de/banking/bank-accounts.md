---
title: "Bank- und Kassenkonten"
description: "Legen Sie Ihre Bankkonten, Kassen und Kreditkarten an und verstehen Sie die Salden, die Manager für jedes Konto anzeigt."
sourceHash: "cf1b30d7cb99"
---
Ein Bank- oder Kassenkonto ist in Manager jeder Ort, an dem das Unternehmen Geld aufbewahrt: ein Girokonto, ein Sparkonto, eine Ladenkasse, eine Portokasse, ein Zahlungsdienst wie PayPal oder eine Kreditkarte. Manager behandelt sie alle gleich.

Schalten Sie den Reiter `Bank and Cash Accounts` über `Customize` ein, falls Sie das noch nicht getan haben.

## Ein Konto anlegen

1. Öffnen Sie `Bank and Cash Accounts` und klicken Sie auf `New Bank or Cash Account`.
2. Füllen Sie das Formular aus und klicken Sie auf `Create`.

| Feld | Was Sie eintragen |
|---|---|
| `Name` | Wie Sie das Konto nennen, zum Beispiel „ANZ-Geschäftskonto“ oder „Ladenkasse“ |
| `Code` | Optionales Kürzel |
| `Currency` | Erscheint nur, wenn Sie Fremdwährungen haben. Für Ihre Basis-Währung leer lassen |
| `Division` | Erscheint nur, wenn Sie Abteilungen verwenden |
| `Control account` | Erscheint nur, wenn Sie eigene Bestandskonten für Bankkonten angelegt haben. Damit können Sie eine Kreditkarte als Verbindlichkeit ausweisen: siehe [Bestandskonten](/accountants/control-accounts/) |
| `International Bank Account Number (IBAN)` | Anhaken, um die IBAN zu erfassen |
| `Can have pending transactions` | Anhaken bei Konten, bei denen eine Zahlung erfasst werden kann, bevor die Bank sie verarbeitet. Wird unten erklärt |
| `Credit limit` | Anhaken, um einen Dispositionsrahmen oder ein Kartenlimit zu erfassen |
| `Inactive` | Blendet ein aufgelöstes Konto in den Listen aus |

Ein neues Konto hat den Saldo null. Um das Geld zu erfassen, das bereits darauf liegt, gehen Sie zu `Settings` → `Starting Balances` → `Bank and Cash Accounts`. Siehe [Anfangsbestände](/accountants/starting-balances/).

::: note Legen Sie nur Konten an, die dem Unternehmen gehören
Legen Sie kein privates Bankkonto und keine private Karte an, die nur hin und wieder für das Unternehmen genutzt wird. Erfassen Sie das, was damit gekauft wurde, stattdessen als [Spesenabrechnung](/purchases/expense-claims/).
:::

Wenn Sie Ihr erstes Konto anlegen, entstehen in Ihrem Kontenplan zwei Konten: `Cash & cash equivalents`, das in der Bilanz alle Ihre Bank- und Kassenkonten zusammenfasst, und `Inter Account Transfers`, das unter [Umbuchungen zwischen Konten](/banking/transfers/) erklärt wird.

## Geld rein, Geld raus

Drei Reiter erfassen die Bewegungen auf einem Bank- oder Kassenkonto:

| Reiter | Erfasst |
|---|---|
| `Receipts` | Erhaltenes Geld |
| `Payments` | Gezahltes Geld |
| `Inter Account Transfers` | Geld, das von einem Ihrer Konten auf ein anderes übertragen wurde |

Siehe [Zahlungseingänge und Zahlungsausgänge](/banking/receipts-and-payments/).

## Die Spalten

| Spalte | Bedeutung |
|---|---|
| `Uncategorized Receipts`, `Uncategorized Payments` | Importierte Transaktionen, denen noch ein Konto fehlt. Klicken Sie auf die Zahl, um sie zu bearbeiten |
| `Cleared balance` | Die Summe der Transaktionen, die die Bank verarbeitet hat. Sie sollte mit Ihrem Kontoauszug übereinstimmen |
| `Pending deposits` | Geld, das Sie als erhalten erfasst haben, das die Bank aber noch nicht verarbeitet hat |
| `Pending withdrawals` | Zahlungen, die Sie erfasst haben, die die Bank aber noch nicht verarbeitet hat |
| `Actual balance` | `Cleared balance` + `Pending deposits` − `Pending withdrawals`. Der Betrag, der auf dem Konto sein wird, sobald alles durchgelaufen ist. Das ist der Saldo in Ihren Büchern |
| `Last Bank Reconciliation` | Das Datum der letzten Bankabstimmung für das Konto |

Mit `Edit columns` wählen Sie, welche Spalten angezeigt werden.

## Ausstehend und bestätigt

Manche Transaktionen brauchen Zeit. Sie stellen am 28. einen Scheck aus, und der Lieferant löst ihn am 4. ein. Sie nehmen am Freitag Kartenzahlungen an, und das Geld erreicht Ihr Konto am Montag.

Ist beim Konto `Can have pending transactions` angehakt, hat jeder Zahlungseingang, jeder Zahlungsausgang und jede Umbuchung für dieses Konto ein Feld `Cleared`:

| Auswahl | Bedeutung |
|---|---|
| `On the same date` | Die Bank hat die Transaktion am Transaktionsdatum verarbeitet |
| `On a later date` | Tragen Sie das Datum ein, an dem sie auf dem Kontoauszug erschienen ist. Lassen Sie das Datum leer, solange Sie noch warten: Die Transaktion ist dann `Pending` |

In Ihren Büchern zählt die Transaktion ab ihrem eigenen Datum. Für den Abgleich mit dem Kontoauszug zählt sie ab ihrem Bestätigungsdatum. Auf diesem Unterschied beruht die [Bankabstimmung](/banking/reconciliation/).

Bei einer Ladenkasse lassen Sie `Can have pending transactions` deaktiviert. Bargeld ist nie ausstehend. Sie können das Häkchen auch bei einem Bankkonto weglassen, das Sie ausschließlich durch den Import von Kontoauszügen füllen: Importierte Transaktionen sind immer an ihrem eigenen Datum bestätigt.

### Wenn eine ausstehende Transaktion bestätigt wird

Klicken Sie im Reiter `Bank and Cash Accounts` auf die Zahl unter `Pending deposits` oder `Pending withdrawals` des Kontos. Manager listet die Transaktionen auf, die noch ausstehen. Klicken Sie bei der Transaktion, die bei der Bank angekommen ist, auf `Edit` und tragen Sie das Datum vom Kontoauszug ein.

## Kassenkonten

Legen Sie für jeden Ort, an dem Sie Bargeld aufbewahren, ein Kassenkonto an: „Ladenkasse“, „Portokasse“. Erfassen Sie Barverkäufe als Zahlungseingänge in der Kasse und die Einzahlung der Einnahmen bei der Bank als Umbuchung von der Kasse auf das Bankkonto.

Zählen Sie das Bargeld regelmäßig und vergleichen Sie es mit dem Saldo in Manager. Weichen die beiden voneinander ab, erfassen Sie einen Zahlungsausgang (Kassenfehlbetrag) oder einen Zahlungseingang (Kassenüberschuss) auf ein Konto wie „Kassendifferenzen“.

## Kreditkarten

Eine Kreditkarte, die dem Unternehmen gehört, ist ein Bankkonto mit negativem Saldo. Einkäufe sind Zahlungsausgänge von der Karte, der Saldo sinkt also. Erstattungen und das Begleichen der Kartenabrechnung lassen ihn wieder steigen.

1. Legen Sie die Karte als Bankkonto an. Haken Sie `Credit limit` an, um das Limit der Karte zu erfassen.
2. Erfassen Sie jeden Einkauf als Zahlungsausgang von der Karte.
3. Erfassen Sie das Begleichen der Kartenabrechnung als Umbuchung von Ihrem Bankkonto auf die Karte.

Wenn Sie auf der Karte bereits Schulden hatten, als Sie mit Manager begonnen haben, tragen Sie ihren Anfangsbestand als negativen Betrag ein.

Sie können die Karte in der Bilanz auf zwei Arten ausweisen. Beide sind richtig.

| Wo die Karte erscheint | Wie | Geeignet für |
|---|---|---|
| Innerhalb von `Cash & cash equivalents`, wo sie den Betrag mindert | Sie müssen nichts tun. Das ist die Voreinstellung | Auf einen Blick sehen, wie viel Geld Ihnen bleibt, wenn die Karte bezahlt ist |
| Als Verbindlichkeit | Legen Sie unter den Verbindlichkeiten ein eigenes Bestandskonto für Bankkonten an, zum Beispiel mit dem Namen „Kreditkarten“, und wählen Sie es bei der Karte im Feld `Control account` aus. Siehe [Bestandskonten](/accountants/control-accounts/) | Getrennt sehen, was Sie haben und was Sie schulden. Besser, wenn Sie die Karte nicht jeden Monat vollständig ausgleichen |

Im Reiter `Bank and Cash Accounts` ist der Saldo der Karte in beiden Fällen negativ. Unter den Verbindlichkeiten im Reiter `Summary` wird derselbe Saldo als positiver geschuldeter Betrag angezeigt.

## Kontoauszüge importieren statt tippen

Wenn Sie bei Ihrer Bank Kontoauszüge herunterladen können, können Sie diese importieren und die Zeilen kategorisieren, statt jeden Zahlungseingang und Zahlungsausgang von Hand einzugeben. Siehe [Kontoauszüge importieren](/banking/import-bank-statements/).
