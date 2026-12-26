---
title: "Sve kartice"
description: "Pregled: sve kartice redom kojim se pojavljuju, čemu svaka služi, šta joj je potrebno i vodič koji je objašnjava."
sourceHash: "befda6fa3c38"
---
Kartice se uključuju i isključuju pomoću `Customize`, ispod liste kartica. Četiri su uvijek uključene. Kartica koja sadrži zapise ostaje vidljiva i kada nije označena. Pogledajte [Odaberite svoje kartice](/start/tabs/).

| Kartica | Evidentira | Utiče na konta | Potrebno | Vodič |
|---|---|---|---|---|
| `Summary` | – | – | Uvijek uključena | [Kartica „Sažetak“](/reports/summary/) |
| `Bank and Cash Accounts` | Bankovne račune, blagajne, kartice | – | | [Bankovni i gotovinski računi](/banking/bank-accounts/) |
| `Receipts` (priznanice) | Primljeni novac | Da | `Bank and Cash Accounts` | [Priznanice i isplate](/banking/receipts-and-payments/) |
| `Payments` (isplate) | Isplaćeni novac | Da | `Bank and Cash Accounts` | [Priznanice i isplate](/banking/receipts-and-payments/) |
| `Inter Account Transfers` | Novac prenesen između vaših računa | Da | `Bank and Cash Accounts` | [Prijenosi između računa](/banking/transfers/) |
| `Bank Reconciliations` | Salda na izvodima s kojima se vrši provjera | Ne | `Bank and Cash Accounts` | [Usaglašavanje bankovnog računa](/banking/reconciliation/) |
| `Expense Claims` | Troškove koje je neko platio lično | Da | | [Zahtjevi za nadoknadu troškova](/purchases/expense-claims/) |
| `Customers` | Osobe kojima prodajete na odgodu | – | | [Kupci](/sales/customers/) |
| `Sales Quotes` | Ponude kupcima | Ne | `Customers` | [Ponude i narudžbe](/sales/quotes-and-orders/) |
| `Sales Orders` | Narudžbe kupaca | Ne | `Customers` | [Ponude i narudžbe](/sales/quotes-and-orders/) |
| `Sales Invoices` | Fakture izdate kupcima | Da | `Customers` | [Prodajne fakture](/sales/sales-invoices/) |
| `Credit Notes` | Umanjenja dugova kupaca | Da | `Sales Invoices` | [Knjižna odobrenja i povrat novca](/sales/credit-notes/) |
| `Late Payment Fees` | Naknade na dospjele neplaćene fakture | Da | `Sales Invoices` | [Naknade za kašnjenje i popusti za rano plaćanje](/sales/late-fees-and-discounts/) |
| `Delivery Notes` | Robu predatu kupcima | Ne | `Customers` | [Dostavnice](/sales/delivery-notes/) |
| `Billable Time` | Sate koje treba fakturisati | Da | `Sales Invoices` | [Naplativo vrijeme i troškovi](/sales/billable-time/) |
| `Withholding Tax Receipts` | Porezne potvrde od kupaca | Da | `Sales Invoices` | [Porez po odbitku](/tax/withholding-tax/) |
| `Suppliers` | Osobe od kojih kupujete na odgodu | – | | [Dobavljači](/purchases/suppliers/) |
| `Purchase Quotes` | Ponude dobavljača | Ne | `Suppliers` | [Narudžbenice i primke](/purchases/purchase-orders/) |
| `Purchase Orders` | Vaše narudžbe dobavljačima | Ne | `Suppliers` | [Narudžbenice i primke](/purchases/purchase-orders/) |
| `Purchase Invoices` | Račune od dobavljača | Da | `Suppliers` | [Računi nabavke](/purchases/purchase-invoices/) |
| `Debit Notes` | Umanjenja onoga što dugujete | Da | `Purchase Invoices` | [Knjižna terećenja](/purchases/debit-notes/) |
| `Goods Receipts` | Pristiglu robu | Ne | `Suppliers` | [Narudžbenice i primke](/purchases/purchase-orders/) |
| `Inventory Items` | Robu koju držite na zalihi | – | | [Osnove zaliha](/inventory/basics/) |
| `Inventory Transfers` | Zalihe premještene između lokacija | Ne | `Inventory Items` | [Lokacije, prijenosi i otpisi](/inventory/locations-and-write-offs/) |
| `Inventory Write-offs` | Izgubljene ili utrošene zalihe | Da | `Inventory Items` | [Lokacije, prijenosi i otpisi](/inventory/locations-and-write-offs/) |
| `Production Orders` | Proizvedenu robu | Da | `Inventory Items` | [Setovi i nalozi za proizvodnju](/inventory/kits-and-production/) |
| `Projects` | Poslove čiju dobit želite mjeriti | – | | [Divizije i projekti](/accountants/divisions-and-projects/) |
| `Employees` | Osobe kojima isplaćujete platu | – | | [Zaposlenici](/payroll/employees/) |
| `Payslips` | Platu za neki period | Da | `Employees` | [Platne liste](/payroll/payslips/) |
| `Investments` | Vrijednosne papire koje držite | – | | [Investicije](/assets/investments/) |
| `Fixed Assets` | Opremu, vozila, zgrade | – | | [Stalna sredstva](/assets/fixed-assets/) |
| `Depreciation Entries` | Obračunatu amortizaciju | Da | `Fixed Assets` | [Stalna sredstva](/assets/fixed-assets/) |
| `Intangible Assets` | Softver, licence, goodwill | – | | [Nematerijalna imovina](/assets/intangible-assets/) |
| `Amortization Entries` | Obračunatu amortizaciju | Da | `Intangible Assets` | [Nematerijalna imovina](/assets/intangible-assets/) |
| `Capital Accounts` (konta kapitala) | Udjele vlasnika | – | | [Konta kapitala](/assets/capital-accounts/) |
| `Special Accounts` | Kredite, depozite i slično | – | | [Posebni računi](/assets/special-accounts/) |
| `Journal Entries` | Ručna dugovna i potražna knjiženja | Da | Uvijek uključena | [Unosi u dnevnik](/accountants/journal-entries/) |
| `Folders` | Mjesta za prilaganje datoteka koje ne pripadaju jednoj transakciji | Ne | | [Liste i skupni alati](/customize/lists-and-bulk-tools/) |
| `Reports` | Spremljene izvještaje | – | Uvijek uključena | [Svi izvještaji](/reports/all-reports/) |
| `Settings` | Podešavanja | – | Uvijek uključena | [Sve postavke](/reference/settings/) |

Kolona „Utiče na konta“ govori da li zapisi na kartici mijenjaju salda u vašim finansijskim izvještajima. Kartice označene s „–“ sadrže matične podatke (kupce, artikle, sredstva) ili ekrane, a ne transakcije.

## Kada kartica nije kartica

Neke stvari koje ljudi traže među karticama zapravo su postavke ili konta:

| Šta tražite | To je |
|---|---|
| Naplativi troškovi | Konto, uključuje se u `Settings` → `Billable Expenses` |
| Stavke izvan inventara, setovi inventara | `Settings` |
| Ponavljajuće transakcije | `Settings` → `Recurring Transactions` |
| Šifre poreza, valute, kontni plan | `Settings` |
| Pravila banke | `Settings` → `Bank Rules` |
| Korisnici | Gornja traka, u serverskom i cloud izdanju |
