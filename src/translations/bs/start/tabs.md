---
title: "Odaberite svoje kartice"
description: "Novo poslovanje ima četiri kartice. Ostale uključujete kad vam zatrebaju. Koje odabrati za uobičajene vrste djelatnosti."
sourceHash: "6e2cf40a48ff"
---
Manager može mnogo, a većini firmi treba samo dio toga. Zato novo poslovanje prikazuje četiri kartice koje su uvijek tu:

- `Summary`: vaš finansijski položaj i dobit na prvi pogled.
- `Journal Entries`: za računovodstvena usklađivanja.
- `Reports`: svi izvještaji.
- `Settings`: kako je poslovanje postavljeno.

Sve ostalo uključuje se pomoću dugmeta `Customize`.

## Uključivanje i isključivanje kartica

1. Kliknite `Customize` ispod kartica na lijevoj strani.
2. Označite kartice koje želite.
3. Kliknite `Update`.

Neke kartice se na listi pojavljuju tek nakon što označite onu od koje zavise. Za `Receipts` (priznanice) i `Payments` (isplate) potrebna je kartica `Bank and Cash Accounts`. Za `Sales Invoices` potrebna je kartica `Customers`. Za `Credit Notes` potrebna je kartica `Sales Invoices`.

Isključivanjem kartice nikad se ništa ne briše. Kartica koja sadrži zapise ostaje vidljiva čak i ako je odznačite.

## Prijedlozi prema vrsti djelatnosti

| Vi ste | Počnite s ovim karticama |
|---|---|
| Freelancer ili konsultant | `Bank and Cash Accounts`, `Receipts`, `Payments`, `Customers`, `Sales Invoices`. Pogledajte [Uslužna djelatnost jedne osobe](/start/service-business/) |
| Prodavnica koja prodaje za gotovinu | `Bank and Cash Accounts`, `Receipts`, `Payments`, `Inventory Items`, `Suppliers`, `Purchase Invoices` |
| Trgovačka ili veleprodajna firma | Gore navedeno plus `Customers`, `Sales Invoices`, `Sales Orders` (prodajne narudžbe), `Purchase Orders` (narudžbenice dobavljačima; Manager obje kartice zove isto), `Delivery Notes`, `Goods Receipts` |
| Firma sa zaposlenicima | Dodajte `Employees` i `Payslips` |
| Firma s opremom ili vozilima | Dodajte `Fixed Assets` i `Depreciation Entries` |
| Ortačko društvo ili jedini vlasnik koji unosi i podiže novac | Dodajte `Capital Accounts` (konta kapitala) |

Počnite s malo. Karticu možete dodati u bilo kojem trenutku, a to ne utiče na ranije zapise.

Manje kartica znači i jednostavniji program svuda drugdje. Konta, izvještaji, postavke i polja na obrascima koji pripadaju nekoj kartici pojavljuju se tek kad je kartica uključena.

## Kartice koje vam možda ne trebaju

| Kartica | Možete bez nje ako |
|---|---|
| `Customers`, `Sales Invoices` | Svi vam plaćaju odmah. Evidentirajte priznanicu i upišite ime kupca |
| `Suppliers`, `Purchase Invoices` | Sve plaćate pri kupovini, čak i ako vam prodavac uruči račun. Evidentirajte isplatu |
| `Sales Quotes`, `Sales Orders`, `Purchase Quotes`, `Purchase Orders` | Ta papirologija vam ne treba. Nijedan od tih dokumenata ne mijenja vaša konta |
| `Inter Account Transfers` | Imate samo jedan bankovni ili gotovinski račun |
| `Inventory Transfers` | Sve zalihe su na jednom mjestu |
| `Production Orders` | Sve što prodajete kupujete gotovo |
| `Employees`, `Payslips` | Obračun plata vam vodi neko drugi, a vi evidentirate samo ukupne iznose |
| `Capital Accounts` | Firma je društvo kapitala s dioničarima ili udjeličarima. Pogledajte [Konta kapitala](/assets/capital-accounts/) |

## Sve kartice

| Kartica | Čemu služi | Potrebno |
|---|---|---|
| `Summary` | Bilans stanja i bilans uspjeha na jednom ekranu | Uvijek uključena |
| `Bank and Cash Accounts` | Vaši bankovni računi, blagajne, kreditne kartice | |
| `Receipts` | Primljeni novac | `Bank and Cash Accounts` |
| `Payments` | Isplaćeni novac | `Bank and Cash Accounts` |
| `Inter Account Transfers` | Novac prebačen između vaših vlastitih računa | `Bank and Cash Accounts` |
| `Bank Reconciliations` | Provjera vaše evidencije prema bankovnim izvodima | `Bank and Cash Accounts` |
| `Expense Claims` | Poslovni troškovi koje je neko platio iz vlastitog džepa | |
| `Customers` | Osobe i firme kojima prodajete na odgodu | |
| `Sales Quotes` | Ponude koje šaljete kupcima | `Customers` |
| `Sales Orders` | Narudžbe koje su kupci dali | `Customers` |
| `Sales Invoices` | Fakture koje šaljete kupcima | `Customers` |
| `Credit Notes` | Umanjenja onoga što kupac duguje | `Sales Invoices` |
| `Late Payment Fees` | Naknade na dospjele neplaćene fakture | `Sales Invoices` |
| `Delivery Notes` | Roba predata kupcima | `Customers` |
| `Billable Time` | Sati rada za kupce, koji će se kasnije fakturisati | `Sales Invoices` |
| `Withholding Tax Receipts` | Potvrde o porezu koji su kupci obustavili od plaćanja | `Sales Invoices` |
| `Suppliers` | Osobe i firme od kojih kupujete na odgodu | |
| `Purchase Quotes` | Ponude koje primate ili tražite od dobavljača | `Suppliers` |
| `Purchase Orders` | Narudžbe koje dajete dobavljačima | `Suppliers` |
| `Purchase Invoices` | Računi koje primate od dobavljača | `Suppliers` |
| `Debit Notes` | Umanjenja onoga što dugujete dobavljaču | `Purchase Invoices` |
| `Goods Receipts` | Roba koja je stigla od dobavljača | `Suppliers` |
| `Inventory Items` | Roba koju kupujete, proizvodite i prodajete | |
| `Inventory Transfers` | Zalihe premještene između lokacija | `Inventory Items` |
| `Inventory Write-offs` | Izgubljene, oštećene ili utrošene zalihe | `Inventory Items` |
| `Production Orders` | Pretvaranje materijala u gotove proizvode | `Inventory Items` |
| `Projects` | Prihodi i troškovi pojedinačnih poslova | |
| `Employees` | Ljudi kojima isplaćujete platu | |
| `Payslips` | Šta je svaki zaposlenik zaradio u obračunskom periodu | `Employees` |
| `Investments` | Dionice i drugi vrijednosni papiri koje firma drži | |
| `Fixed Assets` | Oprema, vozila, zgrade | |
| `Depreciation Entries` | Godišnje trošenje stalnih sredstava | `Fixed Assets` |
| `Intangible Assets` | Softver, licence, patenti | |
| `Amortization Entries` | Godišnje otpisivanje nematerijalne imovine | `Intangible Assets` |
| `Capital Accounts` | Udio svakog vlasnika u firmi | |
| `Special Accounts` | Krediti, depoziti i druga konta kojih vam treba mnogo | |
| `Journal Entries` | Ručna knjiženja na dugovnu i potražnu stranu | Uvijek uključena |
| `Folders` | Grupisanje povezanih zapisa | |
| `Reports` | Svi izvještaji | Uvijek uključena |
| `Settings` | Postavke | Uvijek uključena |

Svaka kartica objašnjena je u svom vodiču. Linkove potražite u pregledu [Sve kartice](/reference/tabs/).
