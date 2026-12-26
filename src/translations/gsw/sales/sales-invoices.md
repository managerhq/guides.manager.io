---
title: "Debitorenrechnungen"
description: "Erstellen Sie eine Rechnung, verstehen Sie jede Option des Formulars und lesen Sie den Status der Rechnungen."
sourceHash: "dc61139d94e2"
---
Eine Debitorenrechnung sagt einem Kunden, was er Ihnen schuldet und bis wann. In Ihrer Buchhaltung bewirkt sie am Ausstellungsdatum zweierlei: Sie erfasst den Ertrag, und sie hält fest, dass der Kunde Ihnen etwas schuldet.

::: note Sofort bezahlt? Sie brauchen keine Rechnung
Eine Rechnung ist für einen Kunden gedacht, der später bezahlt. Bezahlt der Kunde schon beim Verkauf, erfassen Sie stattdessen eine Quittung und wählen auf deren Zeile Ihr Verkaufskonto oder den Artikel: siehe [Ein Barverkauf](/banking/receipts-and-payments/#a-cash-sale). Die Ausnahme ist ein Verkauf mit Quellensteuer: Er muss eine Rechnung sein, auch wenn er sofort bezahlt wird.
:::

Schalten Sie die Reiter `Customers` und `Sales Invoices` über die Schaltfläche `Customize` ein.

## Eine Rechnung erstellen

Öffnen Sie den Reiter `Sales Invoices` und klicken Sie auf `New Sales Invoice`.

### Der Kopf des Formulars

| Feld | Was Sie eintragen |
|---|---|
| `Issue date` | Das Datum der Rechnung. Der Ertrag zählt ab diesem Datum |
| `Due date` | `Immediate`, `Net` mit einer Anzahl Tage nach dem Ausstellungsdatum oder `By` mit einem festen Datum |
| `Reference` | Die Rechnungsnummer. Kreuzen Sie `Automatic reference` an, und Manager verwendet die nächste Nummer nach der höchsten bereits verwendeten. Von bestehenden Referenzen werden nur die Ziffern gelesen. Vermeiden Sie bei automatischer Nummerierung darum Präfixe wie INV-: siehe [Listen und Stapelwerkzeuge](/customize/lists-and-bulk-tools/#reference-numbers) |
| `Customer` | Wem Sie die Rechnung stellen. Seine Zahlungsbedingungen und seine Rechnungsadresse werden eingesetzt |
| `Sales Quote`, `Sales Order` | Freiwillige Verknüpfungen mit der Offerte oder dem Auftrag, aus dem diese Rechnung entstanden ist. Erscheinen, nachdem Sie einen Kunden gewählt haben |
| `Billing address` | Vom Kunden. Sie können sie für diese Rechnung ändern |
| `Exchange rate` | Nur für Kunden in einer Fremdwährung |
| `Description` | Freiwillige Überschrift für die ganze Rechnung |

### Die Zeilen

| Spalte | Was Sie eintragen |
|---|---|
| `Item` | Ein Inventarartikel, ein nicht inventarisierter Artikel oder ein Inventar-Set. Wenn Sie einen wählen, werden Beschreibung, Preis, Konto und Steuerkennzeichen eingesetzt |
| `Account` | Das Ertragskonto für die Zeile. Wird eingesetzt, wenn Sie einen Artikel gewählt haben |
| `Description` | Was Sie verrechnen |
| `Qty` | Menge |
| `Unit price` | Preis für ein Stück |
| `Discount` | Erscheint, wenn Sie die Rabattspalte einschalten. Ein Prozentsatz oder ein Betrag |
| `Tax Code` | Erscheint, sobald Sie Steuerkennzeichen haben |
| `Project`, `Division` | Erscheinen, wenn Sie sie verwenden |

Zeilentotal = `Qty` × `Unit price` − `Discount`. Klicken Sie für weitere Zeilen auf `Add line`.

Ein Rabatt, der in der Spalte `Discount` eingetragen ist, wird nicht auf ein eigenes Konto gebucht. Er macht die Zeile kleiner, es wird also weniger Ertrag erfasst, genau so, als hätten Sie einen tieferen Preis eingetippt. Wenn Sie gewährte Rabatte als eigene Zahl in Ihrer Buchhaltung sehen wollen, fügen Sie stattdessen eine separate Zeile hinzu: Wählen Sie ein Konto wie «Gewährte Rabatte», beschreiben Sie den Rabatt und tragen Sie ihn im Feld `Unit price` als negativen Betrag ein.

Sie brauchen keine Artikel. In einem einfachen Unternehmen tippen Sie eine Beschreibung ein, wählen Ihr Verkaufskonto und tragen einen Preis ein. Artikel sparen Tipparbeit, wenn Sie immer wieder dasselbe verkaufen: siehe [Nicht inventarisierte Artikel](#non-inventory-items) weiter unten.

### Die Optionen

Unter den Zeilen steht eine Liste von Kontrollkästchen. Jedes schaltet für diese Rechnung eine Funktion ein.

| Option | Was sie bewirkt |
|---|---|
| `Column` → `Line number`, `Description`, `Discount` | Zeigt diese Spalten an |
| `Amounts are tax inclusive` | Die eingetippten Preise enthalten die Steuer bereits. Ohne Kreuz wird die Steuer dazugerechnet |
| `Rounding` | Rundet das Rechnungstotal. Die Differenz geht auf das Konto `Rounding expense` |
| `Withholding tax` | Für Kunden, die bei der Zahlung an Sie Steuer abziehen müssen. Siehe [Quellensteuer](/tax/withholding-tax/) |
| `Early payment discount` | Bietet einen Abzug bei Zahlung innert einer Anzahl Tage an |
| `Late payment fees` | Belastet bei verspäteter Zahlung einen monatlichen Prozentsatz. Siehe [Mahngebühren und Skonto](/sales/late-fees-and-discounts/) |
| `Total amount in base currency` | Druckt bei Rechnungen in Fremdwährung das Total zusätzlich in Ihrer eigenen Währung |
| `Custom title` | Ersetzt das Wort «Rechnung» im Kopf, zum Beispiel durch «Steuerrechnung» |
| `Custom theme` | Verwendet ein anderes Layout. Siehe [Gestaltungen und Fusszeilen](/customize/themes-and-footers/) |
| `Hide` → `Due date`, `Balance due` | Lässt diese Angaben auf der gedruckten Rechnung weg |
| `Show item images`, `Show tax amount column` | Fügt sie der gedruckten Rechnung hinzu |
| `Also acts as delivery note` | Für Rechnungen mit Inventarartikeln: Die Ware verlässt mit dieser Rechnung Ihr Lager. Siehe [Die Mengen, die Manager nachführt](/inventory/quantities/) |
| `Footers` | Text am Fuss der Rechnung, etwa die Bankverbindung |
| `Closed invoice` | Auf bestehenden Rechnungen. Blendet die Rechnung in Listen aus, in denen Sie eine Rechnung auswählen |

Klicken Sie auf `Create`. Sie sehen die fertige Rechnung.

::: tip Einmal einstellen
Wenn Sie auf jeder Rechnung dieselben Optionen ankreuzen, legen Sie sie als Vorgaben fest. Klicken Sie in der Liste `Sales Invoices` auf `Form Defaults`, füllen Sie das Formular so aus, wie eine neue Rechnung beginnen soll, und klicken Sie auf `Update`. Üblich sind automatische Nummerierung, Zahlungsbedingungen und Fusszeilen. Siehe [Listen und Stapelwerkzeuge](/customize/lists-and-bulk-tools/).
:::

## Von einem bestehenden Dokument ausgehen

Sie müssen eine Rechnung selten von Grund auf eintippen.

| Ausgangspunkt | Wie |
|---|---|
| Eine frühere Rechnung über dasselbe | Öffnen und auf `Clone` klicken |
| Eine Offerte, ein Auftrag oder ein Lieferschein | Öffnen, `Copy to` → `New Sales Invoice`. Siehe [Offerten und Aufträge](/sales/quotes-and-orders/) |
| Eine Kreditorenrechnung für Ware, die Sie weiterverkaufen | Öffnen, `Copy to` → `New Sales Invoice`. Die Zeilen werden zu Ihren Verkaufspreisen übernommen. Wählen Sie den Kunden |
| Verrechenbare Zeit und verrechenbarer Aufwand | Über die Spalte `Uninvoiced` im Reiter `Customers`. Siehe [Verrechenbare Zeit und Aufwand](/sales/billable-time/) |

::: tip Einen alten Preis auf den neusten Stand bringen
Eine duplizierte oder kopierte Rechnung übernimmt die Preise des Dokuments, aus dem sie stammt. Haben Sie den Preis eines Artikels seither geändert, leeren Sie in der Zeile das Feld `Item` und wählen Sie denselben Artikel nochmals. Manager setzt den aktuellen Preis des Artikels ein, zusammen mit seiner üblichen Beschreibung, seiner Menge und seinem Steuerkennzeichen. Prüfen Sie diese danach. Das funktioniert in jedem Formular, das Artikel hat.
:::

## Die Rechnung verschicken

In der Ansicht der Rechnung:

- `Print` druckt sie.
- `PDF` lädt sie herunter.
- `Email` verschickt sie als PDF-Anhang, sobald der [E-Mail-Versand](/customize/email/) eingerichtet ist.

## Was die Rechnung in Ihrer Buchhaltung bewirkt

Eine Rechnung über 1,000 plus 10% Steuer:

| Konto | Soll | Haben |
|---|--:|--:|
| Debitoren (der Kunde) | 1,100.00 | |
| Verkäufe | | 1,000.00 |
| Steuerschuld | | 100.00 |

Enthalten die Zeilen Inventarartikel, gehen die Kosten dieser Ware am selben Datum vom Konto `Inventory on hand` auf das Konto `Inventory - cost`. Siehe [Bewertung des Lagerbestands](/inventory/costing/).

## Status

Die Spalte `Status` zeigt, wo jede Rechnung steht.

| Status | Bedeutung |
|---|---|
| `Coming due` | Unbezahlt, und das Fälligkeitsdatum ist noch nicht vorbei |
| `Overdue` | Unbezahlt, und das Fälligkeitsdatum ist vorbei |
| `Paid in full` | Es ist nichts mehr zu zahlen |
| `Overpaid` | Auf die Rechnung ist mehr eingegangen als ihr Total |

Die Spalte `Balance due` zeigt, was noch unbezahlt ist. Ein Klick darauf zeigt die Zahlungen und Gutschriften, die mit der Rechnung verrechnet wurden. Mit `Days to Due Date` und `Days overdue` können Sie nach Dringlichkeit sortieren.

Wie Sie Zahlungen erfassen, steht unter [Zahlungen von Kunden erfassen](/sales/getting-paid/).

## Eine Rechnung ändern oder stornieren

- **Ein Fehler, bevor der Kunde etwas damit gemacht hat:** Öffnen Sie die Rechnung mit `Edit` und korrigieren Sie sie.
- **Der Kunde hat sie bereits:** Lassen Sie die Rechnung stehen und stellen Sie eine [Gutschrift](/sales/credit-notes/) aus, damit Ihre und seine Unterlagen dieselben Dokumente zeigen.
- **Irrtümlich erstellt:** `Edit`, dann `Delete`. Eine Rechnung, auf die eine Zahlung erfasst ist, lässt sich erst löschen, wenn die Zahlung geändert wurde.

Liegt das Datum der Rechnung in einer gesperrten Periode, siehe [Sperrdatum](/accountants/lock-date/).

## Nicht inventarisierte Artikel

Wenn Sie immer wieder dieselben Dienstleistungen verrechnen, legen Sie sie einmal unter `Settings` → `Non-inventory Items` an. Jeder Artikel hat einen Namen, eine Standardbeschreibung, einen Verkaufspreis, ein Ertragskonto und ein Steuerkennzeichen. Wenn Sie den Artikel in einer Zeile wählen, wird alles davon eingesetzt.

Ein nicht inventarisierter Artikel hat weder Lagermenge noch Kosten. Für Ware, die Sie an Lager halten, verwenden Sie [Inventarartikel](/inventory/basics/).

## Rechnungen, die sich wiederholen

Für einen Kunden, dem Sie jeden Monat denselben Betrag verrechnen, richten Sie unter `Settings` → `Recurring Transactions` eine wiederkehrende Debitorenrechnung ein, oder öffnen Sie eine bestehende Rechnung und verwenden Sie `Copy to` → `New Recurring Sales Invoice`. Siehe [Wiederkehrende Transaktionen](/customize/recurring-transactions/).

## Nützliche Berichte

| Bericht | Zeigt |
|---|---|
| `Aged Receivables` | Unbezahlte Rechnungen nach Alter |
| `Sales Invoice Totals by Customer` | Wem Sie in einem Zeitraum am meisten verkauft haben |
| `Sales Invoice Totals by Item` | Wovon Sie am meisten verkauft haben |
| `Sales Invoice Totals by Custom Field` | Verkäufe gruppiert nach einem eigenen Feld, etwa dem Verkäufer |

Die drei Summenberichte zählen nur Debitorenrechnungen. Ein Verkauf, der als Quittung ohne Rechnung erfasst wurde, ist darin nicht enthalten. Ihre Summen können darum tiefer sein als Ihre Verkaufskonten.

Der Bericht `Sales Invoice Totals by Custom Field` kann nach einem benutzerdefinierten Feld auf der Rechnung, in der Rechnungszeile, beim Kunden, beim Inventarartikel oder beim nicht inventarisierten Artikel gruppieren. Das deckt die meisten Fragen ab: Verkäufe nach Verkäufer (ein Feld auf der Rechnung), nach Land (ein Feld beim Kunden), nach Marke (ein Feld beim Artikel). Verkäufe, bei denen das Feld leer ist, fehlen im Bericht. Siehe [Benutzerdefinierte Felder](/customize/custom-fields/).
