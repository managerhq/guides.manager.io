---
title: "Sett opp en tjenestebedrift med én person"
navTitle: "En tjenestebedrift med én person"
description: "Et oppsett for frilansere, konsulenter, håndverkere og andre selvstendig næringsdrivende som selger tiden sin. Hvilke faner du slår på, hvilke kontoer du oppretter, og hva du kan utelate."
sourceHash: "dbb04d141310"
---
Dette oppsettet passer for deg som arbeider for deg selv og selger tjenester: regnskapsfører, advokat, konsulent, rørlegger, snekker, reparatør, designer, utvikler. Du har ikke varelager og ingen ansatte, du betaler vanligvis for ting når du kjøper dem, og du har ingen medeiere.

Du vil gi tilbud, fakturere, registrere tid og kostnader for hvert oppdrag, kreve inn avgift hvis du må, og se hva du har tjent. Alt nedenfor tar omtrent en halvtime.

## 1. Opprett bedriften

Opprett den og legg inn opplysningene dine og logoen: se [Installer og opprett en bedrift](/start/install/).

## 2. Slå på fanene

Klikk på `Customize` og kryss av for disse.

| Fane | Hvorfor |
|---|---|
| `Bank and Cash Accounts` | Enhver bedrift trenger minst ett sted der pengene er, selv om det er din egen lomme |
| `Receipts`, `Payments` | Penger inn og penger ut |
| `Customers`, `Sales Invoices` | For å fakturere kunder og se hvem som fortsatt skylder deg penger |
| `Capital Accounts` | For å registrere penger du setter inn i bedriften og tar ut av den |

Legg til disse bare hvis de er aktuelle.

| Fane eller innstilling | Legg den til hvis |
|---|---|
| `Sales Quotes` | Kundene forventer et tilbud, et prisoverslag eller et forslag før du begynner |
| `Billable Time` | Du tar betalt per time. Se [Fakturerbar tid og fakturerbare utgifter](/sales/billable-time/) |
| `Settings` → `Billable Expenses` | Du betaler for materialer eller andre kostnader på vegne av en kunde og fakturerer dem videre |
| `Expense Claims` | Du betaler ofte bedriftens kostnader med private penger. Se [Utlegg](/purchases/expense-claims/) |
| `Inter Account Transfers` | Du har mer enn én bank- eller kontantkonto og flytter penger mellom dem |
| `Fixed Assets` | Du eier utstyr, verktøy eller et kjøretøy som du avskriver. Se [Anleggsmidler](/assets/fixed-assets/) |
| `Suppliers`, `Purchase Invoices` | Du kjøper på kreditt og betaler leverandørenes fakturaer senere |

Er du usikker på en fane, lar du den være av. Du kan legge den til den dagen du trenger den.

## 3. Legg til bankkontoen din

Legg til hver konto bedriften bruker: se [Bank- og kontantkontoer](/banking/bank-accounts/). Et kredittkort for bedriften og en kontantkasse legges til på samme måte.

## 4. Opprett kontoene dine

Gå til `Settings` → `Chart of Accounts` og opprett inntekts- og utgiftskontoene du trenger. Hold listen kort.

| Type | Eksempler |
|---|---|
| Inntekter | «Honorarer», eller «Timearbeid» og «Fastprisarbeid» hvis du vil se dem hver for seg. «Andre inntekter» for det som dukker opp en sjelden gang |
| Utgifter | «Leie», «Telefon og internett», «Reiser», «Verktøy og utstyr», «Forsikring», «Honorarer til rådgivere», «Bankgebyrer» |

::: tip Følg skattemeldingen din
Se på utgiftskategoriene i skattemeldingen du leverer som selvstendig næringsdrivende, og gi utgiftskontoene dine navn etter dem. Ved årets slutt kan tallene føres rett inn.
:::

Kontoene som fanene trenger, legger Manager til når du bruker fanen for første gang: `Accounts receivable` med den første fakturaen din, `Billable time` med den første timeregistreringen. Du kan gi dem nytt navn, men ikke slette dem mens de er i bruk. For en eneeier betyr `Retained earnings` ganske enkelt det overskuddet du har latt stå igjen i bedriften. Du kan gjerne gi kontoen et annet navn, for eksempel «Eierens egenkapital». Se [Kontoplan](/accountants/chart-of-accounts/).

## 5. Legg til deg selv som eier

Åpne `Capital Accounts` og legg til én kapitalkonto i ditt eget navn. Penger du setter inn, er en innbetaling (i Manager kalt «Kvittering») mot den kontoen. Penger du tar ut til deg selv, er en betaling mot den. Ingen av delene er inntekt eller utgift. Se [Kapitalkontoer](/assets/capital-accounts/).

## 6. Avgift, hvis du krever den inn

Hvis du må legge omsetningsavgift, merverdiavgift (mva.) eller GST på tjenestene dine, oppretter du skattekodene under `Settings` → `Tax Codes` før den første fakturaen: se [Skattekoder](/tax/tax-codes/). Sjekk først `Extensions` på topplinjen, i tilfelle det finnes et oppsett for landet ditt. Er tjenestene dine ikke avgiftspliktige, hopper du over dette, og avgiftsfeltene holder seg ute av veien.

## 7. Få fakturaene til å se riktige ut

- Angi automatisk fakturanummerering og de vanlige betalingsbetingelsene dine med `Form Defaults` på fanen `Sales Invoices`.
- Legg bankopplysningene og betalingsinformasjonen din i en bunntekst: se [Temaer og bunntekster](/customize/themes-and-footers/).
- Sett opp [e-post](/customize/email/), slik at du kan sende fakturaer fra Manager.

## I det daglige

| Hva som skjer | Hva du registrerer |
|---|---|
| En kunde ber om en pris | Et pristilbud. Når kunden godtar det, bruker du `Copy to` for å lage fakturaen |
| Du arbeider på timebasis | Fakturerbar tid, fortløpende. Ta den med på fakturaen når du fakturerer kunden |
| Du fullfører et oppdrag | En faktura |
| Kunden betaler | En innbetaling mot fakturaen. Se [Få betalt](/sales/getting-paid/) |
| Du kjøper noe til bedriften fra bedriftens konto | En betaling, mot utgiftskontoen |
| Du kjøper noe til bedriften med dine egne penger | Et utlegg med deg selv i feltet `Paid by` |
| Du kjøper materialer til oppdraget for én kunde | En betaling mot `Billable expenses`, med kunden valgt |
| Du tar ut penger til deg selv | En betaling mot kapitalkontoen din |

## Hold det enkelt

- Hvis alle kunder betaler på stedet og ingen trenger faktura, kan du utelate `Customers` og `Sales Invoices` og registrere hvert salg som en innbetaling.
- Hvis du starter midt i et år, eller går over fra et annet program, legger du inn startsaldoene: se [Sett opp for alvor](/start/setup-checklist/).
- Usikker på hvordan noe vil oppføre seg? Prøv det først i en [testbedrift](/start/practice-business/).
