---
title: "Bankabstimmung"
description: "Weisen Sie nach, dass Ihre Aufzeichnungen mit dem Kontoauszug übereinstimmen, und finden Sie die Differenz, wenn sie es nicht tun."
sourceHash: "27eb22e19144"
---
Abstimmen heißt prüfen, ob der Saldo in Manager zum selben Datum mit dem Saldo auf Ihrem Kontoauszug übereinstimmt. So fallen fehlende Transaktionen, Duplikate, falsche Beträge und Transaktionen auf dem falschen Konto auf. Stimmen Sie jedes Konto ab, und zwar jedes Mal, wenn ein Kontoauszug eintrifft.

## Der Grundgedanke

Ihre Bücher und die Aufzeichnungen der Bank beschreiben dasselbe Konto, mit einem Unterschied: dem **Zeitpunkt**. Sie erfassen eine Zahlung an dem Tag, an dem Sie sie veranlassen. Die Bank erfasst sie an dem Tag, an dem sie verarbeitet wird.

Manager löst das mit dem Bestätigungsdatum jeder Transaktion (siehe [Bank- und Kassenkonten](/banking/bank-accounts/)):

- **Bestätigter Saldo zu einem Datum** = alles, was die Bank bis zu diesem Datum verarbeitet hatte. Diese Zahl muss dem Kontoauszug entsprechen.
- **Ausstehende** Transaktionen stehen in Ihren Büchern, aber noch nicht auf einem Kontoauszug.

Üben Sie am folgenden Beispiel. Zu Beginn ist in den Büchern eine Sache falsch. Wenn Sie sie berichtigt haben, probieren Sie über die Schaltfläche „+ Hinzufügen“ oben einen vertippten Betrag aus und danach einen Scheck, den die Bank noch nicht verarbeitet hat.

<div data-widget="reconciliation"></div>

## Ein Konto abstimmen

Schalten Sie den Reiter `Bank Reconciliations` über `Customize` ein.

1. Öffnen Sie `Bank Reconciliations` und klicken Sie auf `New Bank Reconciliation`.
2. Tragen Sie ein:
   - `Date`: das Enddatum des Kontoauszugs.
   - `Bank account`: das Konto.
   - `Statement balance`: der Schlusssaldo, der auf dem Kontoauszug steht.
3. Klicken Sie auf `Create`.

Manager vergleicht den Saldo des Kontoauszugs mit der Summe aller Transaktionen des Kontos, die an oder vor diesem Datum bestätigt waren.

| `Status` | Bedeutung |
|---|---|
| `Reconciled` | Beide stimmen überein. Sie sind fertig |
| `Not reconciled` | Sie weichen voneinander ab. Die Spalte `Discrepancy` zeigt, um wie viel |

Einzelne Zeilen werden nicht abgehakt. Stimmen die Summen zum Datum des Kontoauszugs überein, ist das Konto abgestimmt.

Klicken Sie bei einer Bankabstimmung auf `View`, um die Berechnung zu sehen. Sie können sie für Ihre Unterlagen ausdrucken:

| Zeile | Bedeutung |
|---|---|
| `Closing balance as per bank statement` | Die Zahl, die Sie eingetragen haben |
| `Pending deposit`, `Pending withdrawal` | Eine Zeile für jede Transaktion, die zu diesem Datum in Ihren Büchern stand und von der Bank noch nicht verarbeitet war |
| `Adjusted closing balance as per bank statement` | Der Saldo des Kontoauszugs nach Berücksichtigung dieser ausstehenden Posten |
| `Closing balance as per balance sheet` | Der Saldo des Kontos in Ihren Büchern zu diesem Datum |
| `Discrepancy` | Die Differenz zwischen den beiden letzten Zeilen. Null, wenn das Konto abgestimmt ist |

## Eine Differenz finden

Klicken Sie auf den Betrag unter `Discrepancy`. Manager führt Sie durch die Prüfung:

1. Manager zeigt den Schlusssaldo, den Sie eingetragen haben, und den der vorherigen Bankabstimmung, falls es eine gibt. Vergewissern Sie sich, dass Sie beide richtig eingetippt haben.
2. Manager listet die Transaktionen auf, die noch ausstehen. Prüfen Sie, ob eine davon in Wirklichkeit bis zum Datum des Kontoauszugs bei der Bank angekommen war. Wenn ja, klicken Sie auf `Edit` und tragen Sie das Bestätigungsdatum ein.
3. Manager listet die seit der vorherigen Bankabstimmung bestätigten Transaktionen auf, mit den Schaltflächen `New Receipt` und `New Payment` für fehlende Zeilen. Die Nettobewegung dieser Transaktionen muss der Differenz zwischen den beiden Schlusssalden entsprechen.

Vergleichen Sie die Liste mit dem Kontoauszug.

| Was Sie finden | Abhilfe |
|---|---|
| Eine Zeile auf dem Kontoauszug, die in Manager fehlt | Geben Sie den fehlenden Zahlungseingang oder Zahlungsausgang ein. Meist sind es Bankgebühren und Zinsen |
| Eine Transaktion in Manager, die nicht auf dem Kontoauszug steht | Ist sie noch nicht bei der Bank angekommen, bearbeiten Sie sie und stellen Sie `Cleared` auf `On a later date` ohne Datum, damit sie ausstehend ist. Dürfte es sie gar nicht geben, löschen Sie sie |
| Dieselbe Transaktion zweimal | Löschen Sie eine davon |
| Ein abweichender Betrag | Berichtigen Sie den Betrag in Manager |
| Richtiger Betrag, falsches Konto | Bearbeiten Sie die Transaktion und wählen Sie das richtige Bankkonto |
| Ein Bestätigungsdatum nach dem Datum des Kontoauszugs oder davor, obwohl der Kontoauszug etwas anderes sagt | Berichtigen Sie das Bestätigungsdatum |

Nützliche Kniffe:

- **Die Differenz entspricht dem Betrag einer Transaktion:** Diese Transaktion fehlt oder ist doppelt vorhanden.
- **Die Differenz ist das Doppelte des Betrags einer Transaktion:** Ein Zahlungseingang wurde als Zahlungsausgang eingegeben oder umgekehrt.
- **Die Differenz ist durch 9 teilbar:** Zwei Ziffern wurden vertauscht, zum Beispiel 540 als 450 eingetippt.
- **Die Liste ist lang:** Manager bietet an, einen Schlusssaldo für ein Datum in der Mitte des Zeitraums zu übernehmen. Lesen Sie den Saldo dieses Tages von Ihrem Kontoauszug ab und tragen Sie ihn ein. Die Hälfte, die übereinstimmt, ist damit abgestimmt, und Sie prüfen nur noch die andere Hälfte. Wiederholen Sie das, und bald haben Sie nur noch wenige Tage statt eines ganzen Monats vor sich.
- **Die Differenz besteht schon seit einem früheren Kontoauszug:** Stimmen Sie zuerst das frühere Datum ab. Arbeiten Sie sich vom letzten Datum, das abgestimmt war, nach vorn.

Sobald Sie die Ursache behoben haben, wechselt der Status von selbst auf `Reconciled`. Sie müssen die Bankabstimmung nicht bearbeiten.

## Schecks und Einzahlungen, die unterwegs sind

Ein Scheck, der am 28. Juni ausgestellt und von der Bank am 3. Juli verarbeitet wird, ist an beiden Stellen richtig:

- In Ihren Büchern ist das Geld am 28. Juni abgegangen. Die Gewinn- und Verlustrechnung für Juni und die Bilanz zum 30. Juni enthalten es.
- Auf dem Kontoauszug zum 30. Juni erscheint es nicht. Sein Bestätigungsdatum ist der 3. Juli, deshalb lässt die Bankabstimmung zum 30. Juni es aus.

Darum muss beim Konto `Can have pending transactions` angehakt sein: Dadurch erhält jede Transaktion ein Bestätigungsdatum, das von ihrem eigenen Datum getrennt ist.

## Wie oft

Mindestens monatlich, für jedes Bankkonto und jede Kreditkarte. Wenn Sie wöchentlich Kontoauszüge importieren, dauert der Vergleich des Werts unter `Cleared balance` mit dem Saldo der Bank jedes Mal nur Sekunden.

## Nach dem Abstimmen

Der Reiter `Bank and Cash Accounts` zeigt das Datum unter `Last Bank Reconciliation`. Wenn ein ganzer Zeitraum abgestimmt und geprüft ist, sollten Sie erwägen, das [Abschlussdatum](/accountants/lock-date/) zu setzen.
