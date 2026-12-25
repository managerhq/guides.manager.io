---
title: "Gjentakende transaksjoner"
description: "Sett opp fakturaer, regninger, lønnsslipper og posteringer som gjentas, og opprett dem hver periode med noen få klikk."
sourceHash: "1a0ba54e5fab"
---
Noen transaksjoner er de samme hver måned: husleie, en faktura for et fast honorar, en lønn, et avdrag på et lån. En gjentakende transaksjon er en mal med en tidsplan. Når den forfaller, minner Manager deg på det og oppretter dokumentet for deg.

## Hva som kan gjentas

Pristilbud, salgsordrer, salgsfakturaer, innkjøpsordrer, kjøpsfakturaer, innbetalinger (i Manager kalt «Kvitteringer»), betalinger, overføringer mellom kontoer, lønnsslipper og posteringer. Hver av dem er tilgjengelig når fanen er slått på.

## Opprett en

**Fra et eksisterende dokument** (enklest): Åpne dokumentet med `View`, klikk på `Copy to` og velg `New Recurring Sales Invoice` eller tilsvarende. Manager kopierer innholdet, og du legger til tidsplanen.

**Fra bunnen av:** Gå til `Settings` → `Recurring Transactions`, velg typen og klikk på knappen `New Recurring …`.

### Tidsplanen

| Felt | Betydning |
|---|---|
| Neste utstedelsesdato | Datoen det neste dokumentet skal ha |
| `Every` | Hvor ofte: et antall måneder, uker eller dager. For årlig bruker du 12 måneder |
| Dag i måneden | For månedlige tidsplaner: samme dag hver måned, eller den siste dagen |
| Slutter | `Until further notice`, eller på en dato |

Resten av skjemaet er likt det vanlige dokumentet: kunde eller leverandør, linjer, beløp, skattekoder. Gjentakende salgsfakturaer har også betalingsfristen i dager.

## Hvordan de opprettes

Gjentakende transaksjoner **opprettes ikke i det stille**. Manager venter på at du bekrefter, slik at ingenting blir bokført i regnskapet ditt eller sendt til en kunde uten at du vet om det.

1. Når neste dato for en mal er nådd, vises et antall ved siden av den aktuelle fanen, og fanen viser en melding om at gjentakende transaksjoner venter.
2. Klikk på meldingen for å se listen over dem som venter.
3. Kryss av for dem som skal opprettes, og klikk på `Batch Create`.

Hvert dokument:

- får den planlagte datoen som dato,
- får det neste automatiske referansenummeret, og
- er et vanlig dokument fra da av. Malen endres ikke om du redigerer det.

Neste dato i malen flyttes deretter ett intervall fram.

::: tip Ta igjen det forsømte
Hvis du ikke har åpnet Manager på tre måneder, ligger en månedlig mal tre perioder etter. Hver `Batch Create` oppretter én periode, så gjenta den til ingenting venter.
:::

## Endre eller stoppe

Gå til `Settings` → `Recurring Transactions`, åpne malen og rediger den. Endringene gjelder for dokumenter som opprettes fra da av. Vil du stoppe den, angir du en sluttdato eller sletter malen. Dokumenter som allerede er opprettet, påvirkes ikke.

Vil du hoppe over én periode, for eksempel når en kunde setter et abonnement på pause i en måned, redigerer du malen og flytter neste utstedelsesdato fram til den neste datoen du faktisk vil ha et dokument på.

Vil du endre bare ett dokument, oppretter du det først og redigerer deretter dokumentet.

## Ting som varierer litt

Hvis beløpet endrer seg hver gang, som på en strømregning, sparer en gjentakende transaksjon deg likevel for arbeid: Opprett den fra listen over ventende, og rediger deretter beløpet på dokumentet.

## Ideer

| Gjentakende | Til |
|---|---|
| Salgsfaktura | Husleie som faktureres leietakere, faste honorarer, abonnementer, vedlikeholdsavtaler |
| Kjøpsfaktura | Husleie, leasing, forsikringsterminer, programvareabonnementer |
| Betaling | Avdrag på lån, faste betalingsoppdrag |
| Lønnsslipp | Ansatte med fast lønn |
| Postering | Månedlig kostnadsføring av en forskuddsbetaling, en månedlig avsetning |
| Overføring mellom kontoer | En fast overføring til en sparekonto eller en konto der du setter av penger til skatt |
