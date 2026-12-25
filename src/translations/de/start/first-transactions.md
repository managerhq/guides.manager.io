---
title: "Ihre ersten Transaktionen"
description: "Ein Rundgang von einer halben Stunde. Legen Sie ein Bankkonto an, erfassen Sie einen Zahlungsausgang und einen Zahlungseingang, stellen Sie einem Kunden eine Rechnung, lassen Sie sich bezahlen und lesen Sie das Ergebnis im Tab „Übersicht“ ab."
sourceHash: "a1d2e2c4a81c"
---
Dieser Rundgang führt eine neue, leere Firma durch das, was die meisten Unternehmen jede Woche tun. Verwenden Sie dafür gern eine Testfirma: Legen Sie auf dem Bildschirm `Businesses` eine Firma mit dem Namen „Übung“ an und entfernen Sie sie danach wieder. Siehe [In einer Testfirma üben](/start/practice-business/).

## 1. Die Tabs einschalten

Klicken Sie auf `Customize` und setzen Sie einen Haken bei `Bank and Cash Accounts`, `Receipts`, `Payments`, `Customers` und `Sales Invoices`. Klicken Sie auf `Update`.

## 2. Ein Bankkonto anlegen

1. Öffnen Sie `Bank and Cash Accounts` und klicken Sie auf `New Bank or Cash Account`.
2. Geben Sie im Feld `Name` ein, wie Sie das Konto nennen, zum Beispiel „Geschäftskonto“.
3. Klicken Sie auf `Create`.

Das Konto beginnt bei null. Wenn auf Ihrem echten Konto bereits Geld liegt, teilen Sie das Manager unter `Settings` → `Starting Balances` mit. Siehe [Anfangsbestände](/accountants/starting-balances/). Für diesen Rundgang lassen Sie es bei null.

Sehen Sie sich jetzt den Tab `Summary` an. Unter `Assets` ist eine neue Zeile erschienen: `Cash & cash equivalents`. Dieses Konto hat Manager für Sie angelegt.

## 3. Geld erfassen, das der Inhaber eingelegt hat

Von einem leeren Konto können Sie nichts ausgeben. Erfassen Sie deshalb zuerst das Geld des Inhabers.

1. Schalten Sie mit `Customize` den Tab `Capital Accounts` ein, öffnen Sie ihn, klicken Sie auf `New Capital Account`, geben Sie den Namen des Inhabers ein und klicken Sie auf `Create`.
2. Öffnen Sie `Receipts` und klicken Sie auf `New Receipt`.
3. Tragen Sie das Datum im Feld `Date` ein. Wählen Sie im Feld `Received in` Ihr Bankkonto.
4. Wählen Sie in der ersten Position im Feld `Account` den Eintrag `Capital Accounts` und danach den Inhaber.
5. Geben Sie als Betrag 5,000 ein. Klicken Sie auf `Create`.

Im Tab `Summary` steht `Cash & cash equivalents` jetzt bei 5,000.00 und `Capital Accounts` unter `Equity` ebenfalls. Der Gewinn ist weiterhin null: Das Geld des Inhabers ist kein Ertrag.

## 4. Ein Aufwandskonto anlegen und eine Rechnung bezahlen

Manager bringt keine Liste von Ertrags- und Aufwandskonten mit. Sie legen die Konten an, die Ihr Unternehmen braucht.

1. Gehen Sie zu `Settings` → `Chart of Accounts`.
2. Klicken Sie auf der Seite `Profit and Loss Statement` auf `New Account`.
3. Nennen Sie das Konto „Miete“ und klicken Sie auf `Create`. Verfahren Sie ebenso für „Verkäufe“ und „Büromaterial“.

Bezahlen Sie jetzt die Miete:

1. Öffnen Sie `Payments` und klicken Sie auf `New Payment`.
2. Tragen Sie das Datum im Feld `Date` ein und wählen Sie im Feld `Paid from` das Bankkonto.
3. Wählen Sie im Feld `Payee` den Eintrag `Other` und tippen Sie den Namen des Vermieters ein.
4. Wählen Sie in der Position im Feld `Account` das Konto `Rent` und geben Sie 800 ein.
5. Klicken Sie auf `Create`.

Der Tab `Summary` zeigt jetzt `Rent` mit 800.00 unter den Aufwendungen, einen Reinverlust von 800.00 und 4,200.00 auf der Bank.

## 5. Einem Kunden eine Rechnung stellen

1. Öffnen Sie `Customers`, klicken Sie auf `New Customer`, geben Sie einen Namen ein und klicken Sie auf `Create`.
2. Öffnen Sie `Sales Invoices` und klicken Sie auf `New Sales Invoice`.
3. Tragen Sie das Datum im Feld `Issue date` ein und wählen Sie den Kunden im Feld `Customer`.
4. Geben Sie in der Position einen Text im Feld `Description` ein, wählen Sie im Feld `Account` das Konto `Sales`, tragen Sie im Feld `Qty` 1 und im Feld `Unit price` 1,500 ein.
5. Klicken Sie auf `Create`.

Sie sehen die Rechnung jetzt so, wie der Kunde sie sehen wird. Mit `Print`, `PDF` oder `Email` versenden Sie sie.

Prüfen Sie den Tab `Summary`: `Accounts receivable` steht bei 1,500.00 und `Sales` bei 1,500.00. Sie haben einen Gewinn von 700.00, und der Banksaldo hat sich nicht verändert. Der Verkauf zählt ab dem Rechnungsdatum, ob Sie bezahlt wurden oder nicht.

In der Liste `Sales Invoices` zeigt die Rechnung in der Spalte `Balance due` 1,500.00.

## 6. Bezahlt werden

1. Öffnen Sie die Rechnung mit `View`.
2. Klicken Sie auf `Copy to` und dann auf `New Receipt`.
3. Manager trägt den Kunden, das Konto `Accounts receivable`, die Rechnung und den noch offenen Betrag ein. Wählen Sie im Feld `Received in` das Bankkonto und tragen Sie das Datum im Feld `Date` ein.
4. Klicken Sie auf `Create`.

Der Status der Rechnung lautet jetzt `Paid in full`. Im Tab `Summary` steht `Accounts receivable` wieder bei null, und auf der Bank liegen 5,700.00. Der Gewinn beträgt weiterhin 700.00, denn die Zahlung hat nur einen Vermögenswert (eine Forderung an den Kunden) in einen anderen (Geld) verwandelt.

## 7. Das Ergebnis lesen

Ihr Tab `Summary` sollte Folgendes zeigen:

| Bilanz | | Gewinn- und Verlustrechnung | |
|---|--:|---|--:|
| Bargeld & Bargeldnahes Vermögen | 5,700.00 | Verkäufe | 1,500.00 |
| Kapitalkonten | 5,000.00 | Miete | 800.00 |
| Gewinnrücklagen | 700.00 | Reingewinn (Reinverlust) | 700.00 |

`Retained earnings` ist in Manager die Bezeichnung für Gewinn, den das Unternehmen behalten hat. Der Posten entspricht immer dem gesamten bisherigen Gewinn, und deshalb geht die Bilanz auf: 5,700 Vermögen, davon 5,000 vom Inhaber und 700 erwirtschaftet.

Klicken Sie auf eine beliebige Zahl. Jede öffnet die Transaktionen, die dahinterstehen.

## Was Sie gelernt haben

- Geld, das hereinkommt, ist ein **Zahlungseingang**. Geld, das hinausgeht, ist ein **Zahlungsausgang**. Beide brauchen ein Bank- oder Kassenkonto und ein Konto, das angibt, wofür das Geld war.
- Eine **Ausgangsrechnung** erfasst am Tag der Rechnungsstellung einen Ertrag und eine Schuld des Kunden. Ein **Zahlungseingang** auf das Konto `Accounts receivable` gleicht die Schuld aus.
- Manche Konten legt Manager an. Ertrags- und Aufwandskonten legen Sie selbst an.
- Der Tab `Summary` zeigt immer den aktuellen Stand. Nichts muss verbucht oder abgeschlossen werden.

## Wie es weitergeht

- [Richtig einrichten](/start/setup-checklist/)
- [Bank- und Kassenkonten](/banking/bank-accounts/)
- [Ausgangsrechnungen](/sales/sales-invoices/)
- [Buchhaltung in zehn Minuten](/concepts/the-big-picture/), falls die Begriffe oben neu für Sie waren
