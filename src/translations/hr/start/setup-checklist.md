---
title: "Postavite pravu tvrtku"
navTitle: "Kontrolni popis za postavljanje"
description: "Kontrolni popis za postavljanje stvarne tvrtke u Manageru, redoslijedom koji zahtijeva najmanje naknadnih ispravaka."
sourceHash: "f716d3b98d47"
---
Prođite ovaj popis jedanput. Većina koraka traje minutu. Uz svaki je poveznica na vodič koji ga objašnjava.

## Prije nego što išta unesete

| Korak | Gdje | Vodič |
|---|---|---|
| Unesite naziv tvrtke, adresu i logotip | `Settings` → `Business Details` | [Instalacija i otvaranje tvrtke](/start/install/) |
| Postavite domaću valutu | `Settings` → `Currencies` → `Base Currency` | [Postavljanje valuta](/currencies/setup/) |
| Postavite formate datuma i brojeva | `Settings` → `Date & Number Format` | |
| Uključite kartice koje vam trebaju | `Customize` | [Odaberite svoje kartice](/start/tabs/) |
| Instalirajte porezne postavke za svoju zemlju, ako postoje | `Extensions` na gornjoj traci | [Ekstenzije](/customize/extensions/) |

## Izgradite okvir

| Korak | Gdje | Vodič |
|---|---|---|
| Otvorite konta prihoda i rashoda | `Settings` → `Chart of Accounts` | [Kontni plan](/accountants/chart-of-accounts/) |
| Izradite porezne stope, ako obračunavate ili odbijate porez | `Settings` → `Tax Codes` | [Porezne stope](/tax/tax-codes/) |
| Dodajte bankovne i gotovinske račune | `Bank and Cash Accounts` | [Bankovni i gotovinski računi](/banking/bank-accounts/) |
| Dodajte vlasnike | `Capital Accounts` | [Kapitalni računi](/assets/capital-accounts/) |
| Dodajte kupce i dobavljače | `Customers`, `Suppliers` | [Kupci](/sales/customers/), [Dobavljači](/purchases/suppliers/) |
| Dodajte artikle, ako držite zalihe | `Inventory Items` | [Osnove zaliha](/inventory/basics/) |
| Dodajte zaposlenike i stavke obračunske liste, ako imate zaposlenike | `Employees`, `Settings` → `Payslip Items` | [Zaposlenici](/payroll/employees/) |
| Dodajte osnovna sredstva | `Fixed Assets` | [Osnovna sredstva](/assets/fixed-assets/) |

## Unesite početno stanje

Preskočite ovo ako je tvrtka tek osnovana.

Odaberite početni datum, obično prvi dan poslovne godine ili mjeseca. Zatim unesite što je tvrtka imala i dugovala dan prije toga.

| Korak | Gdje |
|---|---|
| Stanja u banci | `Settings` → `Starting Balances` → `Bank and Cash Accounts` |
| Neplaćeni računi kupaca | Svaki unesite u `Sales Invoices` s izvornim datumom |
| Neplaćeni računi dobavljača | Svaki unesite u `Purchase Invoices` s izvornim datumom |
| Količine i trošak zaliha | `Settings` → `Starting Balances` → `Inventory Items` |
| Osnovna sredstva: trošak nabave i dosadašnja amortizacija | `Settings` → `Starting Balances` → `Fixed Assets` |
| Zajmovi, stanja vlasnika i ostala bilančna konta | `Settings` → `Starting Balances` |

Potpune upute nalaze se u vodiču [Početna stanja](/accountants/starting-balances/).

## Uredite izgled dokumenata

| Korak | Gdje | Vodič |
|---|---|---|
| Uključite automatsko numeriranje računa i zadane uvjete plaćanja | `Form Defaults` na kartici `Sales Invoices` | [Popisi i skupni alati](/customize/lists-and-bulk-tools/) |
| Dodajte upute za plaćanje na račune | `Settings` → `Footers` | [Teme i podnožja](/customize/themes-and-footers/) |
| Postavite e-poštu | `Settings` → `Email Settings` | [E-pošta](/customize/email/) |

## Zaštitite svoj rad

| Korak | Vodič |
|---|---|
| Izradite sigurnosnu kopiju i odlučite koliko ćete je često izrađivati | [Sigurnosna kopija i vraćanje podataka](/admin/backup/) |
| U poslužiteljskom izdanju ili izdanju u oblaku dodajte korisnike i odredite što svaki smije raditi | [Korisnici i dozvole](/admin/users-and-permissions/) |

## Provjerite

Otvorite karticu `Summary`.

- Je li iznos u retku `Cash & cash equivalents` jednak zbroju vaših stvarnih stanja u banci na početni datum, uvećanom ili umanjenom za ono što ste otad unijeli?
- Odgovaraju li iznosi u recima `Accounts receivable` i `Accounts payable` onomu što vam duguju kupci i onomu što vi dugujete dobavljačima?
- Postoji li redak `Suspense`? Ako postoji, kliknite ga i ispravite ono što je u njemu. Pogledajte [Prijelazni konto](/accountants/suspense/).
