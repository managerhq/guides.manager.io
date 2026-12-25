---
title: "Startsaldoer"
description: "Slik tar du en eksisterende bedrift inn i Manager. Velg en startdato og legg inn det du eide og skyldte den dagen."
sourceHash: "54928ee58f72"
---
En helt ny bedrift har ingenting å ta med seg inn: hopp over denne veiledningen. En bedrift som allerede finnes, har banksaldoer, ubetalte fakturaer, varelager, utstyr og gjeld den dagen den begynner å bruke Manager. Det er startsaldoene.

## Velg en startdato

Velg dagen som alle transaksjoner skal føres i Manager fra og med. Den første dagen i et regnskapsår er enklest, for da kan du hente tallene fra fjorårets utgående balanse. Den første dagen i en hvilken som helst måned går også.

Startsaldoene dine er saldoene **ved slutten av dagen før**.

Manager har ikke noe felt for startdatoen. Startsaldoene plasseres ganske enkelt foran alle daterte transaksjoner. Du holder deg til startdatoen ved å la være å legge inn vanlige transaksjoner som er datert før den.

## Hvor startsaldoene legges inn

Gå til `Settings` → `Starting Balances`. Skjermbildet viser en seksjon for hver type konto som kan ha en startsaldo. Åpne en seksjon og klikk på `New Starting Balance`.

| Seksjon | Hva du legger inn |
|---|---|
| `Bank and Cash Accounts` | Kontoen og `Cleared balance`: saldoen på kontoutskriften ved starten |
| `Sales Invoices` | For en faktura som var delvis betalt før starten: fakturaen og `Partial payment` |
| `Purchase Invoices` | Det samme, for kjøpsfakturaer (i Manager kalt «Transport fakturaer») |
| `Inventory Items` | Antall og `Average cost` for hver vare |
| `Fixed Assets` | `Acquisition cost` og `Accumulated depreciation` for hvert anleggsmiddel |
| `Intangible Assets` | Anskaffelseskostnad og akkumulerte avskrivninger |
| `Investments` | Antall og `Market price` |
| `Employees` | Om saldoen er `Debit` eller `Credit`, og beløpet |
| `Capital Accounts` | `Debit` eller `Credit`, og beløpet |
| `Special Accounts` | `Debit` eller `Credit`, og beløpet |
| `Balance Sheet Accounts` | For kontoer du har opprettet selv: `Debit` eller `Credit`, og beløpet |
| `Exchange Rates` | Kursen for hver utenlandsk valuta ved starten |

Inntekts- og utgiftskontoer har ingen startsaldoer. De starter på null.

::: tip Debet eller kredit?
Eiendeler er debet. Gjeld og egenkapital er kredit. Et lån du skylder, er altså kredit. Lønn du skylder en ansatt, er kredit. Penger en ansatt skylder deg, er debet.
:::

## Bankkontoer

Legg inn saldoen som står på kontoutskriften ved slutten av dagen før startdatoen, i `Cleared balance`.

Hvis sjekker du hadde skrevet ut, eller innskudd du hadde gjort, ennå ikke sto på kontoutskriften, legger du inn hver av dem som en vanlig betaling eller innbetaling (i Manager kalt «Kvittering»), datert den dagen den ble utstedt, og lar den stå som ventende. Se [Bankavstemming](/banking/reconciliation/).

Kontroller på fanen `Bank and Cash Accounts`. `Cleared balance` skal være lik kontoutskriften, og `Actual balance` skal være lik saldoen i det gamle regnskapet ditt, med `Pending deposits` og `Pending withdrawals` som forskjellen.

## Kunder og leverandører

Det finnes ikke én samlet «inngående saldo» for en kunde. Manager må vite hvilke fakturaer som er ubetalte, slik at betalinger kan kobles til dem og kontoutdrag og aldersfordelte rapporter blir riktige.

1. For hver faktura som var ubetalt ved starten, oppretter du den på fanen `Sales Invoices` med sin **opprinnelige** fakturadato, forfallsdato og referanse.
2. Hvis en faktura var delvis betalt, går du til `Settings` → `Starting Balances` → `Sales Invoices`, klikker på `New Starting Balance`, velger fakturaen og legger inn beløpet som allerede var mottatt, i `Partial payment`.

Gjør det samme for leverandører med `Purchase Invoices`.

En kunde som hadde betalt deg på forskudd, eller som du skyldte en tilbakebetaling, legges inn som en kreditnota.

::: warning Gamle fakturaer og årets overskudd
En faktura som er datert før startdatoen, har inntekten sin på den tidligere datoen. Hvis fanen `Summary` viser all tid, er den inntekten med i overskuddstallet. Sett perioden for Sammendrag til inneværende regnskapsår for å holde den utenfor: klikk på `Edit` på fanen `Summary`, kryss av for `Show balances for specified period` og sett datoene. Se [Fanen Sammendrag](/reports/summary/).
:::

## Varelager

For hver vare, under `Settings` → `Starting Balances` → `Inventory Items`:

1. Velg varen i `Inventory Item`.
2. Kryss av for `Qty on hand` og legg inn antallet på hvert lagersted.
3. Hvis du hadde kjøpt varer som ikke var kommet, krysser du av for `Qty to receive` og legger dem inn per leverandør. Hvis du hadde solgt varer du ikke hadde levert, krysser du av for `Qty to deliver` og legger dem inn per kunde.
4. Legg inn `Average cost` per enhet. Manager viser `Qty owned` og `Total cost`.

Legg deretter inn en enhetskostnad for varen, slik at de første salgene dine får en kostnad: se [Kostnadsberegning av lager](/inventory/costing/).

::: warning Gamle fakturaer flytter også varer
En ubetalt faktura som du legger inn med den opprinnelige datoen, teller fortsatt med lagervarene sine. En gammel salgsfaktura tar enhetene sine ut av lageret, og en gammel kjøpsfaktura legger enhetene sine inn på lageret, i tillegg til startsaldoen. Startantallet for en vare er derfor antallet **før** disse fakturaene:

- legg enhetene på gamle ubetalte salgsfakturaer til det du telte, og
- hold enhetene på gamle ubetalte kjøpsfakturaer utenfor.

Hvis varene allerede var utlevert eller mottatt, krysser du av for `Also acts as delivery note` eller `Also acts as goods receipt` på den gamle fakturaen. Kontroller deretter at `Qty on hand` på fanen `Inventory Items` er lik det som faktisk sto på hyllen på startdatoen.
:::

## Anleggsmidler

Opprett først hvert anleggsmiddel på fanen `Fixed Assets`. Legg deretter inn den opprinnelige `Acquisition cost` og `Accumulated depreciation` frem til startdatoen under `Starting Balances` → `Fixed Assets`. Differansen er den bokførte verdien.

## Alt annet i balansen

Lån, skyldig avgift, påløpte kostnader, forskuddsbetalinger: opprett kontoen i kontoplanen, og legg deretter inn saldoen under `Balance Sheet Accounts`.

For `Tax payable` er det enkleste å legge inn det du skyldte skattemyndighetene ved starten, som kredit på den kontoen.

## Slik går det i balanse

Hver startsaldo fører motposten sin på opptjent egenkapital (`Retained earnings` i Manager) automatisk. Du legger aldri inn et utligningsbeløp, og ingenting er «i ubalanse» mens du er halvveis.

Når du har lagt inn alt, er `Retained earnings` lik eiendeler minus gjeld minus eiernes kapital ved starten, og det er det den skal være.

## Kontroller arbeidet ditt

1. Åpne `Reports` → `Balance Sheet` og opprett en rapport datert dagen før startdatoen.
2. Sammenlign den linje for linje med den utgående balansen fra det gamle systemet.
3. Sammenlign summen av `Accounts receivable` med den gamle listen over ubetalte kundefakturaer, og `Accounts payable` med ubetalte kjøpsfakturaer.

Hvis `Retained earnings` avviker fra det gamle systemet, er det noe som mangler eller er lagt inn på feil side, eller så gikk ikke den gamle balansen opp. Finn årsaken og rett den startsaldoen. Ikke før en korreksjon på `Retained earnings` for å tvinge tallene til å stemme: det skjuler feilen og etterlater en annen konto med feil saldo.

## Hvis det gamle systemet kan eksportere en saldobalanse

Bruk den som sjekkliste. Hver balanselinje i den må ende opp i Manager gjennom en av seksjonene ovenfor. Resultatlinjer i en saldobalanse ved årsslutt ligger allerede i opptjent egenkapital og legges ikke inn.

Hvis du starter midt i et år og vil ha årets inntekter og kostnader hittil inn i Manager, kan du enten legge inn transaksjonene siden året begynte, eller føre én postering datert dagen før startdatoen med hittil-i-år-summene for hver inntekts- og utgiftskonto, motpostert på `Retained earnings`.
