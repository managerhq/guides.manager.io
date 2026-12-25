---
title: "Overføringer mellom kontoer"
description: "Flytt penger mellom dine egne bank- og kontantkontoer uten at det ser ut som en inntekt eller en kostnad."
sourceHash: "5e8de1d3eefe"
---
Å flytte penger fra en av kontoene dine til en annen gjør ikke bedriften rikere eller fattigere. Det må ikke vises som en inntekt på den ene kontoen og en kostnad på den andre. Manager har et eget dokument for dette: overføringen mellom kontoer.

Typiske overføringer:

- Sette kontantene fra kassen i banken
- Fylle opp småkassen
- Flytte penger til en sparekonto
- Betale ned et kredittkort
- Flytte midler mellom en konto i utenlandsk valuta og hovedkontoen din

## Registrer en overføring

Slå på `Inter Account Transfers` med `Customize`. Åpne fanen og klikk på `New Inter Account Transfer`.

| Felt | Hva du fyller inn |
|---|---|
| `Date` | Dagen pengene ble flyttet |
| `Reference` | Valgfritt |
| `Description` | Valgfritt |
| `Paid from` | Kontoen pengene gikk ut av |
| `Amount` | Hvor mye |
| `Received in` | Kontoen pengene gikk inn på |

Hvis en av kontoene kan ha ventende transaksjoner, har hver side sitt eget felt `Cleared`, fordi pengene kan gå ut av den ene banken på mandag og komme inn i den andre på onsdag.

Klikk på `Create`. Den ene kontoen går ned og den andre opp med samme beløp.

En overføring vises ikke på fanene `Receipts` eller `Payments`. Du ser den på fanen `Inter Account Transfers` og blant transaksjonene på hver av de to kontoene.

Å registrere en overføring flytter ingen penger. Du må fortsatt gjennomføre overføringen i banken, eller bære kontantene dit.

## Overføringer mellom valutaer

Hvis de to kontoene er i forskjellige valutaer, vises et ekstra felt `Amount` ved siden av `Received in`. Skriv inn hva som gikk ut av den første kontoen, og hva som kom inn på den andre. Valutakursen banken ga deg, følger av de to beløpene.

Hvis begge kontoene er i utenlandske valutaer som er forskjellige fra hverandre, vises også et felt `Exchange rate`, slik at Manager kan verdsette overføringen i basisvalutaen din. Se [Transaksjoner i utenlandsk valuta](/currencies/transactions/).

## Overføringer og importerte kontoutskrifter

Når du importerer kontoutskrifter for begge kontoene, dukker en overføring opp to ganger: som en betaling på den ene kontoens utskrift og som en innbetaling (i Manager kalt «Kvittering») på den andres. Hvis du kategoriserte den ene som en kostnad og den andre som en inntekt, ville begge være feil.

Kategoriser begge på kontoen `Inter Account Transfers`, og velg den andre bankkontoen på hver av dem:

| Importert linje | Konto | Velg deretter |
|---|---|---|
| Betaling på 2,000 ut av hovedkontoen | `Inter Account Transfers` | Sparekonto |
| Innbetaling på 2,000 inn på sparekontoen | `Inter Account Transfers` | Hovedkonto |

De to opphever hverandre. `Inter Account Transfers` er en interimskonto: penger passerer gjennom den, og den skal ende på null.

Hvis du bare importerer kontoutskrifter for den ene av de to kontoene, registrerer du i stedet overføringen for hånd som en overføring mellom kontoer og hopper over den importerte linjen. Ellers får den andre kontoen aldri sin side.

::: warning En saldo på Interne kontotransaksjoner
Hvis `Inter Account Transfers` viser en saldo på fanen `Summary`, mangler den ene siden av en overføring: en betaling ble kategorisert dit uten at den tilhørende innbetalingen ble det, eller beløpene er forskjellige. Klikk på saldoen for å se transaksjonene og finne den som mangler en motpost.
:::

En [bankregel](/banking/bank-rules/) kan gjøre dette for deg. For eksempel: beskrivelsen inneholder `TRANSFER TO SAVINGS`, konto `Inter Account Transfers`.
