---
title: "Overskud er ikke penge"
description: "Hvorfor en virksomhed med overskud kan løbe tør for penge, hvad periodiseringsprincippet og kontantprincippet betyder, og hvordan Manager lader dig se begge dele."
sourceHash: "eaab2c916b02"
---
Nye virksomhedsejere ser ofte på banksaldoen for at vurdere, hvordan det går med virksomheden. Det er det forkerte tal til det formål. En virksomhed kan give overskud og mangle penge, eller tabe penge og have en sund banksaldo.

## Hvorfor de to er forskellige

Fire ting flytter penge uden at røre overskuddet, eller overskud uden at røre pengene:

| Hændelse | Penge | Overskud |
|---|---|---|
| Du fakturerer en kunde, der betaler næste måned | Ingen ændring endnu | Stiger nu |
| En leverandør fakturerer dig, og du betaler næste måned | Ingen ændring endnu | Falder nu |
| Du køber udstyr eller varer til lager | Falder nu | Ingen ændring endnu (det bliver til en udgift senere, som afskrivning eller når varerne bliver solgt) |
| Du optager et lån, betaler et lån tilbage, eller ejeren skyder penge ind eller tager penge ud | Ændrer sig | Ændrer sig aldrig |

## To måder at tælle på

**Periodiseringsprincippet** tæller indtægter med, når du tjener dem (fakturadatoen), og udgifter, når du pådrager dig dem (regningens dato). Sådan måler bogholdere og revisorer, hvordan en virksomhed klarer sig, og sådan fører Manager dit regnskab.

**Kontantprincippet** tæller indtægter med, når pengene kommer ind, og udgifter, når pengene går ud. Nogle skattemyndigheder lader små virksomheder indberette på den måde.

Eksemplet nedenfor er den samme virksomhed talt op på begge måder. Det begynder med én faktura: skift den måned, den er udstedt i, og den måned, den bliver betalt i. Brug derefter knappen »+ Tilføj« øverst til at tilføje delbetalinger og bagefter en leverandørregning og husleje.

<div data-widget="cash-accrual"></div>

## Det samme eksempel i en tabel

En kunde bliver faktureret 4,000 i januar, betaler halvdelen i februar og resten i marts. En leverandørregning på 1,500 er dateret i januar og bliver betalt i februar. Huslejen er 500 om måneden.

| Måned | Periodiseret: indtægter | Periodiseret: udgifter | Periodiseret: overskud | Kontant: indtægter | Kontant: udgifter | Kontant: overskud |
|---|--:|--:|--:|--:|--:|--:|
| Januar | 4,000 | 2,000 | 2,000 | 0 | 500 | (500) |
| Februar | 0 | 500 | (500) | 2,000 | 2,000 | 0 |
| Marts | 0 | 500 | (500) | 2,000 | 500 | 1,500 |
| April | 0 | 500 | (500) | 0 | 500 | (500) |
| **I alt** | **4,000** | **3,500** | **500** | **4,000** | **3,500** | **500** |

Totalerne er ens. Kun tidspunkterne er forskellige.

## I Manager vælger du for hver rapport

Du fortæller aldrig Manager, at »denne virksomhed bruger kontantprincippet«. Du indtaster altid fakturaer på den dato, de er udstedt, og indbetalinger (i Manager: »Kvitteringer«) på den dato, pengene kom ind. Derefter vælger du i hver rapport en `Accounting method`: `Accrual basis` eller `Cash basis`.

- `Profit and Loss Statement`, `Balance Sheet`, `Trial Balance` og momsrapporterne har alle denne valgmulighed.
- Fanen `Summary` har et afkrydsningsfelt, `Show balances on cash basis`, i sin formular `Edit`.

Efter kontantprincippet tæller Manager hver faktura med i forhold til, hvor stor en del af den der er betalt. En faktura, der er halvt betalt, viser halvdelen af sin indtægt og halvdelen af sin moms. Ubetalte fakturaer falder ud af `Accounts receivable` og `Accounts payable`.

::: tip Hvilken skal jeg bruge?
Brug periodiseringsprincippet til at drive virksomheden: det fortæller dig, om du faktisk tjener penge. Brug kun kontantprincippet, hvor dine skatteregler kræver det. Er du i tvivl om, hvad der gælder for dig, så spørg din revisor eller skattemyndighederne.
:::

## Hold øje med pengene

Vil du se, hvor pengene blev af, kan du bruge disse:

- Fanen `Bank and Cash Accounts` viser saldoen på hver konto.
- Rapporten `Cash Flow Statement` forklarer ændringen i likviderne over en periode, opdelt i drifts-, investerings- og finansieringsaktiviteter.
- Rapporten `Aged Receivables` viser, hvem der skylder dig penge, og hvor længe de har gjort det. Ubetalte fakturaer er overskud, du ikke kan bruge endnu.

Læs mere i [Regnskabsopgørelser](/reports/financial-statements/).
