---
title: "Visi skirtukai"
description: "Žinynas: visi skirtukai ta tvarka, kuria jie rodomi, kam kiekvienas skirtas, ko jam reikia ir kuriame vadove jis aprašytas."
sourceHash: "befda6fa3c38"
---
Skirtukai įjungiami ir išjungiami mygtuku `Customize`, esančiu po skirtukų sąrašu. Keturi yra įjungti visada. Skirtukas, kuriame yra įrašų, lieka matomas net ir nuėmus jo žymėjimą. Žr. [Pasirinkite skirtukus](/start/tabs/).

| Skirtukas | Kas jame registruojama | Ar keičia sąskaitas | Ko reikia | Vadovas |
|---|---|---|---|---|
| `Summary` | – | – | Visada įjungtas | [Skirtukas „Santrauka“](/reports/summary/) |
| `Bank and Cash Accounts` | Banko sąskaitos, kasos, kortelės | – | | [Banko ir grynųjų pinigų sąskaitos](/banking/bank-accounts/) |
| `Receipts` | Gauti pinigai | Taip | `Bank and Cash Accounts` | [Įplaukos ir mokėjimai](/banking/receipts-and-payments/) |
| `Payments` | Sumokėti pinigai | Taip | `Bank and Cash Accounts` | [Įplaukos ir mokėjimai](/banking/receipts-and-payments/) |
| `Inter Account Transfers` | Pinigai, pervesti tarp jūsų sąskaitų | Taip | `Bank and Cash Accounts` | [Pervedimai tarp sąskaitų](/banking/transfers/) |
| `Bank Reconciliations` | Išrašų likučiai, su kuriais tikrinama | Ne | `Bank and Cash Accounts` | [Banko sąskaitos suderinimas](/banking/reconciliation/) |
| `Expense Claims` | Išlaidos, kurias kas nors apmokėjo asmeniškai | Taip | | [Avanso apyskaitos](/purchases/expense-claims/) |
| `Customers` | Tie, kuriems parduodate skolon | – | | [Klientai](/sales/customers/) |
| `Sales Quotes` | Pasiūlymai klientams | Ne | `Customers` | [Pasiūlymai ir užsakymai](/sales/quotes-and-orders/) |
| `Sales Orders` | Klientų užsakymai | Ne | `Customers` | [Pasiūlymai ir užsakymai](/sales/quotes-and-orders/) |
| `Sales Invoices` | Klientams išrašytos sąskaitos faktūros | Taip | `Customers` | [Pardavimo sąskaitos faktūros](/sales/sales-invoices/) |
| `Credit Notes` | Klientų skolų sumažinimai | Taip | `Sales Invoices` | [Kreditinės sąskaitos ir pinigų grąžinimas](/sales/credit-notes/) |
| `Late Payment Fees` | Mokesčiai už pradelstas sąskaitas faktūras | Taip | `Sales Invoices` | [Delspinigiai ir ankstyvo mokėjimo nuolaidos](/sales/late-fees-and-discounts/) |
| `Delivery Notes` | Klientams perduotos prekės | Ne | `Customers` | [Pristatymo aktai](/sales/delivery-notes/) |
| `Billable Time` | Valandos, už kurias reikia išrašyti sąskaitą faktūrą | Taip | `Sales Invoices` | [Apmokamas laikas ir klientui perrašomos išlaidos](/sales/billable-time/) |
| `Withholding Tax Receipts` | Klientų pateiktos mokesčio pažymos | Taip | `Sales Invoices` | [Išskaičiuojamasis mokestis](/tax/withholding-tax/) |
| `Suppliers` | Tie, iš kurių perkate skolon | – | | [Tiekėjai](/purchases/suppliers/) |
| `Purchase Quotes` | Tiekėjų pasiūlymai | Ne | `Suppliers` | [Užsakymai ir prekių įplaukos](/purchases/purchase-orders/) |
| `Purchase Orders` | Jūsų užsakymai tiekėjams | Ne | `Suppliers` | [Užsakymai ir prekių įplaukos](/purchases/purchase-orders/) |
| `Purchase Invoices` | Tiekėjų sąskaitos faktūros | Taip | `Suppliers` | [Pirkimo sąskaitos faktūros](/purchases/purchase-invoices/) |
| `Debit Notes` | Jūsų skolų sumažinimai | Taip | `Purchase Invoices` | [Debetiniai dokumentai](/purchases/debit-notes/) |
| `Goods Receipts` | Gautos prekės | Ne | `Suppliers` | [Užsakymai ir prekių įplaukos](/purchases/purchase-orders/) |
| `Inventory Items` | Prekės, kurias laikote sandėlyje | – | | [Atsargų pagrindai](/inventory/basics/) |
| `Inventory Transfers` | Atsargos, perkeltos iš vienos vietos į kitą | Ne | `Inventory Items` | [Vietos, pervedimai ir nurašymai](/inventory/locations-and-write-offs/) |
| `Inventory Write-offs` | Prarastos arba sunaudotos atsargos | Taip | `Inventory Items` | [Vietos, pervedimai ir nurašymai](/inventory/locations-and-write-offs/) |
| `Production Orders` | Pagamintos prekės | Taip | `Inventory Items` | [Rinkiniai ir gamybos užsakymai](/inventory/kits-and-production/) |
| `Projects` | Darbai, kurių pelną norite matuoti | – | | [Skyriai ir projektai](/accountants/divisions-and-projects/) |
| `Employees` | Žmonės, kuriems mokate atlyginimą | – | | [Darbuotojai](/payroll/employees/) |
| `Payslips` | Laikotarpio darbo užmokestis | Taip | `Employees` | [Algalapiai](/payroll/payslips/) |
| `Investments` | Turimi vertybiniai popieriai | – | | [Investicijos](/assets/investments/) |
| `Fixed Assets` | Įranga, transporto priemonės, pastatai | – | | [Ilgalaikis turtas](/assets/fixed-assets/) |
| `Depreciation Entries` (ilgalaikio turto) | Priskaičiuotas nusidėvėjimas | Taip | `Fixed Assets` | [Ilgalaikis turtas](/assets/fixed-assets/) |
| `Intangible Assets` | Programinė įranga, licencijos, prestižas | – | | [Nematerialusis turtas](/assets/intangible-assets/) |
| `Amortization Entries` (nematerialiojo turto; Manager abu skirtukus vadina vienodai) | Priskaičiuota amortizacija | Taip | `Intangible Assets` | [Nematerialusis turtas](/assets/intangible-assets/) |
| `Capital Accounts` | Savininkų dalys | – | | [Kapitalo sąskaitos](/assets/capital-accounts/) |
| `Special Accounts` | Paskolos, užstatai ir panašiai | – | | [Specialios sąskaitos](/assets/special-accounts/) |
| `Journal Entries` | Rankiniai debeto ir kredito įrašai | Taip | Visada įjungtas | [Žurnalo įrašai](/accountants/journal-entries/) |
| `Folders` | Vietos failams, kurie nepriklauso vienai konkrečiai operacijai, pridėti | Ne | | [Sąrašai ir masiniai įrankiai](/customize/lists-and-bulk-tools/) |
| `Reports` | Išsaugotos ataskaitos | – | Visada įjungtas | [Visos ataskaitos](/reports/all-reports/) |
| `Settings` | Sąranka | – | Visada įjungtas | [Visi nustatymai](/reference/settings/) |

Stulpelis „Ar keičia sąskaitas“ nurodo, ar skirtuko įrašai keičia jūsų finansinių ataskaitų likučius. Skirtukuose, pažymėtuose „–“, yra pagrindiniai duomenys (klientai, prekės, turtas) arba ekranai, o ne operacijos.

## Kai tai, ko ieškote, nėra skirtukas

Kai kurie dalykai, kurių žmonės ieško tarp skirtukų, yra nustatymai arba sąskaitos:

| Ko ieškote | Kas tai yra |
|---|---|
| Apmokestinamos išlaidos | Sąskaita, įjungiama per `Settings` → `Billable Expenses` |
| Ne atsargų prekės, atsargų rinkiniai | `Settings` |
| Pasikartojančios operacijos | `Settings` → `Recurring Transactions` |
| Mokesčių kodai, valiutos, sąskaitų planas | `Settings` |
| Banko taisyklės | `Settings` → `Bank Rules` |
| Naudotojai | Viršutinė juosta, serverio ir debesijos leidimuose |
