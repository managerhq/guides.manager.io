---
title: "Geplatzte und stornierte Zahlungen"
navTitle: "Geplatzte Zahlungen"
description: "Was zu tun ist, wenn der Check eines Kunden unbezahlt zurückkommt oder die Bank eine Gutschrift zurückbucht, die Sie bereits erfasst hatten."
sourceHash: "15e4fd83a520"
---
Sie haben eine Quittung von einem Kunden erfasst. Dann kommt der Check unbezahlt zurück, oder die Bank bucht die Gutschrift zurück. Der Kunde schuldet Ihnen das Geld weiterhin, und Ihre Buchhaltung muss das zeigen.

Welche der drei Korrekturen Sie anwenden, hängt von einer einzigen Frage ab: **Ist das Geld je auf Ihrem Bankauszug erschienen?**

| Was bei der Bank geschehen ist | Was Sie in Manager tun |
|---|---|
| Noch nichts. Der Check wird erneut vorgelegt | Die Quittung pendent lassen |
| Nichts. Der Check ist wertlos und hat Ihren Bankauszug nie erreicht | Die Quittung löschen |
| Die Gutschrift ist auf dem Bankauszug erschienen und wurde dann zurückgebucht | Die Rückbuchung als Zahlung erfassen |

## Pendent lassen

Wählen Sie diesen Weg, wenn das Problem vorübergehend ist und die Bank den Check beim nächsten Mal annimmt.

Bearbeiten Sie die Quittung, stellen Sie `Cleared` auf `On a later date` und lassen Sie das Datum leer. Die Quittung ist nun `Pending`. Wenn der Check schliesslich eingelöst wird, geben Sie das Datum ein.

Das funktioniert nur bei einem Bankkonto, bei dem `Can have pending transactions` aktiviert ist. Siehe [Bank- und Kassenkonten](/banking/bank-accounts/).

## Die Quittung löschen

Ein Check, der nie eingelöst wurde, ist dasselbe wie gar keine Zahlung. Wenn er nie auf Ihrem Bankauszug erschienen ist, löschen Sie die Quittung. Die Rechnung ist dann wieder unbezahlt.

::: warning Nicht bei einem Barverkauf
War die Quittung ein Barverkauf, hinter dem keine Debitorenrechnung steht, so ist sie der einzige Beleg für den Verkauf und für die Ware, die das Lager verlassen hat. Wenn Sie sie löschen, löschen Sie den Verkauf. Buchen Sie sie stattdessen zurück, wie unten beschrieben.
:::

## Die Rückbuchung erfassen

Wenn die Bank die Gutschrift verbucht und dann zurückgebucht hat, zeigt Ihr Bankauszug zwei Zeilen: Geld herein und Geld hinaus. Ihre Buchhaltung braucht beide, sonst lässt sich das Konto nicht [abstimmen](/banking/reconciliation/).

Behalten Sie die ursprüngliche Quittung. Erfassen Sie für das abgeflossene Geld eine Zahlung:

| Feld | Was Sie eingeben |
|---|---|
| `Date` | Das Datum, an dem die Bank die Gutschrift zurückgebucht hat |
| `Paid from` | Das Bankkonto |
| `Payee` | `Customer`, dann den Kunden auswählen |
| `Account` | `Accounts receivable`, dann den Kunden, dann dieselbe Rechnung, mit der die Quittung verrechnet wurde |
| Betrag | Der Betrag des Checks |
| `Description` | Zum Beispiel «Check 1234 unbezahlt zurück» |

| Konto | Soll | Haben |
|---|--:|--:|
| Debitoren (der Kunde) | 550.00 | |
| Bargeld & Bargeld nahes Vermögen (das Bankkonto) | | 550.00 |

Die Rechnung ist wieder unbezahlt und gilt als überfällig, wenn ihr Fälligkeitsdatum verstrichen ist.

Wenn Sie Bankauszüge importieren, kommt die Rückbuchung von selbst als nicht kategorisierte Zahlung an. Kategorisieren Sie sie auf dieselbe Weise.

### Wenn es keine Rechnung gab

Bei einem Barverkauf gibt es keine Rechnung, die wieder geöffnet werden könnte, und vielleicht auch keinen Kundeneintrag. Legen Sie den Kunden an und erfassen Sie dann die Zahlung auf `Accounts receivable` und den Kunden, ohne Rechnung. Der Verkauf und die Lagerbewegung bleiben, wie sie waren, und der Kunde schuldet Ihnen nun das Geld.

Wenn der Kunde ordentlich bezahlt, erfassen Sie eine Quittung auf `Accounts receivable` und den Kunden. Bezahlt er nie, buchen Sie den Saldo als Debitorenverlust aus: siehe [Journaleinträge](/accountants/journal-entries/#write-off-a-bad-debt).

## Die Gebühr der Bank

Eine Gebühr, die Ihnen die Bank für den zurückgegebenen Check belastet, ist eine eigene Zahlung: `Payee` ist die Bank, das Konto ist Ihr Aufwandkonto für Bankspesen.

Wenn Sie die Gebühr dem Kunden weiterverrechnen, stellen Sie dafür eine eigene Debitorenrechnung aus. Schlagen Sie sie nicht auf die Rückbuchung.
