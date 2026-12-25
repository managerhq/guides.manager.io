---
title: "Vsi zavihki"
description: "Pregled: vsi zavihki v vrstnem redu, v katerem se pojavijo, čemu je vsak namenjen, kaj potrebuje in kateri vodnik ga razlaga."
sourceHash: "befda6fa3c38"
---
Zavihke vklapljate in izklapljate z gumbom `Customize` pod seznamom zavihkov. Štirje so vedno vklopljeni. Zavihek, ki vsebuje zapise, ostane viden, tudi če ni označen. Glejte [Izberite svoje zavihke](/start/tabs/).

| Zavihek | Zapisi | Vpliva na konte | Potrebuje | Vodnik |
|---|---|---|---|---|
| `Summary` | – | – | Vedno vklopljen | [Zavihek Povzetek](/reports/summary/) |
| `Bank and Cash Accounts` | Bančni računi, blagajne, kartice | – | | [Bančni in gotovinski računi](/banking/bank-accounts/) |
| `Receipts` | Prejeti denar | Da | `Bank and Cash Accounts` | [Prejemi in plačila](/banking/receipts-and-payments/) |
| `Payments` | Plačani denar | Da | `Bank and Cash Accounts` | [Prejemi in plačila](/banking/receipts-and-payments/) |
| `Inter Account Transfers` | Denar, prenesen med vašimi računi | Da | `Bank and Cash Accounts` | [Prenosi med računi](/banking/transfers/) |
| `Bank Reconciliations` | Saldi izpiskov, s katerimi primerjate evidence | Ne | `Bank and Cash Accounts` | [Uskladitev bančnega računa](/banking/reconciliation/) |
| `Expense Claims` | Stroški, ki jih je nekdo plačal iz lastnega žepa | Da | | [Zahtevki za povračilo stroškov](/purchases/expense-claims/) |
| `Customers` | Tisti, ki jim prodajate na odloženo plačilo | – | | [Stranke](/sales/customers/) |
| `Sales Quotes` | Ponudbe strankam | Ne | `Customers` | [Ponudbe in naročila](/sales/quotes-and-orders/) |
| `Sales Orders` | Naročila strank | Ne | `Customers` | [Ponudbe in naročila](/sales/quotes-and-orders/) |
| `Sales Invoices` | Računi strankam | Da | `Customers` | [Izdani računi](/sales/sales-invoices/) |
| `Credit Notes` | Zmanjšanja dolgov strank | Da | `Sales Invoices` | [Dobropisi in vračila](/sales/credit-notes/) |
| `Late Payment Fees` | Zaračunane obresti za zapadle račune | Da | `Sales Invoices` | [Zamudne obresti in popusti](/sales/late-fees-and-discounts/) |
| `Delivery Notes` | Blago, izročeno strankam | Ne | `Customers` | [Dostavnice](/sales/delivery-notes/) |
| `Billable Time` | Ure, ki jih boste zaračunali | Da | `Sales Invoices` | [Zaračunljiv čas in stroški](/sales/billable-time/) |
| `Withholding Tax Receipts` | Davčna potrdila strank | Da | `Sales Invoices` | [Davčni odtegljaj](/tax/withholding-tax/) |
| `Suppliers` | Tisti, pri katerih kupujete na odloženo plačilo | – | | [Dobavitelji](/purchases/suppliers/) |
| `Purchase Quotes` | Ponudbe dobaviteljev | Ne | `Suppliers` | [Naročilnice in dobavnice](/purchases/purchase-orders/) |
| `Purchase Orders` | Vaša naročila dobaviteljem | Ne | `Suppliers` | [Naročilnice in dobavnice](/purchases/purchase-orders/) |
| `Purchase Invoices` | Računi dobaviteljev | Da | `Suppliers` | [Prejeti računi](/purchases/purchase-invoices/) |
| `Debit Notes` | Zmanjšanja vaših dolgov | Da | `Purchase Invoices` | [Bremepisi](/purchases/debit-notes/) |
| `Goods Receipts` | Prispelo blago | Ne | `Suppliers` | [Naročilnice in dobavnice](/purchases/purchase-orders/) |
| `Inventory Items` | Blago, ki ga imate na zalogi | – | | [Osnove zalog](/inventory/basics/) |
| `Inventory Transfers` | Zaloga, premeščena med skladišči | Ne | `Inventory Items` | [Skladišča, premestitve in odpisi](/inventory/locations-and-write-offs/) |
| `Inventory Write-offs` | Izgubljena ali porabljena zaloga | Da | `Inventory Items` | [Skladišča, premestitve in odpisi](/inventory/locations-and-write-offs/) |
| `Production Orders` | Izdelano blago | Da | `Inventory Items` | [Kompleti in proizvodnice](/inventory/kits-and-production/) |
| `Projects` | Posli, pri katerih merite dobiček | – | | [Oddelki in projekti](/accountants/divisions-and-projects/) |
| `Employees` | Ljudje, ki jim izplačujete plačo | – | | [Zaposleni](/payroll/employees/) |
| `Payslips` | Plača za obdobje | Da | `Employees` | [Plačilne liste](/payroll/payslips/) |
| `Investments` | Vrednostni papirji v lasti | – | | [Naložbe](/assets/investments/) |
| `Fixed Assets` | Oprema, vozila, zgradbe | – | | [Opredmetena sredstva](/assets/fixed-assets/) |
| `Depreciation Entries` | Obračunana amortizacija | Da | `Fixed Assets` | [Opredmetena sredstva](/assets/fixed-assets/) |
| `Intangible Assets` | Programska oprema, licence, dobro ime | – | | [Neopredmetena sredstva](/assets/intangible-assets/) |
| `Amortization Entries` | Obračunana amortizacija | Da | `Intangible Assets` | [Neopredmetena sredstva](/assets/intangible-assets/) |
| `Capital Accounts` | Deleži lastnikov | – | | [Kapitalski računi](/assets/capital-accounts/) |
| `Special Accounts` | Posojila, depoziti in podobno | – | | [Razčlenitveni konti](/assets/special-accounts/) |
| `Journal Entries` | Ročne knjižbe v breme in v dobro | Da | Vedno vklopljen | [Temeljnice](/accountants/journal-entries/) |
| `Folders` | Mesta za pripenjanje datotek, ki ne sodijo k eni sami transakciji | Ne | | [Seznami in orodja za množično obdelavo](/customize/lists-and-bulk-tools/) |
| `Reports` | Shranjena poročila | – | Vedno vklopljen | [Vsa poročila](/reports/all-reports/) |
| `Settings` | Nastavitve | – | Vedno vklopljen | [Vse nastavitve](/reference/settings/) |

Stolpec »Vpliva na konte« pove, ali zapisi na zavihku spreminjajo salde v vaših računovodskih izkazih. Zavihki, označeni z »–«, vsebujejo matične podatke (stranke, artikle, sredstva) ali zaslone, ne transakcij.

## Kadar tisto, kar iščete, ni zavihek

Nekatere stvari, ki jih uporabniki iščejo med zavihki, so nastavitve ali konti:

| Iščete | To je |
|---|---|
| Plačljivi stroški | Konto, ki ga vklopite v `Settings` → `Billable Expenses` |
| Artikli izven zalog, sestavljeni kompleti | `Settings` |
| Ponavljajoče se transakcije | `Settings` → `Recurring Transactions` |
| Davčne kode, valute, kontni načrt | `Settings` |
| Bančna pravila | `Settings` → `Bank Rules` |
| Uporabniki | Zgornja vrstica, v strežniški in oblačni izdaji |
