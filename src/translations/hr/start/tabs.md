---
title: "Odaberite svoje kartice"
description: "Nova tvrtka ima četiri kartice. Ostale uključujete kad vam zatrebaju. Koje odabrati za uobičajene vrste poslovanja."
sourceHash: "6e2cf40a48ff"
---
Manager može mnogo toga, a većini tvrtki treba samo dio. Zato nova tvrtka prikazuje četiri kartice koje su uvijek prisutne:

- `Summary`: vaš financijski položaj i dobit na prvi pogled.
- `Journal Entries`: za računovodstvena usklađenja.
- `Reports`: svi izvještaji.
- `Settings`: kako je tvrtka postavljena.

Sve ostalo uključuje se pomoću `Customize`.

## Uključivanje i isključivanje kartica

1. Kliknite `Customize` ispod kartica na lijevoj strani.
2. Označite kartice koje želite.
3. Kliknite `Update`.

Neke se kartice pojavljuju na popisu tek kad označite onu o kojoj ovise. Za `Receipts` i `Payments` potrebna je kartica `Bank and Cash Accounts`. Za `Sales Invoices` potrebna je kartica `Customers`. Za `Credit Notes` potrebna je kartica `Sales Invoices`.

Isključivanjem kartice nikad se ništa ne briše. Kartica koja sadržava zapise ostaje vidljiva i ako joj uklonite oznaku.

## Prijedlozi prema vrsti poslovanja

| Vi ste | Počnite s ovim karticama |
|---|---|
| Slobodnjak ili konzultant | `Bank and Cash Accounts`, `Receipts`, `Payments`, `Customers`, `Sales Invoices`. Pogledajte [Uslužna tvrtka jedne osobe](/start/service-business/) |
| Trgovina koja prodaje za gotovinu | `Bank and Cash Accounts`, `Receipts`, `Payments`, `Inventory Items`, `Suppliers`, `Purchase Invoices` |
| Trgovačka ili veleprodajna tvrtka | Sve navedeno i još `Customers`, `Sales Invoices`, `Sales Orders`, `Purchase Orders`, `Delivery Notes`, `Goods Receipts` |
| Tvrtka sa zaposlenicima | Dodajte `Employees` i `Payslips` |
| Tvrtka s opremom ili vozilima | Dodajte `Fixed Assets` i `Depreciation Entries` |
| Ortaštvo ili jedini vlasnik koji unosi i podiže novac | Dodajte `Capital Accounts` |

Počnite s malo. Karticu možete dodati u bilo kojem trenutku, a to ne utječe na ranije zapise.

Manje kartica znači i jednostavniji program svugdje drugdje. Konta, izvještaji, postavke i polja obrazaca koji pripadaju nekoj kartici pojavljuju se tek kad je ta kartica uključena.

## Kartice koje vam možda ne trebaju

| Kartica | Možete bez nje ako |
|---|---|
| `Customers`, `Sales Invoices` | Svi vam plaćaju odmah. Zabilježite uplatnicu i upišite ime kupca |
| `Suppliers`, `Purchase Invoices` | Sve plaćate pri kupnji, čak i kad vam prodavatelj uruči račun. Zabilježite isplatnicu |
| `Sales Quotes`, `Sales Orders`, `Purchase Quotes`, `Purchase Orders` | Ne treba vam ta dokumentacija. Nijedna od njih ne mijenja vaša konta |
| `Inter Account Transfers` | Imate samo jedan bankovni ili gotovinski račun |
| `Inventory Transfers` | Sve su zalihe na jednom mjestu |
| `Production Orders` | Sve što prodajete kupujete gotovo |
| `Employees`, `Payslips` | Plaće vam obračunava netko drugi, a vi bilježite samo ukupne iznose |
| `Capital Accounts` | Tvrtka je društvo s dioničarima. Pogledajte [Kapitalni računi](/assets/capital-accounts/) |

## Sve kartice

| Kartica | Čemu služi | Potrebno |
|---|---|---|
| `Summary` | Bilanca i račun dobiti i gubitka na jednom zaslonu | Uvijek uključena |
| `Bank and Cash Accounts` | Vaši bankovni računi, blagajne, kreditne kartice | |
| `Receipts` | Primljeni novac | `Bank and Cash Accounts` |
| `Payments` | Isplaćeni novac | `Bank and Cash Accounts` |
| `Inter Account Transfers` | Novac prebačen između vaših vlastitih računa | `Bank and Cash Accounts` |
| `Bank Reconciliations` | Usporedba vaših evidencija s bankovnim izvodima | `Bank and Cash Accounts` |
| `Expense Claims` | Poslovni troškovi koje je netko platio iz vlastitog džepa | |
| `Customers` | Osobe i tvrtke kojima prodajete uz odgodu plaćanja | |
| `Sales Quotes` | Ponude koje šaljete kupcima | `Customers` |
| `Sales Orders` | Narudžbe koje su kupci dali | `Customers` |
| `Sales Invoices` | Računi koje šaljete kupcima | `Customers` |
| `Credit Notes` | Umanjenja onoga što kupac duguje | `Sales Invoices` |
| `Late Payment Fees` | Naknade na dospjele neplaćene račune | `Sales Invoices` |
| `Delivery Notes` | Roba predana kupcima | `Customers` |
| `Billable Time` | Sati odrađeni za kupce, koje ćete fakturirati poslije | `Sales Invoices` |
| `Withholding Tax Receipts` | Potvrde o porezu koji su kupci obustavili pri plaćanju | `Sales Invoices` |
| `Suppliers` | Osobe i tvrtke od kojih kupujete uz odgodu plaćanja | |
| `Purchase Quotes` | Ponude koje primate ili tražite od dobavljača | `Suppliers` |
| `Purchase Orders` | Narudžbe koje dajete dobavljačima | `Suppliers` |
| `Purchase Invoices` | Računi koje primate od dobavljača | `Suppliers` |
| `Debit Notes` | Umanjenja onoga što dugujete dobavljaču | `Purchase Invoices` |
| `Goods Receipts` | Roba pristigla od dobavljača | `Suppliers` |
| `Inventory Items` | Roba koju kupujete, proizvodite i prodajete | |
| `Inventory Transfers` | Zalihe premještene između skladišta | `Inventory Items` |
| `Inventory Write-offs` | Izgubljene, oštećene ili utrošene zalihe | `Inventory Items` |
| `Production Orders` | Pretvaranje materijala u gotove proizvode | `Inventory Items` |
| `Projects` | Prihodi i troškovi pojedinih poslova | |
| `Employees` | Ljudi kojima isplaćujete plaću | |
| `Payslips` | Što je svaki zaposlenik zaradio u obračunskom razdoblju | `Employees` |
| `Investments` | Dionice i drugi vrijednosni papiri koje tvrtka drži | |
| `Fixed Assets` | Oprema, vozila, zgrade | |
| `Depreciation Entries` | Godišnje trošenje osnovnih sredstava | `Fixed Assets` |
| `Intangible Assets` | Softver, licencije, patenti | |
| `Amortization Entries` | Godišnje trošenje nematerijalne imovine | `Intangible Assets` |
| `Capital Accounts` | Udio svakog vlasnika u tvrtki | |
| `Special Accounts` | Zajmovi, depoziti i druga konta kojih vam treba mnogo | |
| `Journal Entries` | Ručna knjiženja na dugovnu i potražnu stranu | Uvijek uključena |
| `Folders` | Grupiranje povezanih zapisa | |
| `Reports` | Svi izvještaji | Uvijek uključena |
| `Settings` | Postavljanje | Uvijek uključena |

Svaka je kartica objašnjena u vlastitom vodiču. Poveznice su u vodiču [Sve kartice](/reference/tabs/).
