---
title: "Kontrollkontoer"
description: "Balanselinjene som summerer kundene, leverandørene, bankkontoene og de andre reskontroene dine, og hvordan du deler dem opp."
sourceHash: "9ddcd3f29660"
---
En kontrollkonto er én linje i balansen som står for mange enkeltsaldoer.

::: owner
`Accounts receivable` i balansen din sier at kundene skylder deg 12,400 til sammen. Den sier ikke hvem. Det gjør fanen `Customers`: hver kunde har sin egen saldo, og saldoene blir 12,400 til sammen. Linjen i balansen er kontrollkontoen. Listen over kunder bak den kalles en reskontro.
:::

## Kontrollkontoene Manager oppretter

| Reskontro (fane) | Standard kontrollkonto | Hvor den ligger |
|---|---|---|
| `Bank and Cash Accounts` | `Cash & cash equivalents` | Eiendeler |
| `Customers` | `Accounts receivable` | Eiendeler |
| `Suppliers` | `Accounts payable` | Gjeld |
| `Inventory Items` | `Inventory on hand` | Eiendeler |
| `Fixed Assets` | `Fixed assets, at cost` og `Fixed assets, accumulated depreciation` | Eiendeler |
| `Intangible Assets` | `Intangible assets, at cost` og `Intangible assets, accumulated amortization` | Eiendeler |
| `Investments` | `Investments` | Eiendeler |
| `Employees` | `Employee clearing account` | Gjeld |
| `Capital Accounts` | `Capital Accounts` | Egenkapital |
| `Special Accounts` | `Special Accounts` | Eiendeler |

Hver av dem dukker opp når du legger til den første posten på fanen.

## Bruke en kontrollkonto i en transaksjon

Når du velger en kontrollkonto på en linje, spør Manager hvilken underkonto du mener:

- `Accounts receivable` ber om `Customer` og eventuelt `Invoice`.
- `Accounts payable` ber om `Supplier` og eventuelt `Invoice`.
- `Fixed assets, at cost` ber om `Fixed asset`.
- `Capital Accounts` ber om kapitalkontoen.
- `Employee clearing account` ber om `Employee`.

Lar du underkontoen stå tom, kan ikke Manager vite hvem sin saldo som skal endres, og fører beløpet på `Suspense`.

## Hvorfor du kan ønske deg flere enn én

Standardoppsettet gir deg én linje per reskontro. Noen ganger er ikke det nok:

| Situasjon | Egne kontrollkontoer du oppretter |
|---|---|
| Et kredittkort er gjeld, ikke en eiendel | En kontrollkonto under gjeld, «Kredittkort», for bankkontoer |
| Du vil vise hver bank på sin egen linje | Én kontrollkonto per bank |
| Lån til og fra nærstående parter, ført som spesielle kontoer | «Utlån» under eiendeler og «Lånegjeld» under gjeld |
| Kjøretøy og maskiner vist hver for seg | «Kjøretøy, til kostpris», «Maskiner, til kostpris» og tilhørende kontoer for akkumulerte avskrivninger |
| Råvarer og ferdigvarer vist hver for seg | To kontrollkontoer for varelager |
| Kundefordringer og andre fordringer | To kontrollkontoer for kunder |
| Skyldig lønn og lån til ansatte | To kontrollkontoer for ansatte |

## Opprett en egen kontrollkonto

1. Gå til `Settings` → `Control Accounts`.
2. Velg hvilken type reskontro den er for.
3. Klikk på `New Control Account`.
4. Skriv inn `Name`, eventuelt `Code`, og velg i `Group` hvor i balansen den hører hjemme. Klikk på `Create`.

## Knytt poster til den

Så snart det finnes minst én egen kontrollkonto for en reskontro, har hver post i den reskontroen et felt `Control account` i skjemaet sitt.

1. Åpne posten med `Edit`: bankkontoen, kunden, anleggsmiddelet og så videre.
2. Velg kontrollkontoen i `Control account`.
3. Klikk på `Update`.

Lar du feltet stå tomt, blir posten værende på standard kontrollkonto. Anleggsmidler har to felt, ett for kostpris og ett for akkumulerte avskrivninger.

Alle transaksjonene til posten, både tidligere og fremtidige, flyttes til den nye kontrollkontoen med en gang. Hvis ingen post bruker standard kontrollkonto lenger, forsvinner den fra kontoplanen. Den er fortsatt standard: en ny post med tomt felt `Control account` henter den tilbake.

::: example Anleggsmidler etter kategori
En bedrift vil ha tomter og bygninger, motorkjøretøy og inventar på hver sin linje, hver med sine egne akkumulerte avskrivninger.

1. Under `Settings` → `Control Accounts` oppretter du tre kontrollkontoer for anleggsmidler til kostpris: «Tomter og bygninger», «Motorkjøretøy» og «Inventar».
2. Opprett tre til for akkumulerte avskrivninger: «Tomter og bygninger, akkumulerte avskrivninger» og tilsvarende for de to andre.
3. Legg alle seks i samme gruppe i balansen, slik at hver kostprislinje står sammen med avskrivningslinjen sin.
4. Rediger hvert anleggsmiddel på fanen `Fixed Assets` og velg de to kontrollkontoene.
:::

::: example Et kredittkort
1. `Settings` → `Control Accounts`, type bankkontoer, `New Control Account`, navn «Kredittkort», gruppe `Liabilities`.
2. `Bank and Cash Accounts` → `New Bank or Cash Account`, navn «Bedrifts-Visa», `Control account` «Kredittkort».
3. Registrer kortkjøp som betalinger fra «Bedrifts-Visa». Registrer nedbetaling av kortet som en overføring mellom kontoer fra bankkontoen din til «Bedrifts-Visa».

Saldoen på kortet vises nå under gjeld.
:::

## Når du ikke trenger den lenger

Åpne kontrollkontoen med `Edit` og kryss av for `Inactive`. Den skjules fra valglistene og beholder historikken sin. Bare kontrollkontoer du selv har opprettet, kan gjøres inaktive, ikke de innebygde.
