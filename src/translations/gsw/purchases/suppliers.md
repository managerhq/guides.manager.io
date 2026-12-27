---
title: "Lieferanten"
description: "Erfassen Sie die Unternehmen, bei denen Sie auf Rechnung einkaufen, und behalten Sie im Blick, was Sie jedem schulden."
sourceHash: "d66bb6988759"
---
Ein Lieferant ist in Manager jemand, der Ihnen Rechnungen schickt, die Sie später bezahlen. Für Dinge, die Sie sofort bezahlen, brauchen Sie keinen Lieferanten anzulegen: Erfassen Sie eine Zahlung und tippen Sie den Namen ein: siehe [Quittungen und Zahlungen](/banking/receipts-and-payments/).

Schalten Sie den Reiter `Suppliers` über `Customize` ein.

## Einen Lieferanten hinzufügen

Öffnen Sie `Suppliers`, klicken Sie auf `New Supplier`, füllen Sie das Formular aus und klicken Sie auf `Create`.

| Feld | Wozu es dient |
|---|---|
| `Name` | Der Name des Lieferanten |
| `Code` | Freiwillig. Sie können es statt des Namens eintippen |
| `Credit limit` | Der Höchstbetrag, den Sie dem Lieferanten schulden dürfen. Manager zeigt, wie viel davon noch frei ist |
| `Currency` | Erscheint, wenn Sie Fremdwährungen haben. Bestellungen, Rechnungen und Belastungsanzeigen für den Lieferanten lauten dann auf diese Währung |
| `Address` | Wird auf Kaufaufträge gedruckt |
| `Email` | Wird verwendet, wenn Sie einen Kaufauftrag per E-Mail senden |
| `Division` | Erscheint, wenn Sie Abteilungen verwenden |
| `Control account` | Erscheint, wenn Sie eigene Kontrollkonten für Lieferanten erstellt haben |
| `Inactive` | Blendet den Lieferanten in Listen aus |

Ein Lieferant mit Transaktionen kann nicht gelöscht werden, weil die Transaktionen sonst ihren Lieferanten verlieren würden. Setzen Sie stattdessen das Häkchen bei `Inactive`. Inaktive Lieferanten bleiben blass dargestellt am Ende der Liste `Suppliers`. Dort können Sie sie bearbeiten und das Häkchen wieder entfernen.

`Code` ist nicht nur für die schnelle Eingabe nützlich: Damit lassen sich zwei Lieferanten mit demselben Namen unterscheiden, oder zwei Bestellabteilungen derselben Firma, die Sie als getrennte Lieferanten angelegt haben. Um weitere Angaben zu einem Lieferanten festzuhalten, etwa eine Kontaktperson, fügen Sie ein [benutzerdefiniertes Feld](/customize/custom-fields/) hinzu.

## Die Liste lesen

| Spalte | Bedeutung |
|---|---|
| `Accounts payable` | Was Sie dem Lieferanten im Moment schulden, in seiner Währung. Klicken Sie darauf, um die Transaktionen zu sehen |
| `Status` | `Paid`, wenn der Saldo null ist, `Unpaid`, wenn Sie dem Lieferanten Geld schulden, `Overpaid`, wenn er Ihnen Geld schuldet |
| `Available credit` | `Credit limit` abzüglich `Accounts payable` |
| `Qty to receive` | Ware, die der Lieferant verrechnet hat und die noch nicht eingetroffen ist |
| `Qty awaiting invoice` | Ware, die eingetroffen ist, die der Lieferant aber noch nicht verrechnet hat |
| `Withholding tax payable` | Steuer, die Sie von Zahlungen an den Lieferanten abgezogen haben und der Steuerbehörde noch schulden |
| `Purchase Invoices`, `Purchase Orders`, `Purchase Quotes`, `Debit Notes`, `Goods Receipts`, `Payments` | Die jeweilige Anzahl. Klicken Sie darauf, um sie zu sehen |

Das Total der Spalte `Accounts payable` entspricht der Zeile `Accounts payable` in Ihrer Bilanz.

## Auszüge und Fälligkeiten

| Bericht | Zeigt |
|---|---|
| `Aged Payables` | Unbezahlte Kreditorenrechnungen, geordnet danach, wie lange sie überfällig sind. Damit planen Sie Ihre Zahlungen |
| `Supplier Summary` | Anfangssaldo, verrechnete und bezahlte Beträge sowie Schlusssaldo jedes Lieferanten in einem Zeitraum |
| `Supplier Statements (Unpaid Invoices)` | Die unbezahlten Rechnungen eines Lieferanten |
| `Supplier Statements (Transactions)` | Alles, was in einem Zeitraum mit einem Lieferanten gelaufen ist, zum Abgleich mit dem Auszug, den er Ihnen geschickt hat |

Lieferantenauszüge sind für Ihren eigenen Gebrauch bestimmt. Sie werden nur selten an den Lieferanten geschickt.

Auf `Supplier Statements (Transactions)` sind Soll und Haben aus der Sicht dessen dargestellt, was Sie schulden: Eine Rechnung steht im Haben, weil sie die Schuld erhöht, und eine Zahlung steht im Soll.

Auf einem Auszug erscheint nur, was über `Accounts payable` gelaufen ist. Eine Rechnung, die Sie mit einer einfachen Zahlung auf ein Aufwandkonto beglichen haben, erscheint nicht, selbst wenn Sie den Lieferanten unter `Payee` gewählt haben.

## Wenn Sie gar keine Lieferanten brauchen

Wenn Sie jede Rechnung gleich bei Eingang bezahlen, können Sie auf `Suppliers` und `Purchase Invoices` verzichten und jede Rechnung als Zahlung auf ein Aufwandkonto erfassen. Sie sehen dann nicht mehr, was Sie schulden, aber Sie schulden ja auch nie lange etwas.

Sie können beides mischen: Rechnungen für die Lieferanten, die Ihnen Kredit gewähren, einfache Zahlungen für den Laden, für Strom, Wasser und Telefon und für alles, was Sie mit der Karte kaufen. Denken Sie daran, dass eine einfache Zahlung eine Anzahlung oder ein Guthaben bei einem Lieferanten nicht aufbraucht und nicht zum Verlauf dieses Lieferanten gehört. Erfassen Sie dafür eine Kreditorenrechnung und bezahlen Sie diese.

Verwenden Sie Lieferanten und Kreditorenrechnungen, wenn:

- Sie Rechnungen erst einige Zeit nach Erhalt bezahlen,
- Sie den Aufwand in dem Monat ausweisen wollen, zu dem er gehört, und nicht im Monat der Zahlung,
- Sie Lagerware auf Rechnung einkaufen oder
- Sie eine Liste dessen brauchen, was Sie schulden.
