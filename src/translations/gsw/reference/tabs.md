---
title: "Alle Reiter"
description: "Referenz: alle Reiter in der Reihenfolge, in der sie erscheinen, wozu jeder dient, was er voraussetzt und welche Anleitung ihn erklärt."
sourceHash: "befda6fa3c38"
---
Reiter werden mit `Customize` unter der Reiterliste ein- und ausgeschaltet. Vier sind immer eingeschaltet. Ein Reiter, der Datensätze enthält, bleibt sichtbar, auch wenn er nicht angekreuzt ist. Siehe [Ihre Reiter auswählen](/start/tabs/).

| Reiter | Erfasst | Wirkt auf Konten | Voraussetzung | Anleitung |
|---|---|---|---|---|
| `Summary` | – | – | Immer eingeschaltet | [Der Reiter «Zusammenfassung»](/reports/summary/) |
| `Bank and Cash Accounts` | Bankkonten, Kassen, Karten | – | | [Bank- und Kassenkonten](/banking/bank-accounts/) |
| `Receipts` | Erhaltenes Geld | Ja | `Bank and Cash Accounts` | [Quittungen und Zahlungen](/banking/receipts-and-payments/) |
| `Payments` | Bezahltes Geld | Ja | `Bank and Cash Accounts` | [Quittungen und Zahlungen](/banking/receipts-and-payments/) |
| `Inter Account Transfers` | Geld, das zwischen Ihren Konten verschoben wurde | Ja | `Bank and Cash Accounts` | [Überweisungen zwischen Konten](/banking/transfers/) |
| `Bank Reconciliations` | Saldi gemäss Bankauszug zum Abgleichen | Nein | `Bank and Cash Accounts` | [Bankabstimmung](/banking/reconciliation/) |
| `Expense Claims` | Kosten, die jemand aus der eigenen Tasche bezahlt hat | Ja | | [Spesenabrechnungen](/purchases/expense-claims/) |
| `Customers` | Personen, denen Sie auf Rechnung verkaufen | – | | [Kunden](/sales/customers/) |
| `Sales Quotes` | Offerten an Kunden | Nein | `Customers` | [Offerten und Aufträge](/sales/quotes-and-orders/) |
| `Sales Orders` | Aufträge von Kunden | Nein | `Customers` | [Offerten und Aufträge](/sales/quotes-and-orders/) |
| `Sales Invoices` | Rechnungen an Kunden | Ja | `Customers` | [Debitorenrechnungen](/sales/sales-invoices/) |
| `Credit Notes` | Reduktionen von Kundenschulden | Ja | `Sales Invoices` | [Gutschriften und Rückerstattungen](/sales/credit-notes/) |
| `Late Payment Fees` | Gebühren auf überfälligen Rechnungen | Ja | `Sales Invoices` | [Mahngebühren und Skonto](/sales/late-fees-and-discounts/) |
| `Delivery Notes` | An Kunden übergebene Ware | Nein | `Customers` | [Lieferscheine](/sales/delivery-notes/) |
| `Billable Time` | Stunden, die zu fakturieren sind | Ja | `Sales Invoices` | [Verrechenbare Zeit und Aufwand](/sales/billable-time/) |
| `Withholding Tax Receipts` | Steuerbescheinigungen von Kunden | Ja | `Sales Invoices` | [Quellensteuer](/tax/withholding-tax/) |
| `Suppliers` | Personen, bei denen Sie auf Rechnung einkaufen | – | | [Lieferanten](/purchases/suppliers/) |
| `Purchase Quotes` | Offerten von Lieferanten | Nein | `Suppliers` | [Kaufaufträge und Wareneingänge](/purchases/purchase-orders/) |
| `Purchase Orders` | Ihre Bestellungen bei Lieferanten | Nein | `Suppliers` | [Kaufaufträge und Wareneingänge](/purchases/purchase-orders/) |
| `Purchase Invoices` | Rechnungen von Lieferanten | Ja | `Suppliers` | [Kreditorenrechnungen](/purchases/purchase-invoices/) |
| `Debit Notes` | Reduktionen dessen, was Sie schulden | Ja | `Purchase Invoices` | [Belastungsanzeigen](/purchases/debit-notes/) |
| `Goods Receipts` | Eingetroffene Ware | Nein | `Suppliers` | [Kaufaufträge und Wareneingänge](/purchases/purchase-orders/) |
| `Inventory Items` | Ware, die Sie an Lager führen | – | | [Grundlagen der Lagerführung](/inventory/basics/) |
| `Inventory Transfers` | Zwischen Lagerorten verschobene Ware | Nein | `Inventory Items` | [Lagerorte, Umlagerungen und Abschreibungen](/inventory/locations-and-write-offs/) |
| `Inventory Write-offs` | Verlorene oder verbrauchte Ware | Ja | `Inventory Items` | [Lagerorte, Umlagerungen und Abschreibungen](/inventory/locations-and-write-offs/) |
| `Production Orders` | Hergestellte Ware | Ja | `Inventory Items` | [Sets und Produktionsaufträge](/inventory/kits-and-production/) |
| `Projects` | Aufträge, deren Gewinn Sie messen möchten | – | | [Abteilungen und Projekte](/accountants/divisions-and-projects/) |
| `Employees` | Personen, denen Sie Lohn zahlen | – | | [Angestellte](/payroll/employees/) |
| `Payslips` | Lohn für einen Zeitraum | Ja | `Employees` | [Lohnabrechnungen](/payroll/payslips/) |
| `Investments` | Gehaltene Wertschriften | – | | [Investitionen](/assets/investments/) |
| `Fixed Assets` | Geräte, Fahrzeuge, Gebäude | – | | [Anlagevermögen](/assets/fixed-assets/) |
| `Depreciation Entries` | Gebuchte Abschreibungen | Ja | `Fixed Assets` | [Anlagevermögen](/assets/fixed-assets/) |
| `Intangible Assets` | Software, Lizenzen, Goodwill | – | | [Immaterielle Anlagen](/assets/intangible-assets/) |
| `Amortization Entries` | Gebuchte Abschreibungen auf immaterielle Anlagen | Ja | `Intangible Assets` | [Immaterielle Anlagen](/assets/intangible-assets/) |
| `Capital Accounts` | Anteile der Inhaber | – | | [Kapitalkonten](/assets/capital-accounts/) |
| `Special Accounts` | Darlehen, Depots und Ähnliches | – | | [Spezialkonten](/assets/special-accounts/) |
| `Journal Entries` | Manuelle Soll- und Habenbuchungen | Ja | Immer eingeschaltet | [Journaleinträge](/accountants/journal-entries/) |
| `Folders` | Orte für Dateien, die nicht zu einer einzelnen Transaktion gehören | Nein | | [Listen und Stapelwerkzeuge](/customize/lists-and-bulk-tools/) |
| `Reports` | Gespeicherte Berichte | – | Immer eingeschaltet | [Alle Berichte](/reports/all-reports/) |
| `Settings` | Einrichtung | – | Immer eingeschaltet | [Alle Einstellungen](/reference/settings/) |

«Wirkt auf Konten» gibt an, ob Datensätze des Reiters Saldi in Ihren Finanzberichten verändern. Reiter mit «–» enthalten Stammdaten (Kunden, Artikel, Anlagegüter) oder Bildschirme, keine Transaktionen.

## Wo der Reiter kein Reiter ist

Manches, was als Reiter gesucht wird, ist eine Einstellung oder ein Konto:

| Gesucht | Das ist |
|---|---|
| Verrechenbare Auslagen | Ein Konto, eingeschaltet unter `Settings` → `Billable Expenses` |
| Nicht inventarisierte Artikel, Inventar-Sets | `Settings` |
| Wiederkehrende Transaktionen | `Settings` → `Recurring Transactions` |
| Steuerkennzeichen, Währungen, Kontenplan | `Settings` |
| Bankregeln | `Settings` → `Bank Rules` |
| Benutzer | Die obere Leiste, in der Server- und der Cloud-Edition |
