---
title: "Investeringer"
description: "Registrer aksjer og andre verdipapirer bedriften eier, og vis dem til markedsverdi."
sourceHash: "7a347889c95d"
---
Fanen `Investments` er for verdipapirer bedriften eier: aksjer, fondsandeler, obligasjoner. Manager holder rede på antallet av hvert verdipapir og viser dem i balansen til markedsverdi.

Den er ikke for tidsinnskudd eller sparekontoer, som er [bankkontoer](/banking/bank-accounts/), eller for bedriftens eget utstyr, som er [anleggsmidler](/assets/fixed-assets/).

## Oppsett

1. Slå på `Investments` med `Customize`.
2. Klikk på `New Investment`. Legg inn `Name` og eventuelt `Code`, for eksempel tickersymbolet.

To kontoer dukker opp: `Investments` (eiendel) og `Investment gains (losses)` (inntekt).

## Kjøp

Registrer en betaling.

1. Slå på antallskolonnen: kryss av for `Column` → `Qty`.
2. Velg kontoen `Investments` på linjen og deretter investeringen.
3. Legg inn kjøpt `Qty` og prisen.

## Salg

Registrer en innbetaling (i Manager kalt «Kvittering») på samme måte: kontoen `Investments`, investeringen, solgt `Qty` og prisen. Legg inn antallet som et positivt tall. En betaling legger enheter til beholdningen din, og en innbetaling tar dem ut.

## Kurtasje og andre gebyrer

Et gebyr ved salg reduserer pengene du mottar. Legg det til på innbetalingen som en ekstra linje, mot en utgiftskonto som «Kurtasje», med **negativt** beløp.

::: example
Du selger 10 aksjer til 75.00, og megleren beholder 15.00. Innbetalingen har en linje med 10 aksjer til 75.00 mot `Investments`, og en linje på −15.00 mot «Kurtasje». Totalen, 735.00, er det som kommer inn på bankkontoen din.
:::

Et gebyr ved kjøp er en ekstra, positiv linje på betalingen. Om det skal føres mot en utgiftskonto eller legges til kostprisen på investeringen, ved å føre det mot `Investments` → investeringen, avhenger av skatte- og regnskapsreglene dine. Spør regnskapsføreren din.

## Markedspriser

Gå til `Settings` → `Investment Market Prices` og klikk på `New Investment Market Price`. Legg inn `Date`, `Investment` og prisen per enhet. Hvis prisen er oppgitt i en utenlandsk valuta, velger du valutaen.

Legg til en pris hver gang du vil ha verdsettelsen oppdatert: for eksempel ved hver månedsslutt eller ved årsslutt.

## Hvordan investeringer verdsettes

Balansen viser hver investering til **antall × den siste markedsprisen** på eller før rapportdatoen.

Differansen mellom denne verdien og det du betalte, går til `Investment gains (losses)` i resultatregnskapet. Som med utenlandske valutaer regner Manager ut dette hver gang en rapport kjøres. Du bokfører aldri en verdiregulering.

Fanen `Investments` viser `Qty`, `Market price` og `Market value` for hver investering.

::: example
Du kjøper 100 aksjer til 20.00: kostpris 2,000. Ved årsslutt er markedsprisen 23.00.

- Balanse: `Investments` 2,300.
- Resultatregnskap: `Investment gains (losses)` 300.

Året etter selger du alle 100 til 22.00 og mottar 2,200. Det året viser et tap på 100. Over de to årene er gevinsten 200, og det er det du faktisk tjente.
:::

`Reports` → `Realized investment gains (losses)` viser den delen av gevinstene som stammer fra faktiske salg.

Inntil det finnes en markedspris for en investering som er datert på eller før rapportdatoen, står investeringen oppført til det du betalte for den.

## Utbytte og renter

Registrer en innbetaling mot en inntektskonto som «Utbytteinntekter». Den endrer ikke antallet eller verdien av investeringen.
