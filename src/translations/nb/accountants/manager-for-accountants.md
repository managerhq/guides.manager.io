---
title: "Manager for regnskapsførere"
description: "Hva som er annerledes i Manager når du allerede kan dobbelt bokholderi. Hovedboken, kontrollkontoer, årsavslutning og det som kommer til å overraske deg."
sourceHash: "4dc3ee6ed1d7"
---
Har du brukt andre regnskapsprogrammer, vil det meste i Manager virke kjent. Noen få designvalg er likevel så annerledes at det lønner seg å kjenne dem før du begynner. Denne siden lister dem opp og lenker til detaljene.

## Hovedboken utledes, den lagres ikke

Manager lagrer dokumenter: innbetalinger (i Manager kalt «Kvitteringer»), betalinger, fakturaer, lønnsslipper, posteringer. Programmet lagrer ingen føringer i hovedboken. Hovedboken genereres fra dokumentene hver gang det trengs et tall.

Konsekvenser:

- **Ingen bokføringsrunde, ingen bunker, ingen ubokført tilstand.** Et lagret dokument er i hovedboken.
- **Endringer bokfører historikken på nytt.** Endrer du en gammel faktura, kontoen bak en lagervare, kontrollkontoen til en kunde eller satsen på en skattekode, endres hovedboken for alle berørte transaksjoner, på de opprinnelige datoene.
- **Sletting etterlater ingen reverseringspostering.** Revisjonssporet er skjermbildet `History`, som registrerer hver opprettelse, oppdatering og sletting med verdiene før og etter, ikke en kjede av reverseringer.
- **Du har selv ansvaret for at periodene står urørt.** Bruk [låsedatoen](/accountants/lock-date/) når en periode er rapportert.

## Det finnes ingen årsavslutning

Resultatkontoer avsluttes aldri mot egenkapitalen. Hver føring på en resultatkonto regnes i samme øyeblikk med i opptjent egenkapital i balansen, som Manager kaller `Retained earnings`. En balanse på en hvilken som helst dato viser derfor opptjent egenkapital medregnet resultatet frem til den datoen, og den går alltid opp.

Et resultatregnskap summerer ganske enkelt inntekts- og utgiftskontoene mellom to datoer. Et nytt år starter på null fordi du velger nye datoer. Se [Årsavslutning](/accountants/year-end/).

## Reskontroer er kontrollkontoer, automatisk

Kunder, leverandører, bankkontoer, ansatte, lagervarer, anleggsmidler, investeringer, kapitalkontoer og spesielle kontoer er reskontroer. Hver av dem summeres i en kontrollkonto som Manager oppretter når den første posten legges inn: `Accounts receivable`, `Accounts payable`, `Cash & cash equivalents`, `Employee clearing account`, `Inventory on hand` og så videre.

- Du kan ikke føre på en kontrollkonto uten å oppgi underkontoen. En linje mot `Accounts receivable` ber om kunden. Mangler underkontoen, havner beløpet på `Suspense`.
- Reskontroen stemmer alltid med kontrollkontoen, fordi de er de samme dataene.
- Du kan opprette flere kontrollkontoer og knytte enkeltkunder, bankkontoer eller eiendeler til dem, for eksempel for å vise et kredittkort som gjeld. Se [Kontrollkontoer](/accountants/control-accounts/).

## Kontoplanen er nesten tom til å begynne med

Det finnes ingen malkontoplan og ikke noe felt for «kontotype». Hva slags konto det er, bestemmes av hvor du plasserer den: på balansesiden under `Assets`, `Liabilities` eller `Equity`, eller på resultatsiden i en inntekts- eller utgiftsgruppe. Oppstillingen av resultatregnskapet bygger du selv med grupper og delsummer. Se [Kontoplan](/accountants/chart-of-accounts/).

Kontokoder er valgfrie.

## Avregningskonto i stedet for valideringsfeil

Manager vil heller lagre et ufullstendig dokument og merke det enn å nekte å lagre. En linje uten konto, en postering som ikke balanserer, eller en importert banktransaksjon som ikke er kategorisert, fører det uforklarte beløpet på `Suspense`, som bare vises på fanen `Summary` når den har en saldo. Se [Kontoen Avregning](/accountants/suspense/).

## Periodisert regnskap, kontantprinsippet ved behov

Regnskapet føres alltid etter periodiseringsprinsippet. Kontantprinsippet er et rapportvalg (`Accounting method`) i regnskapsoppstillingene og avgiftsrapportene. Det beregnes fortløpende ved at hver faktura innregnes i forhold til hvor mye av den som er betalt. Ett regnskap gir begge bildene. Se [Overskudd er ikke penger](/concepts/profit-vs-cash/).

## Betalinger fordeles automatisk hvis du ikke sier noe annet

En innbetaling som føres mot `Accounts receivable` for en kunde uten at det er valgt en faktura, avregnes mot kundens fakturaer, og den med tidligst forfallsdato tas først. Det samme gjelder leverandører. Velg en faktura på linjen for å overstyre. Se [Få betalt](/sales/getting-paid/).

## Utenlandsk valuta omregnes i rapportene, aldri med en postering

Saldoer i utenlandsk valuta (bankkontoer, kunder, leverandører, ansatte, spesielle kontoer) omregnes til den siste valutakursen på eller før rapportdatoen hver gang en rapport kjøres. Differansen føres på `Foreign exchange gains (losses)`. Du fører aldri en omregningspostering. Realiserte og urealiserte beløp skilles ikke i resultatregnskapet; en egen rapport viser den realiserte delen. Se [Valutagevinster og valutatap](/currencies/gains-and-losses/).

## Lager: løpende lagerføring, med en kostnadsberegning du kjører selv

Lageret føres løpende. Kjøp debiteres `Inventory on hand`. Salg fører varekostnaden på fakturadatoen ut fra en datert enhetskostnad. Disse enhetskostnadene vedlikeholdes ikke automatisk: du kjører `Inventory Cost Correction`, som beregner et glidende veid gjennomsnitt ut fra transaksjonshistorikken og oppdaterer dem. Inntil du gjør det, føres salg av en vare uten enhetskostnad med null i kostnad. Se [Kostnadsberegning av lager](/inventory/costing/).

Antall følges i to dimensjoner, eierskap og fysisk plassering, slik at varer som er fakturert, men ikke levert, er synlige. Se [Antallene Manager holder rede på](/inventory/quantities/).

## Avskrivninger føres inn, de planlegges ikke

Det finnes ingen automatisk avskrivningskjøring. En arbeidsarkrapport beregner beløp etter saldometoden og kan opprette posteringen for deg; alt annet fører du inn med beløp. Se [Anleggsmidler og avskrivning](/assets/fixed-assets/).

## Startsaldoer har ingen dato

Inngående saldoer legges inn under `Settings` → `Starting Balances`. De ligger foran alle daterte transaksjoner, og hver av dem motposteres på `Retained earnings`, så det er ingen åpningspostering som må balansere. Fordringer og gjeld tas inn som enkeltvise ubetalte fakturaer. Se [Startsaldoer](/accountants/starting-balances/).

## Samarbeid med klienter

- En klient som bruker skrivebordsutgaven, kan sende deg en sikkerhetskopi. Du importerer den, gjør arbeidet og sender en sikkerhetskopi tilbake. Bare én av dere bør legge inn data om gangen.
- I server- eller skyutgaven legger klienten deg til som bruker. Se [Brukere og tillatelser](/admin/users-and-permissions/).
- Masseendringer gjøres ved å kopiere en liste til et regneark, redigere og lime inn igjen. Se [Lister og masseverktøy](/customize/lists-and-bulk-tools/).

## Hurtigreferanse

| Du vil | Gå til |
|---|---|
| Se saldobalansen | `Reports` → `Trial Balance` |
| Se hovedboken for én konto | Klikk på saldoen på `Summary`, eller `Reports` → `General Ledger Transactions` |
| Føre en korreksjon | `Journal Entries` |
| Se hva et dokument fører | [Hva hver transaksjon bokfører](/reference/postings/) |
| Låse en periode | `Settings` → `Lock Date` |
| Se hvem som har endret hva | `History`, øverst til høyre inne i bedriften |
