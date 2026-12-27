---
title: "Was jede Transaktion bucht"
description: "Referenz: die Soll- und Habenbuchungen, die Manager aus jeder Art von Dokument ableitet, einschliesslich der Auswirkungen auf Steuer, Inventar und Fremdwährung."
sourceHash: "68c539744401"
---
Manager speichert Dokumente und leitet daraus das Hauptbuch ab. Diese Seite führt auf, was jedes Dokument bucht. Nutzen Sie sie, um die Wirkung eines Dokuments vorherzusagen, um eine Zahl zu erklären oder wenn Sie Software schreiben, die Dokumente über die [API](/admin/api/) erstellt.

Konventionen:

- **Soll** steht für eine Sollbuchung, **Haben** für eine Habenbuchung.
- Buchungen tragen das Datum des Dokuments, sofern nichts anderes angegeben ist.
- «Das Konto der Zeile» ist das in der Zeile gewählte Konto oder das Konto, das sich aus dem Artikel der Zeile ergibt.
- Kontrollkonten werden immer zusammen mit ihrem Unterkonto gebucht: dem Kunden, dem Lieferanten, dem Angestellten, dem Anlagegut und so weiter.
- Beträge werden zum Wechselkurs des Dokuments in die Basiswährung umgerechnet.

## Dokumente, die nichts buchen

Sie halten Absichten oder physische Warenbewegungen fest. Auf einen Kontosaldo wirken sie sich nie aus.

| Dokument | Wirkung |
|---|---|
| Offerte, Kaufangebot | Keine |
| Verkaufsauftrag | `Qty reserved` |
| Kaufauftrag | `Qty on order` |
| Lieferschein | `Qty on hand` (am Lager) sinkt. `Qty to deliver` sinkt, oder `Qty to invoice` steigt, wenn die Ware noch nicht fakturiert ist |
| Wareneingang | `Qty on hand` (am Lager) steigt. `Qty to receive` sinkt, oder `Qty awaiting invoice` steigt, wenn die Ware noch nicht fakturiert ist |
| Bestandsumlagerung | `Qty on hand` (am Lager) wandert zwischen Lagerorten |

Siehe [Die Mengen, die Manager nachführt](/inventory/quantities/).

## Bank und Kasse

### Quittung (Zahlungseingang)

| | Konto |
|---|---|
| Soll | Das Bank- oder Kassenkonto (innerhalb von `Cash & cash equivalents`), mit dem Total |
| Haben | Das Konto der Zeile, mit dem Nettobetrag jeder Zeile |
| Haben | Das Konto des Steuerkennzeichens (normalerweise `Tax payable`), mit der Steuer jeder Zeile |

Weitere Wirkungen:

- Eine Zeile mit einem Inventarartikel ist ein Barverkauf: Sie bucht zusätzlich das Buchungspaar für den Warenaufwand, das unter Debitorenrechnung gezeigt wird, und vermindert `Qty on hand` (am Lager) und `Qty owned`.
- Eine Zeile ohne Konto wird auf `Suspense` gebucht.
- Bei `Fixed total` wird jede Differenz zwischen dem Total und den Zeilen auf `Suspense` gebucht.

### Zahlung

| | Konto |
|---|---|
| Soll | Das Konto der Zeile, mit dem Nettobetrag jeder Zeile |
| Soll | Das Konto des Steuerkennzeichens, mit der Steuer jeder Zeile |
| Haben | Das Bank- oder Kassenkonto, mit dem Total |

Eine Zeile mit einem Inventarartikel bucht im Soll auf `Inventory on hand` und erhöht `Qty on hand` (am Lager) und `Qty owned`.

### Interkonto-Überweisung

| | Konto |
|---|---|
| Soll | Das Bankkonto, auf dem das Geld eingeht |
| Haben | Das Bankkonto, von dem bezahlt wird |

Die beiden Bankkonten werden direkt gebucht. Das Konto `Inter Account Transfers` wird nur verwendet, wenn eine Überweisung als getrennte Zahlung und getrennte Quittung erfasst wird, die beide auf dieses Konto gebucht sind: siehe [Überweisungen zwischen Konten](/banking/transfers/).

### Bankabstimmung

Bucht nichts. Sie vergleicht einen Saldo gemäss Bankauszug mit den von der Bank verbuchten Transaktionen.

## Verkauf

### Debitorenrechnung

| | Konto |
|---|---|
| Soll | `Accounts receivable` (Kunde, diese Rechnung), mit dem Total |
| Haben | Das Konto der Zeile, mit dem Nettobetrag jeder Zeile. Bei einem Inventarartikel: `Inventory - sales` oder das benutzerdefinierte Ertragskonto des Artikels |
| Haben | Das Konto des Steuerkennzeichens, mit der Steuer |

Für jede Zeile mit einem Inventarartikel zusätzlich:

| | Konto | Betrag |
|---|---|---|
| Soll | `Inventory - cost` oder das benutzerdefinierte Aufwandkonto des Artikels | Menge × Stückkosten des Artikels am Rechnungsdatum |
| Haben | `Inventory on hand` | Derselbe Betrag |

Optionen:

| Option | Buchung |
|---|---|
| `Rounding` | Die Rundungsdifferenz auf `Rounding expense` |
| `Withholding tax` | Soll `Withholding tax receivable` (Kunde), Haben `Accounts receivable`, mit dem zurückbehaltenen Betrag |

Mengen: `Qty owned` sinkt. `Qty to deliver` steigt, oder `Qty on hand` (am Lager) sinkt, wenn `Also acts as delivery note` angekreuzt ist. Wenn die Ware vor der Rechnung geliefert wurde, sinkt `Qty to invoice`, und `Qty to deliver` ändert sich nicht.

### Gutschrift

Die Umkehrung einer Debitorenrechnung.

| | Konto |
|---|---|
| Soll | Das Konto der Zeile, netto |
| Soll | Das Konto des Steuerkennzeichens, Steuer |
| Haben | `Accounts receivable` (Kunde; die gewählte Rechnung oder automatisch zugeordnet) |

Bei Inventarartikeln: Soll `Inventory on hand`, Haben `Inventory - cost`, zu den Stückkosten am Datum der Gutschrift.

### Mahngebühr

| | Konto |
|---|---|
| Soll | `Accounts receivable` (Kunde, die Rechnung) |
| Haben | `Late payment fees` |

### Verrechenbare Zeit

| Wann | Soll | Haben |
|---|---|---|
| Erfasst | `Billable time` (Kunde) | `Billable time - movement` |
| Fakturiert, am Rechnungsdatum | `Billable time - movement` | `Billable time` (Kunde) |
| | (und die Rechnungszeile bucht im Haben auf `Billable time - invoiced`) | |
| Abgeschrieben, am Datum der Abschreibung | `Billable time - movement` | `Billable time` (Kunde) |

### Quellensteuerquittung

| | Konto |
|---|---|
| Soll | `Withholding tax` |
| Haben | `Withholding tax receivable` (Kunde) |

## Einkauf

### Kreditorenrechnung

| | Konto |
|---|---|
| Soll | Das Konto der Zeile, netto. Bei einem Inventarartikel: `Inventory on hand` |
| Soll | Das Konto des Steuerkennzeichens, Steuer |
| Haben | `Accounts payable` (Lieferant, diese Rechnung), mit dem Total |

Optionen:

| Option | Buchung |
|---|---|
| `Freight-in` | Der Frachtbetrag wird den Inventarzeilen im Verhältnis ihres Werts zugeschlagen |
| `Withholding tax` | Soll `Accounts payable`, Haben `Withholding tax payable` (Lieferant) |

Mengen: `Qty owned` steigt. `Qty to receive` steigt, oder `Qty on hand` (am Lager) steigt, wenn `Also acts as goods receipt` angekreuzt ist. Wenn die Ware vor der Rechnung eingegangen ist, sinkt `Qty awaiting invoice`, und `Qty to receive` ändert sich nicht.

### Belastungsanzeige

Die Umkehrung einer Kreditorenrechnung: Soll `Accounts payable`; Haben das Konto der Zeile oder `Inventory on hand`; Haben Steuer.

### Spesenabrechnung

| | Konto |
|---|---|
| Soll | Das Konto der Zeile, netto |
| Soll | Das Konto des Steuerkennzeichens, Steuer |
| Haben | Hängt von `Paid by` ab: ein Angestellter → `Employee clearing account`; ein Kapitalkonto → `Capital Accounts`; ein Spesenbezahler → `Expense claims` |

## Lohn

### Lohnabrechnung

| | Konto | Betrag |
|---|---|---|
| Soll | Das Aufwandkonto jedes Verdienstpostens | Verdienst |
| Haben | Das Konto jedes Abzugspostens | Abzüge |
| Haben | `Employee clearing account` (Angestellter) | Nettogehalt = Verdienst − Abzüge |
| Soll | Das Aufwandkonto jedes Beitragspostens | Beiträge |
| Haben | Das Fremdkapitalkonto jedes Beitragspostens | Beiträge |

## Anlagen

### Abschreibungseintrag

| | Konto |
|---|---|
| Soll | `Fixed assets - depreciation` oder das benutzerdefinierte Aufwandkonto des Anlageguts |
| Haben | `Fixed assets, accumulated depreciation` (Anlagegut) |

### Amortisationseintrag

| | Konto |
|---|---|
| Soll | `Intangible assets - amortization` |
| Haben | `Intangible assets, accumulated amortization` (Vermögenswert) |

### Abgang eines Anlageguts oder einer immateriellen Anlage

Kein Dokument: Der Abgang ergibt sich daraus, dass Sie beim Anlagegut das Kontrollkästchen für die Veräusserung ankreuzen. Am Datum des Abgangs:

| | Konto | Betrag |
|---|---|---|
| Soll | Kumulierte Abschreibungen (Anlagegut) | Kumulierte Abschreibungen |
| Soll | `Fixed assets - loss on disposal` oder das gewählte Konto | Buchwert |
| Haben | `Fixed assets, at cost` (Anlagegut) | Anschaffungskosten |

Verkaufserlöse, die auf die Anschaffungskosten des Anlageguts gebucht werden und deren Datum am oder vor dem Datum des Abgangs liegt, vermindern den Betrag, der in den Veräusserungsverlust geht. Siehe [Anlagevermögen](/assets/fixed-assets/).

## Inventar

### Inventarabschreibung

| | Konto | Betrag |
|---|---|---|
| Soll | Das gewählte Abschreibungskonto (Standard: das Aufwandkonto für Inventarabschreibungen) | Menge × Stückkosten an diesem Datum |
| Haben | `Inventory on hand` | Derselbe Betrag |

### Produktionsauftrag

| | Konto | Betrag |
|---|---|---|
| Haben | `Inventory on hand`, für jedes Material | Menge × Stückkosten |
| Haben | Jedes hinzugefügte Kostenkonto ausserhalb des Inventars | Der eingegebene Betrag |
| Soll | `Inventory on hand`, für den fertiggestellten Artikel | Das Total der obigen Beträge |

### Stückkosten

Alle oben genannten «Stückkosten» sind der Eintrag des Artikels unter `Settings` → `Inventory Unit Costs` mit dem spätesten Datum am oder vor dem Datum der Transaktion. Ohne Eintrag sind die Kosten null. Siehe [Bewertung des Lagerbestands](/inventory/costing/).

## Journaleintrag

Genau die eingegebenen Soll- und Habenbeträge, dazu Steuerzeilen, wo ein Steuerkennzeichen verwendet wird. Eine nicht ausgeglichene Differenz wird auf `Suspense` gebucht.

## Eröffnungssaldi

Jeder Eröffnungssaldo wird auf sein eigenes Konto gebucht; die Gegenbuchung geht auf `Retained earnings` (der Gewinnvortrag). Eröffnungssaldi liegen vor allen datierten Transaktionen. Siehe [Eröffnungssaldi](/accountants/starting-balances/).

## Steuer

| In der Zeile | Buchung |
|---|---|
| Betrag exklusive Steuer | Der Nettobetrag auf das Konto der Zeile; die Steuer wird dazugerechnet und auf das Konto des Steuerkennzeichens gebucht |
| Betrag inklusive Steuer | Steuer = Betrag ÷ (100 + Satz) × Satz, aus dem Betrag herausgerechnet; der Rest auf das Konto der Zeile |
| Steuerkennzeichen mit `Reverse charged` | Die Steuer wird zweimal gebucht, im Soll und im Haben, und hebt sich zu null auf |
| Steuerkennzeichen mit `Pass-through (100%)` | Der ganze Zeilenbetrag auf das Konto des Steuerkennzeichens |
| Ein Steuerkennzeichen mit mehreren Sätzen | Jeder Bestandteil auf sein eigenes Konto |

## Buchungen, die Manager beim Erstellen von Berichten hinzufügt

Sie werden nicht gespeichert und gehören zu keinem Dokument. Sie werden jedes Mal neu berechnet, wenn ein Bericht erstellt wird.

| Buchung | Was sie bewirkt | Siehe |
|---|---|---|
| Gewinn ins Eigenkapital | Jede Buchung auf ein Ertrags- oder Aufwandkonto wird in der Bilanz auch in `Retained earnings` mitgezählt | [Jahresabschluss](/accountants/year-end/) |
| Neubewertung von Fremdwährungen | Bewertet jeden Fremdwährungssaldo neu zum letzten Kurs am oder vor dem Berichtsdatum; die Differenz geht auf `Foreign exchange gains (losses)` | [Währungsgewinne und -verluste](/currencies/gains-and-losses/) |
| Neubewertung von Investitionen | Bewertet jede Investition neu mit Menge × letztem Marktpreis; die Differenz geht auf `Investment gains (losses)` | [Investitionen](/assets/investments/) |
| Negatives Inventar | Verschiebt den Wert von Artikeln, deren Menge im Besitz null oder negativ ist, von `Inventory on hand` nach `Negative inventory clearing` | [Probleme mit dem Inventar](/inventory/troubleshooting/) |
| Automatische Rechnungszuordnung | Verrechnet Quittungen, Zahlungen und Gutschriften, die keine Rechnung nennen, mit Rechnungen in der Reihenfolge ihrer Fälligkeit | [Zahlungen von Kunden erfassen](/sales/getting-paid/) |
| Kassenbuchführung | Wenn ein Bericht `Cash basis` verwendet: entfernt den unbezahlten Anteil von Ertrag, Aufwand und Steuer jeder Rechnung | [Gewinn ist nicht Geld](/concepts/profit-vs-cash/) |
| Interdivisionales Darlehen | Gleicht jede Abteilung aus, wenn eine Transaktion mehrere Abteilungen betrifft | [Abteilungen und Projekte](/accountants/divisions-and-projects/) |
