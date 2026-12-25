---
title: "Kontoplan"
description: "Slik bygger du opp listen over kontoer. Grupper, delsummer, kontoene Manager legger til selv, og hvordan oppsettet styrer rapportene dine."
sourceHash: "ec0c81c82ef0"
---
Kontoplanen er listen over kontoene som transaksjonene dine sorteres på. I Manager er den også oppsettet for fanen `Summary`, balansen og resultatregnskapet: rekkefølgen du setter her, er rekkefølgen de vises i.

Åpne den under `Settings` → `Chart of Accounts`.

## To sider

Skjermbildet har to paneler.

| Panel | Inneholder | Knapper |
|---|---|---|
| `Balance Sheet` | Tre faste overskrifter: `Assets`, `Liabilities`, `Equity` | `New Group`, `New Account` |
| `Profit and Loss Statement` | Inntekts- og utgiftsgruppene og -kontoene dine | `New Group`, `New Account`, `New Total` |

Hver rad har en `Edit`-knapp og piler for å flytte den opp eller ned.

Det er ingen «kontotype» å velge. En konto er en eiendel fordi du har lagt den under `Assets`. Den er en kostnad fordi du har lagt den i en utgiftsgruppe.

`Assets` og `Liabilities` kan ikke gis nytt navn. Det kan `Equity`: klikk på `Edit` ved siden av den for å kalle den for eksempel «Medlemmenes midler» for en klubb eller «Akkumulerte midler» for en veldedig organisasjon.

## Planlegg før du bygger

Kontoplanen avgjør hva rapportene kan fortelle deg, så bruk noen minutter på den før du legger inn transaksjoner.

- **Ta utgangspunkt i skjemaene du må levere.** Hvis skattemeldingen spør etter bilkostnader og reisekostnader hver for seg, lager du egne kontoer for dem. Det er langt enklere å føre på kontoer som svarer til skjemaet, enn å splitte én konto når fristen nærmer seg.
- **Tenk over hva du vil sammenligne.** Lag én konto for hvert tall du vil se måned mot måned eller år mot år. Ikke samle detaljer du aldri kommer til å bruke.
- **Lag kontoer som varer.** En konto som har transaksjoner, kan ikke slettes. «Arrangementer» er en god konto. «Veldedighetsmiddag 2026» er det ikke: den står fortsatt i oppstillingene dine mange år senere. Bruk et [prosjekt](/accountants/divisions-and-projects/) til engangsjobber, og lag aldri en konto per kunde.
- **Skriv ned hva som hører hjemme hvor.** Én linje per konto som sier hvilke transaksjoner som skal føres der, hjelper den som fører regnskapet etter deg.

::: tip Prøv i en testbedrift
Opprett en bedrift til, bygg kontoplanen der og legg inn en håndfull typiske transaksjoner. Se på `Summary` og rapportene. Det er enklere å kaste en testbedrift enn å omorganisere et ekte regnskap.
:::

## Legg til en inntekts- eller utgiftskonto

1. Klikk på `New Account` på siden `Profit and Loss Statement`.
2. Fyll ut skjemaet og klikk på `Create`.

| Felt | Hva det gjør |
|---|---|
| `Name` | Hva kontoen heter på skjermen og i rapporter |
| `Code` | Valgfritt. Bruker du koder, vises kontoen som «Kode - Navn» i lister |
| `Group` | Hvilken gruppe den ligger i. En konto uten gruppe vises under `Uncategorized` |
| `Cash Flow Statement` | Om bevegelsene regnes som drifts-, investerings- eller finansieringsaktiviteter |
| `Autofill` → `Line description` | Tekst som settes inn på en linje når denne kontoen velges |
| `Autofill` → `Tax Code` | Skattekode som settes inn på en linje når denne kontoen velges. Vises når du har en skattekode |
| `Inactive` | Skjuler kontoen fra lister uten å røre historikken |

::: tip Begynn med få kontoer
Opprett en konto når du ville ønsket å se summen av den i en rapport. «Utgifter til motoriserte kjøretøy» er nyttig. En egen konto for hvert kjøretøy er det sjelden: bruk [prosjekter eller avdelinger](/accountants/divisions-and-projects/) eller et egendefinert felt til det.
:::

## Grupper og summer på resultatsiden

Grupper samler kontoer under en overskrift med en delsum. Når du oppretter en gruppe, angir du om den er en `Income group`, en `Expense group` eller en `Subgroup of` en annen gruppe.

`New Total` legger til en linje med løpende sum mellom gruppene. Slik får du et resultatregnskap i flere trinn:

| Linje | Type |
|---|---|
| Salg | Inntektsgruppe |
| Varekostnad | Utgiftsgruppe |
| **Bruttofortjeneste** | Sum |
| Driftskostnader | Utgiftsgruppe |
| **Driftsresultat** | Sum |
| Andre inntekter | Inntektsgruppe |
| Finanskostnader | Utgiftsgruppe |
| **Netto overskudd (tap)** | Sluttsummen, som alltid er der. Du kan gi den nytt navn |

## Legg til en balansekonto

Klikk på `New Account` på siden `Balance Sheet`. Feltene er de samme. Bruk egne balansekontoer til det Manager ikke har en egen funksjon for, for eksempel et lån, forskuddsbetalte kostnader, påløpte kostnader eller et betalt depositum.

Bruk `New Group` til å lage overskrifter som «Omløpsmidler» og «Anleggsmidler». Grupper kan ligge inne i grupper.

Før du oppretter en balansekonto, bør du sjekke at Manager ikke allerede har en funksjon for det:

| For | Bruk dette i stedet for en vanlig konto |
|---|---|
| Bankkontoer, kontanter, kredittkort | Fanen `Bank and Cash Accounts` |
| Penger kundene skylder deg | `Customers` og `Sales Invoices` |
| Penger du skylder leverandører | `Suppliers` og `Purchase Invoices` |
| Utstyr og kjøretøy | `Fixed Assets` |
| Varelager | `Inventory Items` |
| Eiernes innskudd og uttak | `Capital Accounts` |
| Mange lån eller depositum av samme slag | `Special Accounts` |
| Lønn du skylder de ansatte | `Employees` og `Payslips` |

Hver av disse holder en saldo per bankkonto, kunde, eiendel eller person, og det kan ikke en vanlig konto.

::: warning Ikke lag din egen «Kundefordringer»
Oppretter du en vanlig konto med det navnet, kan ikke Manager knytte salgsfakturaer til kunder, aldersfordele det som er utestående, eller avregne et forskudd eller en overbetaling mot en faktura. Det samme gjelder en hjemmelaget «Leverandørgjeld». Legg til en kunde eller en leverandør, så dukker den ekte kontoen opp.
:::

## Kontoer Manager legger til for deg

Når du tar i bruk en funksjon, dukker kontoene den trenger, opp i kontoplanen. Du kan gi dem nytt navn, gi dem en kode og flytte dem til en annen gruppe. Du kan ikke slette dem mens funksjonen er i bruk. En innebygd konto som har fått nytt navn, viser fortsatt det opprinnelige navnet, gjennomstreket, ved siden av det nye i dette skjermbildet, så du alltid kan se hva den er. Eksempler:

| Konto | Dukker opp når |
|---|---|
| `Retained earnings` | Alltid |
| `Cash & cash equivalents` | Du legger til en bank- eller kontantkonto |
| `Accounts receivable` | Du legger til en kunde |
| `Accounts payable` | Du legger til en leverandør |
| `Inventory on hand`, `Inventory - sales`, `Inventory - cost` | Du legger til en lagervare |
| `Tax payable` | Du legger til en skattekode med en sats |
| `Employee clearing account` | Du legger til en ansatt |
| `Fixed assets, at cost`, `Fixed assets, accumulated depreciation`, `Fixed assets - depreciation` | Du legger til et anleggsmiddel |
| `Capital Accounts` | Du legger til en kapitalkonto |
| `Foreign exchange gains (losses)` | Du legger til en utenlandsk valuta |

Den fullstendige listen står i [Innebygde kontoer](/reference/built-in-accounts/).

::: tip Ordne innebygde kontoer på forhånd
En innebygd konto dukker først opp når funksjonen har en post. Vil du plassere den, gi den nytt navn og kode før du starter, legger du inn én post nå: en bankkonto, en kunde, et anleggsmiddel. Kontoen dukker opp, og du kan ordne den.
:::

## Sett ting i rekkefølge

Bruk pilene på hver rad til å flytte kontoer og grupper. Rekkefølgen her er rekkefølgen på `Summary` og i regnskapsoppstillingene. Vanlig praksis er eiendeler fra mest til minst likvide (bank, fordringer, varelager, anleggsmidler) og gjeld etter forfall, med det som forfaller først, øverst.

## Endre kontoplanen senere

- **Å gi nytt navn til eller flytte** en konto er trygt når som helst. Rapporter for tidligere perioder bruker det nye navnet og den nye plassen, fordi hovedboken beregnes på nytt hver gang.
- **Å slå sammen** to kontoer: det finnes ingen knapp for sammenslåing. Bruk `Batch Recode` på fanene som inneholder transaksjoner, eller søk og omkoding, til å flytte transaksjoner fra den ene kontoen til den andre, og slett deretter den tomme. Se [Lister og masseverktøy](/customize/lists-and-bulk-tools/).
- **Å slette** en konto går bare når ingenting bruker den. Ellers merker du den som `Inactive`.

## Ferdige kontoplaner

Vil du helst slippe å begynne fra bunnen av, kan du se under `Extensions` på topplinjen. Der finnes det en kontoplanbygger, og noen landpakker inneholder en kontoplan. Se [Utvidelser](/customize/extensions/).
