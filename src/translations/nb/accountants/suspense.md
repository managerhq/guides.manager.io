---
title: "Kontoen Avregning"
description: "Hva Avregning er, hva som fører beløp dit, og hvordan du tømmer den."
sourceHash: "a7119c5a9774"
---
`Suspense` er der Manager legger et beløp når programmet ikke vet hvor beløpet hører hjemme. Det er Managers interimskonto for uavklarte poster, og den lar deg lagre uferdig arbeid uten at regnskapet kommer i ubalanse.

Den vises på fanen `Summary`, under `Equity`, bare når den har en saldo. **Et ferdig regnskap har ingen linje for Avregning.**

Du kan ikke opprette, gi nytt navn til, flytte eller slette `Suspense`, og den står ikke i kontoplanen. Overalt der et skjema viser `Suspense` i grått i et tomt kontofelt, er det dit beløpet går inntil du velger noe.

## Hva som fører beløp til Avregning

| Årsak | Slik retter du det |
|---|---|
| En linje på en innbetaling (i Manager kalt «Kvittering»), betaling eller faktura har verken `Account` eller `Item` | Åpne dokumentet og velg kontoen |
| Importerte banktransaksjoner som ennå ikke er kategorisert | Kategoriser dem: se [Importer kontoutskrifter](/banking/import-bank-statements/) |
| En linje bruker en kontrollkonto, men underkontoen mangler, for eksempel `Accounts receivable` uten kunde eller `Fixed assets, at cost` uten anleggsmiddel | Velg kunden, leverandøren, anleggsmiddelet, den ansatte eller en annen underkonto |
| En postering der debet og kredit ikke er like | Rett posteringen |
| En innbetaling eller betaling der det er krysset av for `Fixed total`, og linjene ikke summerer seg til totalen | Rett linjene eller totalen |
| En innbetaling eller betaling uten valgt bankkonto | Velg kontoen |
| En ikke-lagerført vare som ikke har fått noen konto | Sett kontoen på varen under `Settings` → `Non-inventory Items` |
| Et lønnsslippelement som ikke har fått noen konto | Sett kontoen under `Settings` → `Payslip Items` |
| Et utlegg der ingenting er valgt i `Paid by` | Åpne utlegget og velg hvem som betalte |

## Tøm den

1. Klikk på saldoen for `Suspense` på fanen `Summary`.
2. Manager lister opp alle transaksjoner som bidrar til den.
3. Åpne hver av dem med `Edit` og fullfør den.

Når den siste er rettet, forsvinner linjen.

::: warning Ikke tøm Avregning med en postering
En postering som flytter saldoen et annet sted, får linjen til å forsvinne og lar hver eneste feilaktige transaksjon stå som den var. Da er både balansen og resultatregnskapet feil, og problemene er mye vanskeligere å finne. Rett selve transaksjonene.
:::

::: tip Mange på én gang
Hvis dusinvis av transaksjoner står på Avregning av samme grunn, for eksempel hundrevis av importerte banklinjer, skal du ikke rette dem én om gangen. Bruk [bankregler](/banking/bank-rules/) for importerte linjer, eller `Batch Update` for alt annet. Se [Lister og masseverktøy](/customize/lists-and-bulk-tools/).
:::

## Bør jeg noen gang føre på Avregning med vilje?

Av og til, for en kort stund. Hvis det kommer inn penger og du ennå ikke vet hva de gjelder, er det bedre å registrere dem uten konto enn å gjette: da står beløpet på `Suspense`, der du ikke kan glemme det. Gå tilbake og rett det når du vet mer.

Ikke bruk den som fast plass for noe som helst, og tøm den før du lager rapporter til en skattemelding eller til regnskapsføreren din.
