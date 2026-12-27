---
title: "Lieferanten"
description: "Legen Sie die Unternehmen an, bei denen Sie auf Rechnung einkaufen, und behalten Sie im Blick, was Sie jedem einzelnen schulden."
sourceHash: "d66bb6988759"
---
Ein Lieferant ist in Manager jemand, der Ihnen Rechnungen schickt, die Sie später bezahlen. Für alles, was Sie sofort bezahlen, brauchen Sie keinen Lieferanten anzulegen: Erfassen Sie einen [Zahlungsausgang](/banking/receipts-and-payments/) und tippen Sie den Namen ein.

Schalten Sie den Tab `Suppliers` über `Customize` ein.

## Einen Lieferanten anlegen

Öffnen Sie `Suppliers`, klicken Sie auf `New Supplier`, füllen Sie das Formular aus und klicken Sie auf `Create`.

| Feld | Wozu es dient |
|---|---|
| `Name` | Der Name des Lieferanten |
| `Code` | Optional. Sie können ihn statt des Namens eintippen |
| `Credit limit` | Der Höchstbetrag, den Sie dem Lieferanten schulden dürfen. Manager zeigt an, wie viel davon noch frei ist |
| `Currency` | Erscheint, wenn Sie Fremdwährungen verwenden. Bestellungen, Rechnungen und Belastungsanzeigen für den Lieferanten lauten dann auf diese Währung |
| `Address` | Wird auf Bestellungen gedruckt |
| `Email` | Wird verwendet, wenn Sie eine Bestellung per E-Mail versenden |
| `Division` | Erscheint, wenn Sie Abteilungen verwenden |
| `Control account` | Erscheint, wenn Sie eigene Bestandskonten für Lieferanten angelegt haben |
| `Inactive` | Blendet den Lieferanten in Listen aus |

Ein Lieferant mit Geschäftsfällen lässt sich nicht löschen, weil die Geschäftsfälle sonst ihren Lieferanten verlieren würden. Setzen Sie stattdessen das Häkchen bei `Inactive`. Inaktive Lieferanten bleiben ausgegraut am Ende der Liste `Suppliers` stehen. Dort können Sie sie bearbeiten und das Häkchen wieder entfernen.

`Code` ist nicht nur für die schnelle Eingabe nützlich: Mit diesem Feld lassen sich zwei Lieferanten mit demselben Namen unterscheiden oder zwei bestellende Abteilungen eines Unternehmens, die Sie als getrennte Lieferanten angelegt haben. Wenn Sie zu einem Lieferanten noch etwas anderes festhalten möchten, etwa einen Ansprechpartner, fügen Sie ein [benutzerdefiniertes Feld](/customize/custom-fields/) hinzu.

## Die Liste lesen

| Spalte | Bedeutung |
|---|---|
| `Accounts payable` | Was Sie dem Lieferanten im Moment schulden, in seiner Währung. Ein Klick zeigt die Geschäftsfälle |
| `Status` | `Paid`, wenn der Saldo null ist, `Unpaid`, wenn Sie dem Lieferanten etwas schulden, `Overpaid`, wenn er Ihnen etwas schuldet |
| `Available credit` | `Credit limit` abzüglich `Accounts payable` |
| `Qty to receive` | Waren, die der Lieferant berechnet hat und die noch nicht eingetroffen sind |
| `Qty awaiting invoice` | Waren, die eingetroffen sind, die der Lieferant aber noch nicht berechnet hat |
| `Withholding tax payable` | Steuer, die Sie von Zahlungen an den Lieferanten einbehalten haben und der Finanzbehörde noch schulden |
| `Purchase Invoices`, `Purchase Orders`, `Purchase Quotes`, `Debit Notes`, `Goods Receipts`, `Payments` | Die jeweilige Anzahl. Ein Klick zeigt die Belege |

Die Summe der Spalte `Accounts payable` entspricht der Zeile `Accounts payable` in Ihrer Bilanz.

## Kontoauszüge und Fälligkeiten

| Bericht | Zeigt |
|---|---|
| `Aged Payables` | Unbezahlte Lieferantenrechnungen, geordnet danach, wie lange sie überfällig sind. Damit planen Sie Ihre Zahlungen |
| `Supplier Summary` | Anfangsbestand, berechnete und bezahlte Beträge sowie Schlussbestand je Lieferant in einem Zeitraum |
| `Supplier Statements (Unpaid Invoices)` | Die unbezahlten Rechnungen eines Lieferanten |
| `Supplier Statements (Transactions)` | Alles, was in einem Zeitraum mit einem Lieferanten angefallen ist, zum Abgleich mit dem Kontoauszug, den er Ihnen geschickt hat |

Kontoauszüge für Lieferanten sind für Ihren eigenen Gebrauch bestimmt. Sie werden nur selten an den Lieferanten geschickt.

Im Bericht `Supplier Statements (Transactions)` stehen Soll und Haben aus der Sicht dessen, was Sie schulden: Eine Rechnung steht im Haben, weil sie die Schuld erhöht, und eine Zahlung steht im Soll.

Auf einem Kontoauszug steht nur, was über `Accounts payable` gelaufen ist. Eine Rechnung, die Sie mit einem einfachen Zahlungsausgang auf ein Aufwandskonto bezahlt haben, steht nicht darauf, auch wenn Sie den Lieferanten im Feld `Payee` gewählt haben.

## Wann Sie gar keine Lieferanten brauchen

Wenn Sie jede Rechnung gleich bei Eingang bezahlen, können Sie auf `Suppliers` und `Purchase Invoices` verzichten und jede Rechnung als Zahlungsausgang auf ein Aufwandskonto erfassen. Sie sehen dann nicht mehr, was Sie schulden, aber Sie schulden ja auch nie lange etwas.

Sie können beides mischen: Rechnungen für die Lieferanten, die Ihnen ein Zahlungsziel einräumen, einfache Zahlungsausgänge für den Laden um die Ecke, für Strom, Wasser und Telefon und für alles, was Sie mit Karte kaufen. Bedenken Sie, dass ein einfacher Zahlungsausgang weder eine Anzahlung noch ein Guthaben aufbraucht, das Sie bei einem Lieferanten haben, und dass er nicht in der Historie dieses Lieferanten erscheint. Erfassen Sie dafür eine Eingangsrechnung und bezahlen Sie sie.

Verwenden Sie Lieferanten und Eingangsrechnungen, wenn:

- Sie Rechnungen erst einige Zeit nach Eingang bezahlen,
- Sie Aufwendungen in dem Monat erfassen möchten, zu dem sie gehören, und nicht in dem Monat, in dem Sie zahlen,
- Sie Ware auf Rechnung einkaufen oder
- Sie eine Liste dessen brauchen, was Sie schulden.
