---
title: "Eingangsrechnungen"
description: "Erfassen Sie die Rechnungen Ihrer Lieferanten, damit der Aufwand zum richtigen Datum gebucht wird und Sie wissen, was Sie schulden."
sourceHash: "508da6b0f6c5"
---
Eine Eingangsrechnung ist eine Rechnung eines Lieferanten, die Sie später bezahlen. Sie erstellen sie nicht selbst, das tut der Lieferant. Sie erfassen sie in Manager, damit Ihre Bücher den Aufwand und die Schuld ausweisen.

::: note Sofort bezahlt? Sie brauchen keine Eingangsrechnung
Wenn Sie schon beim Kauf bezahlen, gibt es keine Schuld zu erfassen. Erfassen Sie stattdessen einen Zahlungsausgang und wählen Sie in dessen Position das Aufwandskonto oder den Artikel: siehe [Das Konto wählen](/banking/receipts-and-payments/#choosing-the-account). Die Ausnahme ist ein Einkauf mit Quellensteuer: Er muss eine Rechnung sein, auch wenn er sofort bezahlt wird.
:::

Schalten Sie `Suppliers` und `Purchase Invoices` über `Customize` ein.

## Eine Eingangsrechnung erfassen

Öffnen Sie `Purchase Invoices` und klicken Sie auf `New Purchase Invoice`.

| Feld | Was Sie eintragen |
|---|---|
| `Issue date` | Das Datum, das auf der Rechnung des Lieferanten steht |
| `Due date` | `Immediate`, `Net` mit einer Anzahl von Tagen oder `By` mit einem Datum |
| `Reference` | Die Rechnungsnummer des Lieferanten |
| `Supplier` | Von wem die Rechnung stammt |
| `Purchase Quote`, `Purchase Order` | Optionale Verknüpfungen |
| `Description` | Optional |

Die Zeilen:

| Spalte | Was Sie eintragen |
|---|---|
| `Item` | Ein Lagerartikel oder eine Ware ohne Lagerbestand, falls Sie damit arbeiten. Waren ohne Lagerbestand eignen sich auch für Einkäufe: Hinterlegen Sie für etwas, das Sie regelmäßig kaufen, unter `Settings` → `Non-inventory Items` ein Einkaufskonto und einen Preis. Die Auswahl füllt dann die Zeile aus |
| `Account` | Worum es sich bei dem Einkauf handelt: ein Aufwandskonto oder ein Vermögenskonto wie `Fixed assets, at cost` |
| `Description` | Optionale Einzelheiten |
| `Qty`, `Unit price` | Menge und Preis je Stück |
| `Discount` | Falls die Rabattspalte eingeschaltet ist |
| `Tax Code` | Die Steuer auf der Zeile, sofern Sie sie zurückfordern können |
| `Project`, `Division` | Falls Sie damit arbeiten |

Optionen unter den Zeilen:

| Option | Wozu sie dient |
|---|---|
| `Amounts are tax inclusive` | Die eingegebenen Preise enthalten die Steuer |
| `Freight-in` | Schlägt Versand- und ähnliche Kosten auf die Anschaffungskosten der Lagerartikel der Rechnung auf. Siehe [Bewertung des Lagerbestands](/inventory/costing/). Wenn der Versand von jemand anderem als dem Lieferanten der Ware berechnet wird, siehe [Fracht, die jemand anderes berechnet](/inventory/costing/#freight-billed-by-someone-else) |
| `Withholding tax` | Falls Sie bei Zahlungen an diesen Lieferanten Steuer einbehalten müssen |
| `Also acts as goods receipt` | Für Lagerartikel: Die Ware ist zusammen mit dieser Rechnung eingetroffen. Siehe [Die Mengen, die Manager verfolgt](/inventory/quantities/) |
| `Closed invoice` | Blendet die Rechnung in Listen aus, in denen Sie eine Rechnung auswählen |

Klicken Sie auf `Create`.

::: warning Nummern des Lieferanten oder eigene, nicht beides
Im Feld `Reference` kann die Rechnungsnummer des Lieferanten stehen. Oder Sie setzen das Häkchen bei `Automatic reference` und lassen Manager die Rechnungen nummerieren. Die automatische Nummerierung nimmt die höchste bereits verwendete Nummer und zählt eins dazu. Eine einzige Lieferantenrechnungsnummer wie 884213 macht also 884214 zur nächsten automatischen Nummer. Entscheiden Sie sich für eine Methode und bleiben Sie dabei.
:::

Gleicht eine Rechnung einer früher erfassten, öffnen Sie die frühere Rechnung und klicken Sie auf `Clone`. Wenn Sie eine Bestellung ausgelöst haben, öffnen Sie diese und wählen Sie `Copy to` → `New Purchase Invoice`. Siehe [Anfragen, Bestellungen und Wareneingänge](/purchases/purchase-orders/).

::: tip Das Original anhängen
Hängen Sie nach dem Speichern in der Ansicht des Belegs einen Scan oder ein Foto der Lieferantenrechnung an. So finden Sie sie jederzeit wieder, und Ihr Steuerberater kann sie einsehen, ohne nachzufragen.
:::

## Was dabei auf Ihren Konten geschieht

Eine Rechnung über Reparaturen von 500 zuzüglich 10 % Steuer:

| Konto | Soll | Haben |
|---|--:|--:|
| Reparaturen und Instandhaltung | 500.00 | |
| Verbindlichkeiten gegenüber Finanzbehörden | 50.00 | |
| Verbindlichkeiten (der Lieferant) | | 550.00 |

Die Steuer, die Sie bezahlt haben, verringert Ihre Schuld gegenüber der Finanzbehörde. Deshalb wird sie im Soll von `Tax payable` gebucht.

Enthält eine Zeile einen Lagerartikel, geht der Betrag nicht in den Aufwand, sondern auf `Inventory on hand`. Zu Aufwand wird er, wenn die Ware verkauft wird.

## Welches Konto Sie wählen

| Die Rechnung betrifft | Konto |
|---|---|
| Laufende Kosten: Miete, Strom, Telefon, Reparaturen | Das Aufwandskonto |
| Handelsware, die Sie als Lagerbestand führen | Wählen Sie in der Zeile den Lagerartikel |
| Geräte, Fahrzeuge, Möbel | `Fixed assets, at cost`, dann die Sachanlage. Legen Sie die Sachanlage zuerst im Tab `Fixed Assets` an |
| Etwas, das Sie einem Kunden weiterberechnen | `Billable expenses`, dann den Kunden. Siehe [Verrechenbare Zeit und Auslagen](/sales/billable-time/) |
| Kosten für künftige Monate, etwa eine Jahresversicherung | Ein Vermögenskonto „Aktive Rechnungsabgrenzung“, das Sie Monat für Monat mit einer [Buchung](/accountants/journal-entries/) auflösen |

## Status

Dieselben wie bei Ausgangsrechnungen, nur aus Ihrer Sicht:

| Status | Bedeutung |
|---|---|
| `Coming due` | Unbezahlt, noch nicht fällig |
| `Overdue` | Unbezahlt, Fälligkeitsdatum überschritten |
| `Paid in full` | Nichts mehr zu zahlen |
| `Overpaid` | Sie haben mehr bezahlt als den Rechnungsbetrag |

Das Bezahlen wird unter [Lieferanten bezahlen](/purchases/paying-suppliers/) beschrieben.

### Eine Rechnung, die als überzahlt angezeigt wird

`Overpaid` bedeutet bei einer Rechnung, dass ihr mehr zugeordnet wurde, als ihr Gesamtbetrag ausmacht. Klicken Sie bei der Rechnung auf `Balance due`, um alle Geschäftsfälle zu sehen, die ihr zugeordnet sind. Die Ursache ist meist eine der folgenden:

| Ursache | Abhilfe |
|---|---|
| Der Zahlungsausgang wurde mit dem falschen Betrag erfasst | Bearbeiten Sie den Zahlungsausgang |
| Der Zahlungsausgang wurde der falschen Rechnung zugeordnet | Bearbeiten Sie den Zahlungsausgang und wählen Sie die richtige Rechnung |
| Sie haben tatsächlich zu viel bezahlt | Bearbeiten Sie den Zahlungsausgang und teilen Sie ihn in zwei Zeilen auf: eine über den Rechnungsbetrag mit der ausgewählten Rechnung, eine über den Mehrbetrag, bei der `Invoice` auf `Automatic` bleibt. Der Mehrbetrag wird auf die anderen unbezahlten Rechnungen des Lieferanten verteilt, die mit dem ältesten Fälligkeitsdatum zuerst, oder bleibt als Guthaben für die nächste Rechnung stehen |
| Nach der Bezahlung der Rechnung ist eine Belastungsanzeige hinzugekommen | Lassen Sie sich den Betrag erstatten und erfassen Sie den Zahlungseingang mit Bezug auf die Rechnung. Oder bearbeiten Sie die Belastungsanzeige und leeren Sie das Feld `Purchase Invoice`, damit das Guthaben für die nächste Rechnung stehen bleibt |

Teilen Sie dem Lieferanten mit, was Sie wünschen: eine Erstattung oder ein Guthaben, das auf Ihrem Konto stehen bleibt.

## Wenn Ihr Gesamtbetrag um einen Cent von dem des Lieferanten abweicht

Manager berechnet Rabatt und Steuer Zeile für Zeile und rundet jede Zeile. Manche Lieferanten addieren zuerst die Zeilen und wenden Rabatt oder Steuer dann einmal auf die Summe an. Die beiden Verfahren können um einen oder zwei Cent voneinander abweichen.

::: example
Zwei Zeilen über 11.55 und 24.59 mit 3 % Rabatt.

- Zeile für Zeile: 11.20 + 23.85 = **35.05**
- Auf die Summe: 36.14 × 0.97 = 35.0558, gerundet **35.06**
:::

Ihre Rechnung muss mit der des Lieferanten übereinstimmen, sonst werden sein Kontoauszug und Ihr Konto `Accounts payable` nie zusammenpassen. Verwenden Sie in diesem Fall keinen prozentualen Rabatt. Stattdessen können Sie:

- die rabattierten Preise in `Unit price` eingeben und den fehlenden Cent bei einem davon hinzurechnen oder
- die Spalte `Discount` auf `Exact amount` umstellen und Rabatte eingeben, die zusammen den Betrag des Lieferanten ergeben.

Welche Zeile den Cent aufnimmt, spielt keine Rolle.

Wenn die Abweichung von der Steuer herrührt, setzen Sie das Häkchen bei `Amounts are tax inclusive` und geben Sie die Bruttopreise aus der Rechnung des Lieferanten ein.

## Rechnungen, die sich wiederholen

Miete, Abonnements und Leasingraten können Sie unter `Settings` → `Recurring Transactions` als wiederkehrende Eingangsrechnungen einrichten. Siehe [Wiederkehrende Geschäftsfälle](/customize/recurring-transactions/).

## Viele Rechnungen schnell erfassen

Mit `Batch Create` im Tab `Purchase Invoices` können Sie Zeilen aus einer Tabellenkalkulation einfügen. Siehe [Listen und Stapelwerkzeuge](/customize/lists-and-bulk-tools/).
