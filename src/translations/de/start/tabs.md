---
title: "Tabs auswählen"
description: "Eine neue Firma hat vier Tabs. Die übrigen schalten Sie ein, wenn Sie sie brauchen. Welche Tabs zu welcher Art von Unternehmen passen."
sourceHash: "6e2cf40a48ff"
---
Manager kann sehr viel, und die meisten Unternehmen brauchen nur einen Teil davon. Deshalb zeigt eine neue Firma vier Tabs, die immer vorhanden sind:

- `Summary`: Ihre Vermögenslage und Ihr Gewinn auf einen Blick.
- `Journal Entries`: für buchhalterische Korrekturen.
- `Reports`: alle Berichte.
- `Settings`: wie die Firma eingerichtet ist.

Alles andere schalten Sie mit `Customize` ein.

## Tabs ein- und ausschalten

1. Klicken Sie links unter den Tabs auf `Customize`.
2. Setzen Sie bei den gewünschten Tabs einen Haken.
3. Klicken Sie auf `Update`.

Manche Tabs erscheinen in der Liste erst, wenn Sie den Tab angehakt haben, von dem sie abhängen. `Receipts` und `Payments` setzen `Bank and Cash Accounts` voraus. `Sales Invoices` setzt `Customers` voraus. `Credit Notes` setzt `Sales Invoices` voraus.

Wenn Sie einen Tab ausschalten, wird nie etwas gelöscht. Ein Tab, der Datensätze enthält, bleibt sichtbar, auch wenn Sie den Haken entfernen.

## Empfehlungen nach Art des Unternehmens

| Sie sind | Beginnen Sie mit diesen Tabs |
|---|---|
| Freiberufler oder Berater | `Bank and Cash Accounts`, `Receipts`, `Payments`, `Customers`, `Sales Invoices`. Siehe [Ein Dienstleistungsbetrieb mit einer Person](/start/service-business/) |
| Ein Laden, der gegen Barzahlung verkauft | `Bank and Cash Accounts`, `Receipts`, `Payments`, `Inventory Items`, `Suppliers`, `Purchase Invoices` |
| Ein Handels- oder Großhandelsunternehmen | Die oben genannten sowie `Customers`, `Sales Invoices`, `Sales Orders`, `Purchase Orders`, `Delivery Notes`, `Goods Receipts` |
| Ein Unternehmen mit Personal | Zusätzlich `Employees` und `Payslips` |
| Ein Unternehmen mit Maschinen oder Fahrzeugen | Zusätzlich `Fixed Assets` und `Depreciation Entries` |
| Eine Personengesellschaft oder ein Alleininhaber, der Geld einlegt und entnimmt | Zusätzlich `Capital Accounts` |

Fangen Sie klein an. Sie können jederzeit einen Tab hinzufügen, und frühere Datensätze bleiben davon unberührt.

Weniger Tabs bedeuten auch überall sonst ein einfacheres Programm. Die Konten, Berichte, Einstellungen und Formularfelder, die zu einem Tab gehören, erscheinen erst, wenn der Tab eingeschaltet ist.

## Tabs, die Sie vielleicht nicht brauchen

| Tab | Sie kommen ohne ihn aus, wenn |
|---|---|
| `Customers`, `Sales Invoices` | Alle Kunden sofort bezahlen. Erfassen Sie einen Zahlungseingang und tippen Sie den Namen des Käufers ein |
| `Suppliers`, `Purchase Invoices` | Sie alles gleich beim Kauf bezahlen, auch wenn der Verkäufer Ihnen eine Rechnung gibt. Erfassen Sie einen Zahlungsausgang |
| `Sales Quotes`, `Sales Orders`, `Purchase Quotes`, `Purchase Orders` | Sie diese Unterlagen nicht brauchen. Keiner dieser Belege verändert Ihre Konten |
| `Inter Account Transfers` | Sie nur ein einziges Bank- oder Kassenkonto haben |
| `Inventory Transfers` | Der gesamte Bestand an einem Ort liegt |
| `Production Orders` | Sie alles, was Sie verkaufen, fertig einkaufen |
| `Employees`, `Payslips` | Jemand anderes Ihre Lohnabrechnung macht und Sie nur die Summen erfassen |
| `Capital Accounts` | Das Unternehmen eine Kapitalgesellschaft mit Anteilseignern ist. Siehe [Kapitalkonten](/assets/capital-accounts/) |

## Alle Tabs

| Tab | Wozu er dient | Voraussetzung |
|---|---|---|
| `Summary` | Bilanz und Gewinn- und Verlustrechnung auf einem Bildschirm | Immer eingeschaltet |
| `Bank and Cash Accounts` | Ihre Bankkonten, Kassen, Kreditkarten | |
| `Receipts` | Erhaltenes Geld | `Bank and Cash Accounts` |
| `Payments` | Gezahltes Geld | `Bank and Cash Accounts` |
| `Inter Account Transfers` | Geld, das zwischen Ihren eigenen Konten bewegt wurde | `Bank and Cash Accounts` |
| `Bank Reconciliations` | Abgleich Ihrer Aufzeichnungen mit den Bankauszügen | `Bank and Cash Accounts` |
| `Expense Claims` | Betriebliche Kosten, die jemand aus eigener Tasche bezahlt hat | |
| `Customers` | Personen und Unternehmen, an die Sie auf Rechnung verkaufen | |
| `Sales Quotes` | Angebote, die Sie an Kunden senden | `Customers` |
| `Sales Orders` | Aufträge, die Kunden erteilt haben | `Customers` |
| `Sales Invoices` | Rechnungen, die Sie an Kunden senden | `Customers` |
| `Credit Notes` | Minderungen dessen, was ein Kunde schuldet | `Sales Invoices` |
| `Late Payment Fees` | Gebühren auf überfällige Rechnungen | `Sales Invoices` |
| `Delivery Notes` | Waren, die an Kunden übergeben wurden | `Customers` |
| `Billable Time` | Für Kunden geleistete Stunden, die später berechnet werden | `Sales Invoices` |
| `Withholding Tax Receipts` | Bescheinigungen über Steuern, die Kunden von Zahlungen einbehalten haben | `Sales Invoices` |
| `Suppliers` | Personen und Unternehmen, bei denen Sie auf Rechnung einkaufen | |
| `Purchase Quotes` | Angebote, die Sie von Lieferanten erhalten oder anfordern | `Suppliers` |
| `Purchase Orders` | Bestellungen, die Sie bei Lieferanten aufgeben | `Suppliers` |
| `Purchase Invoices` | Rechnungen, die Sie von Lieferanten erhalten | `Suppliers` |
| `Debit Notes` | Minderungen dessen, was Sie einem Lieferanten schulden | `Purchase Invoices` |
| `Goods Receipts` | Waren, die von Lieferanten eingetroffen sind | `Suppliers` |
| `Inventory Items` | Waren, die Sie einkaufen, herstellen und verkaufen | |
| `Inventory Transfers` | Bestand, der zwischen Lagerorten bewegt wurde | `Inventory Items` |
| `Inventory Write-offs` | Verlorener, beschädigter oder verbrauchter Bestand | `Inventory Items` |
| `Production Orders` | Umwandlung von Material in fertige Erzeugnisse | `Inventory Items` |
| `Projects` | Erträge und Kosten einzelner Aufträge | |
| `Employees` | Die Personen, die Sie bezahlen | |
| `Payslips` | Was jeder Mitarbeiter in einem Abrechnungszeitraum verdient hat | `Employees` |
| `Investments` | Aktien und andere Wertpapiere, die das Unternehmen hält | |
| `Fixed Assets` | Maschinen, Fahrzeuge, Gebäude | |
| `Depreciation Entries` | Die jährliche Abnutzung von Sachanlagen | `Fixed Assets` |
| `Intangible Assets` | Software, Lizenzen, Patente | |
| `Amortization Entries` | Der jährliche Werteverzehr immaterieller Vermögenswerte | `Intangible Assets` |
| `Capital Accounts` | Der Anteil jedes Inhabers am Unternehmen | |
| `Special Accounts` | Darlehen, Kautionen und andere Konten, von denen Sie viele brauchen | |
| `Journal Entries` | Manuelle Soll- und Habenbuchungen | Immer eingeschaltet |
| `Folders` | Zusammengehörige Datensätze gruppieren | |
| `Reports` | Alle Berichte | Immer eingeschaltet |
| `Settings` | Einrichtung | Immer eingeschaltet |

Jeder Tab wird in einer eigenen Anleitung erklärt. Die Links finden Sie unter [Alle Tabs](/reference/tabs/).
