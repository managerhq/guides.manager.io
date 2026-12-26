---
title: "Kreditorenrechnungen"
description: "Erfassen Sie die Rechnungen Ihrer Lieferanten, damit der Aufwand am richtigen Datum gebucht wird und Sie wissen, was Sie schulden."
sourceHash: "508da6b0f6c5"
---
Eine Kreditorenrechnung ist eine Rechnung eines Lieferanten, die Sie später bezahlen. Sie erstellen sie nicht selbst: Das tut der Lieferant. Sie erfassen sie in Manager, damit Ihre Buchhaltung den Aufwand und die Schuld zeigt.

::: note Sofort bezahlt? Sie brauchen keine Kreditorenrechnung
Wenn Sie schon beim Kauf bezahlen, gibt es keine Schuld zu erfassen. Erfassen Sie stattdessen eine Zahlung und wählen Sie auf deren Zeile das Aufwandkonto oder den Artikel: siehe [Das Konto wählen](/banking/receipts-and-payments/#choosing-the-account). Die Ausnahme ist ein Einkauf mit Quellensteuer: Er muss eine Rechnung sein, auch wenn er sofort bezahlt wird.
:::

Schalten Sie `Suppliers` und `Purchase Invoices` über `Customize` ein.

## Eine Kreditorenrechnung erfassen

Öffnen Sie `Purchase Invoices` und klicken Sie auf `New Purchase Invoice`.

| Feld | Was Sie eingeben |
|---|---|
| `Issue date` | Das Datum, das auf der Rechnung des Lieferanten steht |
| `Due date` | `Immediate`, `Net` mit einer Anzahl Tage oder `By` mit einem Datum |
| `Reference` | Die Rechnungsnummer des Lieferanten |
| `Supplier` | Von wem sie stammt |
| `Purchase Quote`, `Purchase Order` | Freiwillige Verknüpfungen |
| `Description` | Freiwillig |

Die Zeilen:

| Spalte | Was Sie eingeben |
|---|---|
| `Item` | Ein Inventarartikel oder ein nicht inventarisierter Artikel, falls Sie solche verwenden. Nicht inventarisierte Artikel eignen sich auch für Einkäufe: Geben Sie einem solchen Artikel unter `Settings` → `Non-inventory Items` ein Einkaufskonto und einen Preis, für etwas, das Sie regelmässig kaufen. Wenn Sie ihn wählen, wird die Zeile ausgefüllt |
| `Account` | Was gekauft wurde: ein Aufwandkonto oder ein Aktivkonto wie `Fixed assets, at cost` |
| `Description` | Freiwillige Einzelheiten |
| `Qty`, `Unit price` | Menge und Preis pro Einheit |
| `Discount` | Falls die Rabattspalte eingeschaltet ist |
| `Tax Code` | Die Steuer auf der Zeile, sofern Sie sie zurückfordern können |
| `Project`, `Division` | Falls Sie sie verwenden |

Optionen unterhalb der Zeilen:

| Option | Was sie bewirkt |
|---|---|
| `Amounts are tax inclusive` | Die eingetippten Preise enthalten die Steuer |
| `Freight-in` | Bezugskosten (Manager zeigt hier dasselbe Wort wie für den Wareneingang). Schlägt Fracht- und ähnliche Kosten auf die Einstandskosten der Inventarartikel dieser Rechnung. Siehe [Bewertung des Lagerbestands](/inventory/costing/). Wenn die Fracht von jemand anderem verrechnet wird als vom Lieferanten der Ware, siehe [Fracht, die jemand anderes verrechnet](/inventory/costing/#freight-billed-by-someone-else) |
| `Withholding tax` | Falls Sie bei der Zahlung an diesen Lieferanten Steuer abziehen müssen |
| `Also acts as goods receipt` | Für Inventarartikel: Die Ware ist zusammen mit dieser Rechnung eingetroffen. Siehe [Die Mengen, die Manager nachführt](/inventory/quantities/) |
| `Closed invoice` | Blendet die Rechnung in Listen aus, in denen Sie eine Rechnung wählen |

Klicken Sie auf `Create`.

::: warning Nummern des Lieferanten oder eigene, nicht beides
`Reference` kann die Rechnungsnummer des Lieferanten enthalten. Oder Sie setzen das Häkchen bei `Automatic reference` und lassen Manager die Rechnungen nummerieren. Die automatische Nummerierung nimmt die höchste bereits verwendete Nummer und zählt eins dazu. Eine einzige Lieferantenrechnungsnummer wie 884213 macht die nächste automatische Nummer also zu 884214. Wählen Sie eine Methode und bleiben Sie dabei.
:::

Für eine Rechnung, die einer früher erfassten gleicht, öffnen Sie die frühere Rechnung und klicken Sie auf `Clone`. Wenn Sie einen Kaufauftrag erstellt haben, öffnen Sie ihn und verwenden Sie `Copy to` → `New Purchase Invoice`. Siehe [Kaufangebote, Kaufaufträge und Wareneingänge](/purchases/purchase-orders/).

::: tip Das Original anhängen
Hängen Sie nach dem Speichern in der Ansicht der Rechnung einen Scan oder ein Foto der Lieferantenrechnung an. So finden Sie sie jederzeit wieder, und Ihr Treuhänder kann sie sehen, ohne nachfragen zu müssen.
:::

## Was sie in Ihren Konten bewirkt

Eine Rechnung über 500 für Reparaturen plus 10% Steuer:

| Konto | Soll | Haben |
|---|--:|--:|
| Reparatur und Unterhalt | 500.00 | |
| Steuerschuld | 50.00 | |
| Kreditoren (der Lieferant) | | 550.00 |

Die Steuer, die Sie bezahlt haben, reduziert, was Sie der Steuerbehörde schulden. Deshalb steht sie bei `Tax payable` im Soll.

Hat eine Zeile einen Inventarartikel, geht der Betrag auf `Inventory on hand` statt auf ein Aufwandkonto. Zum Aufwand wird er, wenn die Ware verkauft wird.

## Welches Konto Sie wählen

| Die Rechnung ist für | Konto |
|---|---|
| Laufende Kosten: Miete, Strom, Telefon, Reparaturen | Das Aufwandkonto |
| Handelsware, die Sie als Lagerbestand führen | Wählen Sie den Inventarartikel auf der Zeile |
| Geräte, Fahrzeuge, Mobiliar | `Fixed assets, at cost`, dann das Anlagegut. Erstellen Sie das Anlagegut zuerst im Reiter `Fixed Assets` |
| Etwas, das Sie einem Kunden weiterverrechnen | `Billable expenses`, dann der Kunde. Siehe [Verrechenbare Zeit und Aufwand](/sales/billable-time/) |
| Kosten, die künftige Monate betreffen, etwa eine Jahresprämie der Versicherung | Ein Aktivkonto «Vorausbezahlter Aufwand», das Monat für Monat mit einem [Journaleintrag](/accountants/journal-entries/) aufgelöst wird |

## Status

Dieselben wie bei Debitorenrechnungen, aus Ihrer Sicht:

| Status | Bedeutung |
|---|---|
| `Coming due` | Unbezahlt, noch nicht fällig |
| `Overdue` | Unbezahlt, Fälligkeitsdatum überschritten |
| `Paid in full` | Nichts mehr zu bezahlen |
| `Overpaid` | Sie haben mehr bezahlt als das Rechnungstotal |

Das Bezahlen ist unter [Lieferanten bezahlen](/purchases/paying-suppliers/) beschrieben.

### Eine Rechnung, die Überbezahlt zeigt

`Overpaid` bei einer Rechnung heisst, dass ihr mehr angerechnet wurde, als ihr Total ausmacht. Klicken Sie bei der Rechnung auf den Betrag unter `Balance due`, um jede Transaktion zu sehen, die ihr zugeordnet ist. Die Ursache ist meist eine der folgenden:

| Ursache | Korrektur |
|---|---|
| Die Zahlung wurde mit dem falschen Betrag eingetippt | Bearbeiten Sie die Zahlung |
| Die Zahlung wurde der falschen Rechnung zugeordnet | Bearbeiten Sie die Zahlung und wählen Sie die richtige Rechnung |
| Sie haben tatsächlich zu viel bezahlt | Bearbeiten Sie die Zahlung und teilen Sie sie auf zwei Zeilen auf: eine über das Rechnungstotal mit der gewählten Rechnung, eine über den Überschuss, bei der `Invoice` auf `Automatic` bleibt. Der Überschuss geht an die anderen unbezahlten Rechnungen des Lieferanten, die mit der ältesten Fälligkeit zuerst, oder wartet als Guthaben auf die nächste |
| Eine Belastungsanzeige ist eingetroffen, nachdem die Rechnung bezahlt war | Lassen Sie sich entweder das Geld zurückzahlen und erfassen Sie die Quittung auf die Rechnung, oder bearbeiten Sie die Belastungsanzeige und leeren Sie ihr Feld `Purchase Invoice`, damit das Guthaben für die nächste Rechnung stehen bleibt |

Teilen Sie dem Lieferanten mit, was Sie wünschen: eine Rückzahlung oder ein Guthaben, das auf Ihrem Konto stehen bleibt.

## Wenn Ihr Total um einen Cent von dem des Lieferanten abweicht

Manager berechnet Rabatt und Steuer Zeile für Zeile und rundet jede Zeile. Manche Lieferanten zählen zuerst die Zeilen zusammen und wenden den Rabatt oder die Steuer dann einmal an. Die beiden Methoden können um einen oder zwei Cent voneinander abweichen.

::: example
Zwei Zeilen über 11.55 und 24.59 mit 3% Rabatt.

- Zeile für Zeile: 11.20 + 23.85 = **35.05**
- Auf dem Total: 36.14 × 0.97 = 35.0558, gerundet auf **35.06**
:::

Ihre Rechnung muss mit jener des Lieferanten übereinstimmen, sonst gehen sein Auszug und Ihr Konto `Accounts payable` nie auf. Verwenden Sie in diesem Fall keinen Rabatt in Prozent. Stattdessen können Sie:

- die rabattierten Preise unter `Unit price` eintippen und den fehlenden Cent zu einem davon dazuzählen, oder
- die Spalte `Discount` auf `Exact amount` umstellen und Rabatte eingeben, die zusammen den Betrag des Lieferanten ergeben.

Welche Zeile den Cent erhält, spielt keine Rolle.

Wenn die Differenz von der Steuer herrührt, setzen Sie das Häkchen bei `Amounts are tax inclusive` und geben Sie die Preise inklusive Steuer von der Rechnung des Lieferanten ein.

## Rechnungen, die sich wiederholen

Miete, Abonnemente und Leasingraten lassen sich unter `Settings` → `Recurring Transactions` als wiederkehrende Kreditorenrechnungen einrichten. Siehe [Wiederkehrende Transaktionen](/customize/recurring-transactions/).

## Viele Rechnungen schnell erfassen

Mit `Batch Create` im Reiter `Purchase Invoices` können Sie Zeilen aus einer Tabellenkalkulation einfügen. Siehe [Listen und Stapelwerkzeuge](/customize/lists-and-bulk-tools/).
