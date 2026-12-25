---
title: "Izaberite tabove"
description: "Novo preduzeće ima četiri taba. Ostale uključujete kako vam zatrebaju. Koje izabrati za uobičajene vrste poslovanja."
sourceHash: "6e2cf40a48ff"
---
Manager može mnogo toga, a većini preduzeća treba samo deo. Zato novo preduzeće prikazuje četiri taba koja su uvek tu:

- `Summary`: vaš finansijski položaj i dobit na prvi pogled.
- `Journal Entries`: za računovodstvena prilagođavanja.
- `Reports`: svi izveštaji.
- `Settings`: kako je preduzeće podešeno.

Sve ostalo uključuje se pomoću opcije `Customize`.

## Uključivanje i isključivanje tabova

1. Kliknite na `Customize` ispod tabova s leve strane.
2. Označite tabove koje želite.
3. Kliknite na `Update`.

Neki tabovi se na listi pojavljuju tek kada označite onaj od kog zavise. Za `Receipts` i `Payments` potreban je tab `Bank and Cash Accounts`. Za `Sales Invoices` potreban je tab `Customers`. Za `Credit Notes` potreban je tab `Sales Invoices`.

Isključivanje taba nikada ništa ne briše. Tab u kom ima zapisa ostaje vidljiv čak i ako s njega uklonite oznaku.

## Predlozi prema vrsti poslovanja

| Vi ste | Počnite s ovim tabovima |
|---|---|
| Frilenser ili konsultant | `Bank and Cash Accounts`, `Receipts`, `Payments`, `Customers`, `Sales Invoices`. Pogledajte [Uslužna delatnost jedne osobe](/start/service-business/) |
| Prodavnica koja prodaje za gotovinu | `Bank and Cash Accounts`, `Receipts`, `Payments`, `Inventory Items`, `Suppliers`, `Purchase Invoices` |
| Trgovinsko ili veleprodajno preduzeće | Sve navedeno i još `Customers`, `Sales Invoices`, `Sales Orders`, `Purchase Orders`, `Delivery Notes`, `Goods Receipts` |
| Preduzeće sa zaposlenima | Dodajte `Employees` i `Payslips` |
| Preduzeće s opremom ili vozilima | Dodajte `Fixed Assets` i `Depreciation Entries` |
| Ortačko društvo ili jedini vlasnik koji unosi i iznosi novac | Dodajte `Capital Accounts` |

Počnite s malo. Tab možete dodati u svakom trenutku, a to ne utiče na ranije zapise.

Manje tabova znači i jednostavniji program svuda drugde. Konta, izveštaji, podešavanja i polja na obrascima koji pripadaju nekom tabu pojavljuju se tek kada je taj tab uključen.

## Tabovi koji vam možda ne trebaju

| Tab | Možete bez njega ako |
|---|---|
| `Customers`, `Sales Invoices` | Svi vam plaćaju odmah. Evidentirajte uplatu i upišite ime kupca |
| `Suppliers`, `Purchase Invoices` | Sve plaćate pri kupovini, čak i ako vam prodavac uruči fakturu. Evidentirajte isplatu |
| `Sales Quotes`, `Sales Orders`, `Purchase Quotes`, `Purchase Orders` | Ta dokumentacija vam nije potrebna. Nijedan od tih dokumenata ne menja vaša konta |
| `Inter Account Transfers` | Imate samo jedan bankarski ili gotovinski račun |
| `Inventory Transfers` | Sve zalihe su na jednom mestu |
| `Production Orders` | Sve što prodajete kupujete gotovo |
| `Employees`, `Payslips` | Obračun zarada vam vodi neko drugi, a vi evidentirate samo ukupne iznose |
| `Capital Accounts` | Preduzeće je privredno društvo s akcionarima ili članovima. Pogledajte [Računi kapitala](/assets/capital-accounts/) |

## Svi tabovi

| Tab | Čemu služi | Zahteva |
|---|---|---|
| `Summary` | Bilans stanja i bilans uspeha na jednom ekranu | Uvek uključen |
| `Bank and Cash Accounts` | Vaši bankarski računi, blagajne, kreditne kartice | |
| `Receipts` | Primljeni novac | `Bank and Cash Accounts` |
| `Payments` | Isplaćeni novac | `Bank and Cash Accounts` |
| `Inter Account Transfers` | Novac prebačen između vaših sopstvenih računa | `Bank and Cash Accounts` |
| `Bank Reconciliations` | Provera vaše evidencije prema bankarskim izvodima | `Bank and Cash Accounts` |
| `Expense Claims` | Poslovni troškovi koje je neko platio iz svog džepa | |
| `Customers` | Lica i preduzeća kojima prodajete na odloženo plaćanje | |
| `Sales Quotes` | Ponude koje šaljete kupcima | `Customers` |
| `Sales Orders` | Porudžbine koje su kupci dali (Manager ih zove „Predračuni“) | `Customers` |
| `Sales Invoices` | Fakture koje šaljete kupcima | `Customers` |
| `Credit Notes` | Umanjenja onoga što kupac duguje | `Sales Invoices` |
| `Late Payment Fees` | Naknade za fakture kojima je prošao rok plaćanja | `Sales Invoices` |
| `Delivery Notes` | Roba predata kupcima | `Customers` |
| `Billable Time` | Sati rada za kupce, koje ćete fakturisati kasnije | `Sales Invoices` |
| `Withholding Tax Receipts` | Potvrde o porezu koji su kupci odbili od plaćanja | `Sales Invoices` |
| `Suppliers` | Lica i preduzeća od kojih kupujete na odloženo plaćanje | |
| `Purchase Quotes` | Ponude koje dobijate ili tražite od dobavljača | `Suppliers` |
| `Purchase Orders` | Porudžbine koje dajete dobavljačima | `Suppliers` |
| `Purchase Invoices` | Fakture koje dobijate od dobavljača | `Suppliers` |
| `Debit Notes` | Umanjenja onoga što dugujete dobavljaču | `Purchase Invoices` |
| `Goods Receipts` | Roba koja je stigla od dobavljača | `Suppliers` |
| `Inventory Items` | Roba koju kupujete, proizvodite i prodajete | |
| `Inventory Transfers` | Zalihe premeštene između lokacija | `Inventory Items` |
| `Inventory Write-offs` | Izgubljene, oštećene ili utrošene zalihe | `Inventory Items` |
| `Production Orders` | Pretvaranje materijala u gotove proizvode | `Inventory Items` |
| `Projects` | Prihodi i troškovi pojedinačnih poslova | |
| `Employees` | Ljudi kojima isplaćujete zaradu | |
| `Payslips` | Šta je svaki zaposleni zaradio u obračunskom periodu | `Employees` |
| `Investments` | Akcije i druge hartije od vrednosti koje preduzeće drži | |
| `Fixed Assets` | Oprema, vozila, zgrade | |
| `Depreciation Entries` | Godišnje trošenje stalne imovine | `Fixed Assets` |
| `Intangible Assets` | Softver, licence, patenti | |
| `Amortization Entries` | Godišnje trošenje nematerijalne imovine | `Intangible Assets` |
| `Capital Accounts` | Udeo svakog vlasnika u preduzeću | |
| `Special Accounts` | Zajmovi, depoziti i drugi računi kakvih vam treba mnogo | |
| `Journal Entries` | Ručna knjiženja na dugovnu i potražnu stranu | Uvek uključen |
| `Folders` | Grupisanje povezanih zapisa | |
| `Reports` | Svi izveštaji | Uvek uključen |
| `Settings` | Podešavanja | Uvek uključen |

Svaki tab je objašnjen u sopstvenom vodiču. Linkove ćete naći u [Svi tabovi](/reference/tabs/).
