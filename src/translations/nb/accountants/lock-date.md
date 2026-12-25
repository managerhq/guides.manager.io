---
title: "Låsedato"
description: "Hindre at transaksjoner i en avsluttet periode blir lagt til, endret eller slettet."
sourceHash: "39a4e0c0ca23"
---
Fordi Manager beregner rapportene ut fra dokumentene dine, endres gamle rapporter når et gammelt dokument endres. Det er nyttig så lenge en periode er åpen, og farlig når den først er rapportert. Låsedatoen beskytter avsluttede perioder.

## Sett den

1. Gå til `Settings` → `Lock Date`.
2. Kryss av for `Lock accounting periods`.
3. Legg inn den siste dagen i perioden du vil beskytte, i `Until`.
4. Klikk på `Update`.

En hengelås vises øverst i bedriften så lenge en låsedato er satt. Hold pekeren over den for å se datoen. Klikk på den for å gå rett til skjemaet `Lock Date`.

## Hva den sperrer

Transaksjoner datert **på eller før** låsedatoen kan ikke:

- opprettes,
- slettes eller
- redigeres på en måte som ville endret regnskapet.

Du kan fortsatt rette ting som ikke påvirker tallene, for eksempel en beskrivelse, på en låst transaksjon.

Den sperrer også:

- valutakurser og enhetskostnader for lager som er datert i den låste perioden,
- `Batch Delete` av låste transaksjoner,
- importerte linjer fra kontoutskrifter som er datert på eller før låsedatoen; de hoppes over.

`Inventory Cost Correction` beregner bare datoer etter låsedatoen på nytt.

## Når du bør flytte den

| Når | Sett låsedatoen til |
|---|---|
| Du har levert en skattemelding for en periode | Den siste dagen i den perioden |
| Regnskapsføreren din har gjort ferdig årsregnskapet | Datoen for årsslutt |
| Du har gjort ferdig og kontrollert en måned | Den siste dagen i den måneden, hvis du vil ha kontroll måned for måned |

## Endre en låst periode

Hvis du må rette noe i en låst periode:

1. Gå til `Settings` → `Lock Date` og flytt datoen bakover, eller fjern avkrysningen.
2. Gjør endringen.
3. Sett låsedatoen igjen.

Mens låsen er slått av, vises hengelåsen åpen, som en påminnelse om å slå den på igjen.

Låsedatoen er en sikring mot uhell, ikke en sikkerhetssperre: alle som kan åpne innstillingen `Lock Date`, kan endre den. I server- og skyutgaven bør du bare gi den tillatelsen til dem som skal ha den. Se [Brukere og tillatelser](/admin/users-and-permissions/).

::: warning Tenk deg om før du låser opp
Hvis tall for perioden allerede er sendt til skattemyndighetene, en bank eller aksjonærene, betyr en endring at regnskapet ikke lenger stemmer med det som ble rapportert. Ofte er det bedre å gjøre rettelsen i inneværende periode og notere hvorfor.
:::
