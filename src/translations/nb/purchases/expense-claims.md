---
title: "Utlegg"
description: "Registrer kostnader for bedriften som noen har betalt med egne penger, og betal dem tilbake."
sourceHash: "c3de8b983313"
---
En ansatt kjøper skriverpapir med sitt eget kort. Eieren betaler en forretningslunsj kontant fra egen lommebok. Bedriften har ikke betalt, så det finnes ingen betaling å registrere, men det finnes en utgift, og bedriften skylder nå denne personen penger.

Et utlegg registrerer begge deler.

Bruk et utlegg også for en kostnad for bedriften som er belastet et privat kredittkort. Ikke legg inn det private kortet som en bankkonto.

Utlegg fungerer også for godtgjørelser: en sats per kilometer for bruk av privat bil, eller en daglig kostgodtgjørelse. Ingen butikk har fått betalt, men bedriften har en kostnad og skylder personen penger. Beskriv godtgjørelsen i `Payee` eller `Description`, for eksempel «Kjøregodtgjørelse», og legg inn antall og sats på linjen.

Slå på `Expense Claims` med `Customize`.

## Hvem som kan være betaler

| Betaler | Opprettes i | Bedriften skylder dem da penger gjennom |
|---|---|---|
| En ansatt | Fanen `Employees` | `Employee clearing account` |
| En eier | Fanen `Capital Accounts` | Kapitalkontoen til eieren |
| Alle andre | `Settings` → `Expense Claim Payers` | `Expense claims` |

En person kan være lagt inn flere av disse stedene. En deltaker kan for eksempel også legges til som utleggsbetaler, for å holde hverdagslige utlegg utenfor kapitalkontoen. Deltakeren står da to ganger i listen `Paid by`, så gi de to oppføringene navn du kan skille fra hverandre.

## Legg inn et utlegg

Åpne `Expense Claims` og klikk på `New Expense Claim`.

| Felt | Hva du legger inn |
|---|---|
| `Date` | Datoen på kvitteringen |
| `Reference` | Valgfritt |
| `Paid by` | Personen som betalte |
| `Payee` | Butikken eller leverandøren pengene gikk til |
| `Description` | Valgfritt |
| Linjer | `Account` (utgiften), `Description`, `Qty`, `Unit price`, `Tax Code` |
| `Amounts are tax inclusive` | Kryss av hvis beløpene på kvitteringen er inklusive avgift (på skjermen kalt «skatt»), slik de vanligvis er |

Legg ved et bilde av kvitteringen når du har lagret.

Hvis kostnaden skal viderefaktureres til en kunde, velger du `Billable expenses` som konto og deretter kunden. Se [Fakturerbar tid og fakturerbare utgifter](/sales/billable-time/).

## Hva det gjør

Et utlegg fra en ansatt på 66.00 for kontorrekvisita, inklusive 10 % avgift:

| Konto | Debet | Kredit |
|---|--:|--:|
| Kontorrekvisita | 60.00 | |
| Betalbar skatt | 6.00 | |
| Ansatt Lønnings Utbetaling (den ansatte) | | 66.00 |

## Betal personen tilbake

Registrer en betaling mot den samme kontoen som utlegget ble kreditert:

| Betaleren var | Betalingslinje |
|---|---|
| En ansatt | `Employee clearing account` → den ansatte. Eller legg beløpet til neste lønnsutbetaling: utlegget ligger allerede i saldoen til den ansatte |
| En eier | Ofte ingenting. Utlegget økte det bedriften skylder eieren, på samme måte som et innskudd. Hvis du likevel betaler det ut: `Capital Accounts` → eieren |
| En utleggsbetaler | `Expense claims` → betaleren |

Et styremedlem eller en innehaver av et enkeltpersonforetak som er lagt inn som utleggsbetaler, vil kanskje ikke ha pengene tilbake. Da nullstiller du utlegget med en [postering](/accountants/journal-entries/): debiter `Expense claims` → betaleren, og krediter styremedlemmets lånekonto eller eierens egenkapitalkonto.

## Utlegg eller betaling?

| Hvem betalte | Bruk |
|---|---|
| Bedriften, fra bankkontoen, kortet eller kassen sin | En betaling |
| En person, med egne penger | Et utlegg |
| En leverandør på kreditt | En kjøpsfaktura (i Manager kalt «Transport faktura») |

`Reports` → `Expense Claims Summary` viser utlegg, tilbakebetalinger og skyldig saldo for hver utleggsbetaler. Den tar ikke med utlegg fra ansatte, som ligger i saldoen til hver ansatt i fanen `Employees`, eller fra eiere, som ligger på kapitalkontoene deres. Hvis du vil ha alles utlegg i én og samme rapport, legger du inn alle som utleggsbetalere.
