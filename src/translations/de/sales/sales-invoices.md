---
title: "Ausgangsrechnungen"
description: "Eine Rechnung erstellen, jede Option des Formulars verstehen und den Status von Rechnungen lesen."
sourceHash: "dc61139d94e2"
---
Eine Ausgangsrechnung teilt einem Kunden mit, was er Ihnen schuldet und bis wann. In Ihren Büchern bewirkt sie zum Ausstellungsdatum zweierlei: Sie erfasst den Ertrag, und sie hält fest, dass der Kunde Ihnen etwas schuldet.

::: note Sofort bezahlt? Sie brauchen keine Rechnung
Eine Rechnung ist für einen Kunden gedacht, der später bezahlt. Bezahlt der Kunde schon beim Verkauf, erfassen Sie stattdessen einen Zahlungseingang und wählen in dessen Position Ihr Verkaufskonto oder den Artikel: siehe [Ein Barverkauf](/banking/receipts-and-payments/#a-cash-sale). Die Ausnahme ist ein Verkauf mit Quellensteuer: Er muss eine Rechnung sein, auch wenn er sofort bezahlt wird.
:::

Schalten Sie `Customers` und `Sales Invoices` über `Customize` ein.

## Eine Rechnung erstellen

Öffnen Sie `Sales Invoices` und klicken Sie auf `New Sales Invoice`.

### Der Kopf des Formulars

| Feld | Was Sie eintragen |
|---|---|
| `Issue date` | Das Datum der Rechnung. Der Ertrag zählt ab diesem Datum |
| `Due date` | `Immediate`, `Net` mit einer Zahl von Tagen nach dem Ausstellungsdatum oder `By` mit einem festen Datum |
| `Reference` | Die Rechnungsnummer. Haken Sie `Automatic reference` an, und Manager verwendet die nächste Nummer nach der höchsten bereits vergebenen. Von vorhandenen Belegnummern werden nur die Ziffern gelesen. Vermeiden Sie bei automatischer Nummerierung deshalb Präfixe wie INV-: siehe [Listen und Massenwerkzeuge](/customize/lists-and-bulk-tools/#reference-numbers) |
| `Customer` | Wem Sie die Rechnung stellen. Seine Zahlungsbedingungen und seine Rechnungsadresse werden eingetragen |
| `Sales Quote`, `Sales Order` | Optionale Verknüpfungen mit dem Angebot oder der Auftragsbestätigung, aus denen diese Rechnung hervorgegangen ist. Werden angezeigt, nachdem Sie einen Kunden gewählt haben |
| `Billing address` | Vom Kunden übernommen. Sie können sie für diese Rechnung ändern |
| `Exchange rate` | Nur bei Kunden mit Fremdwährung |
| `Description` | Optionale Überschrift für die gesamte Rechnung |

### Die Positionen

| Spalte | Was Sie eintragen |
|---|---|
| `Item` | Ein Lagerartikel, eine Ware ohne Lagerbestand oder ein Warenpaket. Die Auswahl trägt Beschreibung, Preis, Konto und Steuersatz ein |
| `Account` | Das Ertragskonto der Position. Ist ausgefüllt, wenn Sie einen Artikel gewählt haben |
| `Description` | Was Sie berechnen |
| `Qty` | Menge |
| `Unit price` | Preis für ein Stück |
| `Discount` | Wird angezeigt, wenn Sie die Rabattspalte einschalten. Ein Prozentsatz oder ein Betrag |
| `Tax Code` | Wird angezeigt, sobald Sie Steuersätze angelegt haben |
| `Project`, `Division` | Werden angezeigt, wenn Sie sie verwenden |

Summe der Position = `Qty` × `Unit price` − `Discount`. Für weitere Positionen klicken Sie auf `Add line`.

Ein Rabatt, der in der Spalte `Discount` eingetragen wird, wird nicht auf ein eigenes Konto gebucht. Er verkleinert die Position, sodass weniger Ertrag erfasst wird, genau so, als hätten Sie einen niedrigeren Preis eingetippt. Wenn Sie gewährte Rabatte als eigene Zahl in Ihren Konten sehen möchten, fügen Sie stattdessen eine gesonderte Position hinzu: Wählen Sie ein Konto wie „Gewährte Rabatte“, beschreiben Sie den Rabatt und tragen Sie ihn unter `Unit price` als negativen Wert ein.

Sie brauchen keine Artikel. In einem einfachen Betrieb tippen Sie eine Beschreibung ein, wählen Ihr Verkaufskonto und tragen einen Preis ein. Artikel ersparen Tipparbeit, wenn Sie immer wieder dasselbe verkaufen: siehe [Waren ohne Lagerbestand](#non-inventory-items) weiter unten.

### Die Optionen

Unter den Positionen steht eine Liste von Kontrollkästchen. Jedes schaltet für diese Rechnung eine Funktion ein.

| Option | Wozu sie dient |
|---|---|
| `Column` → `Line number`, `Description`, `Discount` | Zeigt diese Spalten an |
| `Amounts are tax inclusive` | Die eingetippten Preise enthalten die Steuer bereits. Ohne Häkchen wird die Steuer aufgeschlagen |
| `Rounding` | Rundet den Gesamtbetrag der Rechnung. Die Differenz geht auf `Rounding expense` |
| `Withholding tax` | Für Kunden, die bei der Zahlung an Sie Steuer einbehalten müssen. Siehe [Quellensteuer](/tax/withholding-tax/) |
| `Early payment discount` | Bietet einen Nachlass bei Zahlung innerhalb einer bestimmten Zahl von Tagen |
| `Late payment fees` | Berechnet bei verspäteter Zahlung einen monatlichen Prozentsatz. Siehe [Zuschläge bei Zahlungsverzug und Skonto](/sales/late-fees-and-discounts/) |
| `Total amount in base currency` | Druckt bei Rechnungen in Fremdwährung den Gesamtbetrag zusätzlich in Ihrer eigenen Währung |
| `Custom title` | Ersetzt das Wort „Rechnung“ im Kopf, zum Beispiel durch „Steuerrechnung“ |
| `Custom theme` | Verwendet ein anderes Layout. Siehe [Vorlagen und Fußzeilen](/customize/themes-and-footers/) |
| `Hide` → `Due date`, `Balance due` | Lässt diese Angaben auf der gedruckten Rechnung weg |
| `Show item images`, `Show tax amount column` | Fügt sie der gedruckten Rechnung hinzu |
| `Also acts as delivery note` | Für Rechnungen mit Lagerartikeln: Die Ware verlässt Ihr Lager mit dieser Rechnung. Siehe [Die Mengen, die Manager führt](/inventory/quantities/) |
| `Footers` | Text am Seitenende, etwa die Bankverbindung |
| `Closed invoice` | Bei bestehenden Rechnungen. Blendet die Rechnung in Listen aus, in denen Sie eine Rechnung auswählen |

Klicken Sie auf `Create`. Sie sehen die fertige Rechnung.

::: tip Einmal festlegen
Wenn Sie auf jeder Rechnung dieselben Optionen anhaken, legen Sie sie als Vorgaben fest. Klicken Sie in der Liste `Sales Invoices` auf `Form Defaults`, füllen Sie das Formular so aus, wie eine neue Rechnung beginnen soll, und klicken Sie auf `Update`. Üblich sind automatische Nummerierung, Zahlungsbedingungen und Fußzeilen. Siehe [Listen und Massenwerkzeuge](/customize/lists-and-bulk-tools/).
:::

## Von einem vorhandenen Beleg ausgehen

Sie müssen eine Rechnung nur selten von Grund auf neu eingeben.

| Ausgangspunkt | So geht es |
|---|---|
| Eine frühere Rechnung über dasselbe | Öffnen Sie sie und klicken Sie auf `Clone` |
| Ein Angebot, eine Auftragsbestätigung oder ein Lieferschein | Öffnen Sie den Beleg, dann `Copy to` → `New Sales Invoice`. Siehe [Angebote und Aufträge](/sales/quotes-and-orders/) |
| Eine Eingangsrechnung über Ware, die Sie weiterverkaufen | Öffnen Sie sie, dann `Copy to` → `New Sales Invoice`. Die Positionen werden mit Ihren Verkaufspreisen übernommen. Wählen Sie den Kunden |
| Verrechenbare Zeit und Auslagen | Über die Spalte `Uninvoiced` auf der Registerkarte `Customers`. Siehe [Verrechenbare Zeit und Auslagen](/sales/billable-time/) |

::: tip Einen alten Preis auf den neuesten Stand bringen
Eine Rechnung, die als Kopie einer früheren Rechnung oder aus einem anderen Beleg entstanden ist, trägt die Preise des Belegs, aus dem sie stammt. Wenn Sie den Preis eines Artikels seither geändert haben, leeren Sie in der Position das Feld `Item` und wählen Sie denselben Artikel erneut. Manager trägt den aktuellen Preis des Artikels ein, dazu seine übliche Beschreibung, Menge und seinen Steuersatz. Prüfen Sie diese also anschließend. Das funktioniert in jedem Formular, das Artikel enthält.
:::

## Verschicken

In der Ansicht der Rechnung:

- `Print` druckt sie.
- `PDF` lädt sie herunter.
- `Email` verschickt sie als PDF-Anhang, sobald [E-Mail](/customize/email/) eingerichtet ist.

## Was die Rechnung in Ihren Konten bewirkt

Eine Rechnung über 1,000 zuzüglich 10 % Steuer:

| Konto | Soll | Haben |
|---|--:|--:|
| Forderungen (der Kunde) | 1,100.00 | |
| Verkäufe | | 1,000.00 |
| Verbindlichkeiten gegenüber Finanzbehörden | | 100.00 |

Enthalten die Positionen Lagerartikel, wandern die Anschaffungskosten dieser Ware am selben Datum von `Inventory on hand` auf `Inventory - cost`. Siehe [Bewertung des Lagerbestands](/inventory/costing/).

## Status

Die Spalte `Status` zeigt Ihnen, wie es um jede Rechnung steht.

| Status | Bedeutung |
|---|---|
| `Coming due` | Unbezahlt, und das Fälligkeitsdatum ist noch nicht verstrichen |
| `Overdue` | Unbezahlt, und das Fälligkeitsdatum ist verstrichen |
| `Paid in full` | Nichts mehr zu zahlen |
| `Overpaid` | Auf die Rechnung ist mehr eingegangen als ihr Gesamtbetrag |

`Balance due` zeigt, was noch unbezahlt ist. Ein Klick darauf zeigt die Zahlungen und Gutschriften, die mit der Rechnung verrechnet wurden. `Days to Due Date` und `Days overdue` helfen Ihnen, nach Dringlichkeit zu sortieren.

Wie Sie Zahlungen erfassen, lesen Sie unter [Zahlungen erhalten](/sales/getting-paid/).

## Eine Rechnung ändern oder stornieren

- **Ein Fehler, bevor der Kunde etwas mit der Rechnung unternommen hat:** Öffnen Sie die Rechnung mit `Edit` und berichtigen Sie sie.
- **Der Kunde hat sie bereits:** Lassen Sie die Rechnung unverändert und stellen Sie eine [Gutschriftsanzeige](/sales/credit-notes/) aus, damit Ihre Unterlagen und die des Kunden dieselben Belege zeigen.
- **Versehentlich erstellt:** `Edit`, dann `Delete`. Eine Rechnung, auf die eine Zahlung verbucht ist, lässt sich erst löschen, wenn die Zahlung geändert wurde.

Liegt das Datum der Rechnung in einem gesperrten Zeitraum, lesen Sie [Abschlussdatum](/accountants/lock-date/).

## Waren ohne Lagerbestand

Wenn Sie immer wieder dieselben Dienstleistungen berechnen, legen Sie sie einmal unter `Settings` → `Non-inventory Items` an. Jede hat einen Namen, eine Standardbeschreibung, einen Verkaufspreis, ein Ertragskonto und einen Steuersatz. Wenn Sie den Artikel in einer Position wählen, wird all das eingetragen.

Eine Ware ohne Lagerbestand hat keine Lagermenge und keine Anschaffungskosten. Für Ware, die Sie auf Lager halten, verwenden Sie [Lagerartikel](/inventory/basics/).

## Rechnungen, die sich wiederholen

Für einen Kunden, dem Sie jeden Monat denselben Betrag berechnen, richten Sie unter `Settings` → `Recurring Transactions` eine wiederkehrende Ausgangsrechnung ein, oder öffnen Sie eine vorhandene Rechnung und verwenden Sie `Copy to` → `New Recurring Sales Invoice`. Siehe [Wiederkehrende Geschäftsfälle](/customize/recurring-transactions/).

## Nützliche Berichte

| Bericht | Zeigt |
|---|---|
| `Aged Receivables` | Unbezahlte Rechnungen nach Alter |
| `Sales Invoice Totals by Customer` | An wen Sie in einem Zeitraum am meisten verkauft haben |
| `Sales Invoice Totals by Item` | Wovon Sie am meisten verkauft haben |
| `Sales Invoice Totals by Custom Field` | Verkäufe, gruppiert nach einem eigenen Feld, etwa dem Verkäufer |

Die drei Umsatzberichte zählen nur Ausgangsrechnungen. Ein Verkauf, der als Zahlungseingang ohne Rechnung erfasst wurde, ist darin nicht enthalten. Ihre Summen können deshalb niedriger sein als Ihre Verkaufskonten.

`Sales Invoice Totals by Custom Field` kann nach einem benutzerdefinierten Feld auf der Rechnung, in der Rechnungsposition, beim Kunden, beim Lagerartikel oder bei der Ware ohne Lagerbestand gruppieren. Das deckt die meisten Fragen ab: Verkäufe nach Verkäufer (ein Feld auf der Rechnung), nach Land (ein Feld beim Kunden), nach Marke (ein Feld beim Artikel). Verkäufe, bei denen das Feld leer ist, werden im Bericht weggelassen. Siehe [Benutzerdefinierte Felder](/customize/custom-fields/).
