---
title: "Alle Tabs"
description: "Referenz: alle Tabs in der Reihenfolge, in der sie erscheinen, wozu jeder dient, was er voraussetzt und welche Anleitung ihn erklärt."
sourceHash: "befda6fa3c38"
---
Tabs werden mit `Customize` unter der Tab-Liste ein- und ausgeschaltet. Vier sind immer eingeschaltet. Ein Tab, der Datensätze enthält, bleibt sichtbar, auch wenn er nicht aktiviert ist. Siehe [Tabs auswählen](/start/tabs/).

| Tab | Erfasst | Wirkt auf Konten | Voraussetzung | Anleitung |
|---|---|---|---|---|
| `Summary` | – | – | Immer eingeschaltet | [Der Tab „Übersicht“](/reports/summary/) |
| `Bank and Cash Accounts` | Bankkonten, Kassen, Karten | – | | [Bank- und Kassenkonten](/banking/bank-accounts/) |
| `Receipts` | Erhaltenes Geld | Ja | `Bank and Cash Accounts` | [Zahlungseingänge und Zahlungsausgänge](/banking/receipts-and-payments/) |
| `Payments` | Gezahltes Geld | Ja | `Bank and Cash Accounts` | [Zahlungseingänge und Zahlungsausgänge](/banking/receipts-and-payments/) |
| `Inter Account Transfers` | Geld, das zwischen Ihren Konten bewegt wurde | Ja | `Bank and Cash Accounts` | [Umbuchungen zwischen Konten](/banking/transfers/) |
| `Bank Reconciliations` | Kontostände laut Auszug zum Abgleichen | Nein | `Bank and Cash Accounts` | [Bankkontenabstimmung](/banking/reconciliation/) |
| `Expense Claims` | Kosten, die jemand privat bezahlt hat | Ja | | [Spesenabrechnungen](/purchases/expense-claims/) |
| `Customers` | Personen, an die Sie auf Rechnung verkaufen | – | | [Kunden](/sales/customers/) |
| `Sales Quotes` | Angebote an Kunden | Nein | `Customers` | [Angebote und Aufträge](/sales/quotes-and-orders/) |
| `Sales Orders` | Aufträge von Kunden | Nein | `Customers` | [Angebote und Aufträge](/sales/quotes-and-orders/) |
| `Sales Invoices` | Rechnungen an Kunden | Ja | `Customers` | [Ausgangsrechnungen](/sales/sales-invoices/) |
| `Credit Notes` | Minderungen von Kundenschulden | Ja | `Sales Invoices` | [Gutschriftsanzeigen und Erstattungen](/sales/credit-notes/) |
| `Late Payment Fees` | Zuschläge auf überfällige Rechnungen | Ja | `Sales Invoices` | [Verzugszuschläge und Rabatte](/sales/late-fees-and-discounts/) |
| `Delivery Notes` | An Kunden übergebene Ware | Nein | `Customers` | [Lieferscheine](/sales/delivery-notes/) |
| `Billable Time` | Abzurechnende Stunden | Ja | `Sales Invoices` | [Verrechenbare Zeit und Auslagen](/sales/billable-time/) |
| `Withholding Tax Receipts` | Steuerbescheinigungen von Kunden | Ja | `Sales Invoices` | [Quellensteuer](/tax/withholding-tax/) |
| `Suppliers` | Personen, bei denen Sie auf Rechnung einkaufen | – | | [Lieferanten](/purchases/suppliers/) |
| `Purchase Quotes` | Angebote von Lieferanten | Nein | `Suppliers` | [Bestellungen und Wareneingänge](/purchases/purchase-orders/) |
| `Purchase Orders` | Ihre Bestellungen bei Lieferanten | Nein | `Suppliers` | [Bestellungen und Wareneingänge](/purchases/purchase-orders/) |
| `Purchase Invoices` | Rechnungen von Lieferanten | Ja | `Suppliers` | [Eingangsrechnungen](/purchases/purchase-invoices/) |
| `Debit Notes` | Minderungen dessen, was Sie schulden | Ja | `Purchase Invoices` | [Belastungsanzeigen](/purchases/debit-notes/) |
| `Goods Receipts` | Eingetroffene Ware | Nein | `Suppliers` | [Bestellungen und Wareneingänge](/purchases/purchase-orders/) |
| `Inventory Items` | Ware, die Sie auf Lager führen | – | | [Grundlagen des Lagers](/inventory/basics/) |
| `Inventory Transfers` | Zwischen Lagerorten bewegte Ware | Nein | `Inventory Items` | [Lagerorte, Umlagerungen und Abschreibungen](/inventory/locations-and-write-offs/) |
| `Inventory Write-offs` | Verlorene oder verbrauchte Ware | Ja | `Inventory Items` | [Lagerorte, Umlagerungen und Abschreibungen](/inventory/locations-and-write-offs/) |
| `Production Orders` | Hergestellte Ware | Ja | `Inventory Items` | [Warenpakete und Produktion](/inventory/kits-and-production/) |
| `Projects` | Aufträge, deren Gewinn Sie messen möchten | – | | [Abteilungen und Projekte](/accountants/divisions-and-projects/) |
| `Employees` | Personen, die Sie bezahlen | – | | [Mitarbeiter](/payroll/employees/) |
| `Payslips` | Entgelt für einen Zeitraum | Ja | `Employees` | [Entgeltabrechnungen](/payroll/payslips/) |
| `Investments` | Gehaltene Wertpapiere | – | | [Investments](/assets/investments/) |
| `Fixed Assets` | Ausstattung, Fahrzeuge, Gebäude | – | | [Sachanlagen](/assets/fixed-assets/) |
| `Depreciation Entries` | Gebuchte Abschreibungen | Ja | `Fixed Assets` | [Sachanlagen](/assets/fixed-assets/) |
| `Intangible Assets` | Software, Lizenzen, Geschäfts- oder Firmenwert | – | | [Immaterielle Vermögensgegenstände](/assets/intangible-assets/) |
| `Amortization Entries` | Gebuchte Abschreibungen auf immaterielle Vermögensgegenstände | Ja | `Intangible Assets` | [Immaterielle Vermögensgegenstände](/assets/intangible-assets/) |
| `Capital Accounts` | Anteile der Eigentümer | – | | [Kapitalkonten](/assets/capital-accounts/) |
| `Special Accounts` | Darlehen, Kautionen und Ähnliches | – | | [Sonderkonten](/assets/special-accounts/) |
| `Journal Entries` | Manuelle Soll- und Habenbuchungen | Ja | Immer eingeschaltet | [Buchungen](/accountants/journal-entries/) |
| `Folders` | Orte für Dateianhänge, die nicht zu einem einzelnen Geschäftsfall gehören | Nein | | [Listen und Stapelfunktionen](/customize/lists-and-bulk-tools/) |
| `Reports` | Gespeicherte Berichte | – | Immer eingeschaltet | [Alle Berichte](/reports/all-reports/) |
| `Settings` | Einrichtung | – | Immer eingeschaltet | [Alle Einstellungen](/reference/settings/) |

„Wirkt auf Konten“ gibt an, ob Datensätze des Tabs Salden in Ihren Geschäftsberichten verändern. Tabs mit „–“ enthalten Stammdaten (Kunden, Artikel, Anlagen) oder Bildschirme, keine Geschäftsfälle.

## Wo der Tab kein Tab ist

Manches, was als Tab gesucht wird, ist eine Einstellung oder ein Konto:

| Gesucht | Das ist |
|---|---|
| Verrechenbare Auslagen | Ein Konto, eingeschaltet unter `Settings` → `Billable Expenses` |
| Waren ohne Lagerbestand, Warenpakete aus Artikeln | `Settings` |
| Wiederkehrende Geschäftsfälle | `Settings` → `Recurring Transactions` |
| Steuersätze, Währungen, Kontenplan | `Settings` |
| Bankregeln | `Settings` → `Bank Rules` |
| Benutzer | Die obere Leiste, in der Server- und der Cloud-Edition |
