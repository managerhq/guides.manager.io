---
title: "Steuer in Geschäftsfällen"
description: "Einer Position einen Steuersatz zuweisen, Beträge inklusive und exklusive Steuer, und worin sich das Kontrollkästchen je nach Dokument unterscheidet."
sourceHash: "faf4d62d41a2"
---
Sobald Sie mindestens einen [Steuersatz](/tax/tax-codes/) haben, erscheint in den Positionen Ihrer Geschäftsfälle die Spalte `Tax Code`. Wählen Sie in einer Position einen Steuersatz, und Manager berechnet die Steuer für diese Position.

## Inklusive oder exklusive Steuer

Ein Preis kann **vor** Steuer („100 zuzüglich Steuer“) oder **einschließlich** Steuer („110 inklusive Steuer“) angegeben sein. Sie teilen Manager mit, welche Art von Zahl Sie eingeben.

<div data-widget="tax"></div>

Die Berechnung für einen Betrag von 110 bei 10%:

| Sie geben ein | Bedeutung | Steuer | Netto | Gesamt |
|---|---|--:|--:|--:|
| 110, exklusive Steuer | 110 vor Steuer | 110 × 10% = 11.00 | 110.00 | 121.00 |
| 110, inklusive Steuer | 110 einschließlich Steuer | 110 ÷ 110 × 10 = 10.00 | 100.00 | 110.00 |

Die Steuer wird für jede Position berechnet und gerundet.

## Das Kontrollkästchen ist je nach Dokument verschieden

Hier passieren leicht Fehler.

| Dokument | Beträge gelten als | Zum Ändern aktivieren Sie |
|---|---|---|
| Angebote, Auftragsbestätigungen und Ausgangsrechnungen; Gutschriftsanzeigen | **Exklusive** Steuer | `Amounts are tax inclusive` |
| Anfragen, Bestellungen und Eingangsrechnungen; Belastungsanzeigen | **Exklusive** Steuer | `Amounts are tax inclusive` |
| Spesenabrechnungen | **Exklusive** Steuer | `Amounts are tax inclusive` |
| Zahlungseingänge und Zahlungsausgänge | **Inklusive** Steuer | `Amounts are tax exclusive` |
| Buchungen | **Inklusive** Steuer, immer | – |

Der Grund: Eine Rechnung wird meist aus Preisen vor Steuer aufgebaut. Ein Zahlungseingang oder Zahlungsausgang geht von dem Betrag aus, der tatsächlich über die Bank geflossen ist, und der enthält die Steuer.

Wenn Sie immer auf dieselbe Weise arbeiten, legen Sie das Kontrollkästchen in `Form Defaults` für den jeweiligen Tab fest.

::: warning Artikelpreise werden nicht umgerechnet
Ein Verkaufspreis oder Einkaufspreis, der bei einem Lagerartikel oder einer Ware ohne Lagerbestand gespeichert ist, wird unverändert eingetragen. Wenn Sie das Kontrollkästchen aktivieren oder deaktivieren, wird er nicht neu berechnet. Entscheiden Sie, ob Ihre Artikelpreise die Steuer enthalten, und stellen Sie das Kontrollkästchen passend ein.
:::

## Was gebucht wird

Der Nettobetrag geht auf das Konto der Position. Die Steuer geht auf das Konto des Steuersatzes, normalerweise `Tax payable`.

Ein Verkauf über 100 zuzüglich 10% Steuer:

| Konto | Soll | Haben |
|---|--:|--:|
| Forderungen | 110.00 | |
| Verkäufe | | 100.00 |
| Verbindlichkeiten gegenüber Finanzbehörden | | 10.00 |

Ein Einkauf über 100 zuzüglich 10% Steuer:

| Konto | Soll | Haben |
|---|--:|--:|
| Reparaturen | 100.00 | |
| Verbindlichkeiten gegenüber Finanzbehörden | 10.00 | |
| Verbindlichkeiten | | 110.00 |

Nach beiden steht `Tax payable` auf null: Sie haben 10 eingenommen und 10 gezahlt.

## Positionen, in denen Sie keinen Steuersatz verwenden sollten

- **Zahlung einer Rechnung.** Eine Position eines Zahlungseingangs oder Zahlungsausgangs auf `Accounts receivable` oder `Accounts payable` hat keinen Steuersatz. Die Steuer wurde bereits auf der Rechnung berücksichtigt.
- **Geld, das weder Verkauf noch Einkauf ist:** Umbuchungen, Darlehen, Geld des Inhabers, Löhne.
- **Zahlung an die Finanzbehörde.** Das ist ein Zahlungsausgang auf `Tax payable` ohne Steuersatz.
- **Einkäufe, bei denen Sie die Steuer nicht abziehen können.** Erfassen Sie den vollen Betrag ohne Steuersatz, damit die Steuer Teil der Kosten wird.

## Teilweise private Ausgaben

Wenn ein Teil eines Einkaufs der privaten Nutzung des Inhabers dient, kann die Steuer auf diesen Teil in der Regel nicht abgezogen werden. Teilen Sie den Einkauf in zwei Positionen: den betrieblichen Anteil mit dem Steuersatz und den privaten Anteil einschließlich seiner Steuer ohne Steuersatz, gebucht auf den Inhaber.

::: example Kraftstoff für 110 inklusive 10% Steuer, zur Hälfte privat
Erfasst in einem Zahlungsausgang, bei dem die Beträge die Steuer enthalten:

| Position | Konto | Betrag | Steuersatz |
|---|---|--:|---|
| Betrieblicher Anteil | Kfz-Kosten | 55.00 | GST 10% |
| Privater Anteil | Das Kapitalkonto des Inhabers, als Entnahmen | 55.00 | Nichts |

| Konto | Soll | Haben |
|---|--:|--:|
| Kfz-Kosten | 50.00 | |
| Verbindlichkeiten gegenüber Finanzbehörden | 5.00 | |
| Kapitalkonten (Inhaber) | 55.00 | |
| Bargeld & Bargeldnahes Vermögen | | 110.00 |

Von den 10 Steuer werden nur 5 abgezogen, und die Steuerberichte zeigen einen Einkauf über 50.
:::

Dieselbe Aufteilung funktioniert auf einer Eingangsrechnung oder einer Spesenabrechnung. Fragen Sie Ihren Steuerberater, welcher Anteil zulässig ist.

## Steuer in Buchungen

Wenn eine Position einer Buchung in den Steuerberichten erscheinen soll, geben Sie ihr einen Steuersatz. Der Betrag gilt als Betrag inklusive Steuer, und Manager rechnet die Steuer heraus. Mit `For tax purposes, this is` geben Sie an, ob sie als Verkauf oder als Einkauf zählt.

## Verschiedene Sätze auf einem Dokument

Jede Position hat ihren eigenen Steuersatz. Eine Rechnung kann also Positionen zum Regelsatz, zum ermäßigten Satz und zum Nullsatz mischen.

## Die Steuerspalte auf gedruckten Dokumenten

Aktivieren Sie auf einem Dokument `Show tax amount column`, um die Steuer für jede Position zu drucken. Die Summen je Steuersatz werden unten gedruckt.

## Ist-Versteuerung

Wenn Sie die Steuer melden, sobald Sie bezahlt werden, und nicht, sobald Sie die Rechnung stellen, erfassen Sie trotzdem alles auf dieselbe Weise. Wählen Sie in den Steuerberichten `Cash basis` als `Accounting method`. Siehe [Steuerberichte](/tax/tax-reports/).
