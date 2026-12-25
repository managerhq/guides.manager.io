---
title: "Årsskiftet och balanserade vinstmedel"
description: "Manager har ingen bokslutspost. Hur balanserade vinstmedel fungerar, vad du ska göra i slutet av ett räkenskapsår och en checklista."
navTitle: "Årsskiftet"
sourceHash: "44fa56712d7b"
---
I många bokföringssystem ”stänger du året”: en rutin flyttar årets resultat till balanserade vinstmedel och nollställer intäkts- och kostnadskontona. Manager har ingen sådan rutin, eftersom den inte behövs.

## Så fungerar det

Varje belopp som bokförs på ett intäkts- eller kostnadskonto räknas också, i samma ögonblick, in i `Retained earnings` i balansräkningen.

Alltså:

- **Balansräkningen innehåller alltid resultatet hittills.** Vilket datum som helst är `Retained earnings` allt resultat som någonsin har bokförts fram till det datumet, plus allt som har bokförts direkt på `Retained earnings`.
- **Resultaträkningen summerar bara ett datumintervall.** För 1 januari till 31 december visar den det året. Ett nytt år börjar på noll eftersom du ber om andra datum.

::: owner
Tänk på en bil. Vägmätaren visar varje kilometer som bilen någonsin har körts: det är de balanserade vinstmedlen. Trippmätaren visar kilometrarna sedan du senast valde att börja räkna: det är resultaträkningen. Att börja ett nytt år är att trycka på trippmätarens knapp. Ingenting händer med vägmätaren.
:::

På fliken `Summary` ingår `Net profit (loss)` till höger redan i `Retained earnings` till vänster.

## Vad det innebär att ”gå över till nytt år” i Manager

En enda sak: ändra datumen du tittar på.

1. Klicka på `Edit` på fliken `Summary`.
2. Kryssa i `Show balances for specified period`.
3. Sätt `From` till den första dagen i det nya räkenskapsåret.
4. Klicka på `Update`.

För rapporter skapar du en ny rapport, eller klonar förra årets och ändrar datumen.

## Se årets resultat skilt från tidigare år

Balansräkningen visar en enda siffra för `Retained earnings`. För att se hur den är sammansatt använder du `Reports` → `Statement of Changes in Equity`. För balanserade vinstmedel visar rapporten saldot vid periodens början, periodens resultat, övriga förändringar och saldot vid periodens slut.

## Föra över vinsten till ägarna

Vad som händer med vinsten beror på företagsformen. Inget av detta sker automatiskt.

| Företag | Vad som brukar hända | Hur |
|---|---|---|
| Enskild näringsidkare | Vinsten tillhör ägaren. Många låter den stå kvar i `Retained earnings`; en del flyttar den till ägarens kapitalkonto | Journalpost: debitera `Retained earnings`, kreditera `Capital Accounts` → ägaren |
| Handelsbolag | Vinsten fördelas mellan delägarna enligt avtalet | Journalpost: debitera `Retained earnings`, kreditera varje delägares kapitalkonto |
| Aktiebolag | Vinsten står kvar i `Retained earnings` tills en utdelning beslutas | Journalpost: debitera `Retained earnings`, kreditera ett konto ”Beslutad utdelning” |

Genomräknade exempel finns i [Journalposter](/accountants/journal-entries/).

## En enklare uppläggning för enskilda näringsidkare

Om du är ensam ägare är hela vinsten din, och det är också allt i `Retained earnings`. Då klarar du dig helt utan kapitalkonton och överföringar vid årsskiftet.

1. Gå till `Settings` → `Chart of Accounts`, klicka på `Edit` bredvid `Retained earnings` och byt namn på kontot, till exempel till ”Ägarens kapital”.
2. När du sätter in pengar i företaget registrerar du inbetalningen mot det kontot. När du tar ut pengar registrerar du betalningen mot det.
3. Ge de raderna en enhetlig beskrivning, till exempel ”Uttag” och ”Insättningar”.

Balansräkningen har då en enda rad för eget kapital. För att se hur mycket du har tagit ut i år skapar du en `Statement of Changes in Equity` för året: rörelserna på kontot summeras per beskrivning, så alla rader med beskrivningen ”Uttag” visas som en siffra bredvid årets resultat.

Det här passar bara ett företag med en enda ägare. Med delägare eller aktieägare behöver du veta varje persons andel, och det är vad [kapitalkonton](/assets/capital-accounts/) är till för.

## Checklista för årsskiftet

| Steg | Guide |
|---|---|
| Stäm av varje bankkonto mot kontoutdraget per balansdagen | [Bankavstämning](/banking/reconciliation/) |
| Töm `Suspense` och kategorisera okategoriserade banktransaktioner | [Kontot Avräkningskonto](/accountants/suspense/) |
| Gå igenom `Aged Receivables`. Skriv av fordringar som inte kommer att betalas | [Kunder](/sales/customers/) |
| Gå igenom `Aged Payables`. Kontrollera om det finns inköpsfakturor som ännu inte är registrerade | [Leverantörer](/purchases/suppliers/) |
| Inventera lagret. Skriv av brister. Kör `Inventory Cost Correction` | [Lagervärdering](/inventory/costing/) |
| Registrera årets avskrivningar | [Anläggningstillgångar och avskrivningar](/assets/fixed-assets/) |
| Registrera upplupna och förutbetalda poster | [Journalposter](/accountants/journal-entries/) |
| Ange valutakurser per balansdagen, om du har utländska valutor | [Ställ in valutor](/currencies/setup/) |
| Stäm av `Tax payable` mot dina momsdeklarationer | [Momsrapporter](/tax/tax-reports/) |
| Ta fram resultaträkningen, balansräkningen och råbalansen | [Finansiella rapporter](/reports/financial-statements/) |
| Gör en säkerhetskopia och spara den | [Säkerhetskopiera och återställa](/admin/backup/) |
| Sätt låsdatumet till balansdagen | [Låsdatum](/accountants/lock-date/) |
| Flytta perioden på `Summary` till det nya året | Ovan |
