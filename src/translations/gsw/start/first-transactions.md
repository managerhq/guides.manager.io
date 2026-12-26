---
title: "Ihre ersten Buchungen"
description: "Ein Rundgang von einer halben Stunde. Sie legen ein Bankkonto an, erfassen eine Zahlung und eine Quittung, stellen einem Kunden Rechnung, erhalten das Geld und lesen das Ergebnis im Reiter «Zusammenfassung» ab."
sourceHash: "a1d2e2c4a81c"
---
Dieser Rundgang führt ein neues, leeres Unternehmen durch das, was die meisten Unternehmen jede Woche tun. Wenn Sie möchten, nehmen Sie dafür ein Testunternehmen: Legen Sie auf dem Bildschirm `Businesses` eines mit dem Namen «Übung» an und entfernen Sie es danach wieder. Siehe [In einem Testunternehmen üben](/start/practice-business/).

## 1. Die Reiter einschalten

Klicken Sie auf `Customize` und kreuzen Sie `Bank and Cash Accounts`, `Receipts`, `Payments`, `Customers` und `Sales Invoices` an. Klicken Sie auf `Update`.

## 2. Ein Bankkonto anlegen

1. Öffnen Sie `Bank and Cash Accounts` und klicken Sie auf `New Bank or Cash Account`.
2. Geben Sie im Feld `Name` ein, wie Sie das Konto nennen, zum Beispiel «Geschäftskonto».
3. Klicken Sie auf `Create`.

Das Konto beginnt bei null. Wenn auf Ihrem echten Konto bereits Geld liegt, teilen Sie das Manager unter `Settings` → `Starting Balances` mit. Siehe [Eröffnungssaldi](/accountants/starting-balances/). Für diesen Rundgang lassen Sie es bei null.

Sehen Sie sich jetzt den Reiter `Summary` an. Unter `Assets` ist eine neue Zeile erschienen: `Cash & cash equivalents`. Dieses Konto hat Manager für Sie angelegt.

## 3. Die Einlage des Inhabers erfassen

Von einem leeren Konto können Sie nichts ausgeben. Erfassen Sie deshalb zuerst das Geld des Inhabers.

1. Schalten Sie mit `Customize` den Reiter `Capital Accounts` ein, öffnen Sie ihn, klicken Sie auf `New Capital Account`, geben Sie den Namen des Inhabers ein und klicken Sie auf `Create`.
2. Öffnen Sie `Receipts` und klicken Sie auf `New Receipt`.
3. Setzen Sie das Datum im Feld `Date`. Wählen Sie unter `Received in` Ihr Bankkonto.
4. Wählen Sie auf der ersten Zeile unter `Account` den Eintrag `Capital Accounts` und danach den Inhaber.
5. Geben Sie als Betrag 5,000 ein. Klicken Sie auf `Create`.

In `Summary` steht `Cash & cash equivalents` jetzt auf 5,000.00, ebenso `Capital Accounts` unter `Equity`. Der Gewinn ist immer noch null: Das Geld des Inhabers ist kein Ertrag.

## 4. Ein Aufwandkonto anlegen und eine Rechnung bezahlen

Manager bringt keine Liste von Ertrags- und Aufwandkonten mit. Sie legen die Konten an, die Ihr Unternehmen braucht.

1. Gehen Sie zu `Settings` → `Chart of Accounts`.
2. Klicken Sie auf der Seite `Profit and Loss Statement` auf `New Account`.
3. Nennen Sie das Konto «Mietaufwand» und klicken Sie auf `Create`. Legen Sie auf die gleiche Weise «Verkäufe» und «Büromaterial» an.

Bezahlen Sie nun die Miete:

1. Öffnen Sie `Payments` und klicken Sie auf `New Payment`.
2. Setzen Sie das Datum im Feld `Date` und wählen Sie unter `Paid from` das Bankkonto.
3. Wählen Sie unter `Payee` den Eintrag `Other` und geben Sie den Namen des Vermieters ein.
4. Wählen Sie auf der Zeile unter `Account` das Konto `Rent` und geben Sie 800 ein.
5. Klicken Sie auf `Create`.

`Summary` zeigt jetzt `Rent` mit 800.00 beim Aufwand, einen Nettoverlust von 800.00 und 4,200.00 auf der Bank.

## 5. Einem Kunden Rechnung stellen

1. Öffnen Sie `Customers`, klicken Sie auf `New Customer`, geben Sie einen Namen ein und klicken Sie auf `Create`.
2. Öffnen Sie `Sales Invoices` und klicken Sie auf `New Sales Invoice`.
3. Setzen Sie das Datum im Feld `Issue date` und wählen Sie unter `Customer` den Kunden.
4. Geben Sie auf der Zeile unter `Description` einen Text ein, wählen Sie unter `Account` das Konto `Sales`, geben Sie unter `Qty` 1 und unter `Unit price` 1,500 ein.
5. Klicken Sie auf `Create`.

Sie sehen die Rechnung jetzt so, wie der Kunde sie sehen wird. Mit `Print`, `PDF` oder `Email` versenden Sie sie.

Prüfen Sie `Summary`: `Accounts receivable` steht auf 1,500.00 und `Sales` auf 1,500.00. Sie haben einen Gewinn von 700.00, und der Banksaldo hat sich nicht verändert. Der Verkauf zählt ab dem Rechnungsdatum, ob Sie das Geld schon erhalten haben oder nicht.

In der Liste `Sales Invoices` zeigt die Rechnung in der Spalte `Balance due` einen offenen Betrag von 1,500.00.

## 6. Das Geld erhalten

1. Öffnen Sie die Rechnung mit `View`.
2. Klicken Sie auf `Copy to` und dann auf `New Receipt`.
3. Manager füllt den Kunden, das Konto `Accounts receivable`, die Rechnung und den noch geschuldeten Betrag aus. Wählen Sie unter `Received in` das Bankkonto und setzen Sie das Datum im Feld `Date`.
4. Klicken Sie auf `Create`.

Der Status der Rechnung lautet jetzt `Paid in full`. In `Summary` ist `Accounts receivable` wieder auf null, und auf der Bank liegen 5,700.00. Der Gewinn beträgt weiterhin 700.00, denn die Zahlung hat nur einen Vermögenswert (ein Guthaben bei Ihrem Kunden) in einen anderen (Geld) verwandelt.

## 7. Das Ergebnis lesen

Ihr Reiter `Summary` sollte Folgendes zeigen:

| Bilanz | | Erfolgsrechnung | |
|---|--:|---|--:|
| Bargeld & Bargeld nahes Vermögen | 5,700.00 | Verkäufe | 1,500.00 |
| Kapitalkonten | 5,000.00 | Mietaufwand | 800.00 |
| Rückstellungen | 700.00 | Nettogewinn (Nettoverlust) | 700.00 |

`Retained earnings` ist in Manager der Name für den Gewinnvortrag, also den Gewinn, den das Unternehmen einbehalten hat. Der Betrag entspricht immer dem gesamten bisherigen Gewinn, und so geht die Bilanz auf: 5,700 an Aktiven, 5,000 vom Inhaber plus 700 erwirtschaftet.

Klicken Sie auf eine beliebige Zahl. Jede öffnet die Buchungen, die dahinterstehen.

## Was Sie gelernt haben

- Ein Geldeingang ist eine **Quittung**. Ein Geldausgang ist eine **Zahlung**. Beide brauchen ein Bank- oder Kassenkonto und ein Konto, das sagt, wofür das Geld war.
- Eine **Debitorenrechnung** erfasst den Ertrag an dem Tag, an dem Sie Rechnung stellen, und eine Schuld des Kunden Ihnen gegenüber. Eine **Quittung** auf das Konto `Accounts receivable` gleicht die Schuld aus.
- Einige Konten legt Manager an. Ertrags- und Aufwandkonten legen Sie selbst an.
- `Summary` zeigt immer den aktuellen Stand. Nichts muss verbucht oder abgeschlossen werden.

## Wie es weitergeht

- [Richtig einrichten](/start/setup-checklist/)
- [Bank- und Kassenkonten](/banking/bank-accounts/)
- [Debitorenrechnungen](/sales/sales-invoices/)
- [Buchhaltung in zehn Minuten](/concepts/the-big-picture/), falls Ihnen die Begriffe oben neu waren
