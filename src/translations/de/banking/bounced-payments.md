---
title: "Geplatzte und zurückgebuchte Zahlungen"
description: "Was zu tun ist, wenn der Scheck eines Kunden nicht eingelöst wird oder die Bank eine Einzahlung zurückbucht, die Sie bereits erfasst hatten."
navTitle: "Geplatzte Zahlungen"
sourceHash: "15e4fd83a520"
---
Sie haben einen Zahlungseingang von einem Kunden erfasst. Dann wird der Scheck nicht eingelöst und zurückgegeben, oder die Bank bucht die Einzahlung zurück. Der Kunde schuldet Ihnen das Geld weiterhin, und Ihre Bücher müssen das zeigen.

Welche der drei Lösungen die richtige ist, hängt von einer Frage ab: **Ist das Geld jemals auf Ihrem Kontoauszug erschienen?**

| Was bei der Bank geschehen ist | Was Sie in Manager tun |
|---|---|
| Noch nichts. Der Scheck wird erneut vorgelegt | Den Zahlungseingang ausstehend lassen |
| Nichts. Der Scheck ist wertlos und hat Ihren Kontoauszug nie erreicht | Den Zahlungseingang löschen |
| Die Einzahlung ist auf dem Kontoauszug erschienen und wurde dann zurückgebucht | Die Rückbuchung als Zahlungsausgang erfassen |

## Ausstehend lassen

Verwenden Sie diesen Weg, wenn das Problem vorübergehend ist und die Bank den Scheck erneut annehmen wird.

Bearbeiten Sie den Zahlungseingang, stellen Sie `Cleared` auf `On a later date` und lassen Sie das Datum leer. Der Zahlungseingang ist jetzt `Pending`. Wenn der Scheck schließlich eingelöst wird, tragen Sie das Datum ein.

Das funktioniert nur bei einem Bankkonto, bei dem `Can have pending transactions` angehakt ist. Siehe [Bank- und Kassenkonten](/banking/bank-accounts/).

## Den Zahlungseingang löschen

Ein Scheck, der nie eingelöst wurde, ist dasselbe wie gar keine Zahlung. Wenn er nie auf Ihrem Kontoauszug erschienen ist, löschen Sie den Zahlungseingang. Die Rechnung ist dann wieder unbezahlt.

::: warning Nicht bei einem Barverkauf
War der Zahlungseingang ein Barverkauf, also ohne Ausgangsrechnung dahinter, dann ist er der einzige Nachweis für den Verkauf und für die Ware, die das Lager verlassen hat. Wenn Sie ihn löschen, löschen Sie den Verkauf. Buchen Sie ihn stattdessen zurück, wie unten beschrieben.
:::

## Die Rückbuchung erfassen

Hat die Bank die Einzahlung gebucht und dann zurückgebucht, zeigt Ihr Kontoauszug zwei Zeilen: Geld rein und Geld raus. Ihre Bücher brauchen beide, sonst lässt sich das Konto nicht [abstimmen](/banking/reconciliation/).

Behalten Sie den ursprünglichen Zahlungseingang. Erfassen Sie für das abgegangene Geld einen Zahlungsausgang:

| Feld | Was Sie eintragen |
|---|---|
| `Date` | Das Datum, an dem die Bank die Einzahlung zurückgebucht hat |
| `Paid from` | Das Bankkonto |
| `Payee` | `Customer`, und wählen Sie den Kunden |
| `Account` | `Accounts receivable`, dann der Kunde, dann dieselbe Rechnung, mit der der Zahlungseingang verrechnet wurde |
| Betrag | Der Betrag des Schecks |
| `Description` | Zum Beispiel „Scheck 1234 nicht eingelöst“ |

| Konto | Soll | Haben |
|---|--:|--:|
| Forderungen (der Kunde) | 550.00 | |
| Bargeld & Bargeldnahes Vermögen (das Bankkonto) | | 550.00 |

Die Rechnung ist wieder unbezahlt und wird als überfällig angezeigt, wenn ihr Fälligkeitsdatum überschritten ist.

Wenn Sie Kontoauszüge importieren, kommt die Rückbuchung von selbst als nicht kategorisierter Zahlungsausgang an. Kategorisieren Sie ihn auf dieselbe Weise.

### Wenn es keine Rechnung gab

Bei einem Barverkauf gibt es keine Rechnung, die wieder offen sein könnte, und vielleicht auch keinen Kundendatensatz. Legen Sie den Kunden an und erfassen Sie dann den Zahlungsausgang auf `Accounts receivable` und den Kunden, ohne Rechnung. Der Verkauf und die Lagerbewegung bleiben, wie sie waren, und der Kunde schuldet Ihnen nun das Geld.

Wenn er ordnungsgemäß zahlt, erfassen Sie einen Zahlungseingang auf `Accounts receivable` und den Kunden. Zahlt er nie, buchen Sie den Saldo als uneinbringliche Forderung aus: siehe [Buchungen](/accountants/journal-entries/#write-off-a-bad-debt).

## Die Gebühr der Bank

Eine Gebühr, die Ihnen die Bank für den zurückgegebenen Scheck berechnet, ist ein eigener Zahlungsausgang: `Payee` die Bank, Konto Ihr Aufwandskonto für Bankgebühren.

Wenn Sie die Gebühr an den Kunden weitergeben, stellen Sie dafür eine eigene Ausgangsrechnung aus. Schlagen Sie sie nicht auf die Rückbuchung auf.
