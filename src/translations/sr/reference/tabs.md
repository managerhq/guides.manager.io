---
title: "Svi tabovi"
description: "Pregled: svi tabovi redom kojim se pojavljuju, čemu svaki služi, šta zahteva i vodič koji ga objašnjava."
sourceHash: "befda6fa3c38"
---
Tabovi se uključuju i isključuju pomoću opcije `Customize`, ispod liste tabova. Četiri su uvek uključena. Tab koji sadrži zapise ostaje vidljiv i kada nije označen. Pogledajte [Izaberite tabove](/start/tabs/).

| Tab | Šta se evidentira | Utiče na konta | Zahteva | Vodič |
|---|---|---|---|---|
| `Summary` | – | – | Uvek uključen | [Tab Kratak Pregled](/reports/summary/) |
| `Bank and Cash Accounts` | Računi u banci, blagajne, kartice | – | | [Bankarski i gotovinski računi](/banking/bank-accounts/) |
| `Receipts` | Primljeni novac | Da | `Bank and Cash Accounts` | [Uplate i isplate](/banking/receipts-and-payments/) |
| `Payments` | Isplaćeni novac | Da | `Bank and Cash Accounts` | [Uplate i isplate](/banking/receipts-and-payments/) |
| `Inter Account Transfers` | Novac prenet između vaših računa | Da | `Bank and Cash Accounts` | [Prenosi između računa](/banking/transfers/) |
| `Bank Reconciliations` | Salda sa izvoda sa kojima se vrši provera | Ne | `Bank and Cash Accounts` | [Bankarsko usaglašavanje](/banking/reconciliation/) |
| `Expense Claims` | Troškovi koje je neko platio lično | Da | | [Potraživanja troškova](/purchases/expense-claims/) |
| `Customers` | Oni kojima prodajete na odloženo plaćanje | – | | [Kupci](/sales/customers/) |
| `Sales Quotes` | Ponude kupcima | Ne | `Customers` | [Ponude i porudžbine](/sales/quotes-and-orders/) |
| `Sales Orders` | Porudžbine kupaca (Manager ih na ekranu zove „Predračuni“) | Ne | `Customers` | [Ponude i porudžbine](/sales/quotes-and-orders/) |
| `Sales Invoices` | Fakture kupcima | Da | `Customers` | [Izlazne fakture](/sales/sales-invoices/) |
| `Credit Notes` | Umanjenja dugova kupaca | Da | `Sales Invoices` | [Knjižna odobrenja i povraćaj novca](/sales/credit-notes/) |
| `Late Payment Fees` | Naknade na fakture kojima je istekao rok | Da | `Sales Invoices` | [Naknade za kašnjenje i popusti za rano plaćanje](/sales/late-fees-and-discounts/) |
| `Delivery Notes` | Roba predata kupcima | Ne | `Customers` | [Otpremnice](/sales/delivery-notes/) |
| `Billable Time` | Sati koje treba fakturisati | Da | `Sales Invoices` | [Naplativo vreme i troškovi](/sales/billable-time/) |
| `Withholding Tax Receipts` | Poreske potvrde od kupaca | Da | `Sales Invoices` | [Porez po odbitku](/tax/withholding-tax/) |
| `Suppliers` | Oni od kojih kupujete na odloženo plaćanje | – | | [Dobavljači](/purchases/suppliers/) |
| `Purchase Quotes` | Ponude dobavljača | Ne | `Suppliers` | [Narudžbenice i prijemnice](/purchases/purchase-orders/) |
| `Purchase Orders` | Vaše porudžbine upućene dobavljačima | Ne | `Suppliers` | [Narudžbenice i prijemnice](/purchases/purchase-orders/) |
| `Purchase Invoices` | Fakture dobavljača | Da | `Suppliers` | [Ulazne fakture](/purchases/purchase-invoices/) |
| `Debit Notes` | Umanjenja onoga što dugujete | Da | `Purchase Invoices` | [Knjižna zaduženja](/purchases/debit-notes/) |
| `Goods Receipts` | Pristigla roba (prijemnice) | Ne | `Suppliers` | [Narudžbenice i prijemnice](/purchases/purchase-orders/) |
| `Inventory Items` | Roba koju držite na zalihama | – | | [Osnove zaliha](/inventory/basics/) |
| `Inventory Transfers` | Zalihe premeštene sa jedne lokacije na drugu | Ne | `Inventory Items` | [Lokacije, prenosi i otpisi](/inventory/locations-and-write-offs/) |
| `Inventory Write-offs` | Izgubljene ili utrošene zalihe | Da | `Inventory Items` | [Lokacije, prenosi i otpisi](/inventory/locations-and-write-offs/) |
| `Production Orders` | Proizvedena roba | Da | `Inventory Items` | [Kompleti i nalozi za proizvodnju](/inventory/kits-and-production/) |
| `Projects` | Poslovi čiju dobit želite da merite | – | | [Ogranci i projekti](/accountants/divisions-and-projects/) |
| `Employees` | Oni kojima isplaćujete zaradu | – | | [Zaposleni](/payroll/employees/) |
| `Payslips` | Zarada za jedan period | Da | `Employees` | [Platne liste](/payroll/payslips/) |
| `Investments` | Hartije od vrednosti koje držite | – | | [Investicije](/assets/investments/) |
| `Fixed Assets` | Oprema, vozila, zgrade | – | | [Stalna imovina i amortizacija](/assets/fixed-assets/) |
| `Depreciation Entries` | Obračunata amortizacija stalne imovine | Da | `Fixed Assets` | [Stalna imovina i amortizacija](/assets/fixed-assets/) |
| `Intangible Assets` | Softver, licence, gudvil | – | | [Nematerijalna imovina](/assets/intangible-assets/) |
| `Amortization Entries` | Obračunata amortizacija nematerijalne imovine | Da | `Intangible Assets` | [Nematerijalna imovina](/assets/intangible-assets/) |
| `Capital Accounts` | Ulozi vlasnika | – | | [Računi kapitala](/assets/capital-accounts/) |
| `Special Accounts` | Krediti, depoziti i slično | – | | [Posebni računi](/assets/special-accounts/) |
| `Journal Entries` | Ručno unete dugovne i potražne stavke | Da | Uvek uključen | [Nalozi za knjiženje](/accountants/journal-entries/) |
| `Folders` | Mesta za prilaganje datoteka koje ne pripadaju jednoj transakciji | Ne | | [Liste i alati za grupnu obradu](/customize/lists-and-bulk-tools/) |
| `Reports` | Sačuvani izveštaji | – | Uvek uključen | [Svi izveštaji](/reports/all-reports/) |
| `Settings` | Podešavanje | – | Uvek uključen | [Sva podešavanja](/reference/settings/) |

Kolona „Utiče na konta“ govori da li zapisi na tom tabu menjaju salda u vašim finansijskim izveštajima. Tabovi označeni sa „–“ sadrže matične podatke (kupce, stavke, sredstva) ili ekrane, a ne transakcije.

## Kada tab nije tab

Neke stvari koje ljudi traže među tabovima zapravo su podešavanja ili konta:

| Tražite | To je |
|---|---|
| Naplativi troškovi | Konto, uključuje se u `Settings` → `Billable Expenses` |
| Artikli i usluge van zaliha, kompleti zaliha | `Settings` |
| Ponavljajuće transakcije | `Settings` → `Recurring Transactions` |
| Poreske šifre, valute, kontni okvir | `Settings` |
| Bankarska pravila | `Settings` → `Bank Rules` |
| Korisnici | Gornja traka, u server i cloud izdanju |
