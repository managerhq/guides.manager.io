---
title: "Postavite stvarno poslovanje"
navTitle: "Kontrolna lista za postavljanje"
description: "Kontrolna lista za postavljanje stvarnog poslovanja u Manageru, redoslijedom koji zahtijeva najmanje naknadnih ispravki."
sourceHash: "f716d3b98d47"
---
Prođite kroz ovu listu jednom. Većina koraka traje minutu. Svaki vodi do vodiča koji ga objašnjava.

## Prije nego što bilo šta unesete

| Korak | Gdje | Vodič |
|---|---|---|
| Unesite naziv, adresu i logo firme | `Settings` → `Business Details` | [Instalacija i kreiranje poslovanja](/start/install/) |
| Postavite osnovnu valutu | `Settings` → `Currencies` → `Base Currency` | [Podešavanje valuta](/currencies/setup/) |
| Postavite formate datuma i brojeva | `Settings` → `Date & Number Format` | |
| Uključite kartice koje su vam potrebne | `Customize` | [Odaberite svoje kartice](/start/tabs/) |
| Instalirajte poreznu postavku za svoju zemlju, ako postoji | `Extensions` na gornjoj traci | [Ekstenzije](/customize/extensions/) |

## Izgradite okvir

| Korak | Gdje | Vodič |
|---|---|---|
| Kreirajte konta prihoda i rashoda | `Settings` → `Chart of Accounts` | [Kontni plan](/accountants/chart-of-accounts/) |
| Kreirajte šifre poreza, ako obračunavate porez ili tražite njegov odbitak | `Settings` → `Tax Codes` | [Šifre poreza](/tax/tax-codes/) |
| Dodajte bankovne i gotovinske račune | `Bank and Cash Accounts` | [Bankovni i gotovinski računi](/banking/bank-accounts/) |
| Dodajte vlasnike | `Capital Accounts` (konta kapitala) | [Konta kapitala](/assets/capital-accounts/) |
| Dodajte kupce i dobavljače | `Customers`, `Suppliers` | [Kupci](/sales/customers/), [Dobavljači](/purchases/suppliers/) |
| Dodajte artikle na zalihi, ako držite zalihe | `Inventory Items` | [Osnove zaliha](/inventory/basics/) |
| Dodajte zaposlenike i stavke platne liste, ako imate osoblje | `Employees`, `Settings` → `Payslip Items` | [Zaposlenici](/payroll/employees/) |
| Dodajte stalna sredstva | `Fixed Assets` | [Stalna sredstva](/assets/fixed-assets/) |

## Unesite svoje početno stanje

Preskočite ovo ako je firma tek osnovana.

Odaberite početni datum, obično prvi dan poslovne godine ili mjeseca. Zatim unesite šta je firma imala i dugovala dan prije toga.

| Korak | Gdje |
|---|---|
| Stanja u banci | `Settings` → `Starting Balances` → `Bank and Cash Accounts` |
| Neplaćene fakture kupaca | Unesite svaku na kartici `Sales Invoices` s njenim izvornim datumom |
| Neplaćeni računi dobavljača | Unesite svaki na kartici `Purchase Invoices` s njegovim izvornim datumom |
| Količine i nabavna vrijednost zaliha | `Settings` → `Starting Balances` → `Inventory Items` |
| Stalna sredstva: nabavna vrijednost i dosadašnja amortizacija | `Settings` → `Starting Balances` → `Fixed Assets` |
| Krediti, stanja vlasnika i druga konta bilansa stanja | `Settings` → `Starting Balances` |

Potpuna uputstva nalaze se u vodiču [Početna stanja](/accountants/starting-balances/).

## Uredite izgled dokumenata

| Korak | Gdje | Vodič |
|---|---|---|
| Uključite automatske brojeve faktura i zadane uslove plaćanja | `Form Defaults` na kartici `Sales Invoices` | [Liste i skupni alati](/customize/lists-and-bulk-tools/) |
| Dodajte uputstva za plaćanje na fakture | `Settings` → `Footers` | [Teme i podnožja](/customize/themes-and-footers/) |
| Podesite email | `Settings` → `Email Settings` | [Email](/customize/email/) |

## Zaštitite svoj rad

| Korak | Vodič |
|---|---|
| Napravite sigurnosnu kopiju i odlučite koliko često ćete je praviti | [Sigurnosna kopija i vraćanje podataka](/admin/backup/) |
| U serverskom ili cloud izdanju dodajte korisnike i odredite šta svaki smije raditi | [Korisnici i dozvole](/admin/users-and-permissions/) |

## Provjerite

Otvorite karticu `Summary`.

- Da li je stavka `Cash & cash equivalents` jednaka zbiru vaših stvarnih stanja u banci na početni datum, uvećanom ili umanjenom za ono što ste otad unijeli?
- Da li se stavke `Accounts receivable` i `Accounts payable` slažu s onim što vam duguju kupci i što vi dugujete dobavljačima?
- Postoji li red `Suspense`? Ako postoji, kliknite ga i ispravite ono što je u njemu. Pogledajte [Prolazni konto](/accountants/suspense/).
