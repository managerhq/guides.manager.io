---
title: "Ihre Reiter auswählen"
description: "Ein neues Unternehmen hat vier Reiter. Die übrigen schalten Sie ein, wenn Sie sie brauchen. Welche sich für gängige Arten von Unternehmen eignen."
sourceHash: "6e2cf40a48ff"
---
Manager kann viel, und die meisten Unternehmen brauchen nur einen Teil davon. Deshalb zeigt ein neues Unternehmen vier Reiter, die immer vorhanden sind:

- `Summary`: Ihre finanzielle Lage und Ihr Gewinn auf einen Blick.
- `Journal Entries`: für buchhalterische Korrekturen.
- `Reports`: alle Berichte.
- `Settings`: wie das Unternehmen eingerichtet ist.

Alles andere schalten Sie mit `Customize` ein.

## Reiter ein- und ausschalten

1. Klicken Sie links unter den Reitern auf `Customize`.
2. Kreuzen Sie die Reiter an, die Sie möchten.
3. Klicken Sie auf `Update`.

Einige Reiter erscheinen erst in der Liste, wenn Sie denjenigen angekreuzt haben, von dem sie abhängen. `Receipts` und `Payments` brauchen `Bank and Cash Accounts`. `Sales Invoices` braucht `Customers`. `Credit Notes` braucht `Sales Invoices`.

Wenn Sie einen Reiter ausschalten, wird nie etwas gelöscht. Ein Reiter, der Einträge enthält, bleibt sichtbar, auch wenn Sie das Häkchen entfernen.

## Vorschläge nach Art des Unternehmens

| Sie sind | Beginnen Sie mit diesen Reitern |
|---|---|
| Freischaffend oder in der Beratung tätig | `Bank and Cash Accounts`, `Receipts`, `Payments`, `Customers`, `Sales Invoices`. Siehe [Dienstleistungsunternehmen mit einer Person](/start/service-business/) |
| Ein Laden, der gegen bar verkauft | `Bank and Cash Accounts`, `Receipts`, `Payments`, `Inventory Items`, `Suppliers`, `Purchase Invoices` |
| Ein Handels- oder Grosshandelsunternehmen | Die obigen und dazu `Customers`, `Sales Invoices`, `Sales Orders`, `Purchase Orders`, `Delivery Notes`, `Goods Receipts` |
| Ein Unternehmen mit Personal | Fügen Sie `Employees` und `Payslips` hinzu |
| Ein Unternehmen mit Geräten oder Fahrzeugen | Fügen Sie `Fixed Assets` und `Depreciation Entries` hinzu |
| Eine Personengesellschaft oder ein alleiniger Inhaber, der Geld einlegt und bezieht | Fügen Sie `Capital Accounts` hinzu |

Fangen Sie klein an. Sie können jederzeit einen Reiter hinzufügen, und frühere Einträge bleiben davon unberührt.

Weniger Reiter bedeuten auch überall sonst ein einfacheres Programm. Die Konten, Berichte, Einstellungen und Formularfelder, die zu einem Reiter gehören, erscheinen erst, wenn der Reiter eingeschaltet ist.

## Reiter, die Sie vielleicht nicht brauchen

| Reiter | Sie kommen ohne ihn aus, wenn |
|---|---|
| `Customers`, `Sales Invoices` | Alle Sie sofort bezahlen. Erfassen Sie eine Quittung und geben Sie den Namen des Käufers ein |
| `Suppliers`, `Purchase Invoices` | Sie alles gleich beim Kauf bezahlen, auch wenn der Verkäufer Ihnen eine Rechnung in die Hand gibt. Erfassen Sie eine Zahlung |
| `Sales Quotes`, `Sales Orders`, `Purchase Quotes`, `Purchase Orders` | Sie den Papierkram nicht brauchen. Keines dieser Dokumente verändert Ihre Konten |
| `Inter Account Transfers` | Sie nur ein einziges Bank- oder Kassenkonto haben |
| `Inventory Transfers` | Das ganze Lager an einem Ort ist |
| `Production Orders` | Sie alles, was Sie verkaufen, fertig einkaufen |
| `Employees`, `Payslips` | Jemand anderes Ihre Lohnbuchhaltung führt und Sie nur die Summen erfassen |
| `Capital Accounts` | Das Unternehmen eine Gesellschaft mit Aktionären oder Gesellschaftern ist. Siehe [Kapitalkonten](/assets/capital-accounts/) |

## Alle Reiter

| Reiter | Wozu er dient | Voraussetzung |
|---|---|---|
| `Summary` | Bilanz und Erfolgsrechnung auf einem Bildschirm | Immer eingeschaltet |
| `Bank and Cash Accounts` | Ihre Bankkonten, Kassen, Kreditkarten | |
| `Receipts` | Erhaltenes Geld | `Bank and Cash Accounts` |
| `Payments` | Bezahltes Geld | `Bank and Cash Accounts` |
| `Inter Account Transfers` | Geld, das zwischen Ihren eigenen Konten verschoben wurde | `Bank and Cash Accounts` |
| `Bank Reconciliations` | Abgleich Ihrer Aufzeichnungen mit den Bankauszügen | `Bank and Cash Accounts` |
| `Expense Claims` | Geschäftskosten, die jemand aus der eigenen Tasche bezahlt hat | |
| `Customers` | Personen und Unternehmen, an die Sie auf Rechnung verkaufen | |
| `Sales Quotes` | Offerten, die Sie Kunden senden | `Customers` |
| `Sales Orders` | Bestellungen, die Kunden aufgegeben haben | `Customers` |
| `Sales Invoices` | Rechnungen, die Sie Kunden senden | `Customers` |
| `Credit Notes` | Reduktionen dessen, was ein Kunde schuldet | `Sales Invoices` |
| `Late Payment Fees` | Gebühren auf überfälligen Rechnungen | `Sales Invoices` |
| `Delivery Notes` | Waren, die Kunden übergeben wurden | `Customers` |
| `Billable Time` | Für Kunden geleistete Stunden, die später verrechnet werden | `Sales Invoices` |
| `Withholding Tax Receipts` | Bescheinigungen über Steuern, die Kunden von Zahlungen abgezogen haben | `Sales Invoices` |
| `Suppliers` | Personen und Unternehmen, bei denen Sie auf Rechnung einkaufen | |
| `Purchase Quotes` | Offerten, die Sie von Lieferanten erhalten oder anfordern | `Suppliers` |
| `Purchase Orders` | Bestellungen, die Sie bei Lieferanten aufgeben | `Suppliers` |
| `Purchase Invoices` | Rechnungen, die Sie von Lieferanten erhalten | `Suppliers` |
| `Debit Notes` | Reduktionen dessen, was Sie einem Lieferanten schulden | `Purchase Invoices` |
| `Goods Receipts` | Waren, die von Lieferanten eingetroffen sind | `Suppliers` |
| `Inventory Items` | Waren, die Sie einkaufen, herstellen und verkaufen | |
| `Inventory Transfers` | Lagerbestand, der zwischen Lagerorten verschoben wurde | `Inventory Items` |
| `Inventory Write-offs` | Lagerbestand, der verloren ging, beschädigt oder verbraucht wurde | `Inventory Items` |
| `Production Orders` | Verarbeitung von Material zu Fertigwaren | `Inventory Items` |
| `Projects` | Ertrag und Kosten einzelner Aufträge | |
| `Employees` | Die Personen, denen Sie Lohn zahlen | |
| `Payslips` | Was jeder Angestellte in einer Lohnperiode verdient hat | `Employees` |
| `Investments` | Aktien und andere Wertschriften, die das Unternehmen hält | |
| `Fixed Assets` | Geräte, Fahrzeuge, Gebäude | |
| `Depreciation Entries` | Die jährliche Abnutzung der Anlagegüter | `Fixed Assets` |
| `Intangible Assets` | Software, Lizenzen, Patente | |
| `Amortization Entries` | Der jährliche Wertverzehr der immateriellen Anlagen | `Intangible Assets` |
| `Capital Accounts` | Der Anteil jedes Inhabers am Unternehmen | |
| `Special Accounts` | Darlehen, Depots und andere Konten, von denen Sie viele brauchen | |
| `Journal Entries` | Manuelle Soll- und Habenbuchungen | Immer eingeschaltet |
| `Folders` | Gruppieren zusammengehöriger Einträge | |
| `Reports` | Alle Berichte | Immer eingeschaltet |
| `Settings` | Einrichtung | Immer eingeschaltet |

Jeder Reiter wird in einer eigenen Anleitung erklärt. Die Links finden Sie unter [Alle Reiter](/reference/tabs/).
