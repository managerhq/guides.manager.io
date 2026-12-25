---
title: "Postavite pravo preduzeće"
navTitle: "Kontrolna lista za postavku"
description: "Kontrolna lista za postavku stvarnog preduzeća u Manageru, redosledom koji zahteva najmanje naknadnih ispravki."
sourceHash: "f716d3b98d47"
---
Prođite kroz ovu listu jednom. Većina koraka traje minut. Svaki vodi do vodiča koji ga objašnjava.

## Pre nego što bilo šta unesete

| Korak | Gde | Vodič |
|---|---|---|
| Unesite ime, adresu i logo preduzeća | `Settings` → `Business Details` | [Instalacija i novo preduzeće](/start/install/) |
| Podesite osnovnu valutu | `Settings` → `Currencies` → `Base Currency` | [Podešavanje valuta](/currencies/setup/) |
| Podesite formate datuma i brojeva | `Settings` → `Date & Number Format` | |
| Uključite tabove koji su vam potrebni | `Customize` | [Izaberite tabove](/start/tabs/) |
| Instalirajte poresku postavku za svoju zemlju, ako postoji | `Extensions` na gornjoj traci | [Dodaci](/customize/extensions/) |

## Izgradite okvir

| Korak | Gde | Vodič |
|---|---|---|
| Napravite konta prihoda i troškova | `Settings` → `Chart of Accounts` | [Kontni okvir](/accountants/chart-of-accounts/) |
| Napravite poreske šifre, ako obračunavate porez ili tražite njegov povraćaj | `Settings` → `Tax Codes` | [Poreske šifre](/tax/tax-codes/) |
| Dodajte bankarske i gotovinske račune | `Bank and Cash Accounts` | [Bankarski i gotovinski računi](/banking/bank-accounts/) |
| Dodajte vlasnike | `Capital Accounts` | [Računi kapitala](/assets/capital-accounts/) |
| Dodajte kupce i dobavljače | `Customers`, `Suppliers` | [Kupci](/sales/customers/), [Dobavljači](/purchases/suppliers/) |
| Dodajte stavke zaliha, ako držite zalihe | `Inventory Items` | [Osnove zaliha](/inventory/basics/) |
| Dodajte zaposlene i stavke platne liste, ako imate osoblje | `Employees`, `Settings` → `Payslip Items` | [Zaposleni](/payroll/employees/) |
| Dodajte stalnu imovinu | `Fixed Assets` | [Stalna imovina i amortizacija](/assets/fixed-assets/) |

## Unesite početno stanje

Preskočite ovo ako je preduzeće potpuno novo.

Izaberite datum početka, obično prvi dan poslovne godine ili meseca. Zatim unesite šta je preduzeće imalo i dugovalo dan ranije.

| Korak | Gde |
|---|---|
| Stanja u banci | `Settings` → `Starting Balances` → `Bank and Cash Accounts` |
| Neplaćene fakture kupcima | Unesite svaku u `Sales Invoices` s njenim originalnim datumom |
| Neplaćene fakture dobavljača | Unesite svaku u `Purchase Invoices` s njenim originalnim datumom |
| Količine i nabavna vrednost zaliha | `Settings` → `Starting Balances` → `Inventory Items` |
| Stalna imovina: nabavna vrednost i dosadašnja amortizacija | `Settings` → `Starting Balances` → `Fixed Assets` |
| Zajmovi, stanja vlasnika i ostala konta bilansa stanja | `Settings` → `Starting Balances` |

Potpuna uputstva su u vodiču [Početna stanja](/accountants/starting-balances/).

## Neka dokumenti izgledaju kako treba

| Korak | Gde | Vodič |
|---|---|---|
| Uključite automatske brojeve faktura i podrazumevane uslove plaćanja | `Form Defaults` na tabu `Sales Invoices` | [Liste i alati za grupnu obradu](/customize/lists-and-bulk-tools/) |
| Dodajte uputstva za plaćanje na fakture | `Settings` → `Footers` | [Teme i podnožja](/customize/themes-and-footers/) |
| Podesite e-poštu | `Settings` → `Email Settings` | [E-pošta](/customize/email/) |

## Zaštitite svoj rad

| Korak | Vodič |
|---|---|
| Napravite rezervnu kopiju i odlučite koliko često ćete je praviti | [Rezervna kopija i vraćanje podataka](/admin/backup/) |
| U serverskom ili cloud izdanju dodajte korisnike i odredite šta svako od njih sme da radi | [Korisnici i dozvole](/admin/users-and-permissions/) |

## Proverite

Otvorite tab `Summary`.

- Da li je `Cash & cash equivalents` jednako zbiru vaših stvarnih stanja u banci na datum početka, uvećanom ili umanjenom za ono što ste otad uneli?
- Da li se `Accounts receivable` i `Accounts payable` slažu s onim što vam kupci duguju i što vi dugujete dobavljačima?
- Postoji li red `Suspense`? Ako postoji, kliknite na njega i ispravite ono što je u njemu. Pogledajte [Privremeni račun](/accountants/suspense/).
