---
title: "Transaktionen in Fremdwährung"
description: "Rechnungen, Quittungen, Zahlungen und Überweisungen mit einer Fremdwährung, einschliesslich der Bezahlung einer Fremdwährungsrechnung ab einem Bankkonto in Basiswährung."
sourceHash: "0b6732fe6993"
---
Eine Transaktion in Fremdwährung erfassen Sie wie jede andere, mit einem oder zwei zusätzlichen Feldern. Welche Felder erscheinen, hängt von den Währungen der Beteiligten ab.

## Dieselbe Währung auf beiden Seiten

Ein Euro-Kunde zahlt auf Ihr Euro-Bankkonto ein. Ein Euro-Lieferant wird ab diesem Konto bezahlt.

Das Dokument lautet auf Euro. Oben erscheint ein Feld `Exchange rate`.

- Lassen Sie es leer, und Manager setzt den jüngsten Kurs aus Ihrer Tabelle `Exchange Rates` ein, der am oder vor dem Datum des Dokuments gilt.
- Oder tippen Sie den tatsächlichen Kurs ein.

Der Kurs wird auf dem Dokument gespeichert und bleibt dort. Wenn Sie die Tabelle später ändern, ändern sich gespeicherte Dokumente nicht.

Dasselbe gilt für Rechnungen: Eine Debitorenrechnung an einen Euro-Kunden lautet auf Euro und hat ein Feld `Exchange rate`.

## Verschiedene Währungen: das Feld für den Währungsbetrag

Oft lauten die beiden Seiten auf verschiedene Währungen. Ein Euro-Kunde bezahlt, und das Geld trifft auf Ihrem Dollar-Bankkonto als Dollar ein.

Wenn das Konto einer Zeile zu jemandem gehört, dessen Währung von der Währung des Dokuments abweicht, erscheint auf dieser Zeile ein zusätzliches Feld, das mit dem Code der anderen Währung beschriftet ist. Nennen wir es den **Währungsbetrag**.

Sie geben dann beide Beträge ein, also genau die Angaben, die auf Ihrem Bankauszug und auf der Rechnung stehen:

| Feld | Was Sie eingeben |
|---|---|
| Der Betrag der Zeile | Was sich auf dem Bankkonto bewegt hat, in der Währung des Bankkontos |
| Der Währungsbetrag | Was damit beglichen wird, in der Währung des Kunden oder Lieferanten |

Der Wechselkurs ergibt sich aus den beiden Beträgen. Sie müssen ihn nie selbst ausrechnen.

Das Feld erscheint auf Zeilen, die auf `Accounts receivable`, `Accounts payable`, `Employee clearing account`, Spezialkonten und Bankkonten gehen.

### Beispiel: eine Euro-Rechnung, die auf ein Dollar-Konto bezahlt wird

Sie haben einem Euro-Kunden 1,000 EUR in Rechnung gestellt. Ihre Bank schreibt Ihnen 1,150 USD gut.

Auf der Quittung:

- `Received in`: das USD-Bankkonto.
- Zeile: `Accounts receivable` → der Kunde → die Rechnung.
- Betrag: 1,150.00.
- Währungsbetrag (EUR): 1,000.00.

Die Rechnung ist vollständig bezahlt, in Euro. Ihr Bankkonto ist um 1,150 Dollar gestiegen.

### Beispiel: einen Euro-Lieferanten ab einem Dollar-Konto bezahlen

Die Rechnung des Lieferanten lautet auf 2,000 EUR. Ihre Bank belastet Ihnen 2,240 USD.

Auf der Zahlung:

- `Paid from`: das USD-Bankkonto.
- Zeile: `Accounts payable` → der Lieferant → die Rechnung.
- Betrag: 2,240.00.
- Währungsbetrag (EUR): 2,000.00.

### Beispiel: ein Kunde in Basiswährung zahlt auf ein Fremdwährungskonto ein

Ein Dollar-Kunde zahlt 500 USD seiner Rechnung auf Ihr Euro-Konto ein, dem 455 EUR gutgeschrieben werden.

- `Received in`: das EUR-Bankkonto. Betrag: 455.00.
- Währungsbetrag (USD): 500.00.

### Wenn Sie den Währungsbetrag leer lassen

Manager rechnet mit der Tabelle `Exchange Rates` zum Datum des Dokuments um. Das Ergebnis stimmt selten genau mit der Rechnung überein, sodass darauf ein kleiner Saldo stehen bleibt. Geben Sie den Währungsbetrag ein, wann immer Sie ihn kennen.

## Überweisungen zwischen Ihren eigenen Konten

Bei einer [Interkonto-Überweisung](/banking/transfers/) zwischen Konten in verschiedenen Währungen erscheint neben `Received in` ein zweites Feld `Amount`. Geben Sie ein, was das eine Konto verlassen hat und was auf dem anderen angekommen ist.

| Konten | Sie geben ein |
|---|---|
| Basiswährung ↔ Fremdwährung | Beide Beträge. Der Kurs ergibt sich daraus |
| Fremdwährung ↔ eine andere Fremdwährung | Beide Beträge sowie unter `Exchange rate` einen Kurs für die Währung des belasteten Kontos, damit die Überweisung in Basiswährung bewertet werden kann |

## Bankspesen und die Marge der Bank

Der Kurs Ihrer Bank ist meist schlechter als der Marktkurs, und sie verlangt vielleicht eine Gebühr. Erfassen Sie, was tatsächlich geschehen ist: den Betrag, der wirklich auf Ihrem Konto eingegangen oder davon abgegangen ist. Die Marge der Bank landet ohne weiteres Zutun in `Foreign exchange gains (losses)`. Eine separate Gebühr, die auf dem Bankauszug steht, ist eine eigene Zahlung oder eine zweite Zeile auf derselben Zahlung, gebucht auf ein Konto für Bankspesen.

## Journaleinträge und Spesenabrechnungen

Diese beiden haben ein eigenes Feld `Currency`. Wählen Sie eine Fremdwährung, und alle Beträge auf dem Dokument lauten auf sie und werden mit dem Kurs im Feld `Exchange rate` des Dokuments umgerechnet.

## Lager und Anlagegüter, die in einer Fremdwährung gekauft werden

Lager und Anlagevermögen werden immer in Basiswährung geführt. Eine Kreditorenrechnung in Fremdwährung wird zu ihrem eigenen Wechselkurs umgerechnet, und dieser Wert in Basiswährung wird zu den Anschaffungskosten des Artikels oder des Anlageguts. Er wird später nicht neu bewertet. Achten Sie darauf, dass der Wechselkurs auf einer solchen Rechnung stimmt, denn er bestimmt Ihre Anschaffungskosten.

## Eine Fremdwährungsrechnung mit einem Total in Basiswährung drucken

Aktivieren Sie auf einer Debitorenrechnung an einen ausländischen Kunden `Total amount in base currency`, um das Total zusätzlich in Ihrer eigenen Währung zu drucken. Manche Steuerbehörden verlangen das.
