---
title: "Nastavitev za resno delo"
navTitle: "Kontrolni seznam za nastavitev"
description: "Kontrolni seznam za nastavitev pravega podjetja v Managerju, v vrstnem redu, ki zahteva najmanj popravljanja."
sourceHash: "f716d3b98d47"
---
Ta seznam predelajte enkrat. Večina korakov vzame minuto. Pri vsakem je povezava do vodnika, ki ga razloži.

## Preden karkoli vnesete

| Korak | Kje | Vodnik |
|---|---|---|
| Vnesite ime, naslov in logotip podjetja | `Settings` → `Business Details` | [Namestitev in novo podjetje](/start/install/) |
| Nastavite valuto poslovanja | `Settings` → `Currencies` → `Base Currency` | [Nastavitev valut](/currencies/setup/) |
| Nastavite zapis datumov in števil | `Settings` → `Date & Number Format` | |
| Vklopite zavihke, ki jih potrebujete | `Customize` | [Izberite svoje zavihke](/start/tabs/) |
| Namestite davčne nastavitve za svojo državo, če obstajajo | `Extensions` v zgornji vrstici | [Razširitve](/customize/extensions/) |

## Postavite ogrodje

| Korak | Kje | Vodnik |
|---|---|---|
| Ustvarite konte prihodkov in stroškov | `Settings` → `Chart of Accounts` | [Kontni načrt](/accountants/chart-of-accounts/) |
| Ustvarite davčne kode, če davek obračunavate ali odbijate | `Settings` → `Tax Codes` | [Davčne kode](/tax/tax-codes/) |
| Dodajte bančne in gotovinske račune | `Bank and Cash Accounts` | [Bančni in gotovinski računi](/banking/bank-accounts/) |
| Dodajte lastnike | `Capital Accounts` | [Kapitalski računi](/assets/capital-accounts/) |
| Dodajte stranke in dobavitelje | `Customers`, `Suppliers` | [Stranke](/sales/customers/), [Dobavitelji](/purchases/suppliers/) |
| Dodajte artikle na zalogi, če imate zalogo | `Inventory Items` | [Osnove zalog](/inventory/basics/) |
| Dodajte zaposlene in postavke plačilne liste, če imate osebje | `Employees`, `Settings` → `Payslip Items` | [Zaposleni](/payroll/employees/) |
| Dodajte opredmetena sredstva | `Fixed Assets` | [Opredmetena sredstva](/assets/fixed-assets/) |

## Vnesite otvoritvene salde

Če je podjetje čisto novo, to preskočite.

Izberite začetni datum, običajno prvi dan poslovnega leta ali meseca. Nato vnesite, kaj je podjetje imelo in dolgovalo dan prej.

| Korak | Kje |
|---|---|
| Saldi na bančnih računih | `Settings` → `Starting Balances` → `Bank and Cash Accounts` |
| Neplačani računi strankam | Vsakega vnesite v `Sales Invoices` z izvirnim datumom |
| Neplačani računi dobaviteljev | Vsakega vnesite v `Purchase Invoices` z izvirnim datumom |
| Količine in nabavna vrednost zalog | `Settings` → `Starting Balances` → `Inventory Items` |
| Opredmetena sredstva: nabavna vrednost in dosedanja amortizacija | `Settings` → `Starting Balances` → `Fixed Assets` |
| Posojila, stanja lastnikov in drugi konti bilance stanja | `Settings` → `Starting Balances` |

Celotna navodila so v vodniku [Otvoritveni saldi](/accountants/starting-balances/).

## Uredite videz dokumentov

| Korak | Kje | Vodnik |
|---|---|---|
| Vklopite samodejno številčenje računov in privzete plačilne pogoje | `Form Defaults` na zavihku `Sales Invoices` | [Seznami in orodja za množično obdelavo](/customize/lists-and-bulk-tools/) |
| Na račune dodajte navodila za plačilo | `Settings` → `Footers` | [Teme in noge](/customize/themes-and-footers/) |
| Nastavite elektronsko pošto | `Settings` → `Email Settings` | [Elektronska pošta](/customize/email/) |

## Zavarujte svoje delo

| Korak | Vodnik |
|---|---|
| Naredite varnostno kopijo in se odločite, kako pogosto jo boste delali | [Varnostno kopiranje in obnovitev](/admin/backup/) |
| V strežniški ali oblačni izdaji dodajte uporabnike in določite, kaj sme kdo početi | [Uporabniki in pravice](/admin/users-and-permissions/) |

## Preverite

Odprite zavihek `Summary`.

- Ali je `Cash & cash equivalents` enako vsoti vaših dejanskih stanj na bankah na začetni datum, povečani ali zmanjšani za to, kar ste vnesli od takrat?
- Ali se `Accounts receivable` in `Accounts payable` ujemata s tem, kar vam dolgujejo stranke in kar vi dolgujete dobaviteljem?
- Ali je na zavihku vrstica `Suspense`? Če je, jo kliknite in popravite, kar je v njej. Glejte [Konto nerazvrščenih knjižb](/accountants/suspense/).
