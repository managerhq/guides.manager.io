---
title: "Sett opp for alvor"
navTitle: "Sjekkliste for oppsett"
description: "En sjekkliste for å sette opp en virkelig bedrift i Manager, i den rekkefølgen som gir minst dobbeltarbeid."
sourceHash: "f716d3b98d47"
---
Gå gjennom denne listen én gang. De fleste stegene tar et minutt. Hvert steg lenker til veiledningen som forklarer det.

## Før du registrerer noe

| Steg | Hvor | Veiledning |
|---|---|---|
| Legg inn bedriftens navn, adresse og logo | `Settings` → `Business Details` | [Installer og opprett en bedrift](/start/install/) |
| Angi basisvalutaen | `Settings` → `Currencies` → `Base Currency` | [Sett opp valutaer](/currencies/setup/) |
| Angi dato- og tallformat | `Settings` → `Date & Number Format` | |
| Slå på fanene du trenger | `Customize` | [Velg fanene dine](/start/tabs/) |
| Installer avgiftsoppsettet for landet ditt, hvis det finnes | `Extensions` på topplinjen | [Utvidelser](/customize/extensions/) |

## Bygg rammeverket

| Steg | Hvor | Veiledning |
|---|---|---|
| Opprett inntekts- og utgiftskontoer | `Settings` → `Chart of Accounts` | [Kontoplan](/accountants/chart-of-accounts/) |
| Opprett skattekoder, hvis du krever inn eller trekker fra avgift | `Settings` → `Tax Codes` | [Skattekoder](/tax/tax-codes/) |
| Legg til bank- og kontantkontoer | `Bank and Cash Accounts` | [Bank- og kontantkontoer](/banking/bank-accounts/) |
| Legg til eierne | `Capital Accounts` | [Kapitalkontoer](/assets/capital-accounts/) |
| Legg til kunder og leverandører | `Customers`, `Suppliers` | [Kunder](/sales/customers/), [Leverandører](/purchases/suppliers/) |
| Legg til lagervarer, hvis du har varelager | `Inventory Items` | [Grunnleggende om lager](/inventory/basics/) |
| Legg til ansatte og lønnsslippelementer, hvis du har ansatte | `Employees`, `Settings` → `Payslip Items` | [Ansatte](/payroll/employees/) |
| Legg til anleggsmidler | `Fixed Assets` | [Anleggsmidler](/assets/fixed-assets/) |

## Legg inn startsaldoene

Hopp over dette hvis bedriften er helt ny.

Velg en startdato, vanligvis den første dagen i et regnskapsår eller i en måned. Legg deretter inn hva bedriften eide og skyldte dagen før.

| Steg | Hvor |
|---|---|
| Banksaldoer | `Settings` → `Starting Balances` → `Bank and Cash Accounts` |
| Ubetalte fakturaer til kunder | Registrer hver av dem under `Sales Invoices` med den opprinnelige datoen |
| Ubetalte kjøpsfakturaer (i Manager kalt «Transport fakturaer») | Registrer hver av dem under `Purchase Invoices` med den opprinnelige datoen |
| Lagerbeholdning og kostpris | `Settings` → `Starting Balances` → `Inventory Items` |
| Anleggsmidler: kostpris og avskrivning så langt | `Settings` → `Starting Balances` → `Fixed Assets` |
| Lån, eiernes saldoer og andre balansekontoer | `Settings` → `Starting Balances` |

Fullstendige instruksjoner står i [Startsaldoer](/accountants/starting-balances/).

## Få dokumentene til å se riktige ut

| Steg | Hvor | Veiledning |
|---|---|---|
| Slå på automatisk fakturanummerering og standard betalingsbetingelser | `Form Defaults` på fanen `Sales Invoices` | [Lister og masseverktøy](/customize/lists-and-bulk-tools/) |
| Legg til betalingsinformasjon på fakturaene | `Settings` → `Footers` | [Temaer og bunntekster](/customize/themes-and-footers/) |
| Sett opp e-post | `Settings` → `Email Settings` | [E-post](/customize/email/) |

## Beskytt arbeidet ditt

| Steg | Veiledning |
|---|---|
| Ta en sikkerhetskopi, og bestem hvor ofte du skal ta en | [Sikkerhetskopiering og gjenoppretting](/admin/backup/) |
| I server- eller skyutgaven: legg til brukere og angi hva hver av dem får gjøre | [Brukere og tillatelser](/admin/users-and-permissions/) |

## Kontroller oppsettet

Åpne fanen `Summary`.

- Er `Cash & cash equivalents` lik summen av de virkelige banksaldoene dine på startdatoen, pluss eller minus det du har registrert siden?
- Stemmer `Accounts receivable` og `Accounts payable` med det kundene skylder deg, og det du skylder leverandørene?
- Finnes det en linje som heter `Suspense`? Klikk i så fall på den og rett opp det som ligger der. Se [Kontoen Avregning](/accountants/suspense/).
