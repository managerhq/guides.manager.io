---
title: "Transaktionen in Fremdwährung"
description: "Rechnungen, Zahlungseingänge, Zahlungsausgänge und Umbuchungen mit einer Fremdwährung, einschließlich der Zahlung einer Fremdwährungsrechnung von einem Bankkonto in Basis-Währung."
sourceHash: "0b6732fe6993"
---
Eine Transaktion in Fremdwährung geben Sie genauso ein wie jede andere, nur mit einem oder zwei zusätzlichen Feldern. Welche Felder erscheinen, hängt von den Währungen der Beteiligten ab.

## Dieselbe Währung auf beiden Seiten

Ein Euro-Kunde zahlt auf Ihr Euro-Bankkonto ein. Ein Euro-Lieferant wird von diesem Konto bezahlt.

Der Beleg lautet auf Euro. Oben erscheint ein Feld `Exchange rate`.

- Lassen Sie es leer, dann trägt Manager den jüngsten Kurs aus Ihrer Tabelle `Exchange Rates` am oder vor dem Belegdatum ein.
- Oder tippen Sie den tatsächlichen Kurs ein.

Der Kurs wird im Beleg gespeichert und bleibt bei ihm. Wenn Sie die Tabelle später ändern, ändern sich gespeicherte Belege nicht.

Dasselbe gilt für Rechnungen: Eine Ausgangsrechnung an einen Euro-Kunden lautet auf Euro und hat ein Feld `Exchange rate`.

## Verschiedene Währungen: das Feld für den Währungsbetrag

Oft lauten die beiden Seiten auf verschiedene Währungen. Ein Euro-Kunde zahlt, und das Geld kommt auf Ihrem Dollar-Bankkonto als Dollar an.

Gehört das Konto einer Position zu jemandem, dessen Währung von der Währung des Belegs abweicht, erscheint in dieser Position ein zusätzliches Feld, das mit dem Code der anderen Währung beschriftet ist. Nennen wir es den **Währungsbetrag**.

Sie tragen dann beide Beträge ein, also genau die Angaben, die auf Ihrem Kontoauszug und auf der Rechnung stehen:

| Feld | Eintragen |
|---|---|
| Der Betrag der Position | Was auf dem Bankkonto bewegt wurde, in der Währung des Bankkontos |
| Der Währungsbetrag | Was damit beglichen wird, in der Währung des Kunden oder Lieferanten |

Der Wechselkurs ergibt sich aus den beiden Beträgen. Sie müssen ihn nie selbst ausrechnen.

Das Feld erscheint in Positionen auf `Accounts receivable`, `Accounts payable`, `Employee clearing account`, Sonderkonten und Bankkonten.

### Beispiel: eine Euro-Rechnung, die auf ein Dollar-Konto bezahlt wird

Sie haben einem Euro-Kunden 1,000 EUR in Rechnung gestellt. Ihre Bank schreibt 1,150 USD gut.

Im Zahlungseingang:

- `Received in`: das USD-Bankkonto.
- Position: `Accounts receivable` → der Kunde → die Rechnung.
- Betrag: 1,150.00.
- Währungsbetrag (EUR): 1,000.00.

Die Rechnung ist vollständig bezahlt, in Euro. Ihr Bankkonto ist um 1,150 Dollar gestiegen.

### Beispiel: einen Euro-Lieferanten von einem Dollar-Konto bezahlen

Die Rechnung des Lieferanten lautet auf 2,000 EUR. Ihre Bank belastet 2,240 USD.

Im Zahlungsausgang:

- `Paid from`: das USD-Bankkonto.
- Position: `Accounts payable` → der Lieferant → die Rechnung.
- Betrag: 2,240.00.
- Währungsbetrag (EUR): 2,000.00.

### Beispiel: ein Kunde in Basis-Währung zahlt auf ein Fremdwährungskonto

Ein Dollar-Kunde zahlt 500 USD seiner Rechnung auf Ihr Euro-Konto, dem 455 EUR gutgeschrieben werden.

- `Received in`: das EUR-Bankkonto. Betrag: 455.00.
- Währungsbetrag (USD): 500.00.

### Wenn Sie den Währungsbetrag leer lassen

Manager rechnet mit der Tabelle `Exchange Rates` zum Belegdatum um. Das Ergebnis stimmt selten genau mit der Rechnung überein, sodass auf ihr ein kleiner Saldo stehen bleibt. Tragen Sie den Währungsbetrag ein, wann immer Sie ihn kennen.

## Umbuchungen zwischen Ihren eigenen Konten

Bei einer [Umbuchung](/banking/transfers/) zwischen Konten in verschiedenen Währungen erscheint neben `Received in` ein zweites Feld `Amount`. Tragen Sie ein, was vom einen Konto abgegangen und was auf dem anderen angekommen ist.

| Konten | Sie tragen ein |
|---|---|
| Basis-Währung ↔ Fremdwährung | Beide Beträge. Der Kurs ergibt sich daraus |
| Fremdwährung ↔ eine andere Fremdwährung | Beide Beträge und zusätzlich im Feld `Exchange rate` den Kurs für die Währung des abgebenden Kontos, damit die Umbuchung in Basis-Währung bewertet werden kann |

## Bankgebühren und die Marge der Bank

Der Kurs Ihrer Bank ist in der Regel schlechter als der Marktkurs, und sie berechnet möglicherweise eine Gebühr. Erfassen Sie, was tatsächlich geschehen ist: den Betrag, der wirklich auf Ihrem Konto angekommen oder von ihm abgegangen ist. Die Marge der Bank landet ohne weiteres Zutun in `Foreign exchange gains (losses)`. Eine gesonderte Gebühr, die auf dem Kontoauszug steht, ist ein eigener Zahlungsausgang oder eine zweite Position im selben Zahlungsausgang, auf ein Konto für Bankgebühren.

## Buchungen und Spesenabrechnungen

Diese beiden haben ein eigenes Feld `Currency`. Wählen Sie eine Fremdwährung, dann lauten alle Beträge des Belegs auf sie und werden mit dem Wert im Feld `Exchange rate` des Belegs umgerechnet.

## Lagerbestand und Sachanlagen, die in Fremdwährung gekauft wurden

Lagerbestand und Sachanlagen werden immer in Basis-Währung geführt. Eine Eingangsrechnung in Fremdwährung wird mit ihrem eigenen Wechselkurs umgerechnet, und dieser Wert in Basis-Währung wird zu den Anschaffungskosten des Artikels. Er wird später nicht neu bewertet. Achten Sie darauf, dass der Wechselkurs in einer solchen Rechnung stimmt, denn er bestimmt Ihre Anschaffungskosten.

## Eine Fremdwährungsrechnung mit Gesamtbetrag in Basis-Währung drucken

Haken Sie in einer Ausgangsrechnung an einen Fremdwährungskunden `Total amount in base currency` an, um den Gesamtbetrag zusätzlich in Ihrer eigenen Währung zu drucken. Manche Steuerbehörden verlangen das.
