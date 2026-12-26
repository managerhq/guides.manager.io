---
title: "Bankabstimmung"
description: "Weisen Sie nach, dass Ihre Aufzeichnungen mit dem Bankauszug übereinstimmen, und finden Sie die Differenz, wenn sie es nicht tun."
sourceHash: "27eb22e19144"
---
Abstimmen heisst prüfen, ob der Saldo in Manager am selben Datum mit dem Saldo auf Ihrem Bankauszug übereinstimmt. So entdecken Sie fehlende Transaktionen, Duplikate, falsche Beträge und Transaktionen auf dem falschen Konto. Stimmen Sie jedes Konto ab, jedes Mal, wenn ein Auszug eintrifft.

## Der Grundgedanke

Ihre Buchhaltung und die Aufzeichnungen der Bank beschreiben dasselbe Konto, mit einem Unterschied: dem **Zeitpunkt**. Sie erfassen eine Zahlung an dem Tag, an dem Sie sie auslösen. Die Bank erfasst sie an dem Tag, an dem sie verarbeitet wird.

Manager löst das mit dem Datum der Bankbuchung auf jeder Transaktion (siehe [Bank- und Kassenkonten](/banking/bank-accounts/)):

- **Von der Bank verbuchter Saldo an einem Datum** = alles, was die Bank bis zu diesem Datum verarbeitet hatte. Diese Zahl muss mit dem Bankauszug übereinstimmen.
- **Pendente** Transaktionen stehen in Ihrer Buchhaltung, aber noch nicht auf einem Bankauszug.

Üben Sie am Beispiel unten. Am Anfang ist in der Buchhaltung eine Sache falsch. Wenn Sie sie korrigiert haben, probieren Sie mit der Schaltfläche «+ Hinzufügen» oben einen falsch eingetippten Betrag aus und danach einen Check, den die Bank noch nicht verarbeitet hat.

<div data-widget="reconciliation"></div>

## Ein Konto abstimmen

Schalten Sie den Reiter `Bank Reconciliations` über `Customize` ein.

1. Öffnen Sie `Bank Reconciliations` und klicken Sie auf `New Bank Reconciliation`.
2. Geben Sie ein:
   - `Date`: das Schlussdatum des Bankauszugs.
   - `Bank account`: das Konto.
   - `Statement balance`: den Schlusssaldo, der auf dem Bankauszug steht.
3. Klicken Sie auf `Create`.

Manager vergleicht den Auszugssaldo mit der Summe aller Transaktionen auf dem Konto, die die Bank an oder vor diesem Datum verbucht hatte.

| `Status` | Bedeutung |
|---|---|
| `Reconciled` | Die beiden stimmen überein. Sie sind fertig |
| `Not reconciled` | Sie weichen voneinander ab. Die Spalte `Discrepancy` zeigt, um wie viel |

Einzelne Zeilen werden nicht abgehakt. Wenn die Summen am Auszugsdatum übereinstimmen, ist das Konto abgestimmt.

Klicken Sie bei einer Abstimmung auf `View`, um die Herleitung zu sehen. Sie können sie für Ihre Unterlagen ausdrucken:

| Zeile | Bedeutung |
|---|---|
| `Closing balance as per bank statement` | Die Zahl, die Sie eingegeben haben |
| `Pending deposit`, `Pending withdrawal` | Eine Zeile für jede Transaktion, die bis zu diesem Datum in Ihrer Buchhaltung stand, von der Bank aber noch nicht verarbeitet war |
| `Adjusted closing balance as per bank statement` | Der Auszugssaldo nach diesen pendenten Posten |
| `Closing balance as per balance sheet` | Der Saldo des Kontos in Ihrer Buchhaltung an diesem Datum |
| `Discrepancy` | Die Differenz zwischen den beiden letzten. Null, wenn das Konto abgestimmt ist |

## Eine Differenz finden

Klicken Sie auf den Betrag unter `Discrepancy`. Manager führt Sie durch die Prüfung:

1. Es zeigt den Schlusssaldo, den Sie eingegeben haben, und den der vorangehenden Abstimmung, falls es eine gibt. Vergewissern Sie sich, dass Sie beide richtig eingetippt haben.
2. Es listet die Transaktionen auf, die noch pendent sind. Prüfen Sie, ob eine davon bis zum Auszugsdatum tatsächlich bei der Bank angekommen war. Wenn ja, klicken Sie auf `Edit` und geben Sie das Datum der Bankbuchung ein.
3. Es listet die Transaktionen auf, die die Bank seit der vorangehenden Abstimmung verbucht hat, mit den Schaltflächen `New Receipt` und `New Payment` für fehlende Zeilen. Die Nettobewegung dieser Transaktionen muss der Differenz zwischen den beiden Schlusssaldi entsprechen.

Vergleichen Sie die Liste mit dem Bankauszug.

| Was Sie finden | Korrektur |
|---|---|
| Eine Zeile auf dem Bankauszug, die in Manager fehlt | Erfassen Sie die fehlende Quittung oder die fehlende Zahlung. Meistens sind es Bankspesen und Zinsen |
| Eine Transaktion in Manager, die nicht auf dem Bankauszug steht | Hat sie die Bank noch nicht erreicht, bearbeiten Sie sie und stellen Sie `Cleared` auf `On a later date` ohne Datum, damit sie pendent ist. Sollte es sie gar nicht geben, löschen Sie sie |
| Dieselbe Transaktion zweimal | Löschen Sie eine davon |
| Ein anderer Betrag | Korrigieren Sie den Betrag in Manager |
| Richtiger Betrag, falsches Konto | Bearbeiten Sie die Transaktion und wählen Sie das richtige Bankkonto |
| Ein Datum der Bankbuchung nach dem Auszugsdatum oder davor, obwohl der Bankauszug etwas anderes zeigt | Korrigieren Sie das Datum der Bankbuchung |

Nützliche Kniffe:

- **Die Differenz entspricht dem Betrag einer Transaktion:** Diese Transaktion fehlt oder ist doppelt vorhanden.
- **Die Differenz ist das Doppelte des Betrags einer Transaktion:** Eine Quittung wurde als Zahlung erfasst oder umgekehrt.
- **Die Differenz ist durch 9 teilbar:** Zwei Ziffern wurden vertauscht, zum Beispiel 540 als 450 eingetippt.
- **Die Liste ist lang:** Manager bietet an, einen Schlusssaldo für ein Datum in der Mitte der Periode entgegenzunehmen. Lesen Sie den Saldo dieses Tages von Ihrem Bankauszug ab und geben Sie ihn ein. Die Hälfte, die übereinstimmt, ist nun abgestimmt, und Sie prüfen nur noch die andere Hälfte. Wiederholen Sie das, und bald haben Sie nur noch wenige Tage statt eines Monats vor sich.
- **Die Differenz besteht schon seit einem früheren Bankauszug:** Stimmen Sie zuerst das frühere Datum ab. Arbeiten Sie sich vom letzten Datum, an dem die Abstimmung aufging, nach vorn.

Sobald Sie die Ursache behoben haben, wechselt der Status von selbst auf `Reconciled`. Sie müssen die Abstimmung nicht bearbeiten.

## Checks und Einzahlungen, die unterwegs sind

Ein Check, der am 28. Juni ausgestellt und von der Bank am 3. Juli verarbeitet wird, ist an beiden Orten richtig:

- In Ihrer Buchhaltung ist das Geld am 28. Juni abgeflossen. Die Erfolgsrechnung für Juni und die Bilanz per 30. Juni enthalten es.
- Auf dem Bankauszug per 30. Juni erscheint es nicht. Sein Datum der Bankbuchung ist der 3. Juli, die Abstimmung per 30. Juni lässt es also weg.

Deshalb muss beim Konto `Can have pending transactions` aktiviert sein: Damit erhält jede Transaktion ein Datum der Bankbuchung, das von ihrem eigenen Datum getrennt ist.

## Wie oft

Mindestens monatlich, für jedes Bankkonto und jede Kreditkarte. Wenn Sie Bankauszüge wöchentlich importieren, dauert der Vergleich von `Cleared balance` mit dem Saldo der Bank jedes Mal nur Sekunden.

## Nach dem Abstimmen

Der Reiter `Bank and Cash Accounts` zeigt das Datum unter `Last Bank Reconciliation`. Wenn eine ganze Periode abgestimmt und geprüft ist, sollten Sie erwägen, das [Sperrdatum](/accountants/lock-date/) zu setzen.
