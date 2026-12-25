---
title: "Posteringer"
description: "Når du skal bruke en postering og når du ikke skal det, hvordan du fyller ut skjemaet, og vanlige korreksjoner med gjennomgåtte eksempler."
sourceHash: "f523927e0799"
---
En postering er det eneste stedet i Manager der du selv skriver inn debet og kredit. Den er til korreksjoner som ingen andre dokumenter dekker.

## Når du skal bruke en, og når du ikke skal det

Bruk den fanen som er laget for formålet, når det finnes en. Den gir deg nummerering, statuser, kontoutdrag og rapporter som en postering ikke gir.

| Ikke bruk en postering til | Bruk i stedet |
|---|---|
| Penger som er mottatt eller betalt | `Receipts`, `Payments` |
| Flytting av penger mellom kontoene dine | `Inter Account Transfers` |
| Salg og kjøp på kreditt | `Sales Invoices`, `Purchase Invoices` |
| Lønn | `Payslips` |
| Avskrivninger | `Depreciation Entries` |
| Svinn på lager | `Inventory Write-offs` |
| Inngående saldoer | `Settings` → `Starting Balances` |

Bruk en postering til å:

- føre påløpte og forskuddsbetalte kostnader ved periodeslutt
- rette et beløp som er ført på feil konto, når du ikke kan redigere originalen
- fordele overskudd på deltakernes kapitalkontoer
- vedta utbytte
- registrere renter som er lagt til et lån
- avskrive et tap på fordringer
- omklassifisere mellom balansekontoer

## Fyll ut skjemaet

Åpne `Journal Entries` og klikk på `New Journal Entry`.

| Felt | Hva du legger inn |
|---|---|
| `Date` | Datoen korreksjonen gjelder for |
| `Reference` | Et nummer. Kryss av for `Automatic reference` for å la Manager nummerere posteringene for deg |
| `Narration` | Hvorfor posteringen gjøres. Skriv for den som leser den om to år |
| `Currency` | Bare hvis posteringen er i utenlandsk valuta |

Hver linje har:

| Kolonne | Hva du legger inn |
|---|---|
| `Account` | Kontoen. Kontrollkontoer ber om kunden, leverandøren, den ansatte, anleggsmiddelet og så videre |
| `Description` | Valgfrie detaljer for linjen |
| `Debit` eller `Credit` | Beløpet, bare på én side |
| `Tax Code` | Bare hvis linjen skal komme med i avgiftsrapportene. Se [Linjer med skattekode](#lines-with-a-tax-code) |
| `Project`, `Division` | Hvis du bruker dem og kontoen tillater dem |

Klikk på `Add line` for flere linjer. En postering må ha minst to.

**Debet må være lik kredit.** Manager viser differansen som `Out of balance` mens du arbeider. I listen viser en kolonne `Status` enten `Balanced` eller `Unbalanced`. En eventuell differanse i en postering som ikke balanserer, føres på `Suspense`, slik at regnskapet som helhet fortsatt går opp.

Valg under linjene:

- `Column` → `Item`, `Description`, `Qty`: ekstra kolonner, for posteringer som flytter lagervarer, for eksempel når du skal [føre opp varer du finner](/inventory/locations-and-write-offs/#stock-you-find-writing-on).
- `For tax purposes, this is`: om linjer med skattekode regnes som salg eller kjøp i avgiftsrapportene.
- `Cash transaction for cash flow statement purposes`: kryss av hvis posteringen står for en kontantbevegelse.

### Linjer med skattekode

I en postering er et beløp med skattekode alltid beløpet **inkludert** avgift. Manager deler det: nettodelen går til kontoen på linjen, og avgiftsdelen går til avgiftskontoen, på samme side. Linjer uten skattekode føres i sin helhet. På skjermen bruker Manager ordet «skatt» om avgiften, for eksempel i «Skattekode».

Når en linje har skattekode, dukker `For tax purposes, this is` opp. Velg `sale or sale adjustment` eller `purchase or purchase adjustment`, slik at avgiften havner på riktig side i avgiftsrapportene.

::: example Flytte en kostnad med avgift over til et anleggsmiddel
Et stativ til en ny lastebil kostet 100.00 inkludert 10 % avgift og ble ført som en bilkostnad med fradrag for avgiften. Regnskapsføreren din bestemmer at hele beløpet på 100.00, inkludert avgift, hører hjemme i kostprisen for lastebilen, og at avgiften ikke kan trekkes fra.

| Konto | Skattekode | Debet | Kredit |
|---|---|--:|--:|
| Anleggsmidler, til kostpris → lastebilen | | 100.00 | |
| Utgifter til motoriserte kjøretøy | 10% | | 100.00 |

`For tax purposes, this is` → `purchase or purchase adjustment`. Kostprisen for lastebilen øker med 100.00. Kostnaden går ned med 90.91, som er det som ble ført på den i utgangspunktet, og de 9.09 i avgift som ble trukket fra, reverseres.
:::

## Gjennomgåtte eksempler

Beløpene er eksempler. Kontonavn som ikke er Managers innebygde, er kontoer du selv oppretter.

### Før en påløpt kostnad

Strøm brukt i desember, 400, blir fakturert i januar.

| Konto | Debet | Kredit |
|---|--:|--:|
| Elektrisitet | 400.00 | |
| Påløpte kostnader | | 400.00 |

Datert 31. desember. Når regningen kommer i januar, legger du inn kjøpsfakturaen (i Manager kalt «Transport faktura») mot «Påløpte kostnader» i stedet for `Electricity`.

### Før en forskuddsbetaling

Den 1. oktober betalte du 1,200 for ett års forsikring og førte betalingen mot «Forskuddsbetalte kostnader». Per 31. desember er tre måneder brukt opp.

| Konto | Debet | Kredit |
|---|--:|--:|
| Forsikring | 300.00 | |
| Forskuddsbetalte kostnader | | 300.00 |

### Avskriv et tap på fordringer

En kunde kommer aldri til å betale faktura 1042 på 950.

| Konto | Debet | Kredit |
|---|--:|--:|
| Tap på fordringer | 950.00 | |
| Kundefordringer → kunden → faktura 1042 | | 950.00 |

Fakturaen vises deretter som betalt. Inntekten blir stående der den først ble ført, så salgstallene dine viser fortsatt salget, og kostnaden på «Tap på fordringer» opphever den.

En avskrivning av tap gjelder penger du ikke kan drive inn. Returnerte varer, prisavslag og tilbakebetalinger under garanti er [kreditnotaer](/sales/credit-notes/), ikke tap på fordringer.

**Hvis fakturaen inneholdt avgift**, avhenger posteringen av avgiftsreglene dine. Spør regnskapsføreren din hva som gjelder. Ta en faktura på 350.00 pluss 10 % avgift, 385.00 til sammen.

*Avgiften skal fortsatt betales selv om du aldri fikk betalt.* Avskriv hele beløpet på 385.00 uten skattekode. De 35.00 i avgift blir en del av tapet ditt.

| Konto | Debet | Kredit |
|---|--:|--:|
| Tap på fordringer | 385.00 | |
| Kundefordringer → kunden → fakturaen | | 385.00 |

*Avgiften kan kreves tilbake.* Legg inn de samme beløpene, sett fakturaens skattekode på linjen «Tap på fordringer» og sett `For tax purposes, this is` til `sale or sale adjustment`. Manager fører 350.00 på «Tap på fordringer» og trekker 35.00 fra `Tax payable`.

| Konto | Skattekode | Debet | Kredit |
|---|---|--:|--:|
| Tap på fordringer | 10% | 385.00 | |
| Kundefordringer → kunden → fakturaen | | | 385.00 |

**Hvis kunden betaler likevel**, skal du ikke slette avskrivningen. Gjør den motsatte posteringen den dagen du får vite det: debet `Accounts receivable` for kunden og fakturaen, kredit «Tap på fordringer», med samme skattekode hvis du brukte en. Fakturaen er ubetalt igjen, og du registrerer innbetalingen (i Manager kalt «Kvittering») mot den på vanlig måte.

### Motregn det en kunde skylder deg, mot det du skylder kunden

En bedrift er både kunden og leverandøren din. Den skylder deg 1,000 på en salgsfaktura, og du skylder den 200 på en kjøpsfaktura. Dere blir enige om å motregne det ene mot det andre.

| Konto | Debet | Kredit |
|---|--:|--:|
| Leverandørgjeld → leverandøren → kjøpsfakturaen | 200.00 | |
| Kundefordringer → kunden → salgsfakturaen | | 200.00 |

Beløpet er den minste av de to saldoene. Kjøpsfakturaen vises som betalt, og salgsfakturaen har 800 igjen å kreve inn.

Hvis det gjelder flere fakturaer, lar du `Invoice` stå på `Automatic` på begge linjene. Manager avregner beløpet mot fakturaene med tidligst forfallsdato først.

En postering er en intern registrering uten noe å sende til motparten, så avtal motregningen skriftlig med dem. Vil du heller utveksle dokumenter, utsteder du en [kreditnota](/sales/credit-notes/) til dem som kunde og legger inn en [debetnota](/purchases/debit-notes/) for dem som leverandør, hver på beløpet som motregnes.

### Legg renter til et lån

Banken la 85 i renter til lånesaldoen din.

| Konto | Debet | Kredit |
|---|--:|--:|
| Rentekostnader | 85.00 | |
| Banklån | | 85.00 |

### Fordel overskudd mellom deltakere

Årets overskudd på 60,000 deles likt mellom to deltakere.

| Konto | Debet | Kredit |
|---|--:|--:|
| Overskudd | 60,000.00 | |
| Kapitalregnskap → Deltaker A → Overskudd distribusjon | | 30,000.00 |
| Kapitalregnskap → Deltaker B → Overskudd distribusjon | | 30,000.00 |

«Overskudd» er Managers navn på kontoen for opptjent egenkapital. Se [Kapitalkontoer](/assets/capital-accounts/).

### Vedta utbytte

| Konto | Debet | Kredit |
|---|--:|--:|
| Overskudd | 10,000.00 | |
| Avsatt utbytte | | 10,000.00 |

Når det senere utbetales, er det en betaling mot «Avsatt utbytte».

## Gjentakende posteringer

For en postering du gjør hver måned, for eksempel å kostnadsføre en del av en forskuddsbetaling, setter du opp en gjentakende postering under `Settings` → `Recurring Transactions`. Se [Gjentakende transaksjoner](/customize/recurring-transactions/).

## Reversere en postering

Manager har ingen knapp for «reverser». Vil du reversere en påløpt kostnad i neste periode, åpner du posteringen med `View`, klikker på `Clone`, endrer datoen og bytter om debet- og kreditbeløpene.
