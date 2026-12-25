---
title: "Overskudd er ikke penger"
description: "Hvorfor en lønnsom bedrift kan gå tom for penger, hva periodiseringsprinsippet og kontantprinsippet betyr, og hvordan Manager lar deg se begge deler."
sourceHash: "eaab2c916b02"
---
Nye bedriftseiere ser ofte på banksaldoen for å bedømme hvordan det går med bedriften. Det er feil tall til det formålet. En bedrift kan gå med overskudd og mangle penger, eller tape penger og ha en solid banksaldo.

## Hvorfor de to er forskjellige

Fire ting beveger pengene uten å berøre overskuddet, eller overskuddet uten å berøre pengene:

| Hendelse | Penger | Overskudd |
|---|---|---|
| Du fakturerer en kunde som betaler neste måned | Ingen endring ennå | Øker nå |
| En leverandør fakturerer deg, og du betaler neste måned | Ingen endring ennå | Går ned nå |
| Du kjøper utstyr eller varer til lager | Går ned nå | Ingen endring ennå (det blir en utgift senere, som avskrivning eller når varene selges) |
| Du tar opp et lån, betaler ned et lån, eller eieren setter inn eller tar ut penger | Endres | Endres aldri |

## To måter å regne på

**Periodiseringsprinsippet** regner med inntekter når du tjener dem (fakturadatoen) og utgifter når du pådrar deg dem (datoen på regningen). Slik måler regnskapsførere resultater, og slik fører Manager regnskapet ditt.

**Kontantprinsippet** regner med inntekter når pengene kommer inn, og utgifter når pengene går ut. Noen skattemyndigheter lar små bedrifter rapportere på denne måten.

Eksemplet nedenfor er den samme bedriften regnet på begge måter. Det starter med én faktura: endre måneden den utstedes, og måneden den betales. Bruk deretter knappen «+ Legg til» øverst for å legge til delbetalinger, og etter det en kjøpsfaktura og husleie.

<div data-widget="cash-accrual"></div>

## Det samme eksemplet i en tabell

En kunde faktureres 4,000 i januar, betaler halvparten i februar og resten i mars. En kjøpsfaktura på 1,500 er datert i januar og betales i februar. Husleien er 500 i måneden.

| Måned | Periodisert: inntekter | Periodisert: utgifter | Periodisert: overskudd | Kontant: inntekter | Kontant: utgifter | Kontant: overskudd |
|---|--:|--:|--:|--:|--:|--:|
| Januar | 4,000 | 2,000 | 2,000 | 0 | 500 | (500) |
| Februar | 0 | 500 | (500) | 2,000 | 2,000 | 0 |
| Mars | 0 | 500 | (500) | 2,000 | 500 | 1,500 |
| April | 0 | 500 | (500) | 0 | 500 | (500) |
| **Sum** | **4,000** | **3,500** | **500** | **4,000** | **3,500** | **500** |

Summene er like. Bare tidspunktet er forskjellig.

## I Manager velger du for hver rapport

Du forteller aldri Manager at «denne bedriften bruker kontantprinsippet». Du registrerer alltid fakturaer på datoen de ble utstedt, og innbetalinger (i Manager kalt «Kvitteringer») på datoen pengene kom inn. Deretter velger du en `Accounting method` på hver rapport: `Accrual basis` (periodiseringsprinsippet) eller `Cash basis` (kontantprinsippet).

- `Profit and Loss Statement`, `Balance Sheet`, `Trial Balance` og avgiftsrapportene har alle dette valget.
- Fanen `Summary` har en avkrysningsboks, `Show balances on cash basis`, i skjemaet du åpner med `Edit`.

Med kontantprinsippet regner Manager med hver faktura i forhold til hvor mye av den som er betalt. En faktura som er halvt betalt, viser halvparten av inntekten og halvparten av avgiften. Ubetalte fakturaer faller ut av `Accounts receivable` og `Accounts payable`.

::: tip Hvilken bør jeg bruke?
Bruk periodiseringsprinsippet til å drive bedriften: det forteller deg om du virkelig tjener penger. Bruk kontantprinsippet bare der skattereglene dine krever det. Er du usikker på hva som gjelder for deg, spør du regnskapsføreren din eller skattemyndighetene.
:::

## Følg med på pengene

For å se hvor pengene ble av, bruker du disse:

- Fanen `Bank and Cash Accounts` viser saldoen på hver konto.
- Rapporten `Cash Flow Statement` forklarer endringen i kontantbeholdningen i en periode, fordelt på operasjonelle aktiviteter, investeringsaktiviteter og finansieringsaktiviteter.
- Rapporten `Aged Receivables` viser hvem som skylder deg penger, og hvor lenge de har gjort det. Ubetalte fakturaer er overskudd du ikke kan bruke ennå.

Mer i [Regnskapsoppstillinger](/reports/financial-statements/).
