---
title: "Spesenabrechnungen"
description: "Erfassen Sie betriebliche Kosten, die jemand aus eigener Tasche bezahlt hat, und erstatten Sie sie."
sourceHash: "c3de8b983313"
---
Eine Mitarbeiterin kauft Druckerpapier mit ihrer eigenen Karte. Der Inhaber bezahlt ein Geschäftsessen bar aus dem eigenen Portemonnaie. Das Unternehmen hat nicht gezahlt, also gibt es keinen Zahlungsausgang zu erfassen. Es gibt aber einen Aufwand, und das Unternehmen schuldet dieser Person nun Geld.

Eine Spesenabrechnung hält beides fest.

Verwenden Sie sie auch für betriebliche Kosten, die über eine private Kreditkarte gelaufen sind. Legen Sie die private Karte nicht als Bankkonto an.

Spesenabrechnungen eignen sich auch für Pauschalen: einen Satz je Kilometer für die Nutzung eines Privatwagens oder eine tägliche Verpflegungspauschale. Es wurde kein Geschäft bezahlt, aber das Unternehmen hat Kosten und schuldet der Person Geld. Beschreiben Sie die Pauschale im Feld `Payee` oder `Description`, zum Beispiel „Kilometerpauschale“, und geben Sie in der Zeile Menge und Satz ein.

Schalten Sie `Expense Claims` über `Customize` ein.

## Wer der Zahler sein kann

| Zahler | Wird angelegt unter | Das Unternehmen schuldet ihm den Betrag dann über |
|---|---|---|
| Ein Mitarbeiter | Tab `Employees` | `Employee clearing account` |
| Ein Inhaber | Tab `Capital Accounts` | Sein Kapitalkonto |
| Jeder andere | `Settings` → `Expense Claim Payers` | `Expense claims` |

Eine Person kann an mehr als einer dieser Stellen angelegt sein. Ein Gesellschafter kann zusätzlich als Spesenberechtigter angelegt werden, um alltägliche Abrechnungen aus seinem Kapitalkonto herauszuhalten. Er erscheint dann zweimal in der Liste `Paid by`. Geben Sie den beiden Einträgen deshalb Namen, die Sie auseinanderhalten können.

## Eine Spesenabrechnung erfassen

Öffnen Sie `Expense Claims` und klicken Sie auf `New Expense Claim`.

| Feld | Was Sie eintragen |
|---|---|
| `Date` | Das Datum auf dem Kassenbeleg |
| `Reference` | Optional |
| `Paid by` | Die Person, die bezahlt hat |
| `Payee` | Das Geschäft oder der Lieferant, an den das Geld gegangen ist |
| `Description` | Optional |
| Zeilen | `Account` (der Aufwand), `Description`, `Qty`, `Unit price`, `Tax Code` |
| `Amounts are tax inclusive` | Setzen Sie das Häkchen, wenn die Beträge auf dem Kassenbeleg die Steuer enthalten, was meist der Fall ist |

Hängen Sie nach dem Speichern ein Foto des Kassenbelegs an.

Wenn die Kosten einem Kunden weiterberechnet werden, wählen Sie als Konto `Billable expenses` und dann den Kunden. Siehe [Verrechenbare Zeit und Auslagen](/sales/billable-time/).

## Was dabei geschieht

Eine Spesenabrechnung eines Mitarbeiters über 66.00 für Bürobedarf einschließlich 10 % Steuer:

| Konto | Soll | Haben |
|---|--:|--:|
| Bürobedarf | 60.00 | |
| Verbindlichkeiten gegenüber Finanzbehörden | 6.00 | |
| Mitarbeiter-Verrechnungskonto (der Mitarbeiter) | | 66.00 |

## Der Person das Geld erstatten

Erfassen Sie einen Zahlungsausgang auf dasselbe Konto, auf dem die Spesenabrechnung im Haben gebucht wurde:

| Zahler war | Zeile im Zahlungsausgang |
|---|---|
| Ein Mitarbeiter | `Employee clearing account` → Mitarbeiter. Oder schlagen Sie den Betrag auf seine nächste Lohnzahlung auf: Die Spesenabrechnung ist bereits in seinem Saldo enthalten |
| Ein Inhaber | Oft nichts. Die Spesenabrechnung hat erhöht, was das Unternehmen dem Inhaber schuldet, wie eine Einlage. Falls Sie den Betrag doch auszahlen: `Capital Accounts` → Inhaber |
| Ein Spesenberechtigter | `Expense claims` → Zahler |

Ein Geschäftsführer oder Einzelunternehmer, der als Spesenberechtigter angelegt ist, möchte das Geld vielleicht gar nicht zurück. Gleichen Sie die Spesenabrechnung dann mit einer [Buchung](/accountants/journal-entries/) aus: Soll `Expense claims` → Zahler, Haben das Darlehenskonto des Geschäftsführers oder das Eigenkapitalkonto des Inhabers.

## Spesenabrechnung oder Zahlungsausgang?

| Wer hat bezahlt | Verwenden Sie |
|---|---|
| Das Unternehmen, von seinem Bankkonto, mit seiner Karte oder aus der Kasse | Einen Zahlungsausgang |
| Eine Person, mit eigenem Geld | Eine Spesenabrechnung |
| Ein Lieferant hat auf Rechnung geliefert | Eine Eingangsrechnung |

`Reports` → `Expense Claims Summary` zeigt für jeden Spesenberechtigten die Spesenabrechnungen, die Erstattungen und den geschuldeten Saldo. Nicht enthalten sind die Spesenabrechnungen von Mitarbeitern, die im Saldo des jeweiligen Mitarbeiters im Tab `Employees` stehen, und die von Inhabern, die auf deren Kapitalkonten stehen. Wenn Sie die Abrechnungen aller Personen in einem einzigen Bericht sehen möchten, legen Sie alle als Spesenberechtigte an.
