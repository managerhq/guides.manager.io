---
title: "Sæt dit rigtige regnskab op"
navTitle: "Tjekliste til opsætning"
description: "En tjekliste til at sætte en rigtig virksomhed op i Manager, i den rækkefølge, der giver mindst dobbeltarbejde."
sourceHash: "f716d3b98d47"
---
Gennemgå denne liste én gang. De fleste trin tager et minut. Hvert trin henviser til den vejledning, der forklarer det.

## Før du indtaster noget

| Trin | Hvor | Vejledning |
|---|---|---|
| Indtast virksomhedens navn, adresse og logo | `Settings` → `Business Details` | [Installér og opret en virksomhed](/start/install/) |
| Vælg basisvaluta | `Settings` → `Currencies` → `Base Currency` | [Opsætning af valutaer](/currencies/setup/) |
| Vælg dato- og talformater | `Settings` → `Date & Number Format` | |
| Slå de faner til, du har brug for | `Customize` | [Vælg dine faner](/start/tabs/) |
| Installér momsopsætningen til dit land, hvis der findes en | `Extensions` i den øverste bjælke | [Udvidelser](/customize/extensions/) |

## Byg grundstrukturen

| Trin | Hvor | Vejledning |
|---|---|---|
| Opret indtægts- og udgiftskonti | `Settings` → `Chart of Accounts` | [Kontoplan](/accountants/chart-of-accounts/) |
| Opret momskoder, hvis du opkræver eller fradrager moms | `Settings` → `Tax Codes` | [Momskoder](/tax/tax-codes/) |
| Tilføj bank- og kontantkonti | `Bank and Cash Accounts` | [Bank- og kontantkonti](/banking/bank-accounts/) |
| Tilføj ejerne | `Capital Accounts` | [Kapitalkonti](/assets/capital-accounts/) |
| Tilføj kunder og leverandører | `Customers`, `Suppliers` | [Kunder](/sales/customers/), [Leverandører](/purchases/suppliers/) |
| Tilføj lagervarer, hvis du har varelager | `Inventory Items` | [Grundlæggende om lager](/inventory/basics/) |
| Tilføj medarbejdere og lønarter, hvis du har personale | `Employees`, `Settings` → `Payslip Items` | [Medarbejdere](/payroll/employees/) |
| Tilføj anlægsaktiver | `Fixed Assets` | [Anlægsaktiver](/assets/fixed-assets/) |

## Få din åbningsstilling ind

Spring dette over, hvis virksomheden er helt ny.

Vælg en startdato, som regel den første dag i et regnskabsår eller i en måned. Indtast derefter, hvad virksomheden ejede og skyldte dagen før.

| Trin | Hvor |
|---|---|
| Banksaldi | `Settings` → `Starting Balances` → `Bank and Cash Accounts` |
| Ubetalte fakturaer til kunder | Indtast hver enkelt i `Sales Invoices` med dens oprindelige dato |
| Ubetalte fakturaer fra leverandører | Indtast hver enkelt i `Purchase Invoices` med dens oprindelige dato |
| Lagerbeholdninger og kostpris | `Settings` → `Starting Balances` → `Inventory Items` |
| Anlægsaktiver: anskaffelsessum og afskrivninger indtil nu | `Settings` → `Starting Balances` → `Fixed Assets` |
| Lån, ejernes saldi og andre balancekonti | `Settings` → `Starting Balances` |

Den fulde vejledning står i [Udgangsbalancer](/accountants/starting-balances/).

## Få dokumenterne til at se rigtige ud

| Trin | Hvor | Vejledning |
|---|---|---|
| Slå automatiske fakturanumre og standardbetalingsbetingelser til | `Form Defaults` på fanen `Sales Invoices` | [Lister og masseværktøjer](/customize/lists-and-bulk-tools/) |
| Tilføj en betalingsvejledning på fakturaerne | `Settings` → `Footers` | [Temaer og sidefødder](/customize/themes-and-footers/) |
| Sæt e-mail op | `Settings` → `Email Settings` | [E-mail](/customize/email/) |

## Beskyt dit arbejde

| Trin | Vejledning |
|---|---|
| Tag en backup, og beslut, hvor ofte du vil tage en | [Backup og gendannelse](/admin/backup/) |
| I server- eller cloududgaven: tilføj brugere, og bestem, hvad hver enkelt må | [Brugere og rettigheder](/admin/users-and-permissions/) |

## Kontrollér det

Åbn fanen `Summary`.

- Er `Cash & cash equivalents` lig med summen af dine rigtige banksaldi på startdatoen, plus eller minus det, du har indtastet siden?
- Stemmer `Accounts receivable` og `Accounts payable` med det, kunderne skylder dig, og det, du skylder leverandørerne?
- Er der en linje, der hedder `Suspense`? Så klik på den, og ret det, der står på den. Se [Kontoen »Til kontrolkonto«](/accountants/suspense/).
