---
title: "Investeringer"
description: "Registrér aktier og andre værdipapirer, som virksomheden ejer, og vis dem til markedsværdi."
sourceHash: "7a347889c95d"
---
Fanen `Investments` er til værdipapirer, som virksomheden ejer: aktier, investeringsbeviser, obligationer. Manager holder styr på antallet af hvert papir og viser dem på balancen til deres markedsværdi.

Den er ikke til aftaleindskud eller opsparingskonti, som er [bankkonti](/banking/bank-accounts/), eller til virksomhedens eget udstyr, som er [anlægsaktiver](/assets/fixed-assets/).

## Opsætning

1. Slå `Investments` til under `Customize`.
2. Klik på `New Investment`. Indtast `Name` og eventuelt `Code`, for eksempel papirets tickersymbol.

Der kommer to konti frem: `Investments` (aktiv) og `Investment gains (losses)` (indtægt).

## Køb

Registrér en betaling.

1. Slå antalskolonnen til: Sæt flueben i `Column` → `Qty`.
2. Vælg kontoen `Investments` på linjen og derefter investeringen.
3. Indtast det købte antal i `Qty` og prisen.

## Salg

Registrér en indbetaling (i Manager: »Kvittering«) på samme måde: kontoen `Investments`, investeringen, det solgte antal i `Qty` og prisen. Indtast antallet som et positivt tal. En betaling lægger enheder til din beholdning, og en indbetaling tager dem ud.

## Kurtage og andre gebyrer

Et gebyr ved et salg nedsætter det beløb, du modtager. Læg det på indbetalingen som en ekstra linje, til en udgiftskonto som »Kurtage«, med et **negativt** beløb.

::: example
Du sælger 10 aktier til 75.00, og mægleren beholder 15.00. Indbetalingen har en linje med 10 aktier til 75.00 på `Investments` og en linje med −15.00 på »Kurtage«. Totalen, 735.00, er det, der går ind på din bankkonto.
:::

Et gebyr ved et køb er en ekstra, positiv linje på betalingen. Om det skal gå til en udgiftskonto eller lægges til investeringens kostpris, ved at du bogfører det på `Investments` → investeringen, afhænger af dine skatte- og regnskabsregler. Spørg din revisor.

## Markedspriser

Gå til `Settings` → `Investment Market Prices`, og klik på `New Investment Market Price`. Indtast `Date`, `Investment` og prisen pr. enhed. Hvis prisen er noteret i fremmedvaluta, så vælg valutaen.

Tilføj en pris, hver gang du vil have værdiansættelsen opdateret: for eksempel ved hver månedsafslutning eller årsafslutning.

## Hvordan investeringer værdiansættes

Balancen viser hver investering til **antal × den seneste markedspris** på rapportdatoen eller før.

Forskellen mellem den værdi og det, du har betalt, går til `Investment gains (losses)` i resultatopgørelsen. Ligesom for fremmedvaluta beregner Manager dette, hver gang en rapport køres. Du bogfører aldrig en værdiregulering.

Fanen `Investments` viser `Qty`, `Market price` og `Market value` for hver investering.

::: example
Du køber 100 aktier til 20.00: kostpris 2,000. Ved årets udgang er markedsprisen 23.00.

- Balance: `Investments` 2,300.
- Resultatopgørelse: `Investment gains (losses)` 300.

Året efter sælger du alle 100 til 22.00 og modtager 2,200. Det år viser et tab på 100. Over de to år er gevinsten 200, og det er det, du faktisk har tjent.
:::

`Reports` → `Realized investment gains (losses)` viser den del af gevinsterne, der stammer fra faktiske salg.

Indtil der findes en markedspris for en investering, som er dateret på rapportdatoen eller før, står investeringen til det, du har betalt for den.

## Udbytte og renter

Registrér en indbetaling til en indtægtskonto som »Udbytteindtægter«. Den ændrer hverken investeringens antal eller værdi.
