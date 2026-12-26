---
title: "Spesenabrechnungen"
description: "Erfassen Sie Geschäftskosten, die jemand aus der eigenen Tasche bezahlt hat, und zahlen Sie sie zurück."
sourceHash: "c3de8b983313"
---
Eine Angestellte kauft Druckerpapier mit ihrer eigenen Karte. Der Inhaber bezahlt ein Geschäftsessen bar aus dem eigenen Portemonnaie. Das Unternehmen hat nicht bezahlt, also gibt es keine Zahlung zu erfassen. Es gibt aber einen Aufwand, und das Unternehmen schuldet dieser Person nun Geld.

Eine Spesenabrechnung erfasst beides.

Verwenden Sie sie auch für Geschäftskosten, die einer privaten Kreditkarte belastet wurden. Richten Sie die private Karte nicht als Bankkonto ein.

Spesenabrechnungen eignen sich auch für Pauschalen: einen Ansatz pro Kilometer für die Benutzung des Privatautos oder eine Tagespauschale für Verpflegung. Es wurde kein Geschäft bezahlt, aber das Unternehmen hat Kosten und schuldet der Person Geld. Beschreiben Sie die Pauschale unter `Payee` oder `Description`, zum Beispiel «Kilometerentschädigung», und geben Sie Menge und Ansatz auf der Zeile ein.

Schalten Sie `Expense Claims` über `Customize` ein.

## Wer bezahlt haben kann

| Wer bezahlt hat | Wird eingerichtet unter | Das Unternehmen schuldet der Person das Geld dann über |
|---|---|---|
| Ein Angestellter | Reiter `Employees` | `Employee clearing account` |
| Ein Inhaber | Reiter `Capital Accounts` | Sein Kapitalkonto |
| Jemand anderes | `Settings` → `Expense Claim Payers` | `Expense claims` |

Eine Person kann an mehr als einer dieser Stellen eingerichtet sein. Ein Teilhaber kann zusätzlich als Spesenbezahler erfasst werden, damit alltägliche Spesen nicht über sein Kapitalkonto laufen. Er erscheint dann zweimal in der Liste `Paid by`. Geben Sie den beiden Einträgen deshalb Namen, die Sie auseinanderhalten können.

## Eine Spesenabrechnung erfassen

Öffnen Sie `Expense Claims` und klicken Sie auf `New Expense Claim`.

| Feld | Was Sie eingeben |
|---|---|
| `Date` | Das Datum auf der Quittung |
| `Reference` | Freiwillig |
| `Paid by` | Die Person, die bezahlt hat |
| `Payee` | Das Geschäft oder der Lieferant, an den das Geld ging |
| `Description` | Freiwillig |
| Zeilen | `Account` (der Aufwand), `Description`, `Qty`, `Unit price`, `Tax Code` |
| `Amounts are tax inclusive` | Setzen Sie das Häkchen, wenn die Beträge auf der Quittung die Steuer enthalten, was meist der Fall ist |

Hängen Sie nach dem Speichern ein Foto der Quittung an.

Wenn die Kosten einem Kunden weiterverrechnet werden, wählen Sie als Konto `Billable expenses` und danach den Kunden. Siehe [Verrechenbare Zeit und Aufwand](/sales/billable-time/).

## Was sie bewirkt

Eine Spesenabrechnung eines Angestellten über 66.00 für Büromaterial, inklusive 10% Steuer:

| Konto | Soll | Haben |
|---|--:|--:|
| Büromaterial | 60.00 | |
| Steuerschuld | 6.00 | |
| Angestellten-Verrechnungskonto (der Angestellte) | | 66.00 |

## Der Person das Geld zurückzahlen

Erfassen Sie eine Zahlung auf dasselbe Konto, dem die Spesenabrechnung gutgeschrieben wurde:

| Bezahlt hatte | Zeile der Zahlung |
|---|---|
| Ein Angestellter | `Employee clearing account` → der Angestellte. Oder schlagen Sie den Betrag auf seine nächste Lohnzahlung: Die Spesen sind in seinem Saldo bereits enthalten |
| Ein Inhaber | Oft nichts. Die Spesenabrechnung hat erhöht, was das Unternehmen dem Inhaber schuldet, wie eine Einlage. Wenn Sie sie doch auszahlen: `Capital Accounts` → der Inhaber |
| Ein Spesenbezahler | `Expense claims` → der Spesenbezahler |

Ein Verwaltungsrat oder ein Einzelunternehmer, der als Spesenbezahler eingerichtet ist, will das Geld vielleicht gar nicht zurück. Gleichen Sie die Spesen dann mit einem [Journaleintrag](/accountants/journal-entries/) aus: `Expense claims` → der Spesenbezahler im Soll, das Darlehenskonto des Verwaltungsrats oder das Eigenkapitalkonto des Inhabers im Haben.

## Spesenabrechnung oder Zahlung?

| Wer bezahlt hat | Verwenden Sie |
|---|---|
| Das Unternehmen, von seinem Bankkonto, mit seiner Karte oder aus der Kasse | Eine Zahlung |
| Eine Person, mit ihrem eigenen Geld | Eine Spesenabrechnung |
| Ein Lieferant hat auf Rechnung geliefert | Eine Kreditorenrechnung |

`Reports` → `Expense Claims Summary` zeigt für jeden Spesenbezahler die Spesen, die Rückzahlungen und den geschuldeten Saldo. Nicht enthalten sind die Spesen von Angestellten, die im Saldo des jeweiligen Angestellten im Reiter `Employees` stehen, und jene von Inhabern, die in deren Kapitalkonten stehen. Wenn Sie die Spesen aller Personen in einem einzigen Bericht sehen möchten, richten Sie alle als Spesenbezahler ein.
