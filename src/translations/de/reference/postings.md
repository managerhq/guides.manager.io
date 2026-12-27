---
title: "Was jeder Geschäftsfall bucht"
description: "Referenz: die Soll- und Habenbuchungen, die Manager aus jeder Belegart ableitet, einschließlich der Auswirkungen auf Steuer, Lager und Fremdwährung."
sourceHash: "68c539744401"
---
Manager speichert Belege und leitet daraus das Hauptbuch ab. Diese Seite führt auf, was jeder Beleg bucht. Nutzen Sie sie, um die Wirkung eines Belegs vorherzusagen, um eine Zahl zu erklären oder wenn Sie Software schreiben, die Belege über die [API](/admin/api/) anlegt.

Konventionen:

- **Soll** steht für eine Sollbuchung, **Haben** für eine Habenbuchung.
- Buchungen tragen das Datum des Belegs, sofern nichts anderes angegeben ist.
- „Das Konto der Zeile“ ist das in der Zeile gewählte Konto oder das Konto, das sich aus dem Artikel der Zeile ergibt.
- Bestandskonten werden immer zusammen mit ihrem Unterkonto bebucht: dem Kunden, dem Lieferanten, dem Mitarbeiter, der Anlage und so weiter.
- Beträge werden zum Wechselkurs des Belegs in die Basis-Währung umgerechnet.

## Belege, die nichts buchen

Sie halten Absichten oder körperliche Warenbewegungen fest. Auf einen Kontosaldo wirken sie sich nie aus.

| Beleg | Wirkung |
|---|---|
| Angebot, Anfrage | Keine |
| Auftragsbestätigung | `Qty reserved` |
| Bestellung | `Qty on order` |
| Lieferschein | `Qty on hand` sinkt. `Qty to deliver` sinkt, oder `Qty to invoice` steigt, wenn die Ware noch nicht berechnet ist |
| Wareneingang | `Qty on hand` steigt. `Qty to receive` sinkt, oder `Qty awaiting invoice` steigt, wenn die Ware noch nicht berechnet ist |
| Warenumlagerung | `Qty on hand` wandert zwischen Lagerorten |

Siehe [Die Mengen, die Manager verfolgt](/inventory/quantities/).

## Bank und Kasse

### Zahlungseingang

| | Konto |
|---|---|
| Soll | Das Bank- oder Kassenkonto (innerhalb von `Cash & cash equivalents`), mit dem Gesamtbetrag |
| Haben | Das Konto der Zeile, mit dem Nettobetrag jeder Zeile |
| Haben | Das Konto des Steuersatzes (normalerweise `Tax payable`), mit der Steuer jeder Zeile |

Weitere Wirkungen:

- Eine Zeile mit einem Lagerartikel ist ein Barverkauf: Sie bucht zusätzlich das Buchungspaar für den Wareneinsatz, das unter Ausgangsrechnung gezeigt wird, und vermindert `Qty on hand` und `Qty owned`.
- Eine Zeile ohne Konto wird auf `Suspense` gebucht.
- Bei `Fixed total` wird jede Differenz zwischen dem Gesamtbetrag und den Zeilen auf `Suspense` gebucht.

### Zahlungsausgang

| | Konto |
|---|---|
| Soll | Das Konto der Zeile, mit dem Nettobetrag jeder Zeile |
| Soll | Das Konto des Steuersatzes, mit der Steuer jeder Zeile |
| Haben | Das Bank- oder Kassenkonto, mit dem Gesamtbetrag |

Eine Zeile mit einem Lagerartikel bucht im Soll auf `Inventory on hand` und erhöht `Qty on hand` und `Qty owned`.

### Umbuchung

| | Konto |
|---|---|
| Soll | Das Bankkonto, auf dem das Geld eingeht |
| Haben | Das Bankkonto, von dem gezahlt wird |

Die beiden Bankkonten werden direkt bebucht. Das Konto `Inter Account Transfers` wird nur verwendet, wenn eine Umbuchung als getrennter Zahlungsausgang und Zahlungseingang erfasst wird, die beide diesem Konto zugeordnet sind: siehe [Umbuchungen zwischen Konten](/banking/transfers/).

### Bankkontenabstimmung

Bucht nichts. Sie vergleicht einen Kontostand laut Auszug mit den bestätigten Geschäftsfällen.

## Verkauf

### Ausgangsrechnung

| | Konto |
|---|---|
| Soll | `Accounts receivable` (Kunde, diese Rechnung), mit dem Gesamtbetrag |
| Haben | Das Konto der Zeile, mit dem Nettobetrag jeder Zeile. Bei einem Lagerartikel: `Inventory - sales` oder das benutzerdefinierte Ertragskonto des Artikels |
| Haben | Das Konto des Steuersatzes, mit der Steuer |

Für jede Zeile mit einem Lagerartikel zusätzlich:

| | Konto | Betrag |
|---|---|---|
| Soll | `Inventory - cost` oder das benutzerdefinierte Aufwandskonto des Artikels | Menge × Stückkosten des Artikels am Rechnungsdatum |
| Haben | `Inventory on hand` | Derselbe Betrag |

Optionen:

| Option | Buchung |
|---|---|
| `Rounding` | Die Rundungsdifferenz auf `Rounding expense` |
| `Withholding tax` | Soll `Withholding tax receivable` (Kunde), Haben `Accounts receivable`, mit dem einbehaltenen Betrag |

Mengen: `Qty owned` sinkt. `Qty to deliver` steigt, oder `Qty on hand` sinkt, wenn `Also acts as delivery note` aktiviert ist. Wenn die Ware vor der Rechnung geliefert wurde, sinkt `Qty to invoice`, und `Qty to deliver` ändert sich nicht.

### Gutschriftsanzeige

Die Umkehrung einer Ausgangsrechnung.

| | Konto |
|---|---|
| Soll | Das Konto der Zeile, netto |
| Soll | Das Konto des Steuersatzes, Steuer |
| Haben | `Accounts receivable` (Kunde; die gewählte Rechnung oder automatisch zugeordnet) |

Bei Lagerartikeln: Soll `Inventory on hand`, Haben `Inventory - cost`, zu den Stückkosten am Datum der Gutschriftsanzeige.

### Zuschlag bei Zahlungsverzug

| | Konto |
|---|---|
| Soll | `Accounts receivable` (Kunde, die Rechnung) |
| Haben | `Late payment fees` |

### Verrechenbare Zeit

| Wann | Soll | Haben |
|---|---|---|
| Erfasst | `Billable time` (Kunde) | `Billable time - movement` |
| Abgerechnet, am Rechnungsdatum | `Billable time - movement` | `Billable time` (Kunde) |
| | (und die Rechnungszeile bucht im Haben auf `Billable time - invoiced`) | |
| Abgeschrieben, am Datum der Abschreibung | `Billable time - movement` | `Billable time` (Kunde) |

### Erhaltene Quellensteuer

| | Konto |
|---|---|
| Soll | `Withholding tax` |
| Haben | `Withholding tax receivable` (Kunde) |

## Einkauf

### Eingangsrechnung

| | Konto |
|---|---|
| Soll | Das Konto der Zeile, netto. Bei einem Lagerartikel: `Inventory on hand` |
| Soll | Das Konto des Steuersatzes, Steuer |
| Haben | `Accounts payable` (Lieferant, diese Rechnung), mit dem Gesamtbetrag |

Optionen:

| Option | Buchung |
|---|---|
| `Freight-in` | Der Frachtbetrag wird den Lagerzeilen im Verhältnis ihres Werts zugeschlagen |
| `Withholding tax` | Soll `Accounts payable`, Haben `Withholding tax payable` (Lieferant) |

Mengen: `Qty owned` steigt. `Qty to receive` steigt, oder `Qty on hand` steigt, wenn `Also acts as goods receipt` aktiviert ist. Wenn die Ware vor der Rechnung eingegangen ist, sinkt `Qty awaiting invoice`, und `Qty to receive` ändert sich nicht.

### Belastungsanzeige

Die Umkehrung einer Eingangsrechnung: Soll `Accounts payable`; Haben das Konto der Zeile oder `Inventory on hand`; Haben Steuer.

### Spesenabrechnung

| | Konto |
|---|---|
| Soll | Das Konto der Zeile, netto |
| Soll | Das Konto des Steuersatzes, Steuer |
| Haben | Hängt von `Paid by` ab: ein Mitarbeiter → `Employee clearing account`; ein Kapitalkonto → `Capital Accounts`; ein Spesenberechtigter → `Expense claims` |

## Lohn und Gehalt

### Entgeltabrechnung

| | Konto | Betrag |
|---|---|---|
| Soll | Das Aufwandskonto jedes Postens der Bezüge | Bezüge |
| Haben | Das Konto jedes Postens der Abzüge | Abzüge |
| Haben | `Employee clearing account` (Mitarbeiter) | Nettogehalt = Bezüge − Abzüge |
| Soll | Das Aufwandskonto jedes Postens der Beiträge | Beiträge |
| Haben | Das Verbindlichkeitenkonto jedes Postens der Beiträge | Beiträge |

## Anlagen

### Abschreibung Sachanlage

| | Konto |
|---|---|
| Soll | `Fixed assets - depreciation` oder das benutzerdefinierte Aufwandskonto der Anlage |
| Haben | `Fixed assets, accumulated depreciation` (Anlage) |

### Abschreibung immaterieller Vermögensgegenstand

| | Konto |
|---|---|
| Soll | `Intangible assets - amortization` |
| Haben | `Intangible assets, accumulated amortization` (Vermögensgegenstand) |

### Abgang einer Sachanlage oder eines immateriellen Vermögensgegenstands

Kein Beleg: Der Abgang ergibt sich daraus, dass Sie bei der Anlage das Kontrollkästchen für den Abgang aktivieren. Am Abgangsdatum:

| | Konto | Betrag |
|---|---|---|
| Soll | Kumulierte Abschreibung (Anlage) | Kumulierte Abschreibung |
| Soll | `Fixed assets - loss on disposal` oder das gewählte Konto | Buchwert |
| Haben | `Fixed assets, at cost` (Anlage) | Anschaffungskosten |

Verkaufserlöse, die auf die Anschaffungskosten der Anlage gebucht werden und ein Datum bis einschließlich des Abgangsdatums tragen, vermindern den Betrag, der in den Verlust aus dem Abgang eingeht. Siehe [Sachanlagen](/assets/fixed-assets/).

## Lager

### Warenlager-Abschreibung

| | Konto | Betrag |
|---|---|---|
| Soll | Das gewählte Abschreibungskonto (Standard: das Aufwandskonto für Warenlager-Abschreibungen) | Menge × Stückkosten an diesem Datum |
| Haben | `Inventory on hand` | Derselbe Betrag |

### Produktionsauftrag

| | Konto | Betrag |
|---|---|---|
| Haben | `Inventory on hand`, für jedes Material | Menge × Stückkosten |
| Haben | Jedes hinzugefügte Kostenkonto für Kosten außerhalb des Lagers | Der eingegebene Betrag |
| Soll | `Inventory on hand`, für das Fertigerzeugnis | Die Summe der obigen Beträge |

### Stückkosten

Alle oben genannten „Stückkosten“ sind der Eintrag des Artikels unter `Settings` → `Inventory Unit Costs` mit dem spätesten Datum bis einschließlich des Datums des Geschäftsfalls. Ohne Eintrag sind die Kosten null. Siehe [Bewertung des Lagerbestands](/inventory/costing/).

## Buchung

Genau die eingegebenen Soll- und Habenbeträge, dazu Steuerzeilen, wo ein Steuersatz verwendet wird. Eine nicht ausgeglichene Differenz wird auf `Suspense` gebucht.

## Anfangsbestände

Jeder Anfangsbestand wird auf sein eigenes Konto gebucht; die Gegenbuchung geht auf `Retained earnings`. Anfangsbestände liegen vor allen datierten Geschäftsfällen. Siehe [Anfangsbestände](/accountants/starting-balances/).

## Steuer

| In der Zeile | Buchung |
|---|---|
| Betrag ohne Steuer | Der Nettobetrag auf das Konto der Zeile; die Steuer wird aufgeschlagen und auf das Konto des Steuersatzes gebucht |
| Betrag inklusive Steuer | Steuer = Betrag ÷ (100 + Satz) × Satz, aus dem Betrag herausgerechnet; der Rest auf das Konto der Zeile |
| Steuersatz mit `Reverse charged` | Die Steuer wird zweimal gebucht, im Soll und im Haben, und gleicht sich zu null aus |
| Steuersatz mit `Pass-through (100%)` | Der gesamte Zeilenbetrag auf das Konto des Steuersatzes |
| Ein Steuersatz mit mehreren Sätzen | Jeder Bestandteil auf sein eigenes Konto |

## Buchungen, die Manager beim Erstellen von Berichten hinzufügt

Sie werden nicht gespeichert und gehören zu keinem Beleg. Sie werden bei jedem Aufruf eines Berichts neu berechnet.

| Buchung | Was sie bewirkt | Siehe |
|---|---|---|
| Gewinn ins Eigenkapital | Jede Buchung auf ein Ertrags- oder Aufwandskonto wird in der Bilanz auch in `Retained earnings` mitgezählt | [Jahresabschluss](/accountants/year-end/) |
| Neubewertung von Fremdwährungen | Bewertet jeden Fremdwährungssaldo neu zum letzten Kurs bis einschließlich des Berichtsdatums; die Differenz geht auf `Foreign exchange gains (losses)` | [Währungsgewinne und -verluste](/currencies/gains-and-losses/) |
| Neubewertung von Investments | Bewertet jedes Investment neu mit Menge × letztem Marktpreis; die Differenz geht auf `Investment gains (losses)` | [Investments](/assets/investments/) |
| Negativer Lagerbestand | Verschiebt den Wert von Artikeln, deren Menge im Besitz null oder negativ ist, von `Inventory on hand` nach `Negative inventory clearing` | [Probleme mit dem Lager](/inventory/troubleshooting/) |
| Automatische Rechnungszuordnung | Verrechnet Zahlungseingänge, Zahlungsausgänge und Gutschriften, die keine Rechnung nennen, mit Rechnungen in der Reihenfolge ihrer Fälligkeit | [Zahlungen erhalten](/sales/getting-paid/) |
| Einnahmen-Überschuss-Rechnung | Wenn ein Bericht `Cash basis` verwendet: entfernt den unbezahlten Anteil der Erträge, der Aufwendungen und der Steuer jeder Rechnung | [Gewinn ist nicht Geld](/concepts/profit-vs-cash/) |
| Abteilungsübergreifendes Darlehen | Gleicht jede Abteilung aus, wenn ein Geschäftsfall mehrere Abteilungen berührt | [Abteilungen und Projekte](/accountants/divisions-and-projects/) |
