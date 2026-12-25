---
title: "Sve kartice"
description: "Pregled: sve kartice redom kojim se pojavljuju, čemu svaka služi, što joj je potrebno i vodič koji je objašnjava."
sourceHash: "befda6fa3c38"
---
Kartice se uključuju i isključuju pomoću `Customize`, ispod popisa kartica. Četiri su uvijek uključene. Kartica koja sadrži zapise ostaje vidljiva i kada nije označena. Pogledajte [Odaberite svoje kartice](/start/tabs/).

| Kartica | Evidentira | Utječe na konta | Potrebno | Vodič |
|---|---|---|---|---|
| `Summary` | – | – | Uvijek uključena | [Kartica Sažetak](/reports/summary/) |
| `Bank and Cash Accounts` | Bankovne račune, blagajne, kartice | – | | [Bankovni i gotovinski računi](/banking/bank-accounts/) |
| `Receipts` | Primljeni novac | Da | `Bank and Cash Accounts` | [Uplatnice i isplatnice](/banking/receipts-and-payments/) |
| `Payments` | Isplaćeni novac | Da | `Bank and Cash Accounts` | [Uplatnice i isplatnice](/banking/receipts-and-payments/) |
| `Inter Account Transfers` | Novac prenesen između vaših računa | Da | `Bank and Cash Accounts` | [Prijenosi između računa](/banking/transfers/) |
| `Bank Reconciliations` | Salda izvoda s kojima se uspoređuje | Ne | `Bank and Cash Accounts` | [Bankovna usklada](/banking/reconciliation/) |
| `Expense Claims` | Troškove koje je netko platio vlastitim novcem | Da | | [Potraživanja za troškove](/purchases/expense-claims/) |
| `Customers` | One kojima prodajete uz odgodu plaćanja | – | | [Kupci](/sales/customers/) |
| `Sales Quotes` | Ponude kupcima | Ne | `Customers` | [Ponude i narudžbe](/sales/quotes-and-orders/) |
| `Sales Orders` | Narudžbe kupaca | Ne | `Customers` | [Ponude i narudžbe](/sales/quotes-and-orders/) |
| `Sales Invoices` | Račune kupcima | Da | `Customers` | [Izlazni računi](/sales/sales-invoices/) |
| `Credit Notes` | Umanjenja dugova kupaca | Da | `Sales Invoices` | [Odobrenja i povrati novca](/sales/credit-notes/) |
| `Late Payment Fees` | Naknade na dospjele neplaćene račune | Da | `Sales Invoices` | [Naknade za zakašnjelo plaćanje i popusti](/sales/late-fees-and-discounts/) |
| `Delivery Notes` | Robu predanu kupcima | Ne | `Customers` | [Otpremnice](/sales/delivery-notes/) |
| `Billable Time` | Sate koje treba fakturirati | Da | `Sales Invoices` | [Naplativo vrijeme i troškovi](/sales/billable-time/) |
| `Withholding Tax Receipts` | Porezne potvrde kupaca | Da | `Sales Invoices` | [Porez po odbitku](/tax/withholding-tax/) |
| `Suppliers` | One od kojih kupujete uz odgodu plaćanja | – | | [Dobavljači](/purchases/suppliers/) |
| `Purchase Quotes` | Ponude dobavljača | Ne | `Suppliers` | [Narudžbe i primke](/purchases/purchase-orders/) |
| `Purchase Orders` | Vaše narudžbe dobavljačima | Ne | `Suppliers` | [Narudžbe i primke](/purchases/purchase-orders/) |
| `Purchase Invoices` | Račune dobavljača | Da | `Suppliers` | [Ulazni računi](/purchases/purchase-invoices/) |
| `Debit Notes` | Umanjenja onoga što dugujete | Da | `Purchase Invoices` | [Knjižne note dobavljaču](/purchases/debit-notes/) |
| `Goods Receipts` | Pristiglu robu | Ne | `Suppliers` | [Narudžbe i primke](/purchases/purchase-orders/) |
| `Inventory Items` | Robu koju držite na zalihama | – | | [Osnove zaliha](/inventory/basics/) |
| `Inventory Transfers` | Zalihe premještene između lokacija | Ne | `Inventory Items` | [Skladišta, međuskladišnice i otpisi](/inventory/locations-and-write-offs/) |
| `Inventory Write-offs` | Izgubljene ili utrošene zalihe | Da | `Inventory Items` | [Skladišta, međuskladišnice i otpisi](/inventory/locations-and-write-offs/) |
| `Production Orders` | Proizvedenu robu | Da | `Inventory Items` | [Kompleti i radni nalozi](/inventory/kits-and-production/) |
| `Projects` | Poslove kojima želite mjeriti dobit | – | | [Odjeli i projekti](/accountants/divisions-and-projects/) |
| `Employees` | Osobe kojima isplaćujete plaću | – | | [Zaposlenici](/payroll/employees/) |
| `Payslips` | Plaću za razdoblje | Da | `Employees` | [Obračunske liste](/payroll/payslips/) |
| `Investments` | Vrijednosne papire koje držite | – | | [Investicije](/assets/investments/) |
| `Fixed Assets` | Opremu, vozila, zgrade | – | | [Osnovna sredstva](/assets/fixed-assets/) |
| `Depreciation Entries` | Obračunatu amortizaciju | Da | `Fixed Assets` | [Osnovna sredstva](/assets/fixed-assets/) |
| `Intangible Assets` | Softver, licencije, goodwill | – | | [Nematerijalna imovina](/assets/intangible-assets/) |
| `Amortization Entries` | Obračunatu amortizaciju nematerijalne imovine | Da | `Intangible Assets` | [Nematerijalna imovina](/assets/intangible-assets/) |
| `Capital Accounts` | Udjele vlasnika | – | | [Kapitalni računi](/assets/capital-accounts/) |
| `Special Accounts` | Zajmove, depozite i slično | – | | [Analitička konta](/assets/special-accounts/) |
| `Journal Entries` | Ručno unesene dugovne i potražne stavke | Da | Uvijek uključena | [Temeljnice](/accountants/journal-entries/) |
| `Folders` | Mjesta za prilaganje datoteka koje ne pripadaju jednoj transakciji | Ne | | [Popisi i skupni alati](/customize/lists-and-bulk-tools/) |
| `Reports` | Spremljene izvještaje | – | Uvijek uključena | [Svi izvještaji](/reports/all-reports/) |
| `Settings` | Postavljanje | – | Uvijek uključena | [Sve postavke](/reference/settings/) |

Stupac „Utječe na konta” govori mijenjaju li zapisi na kartici salda u vašim financijskim izvještajima. Kartice označene s „–” sadrže matične podatke (kupce, artikle, sredstva) ili zaslone, a ne transakcije.

## Kada kartica nije kartica

Neke stvari koje ljudi traže među karticama zapravo su postavke ili konta:

| Tražite | To je |
|---|---|
| Naplativi troškovi | Konto, uključuje se u `Settings` → `Billable Expenses` |
| Stavke izvan inventara, kompleti artikala | `Settings` |
| Ponavljajuće transakcije | `Settings` → `Recurring Transactions` |
| Porezne stope, valute, kontni plan | `Settings` |
| Pravila banke | `Settings` → `Bank Rules` |
| Korisnici | Gornja traka, u poslužiteljskom izdanju i izdanju u oblaku |
