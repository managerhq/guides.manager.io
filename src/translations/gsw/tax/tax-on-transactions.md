---
title: "Steuer auf Transaktionen"
description: "Ein Steuerkennzeichen auf eine Zeile setzen, Beträge inklusive und exklusive Steuer, und wo sich das Kontrollkästchen je nach Dokument unterscheidet."
sourceHash: "faf4d62d41a2"
---
Sobald Sie mindestens ein [Steuerkennzeichen](/tax/tax-codes/) haben, erscheint auf den Zeilen Ihrer Transaktionen die Spalte `Tax Code`. Wählen Sie auf einer Zeile ein Kennzeichen, und Manager berechnet die Steuer für diese Zeile.

## Inklusive oder exklusive

Ein Preis kann **vor** Steuer («100 plus Steuer») oder **inklusive** Steuer («110 inklusive Steuer») angegeben sein. Sie sagen Manager, welche Art von Zahl Sie eintippen.

<div data-widget="tax"></div>

Die Berechnung für einen Betrag von 110 zu 10%:

| Sie tippen | Bedeutung | Steuer | Netto | Total |
|---|---|--:|--:|--:|
| 110, exklusive Steuer | 110 vor Steuer | 110 × 10% = 11.00 | 110.00 | 121.00 |
| 110, inklusive Steuer | 110 inklusive Steuer | 110 ÷ 110 × 10 = 10.00 | 100.00 | 110.00 |

Die Steuer wird auf jeder Zeile berechnet und gerundet.

## Das Kontrollkästchen ist je nach Dokument anders

Darüber stolpern viele.

| Dokument | Beträge gelten als | Zum Ändern aktivieren Sie |
|---|---|---|
| Offerten, Verkaufsaufträge und Debitorenrechnungen; Gutschriften | **exklusive** Steuer | `Amounts are tax inclusive` |
| Kaufangebote, Kaufaufträge und Kreditorenrechnungen; Belastungsanzeigen | **exklusive** Steuer | `Amounts are tax inclusive` |
| Spesenabrechnungen | **exklusive** Steuer | `Amounts are tax inclusive` |
| Quittungen und Zahlungen | **inklusive** Steuer | `Amounts are tax exclusive` |
| Journaleinträge | **inklusive** Steuer, immer | – |

Die Überlegung dahinter: Eine Rechnung wird meist aus Preisen vor Steuer aufgebaut. Eine Quittung oder eine Zahlung geht vom Betrag aus, der tatsächlich über die Bank geflossen ist, und dieser enthält die Steuer.

Wenn Sie immer gleich arbeiten, legen Sie das Kontrollkästchen für diesen Reiter unter `Form Defaults` fest.

::: warning Artikelpreise werden nicht umgerechnet
Ein Verkaufspreis oder Einkaufspreis, der bei einem Inventarartikel oder nicht inventarisierten Artikel gespeichert ist, wird so eingetragen, wie er ist. Wenn Sie das Kontrollkästchen aktivieren oder deaktivieren, wird er nicht neu berechnet. Entscheiden Sie, ob Ihre Artikelpreise die Steuer enthalten, und setzen Sie das Kontrollkästchen entsprechend.
:::

## Was gebucht wird

Der Nettobetrag geht auf das Konto der Zeile. Die Steuer geht auf das Konto des Steuerkennzeichens, normalerweise `Tax payable`.

Ein Verkauf von 100 plus 10% Steuer:

| Konto | Soll | Haben |
|---|--:|--:|
| Debitoren | 110.00 | |
| Verkäufe | | 100.00 |
| Steuerschuld | | 10.00 |

Ein Einkauf von 100 plus 10% Steuer:

| Konto | Soll | Haben |
|---|--:|--:|
| Reparatur und Unterhalt | 100.00 | |
| Steuerschuld | 10.00 | |
| Kreditoren | | 110.00 |

Nach beiden steht `Tax payable` auf null: Sie haben 10 eingezogen und 10 gezahlt.

## Zeilen, auf denen Sie kein Steuerkennzeichen verwenden sollten

- **Zahlung einer Rechnung.** Eine Zeile einer Quittung oder Zahlung auf `Accounts receivable` oder `Accounts payable` hat kein Steuerkennzeichen. Die Steuer wurde auf der Rechnung behandelt.
- **Geld, das weder Verkauf noch Einkauf ist:** Überweisungen, Darlehen, Geld des Inhabers, Löhne.
- **Zahlung an die Steuerbehörde.** Das ist eine Zahlung auf `Tax payable` ohne Steuerkennzeichen.
- **Einkäufe, bei denen Sie die Steuer nicht zurückfordern können.** Erfassen Sie den vollen Betrag ohne Steuerkennzeichen, sodass die Steuer Teil der Kosten wird.

## Teilweise private Ausgaben

Wenn ein Teil eines Einkaufs für den privaten Gebrauch des Inhabers bestimmt ist, kann die Steuer auf diesem Teil meist nicht zurückgefordert werden. Teilen Sie den Einkauf in zwei Zeilen auf: den geschäftlichen Anteil mit dem Steuerkennzeichen, und den privaten Anteil samt seiner Steuer ohne Steuerkennzeichen und auf den Inhaber gebucht.

::: example Treibstoff für 110 inklusive 10% Steuer, zur Hälfte privat
Erfasst auf einer Zahlung, bei der die Beträge die Steuer enthalten:

| Zeile | Konto | Betrag | Steuerkennzeichen |
|---|---|--:|---|
| Geschäftlicher Anteil | Fahrzeugaufwand | 55.00 | GST 10% |
| Privater Anteil | Das Kapitalkonto des Inhabers, als Privatbezug | 55.00 | Keines |

| Konto | Soll | Haben |
|---|--:|--:|
| Fahrzeugaufwand | 50.00 | |
| Steuerschuld | 5.00 | |
| Kapitalkonten (Inhaber) | 55.00 | |
| Bargeld & Bargeld nahes Vermögen | | 110.00 |

Von den 10 Steuer werden nur 5 zurückgefordert, und die Steuerberichte zeigen einen Einkauf von 50.
:::

Dieselbe Aufteilung funktioniert auf einer Kreditorenrechnung oder einer Spesenabrechnung. Fragen Sie Ihren Treuhänder, welcher Anteil zulässig ist.

## Steuer auf Journaleinträgen

Wenn eine Zeile eines Journaleintrags in den Steuerberichten erscheinen soll, geben Sie ihr ein Steuerkennzeichen. Der Betrag gilt als inklusive Steuer, und Manager rechnet die Steuer heraus. Geben Sie mit `For tax purposes, this is` an, ob sie als Verkauf oder als Einkauf zählt.

## Gemischte Sätze auf einem Dokument

Jede Zeile hat ihr eigenes Steuerkennzeichen. Eine Rechnung kann also Zeilen zum Normalsatz, zum reduzierten Satz und zum Nullsatz mischen.

## Die Steuerspalte auf gedruckten Dokumenten

Aktivieren Sie auf einem Dokument `Show tax amount column`, um die Steuer für jede Zeile zu drucken. Die Totale pro Steuerkennzeichen werden unten gedruckt.

## Steuer nach vereinnahmtem Entgelt

Wenn Sie die Steuer abrechnen, wenn Sie bezahlt werden, und nicht, wenn Sie Rechnung stellen, erfassen Sie trotzdem alles gleich. Wählen Sie in den Steuerberichten `Cash basis` als `Accounting method`. Siehe [Steuerberichte](/tax/tax-reports/).
