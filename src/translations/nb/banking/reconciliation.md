---
title: "Bankavstemming"
description: "Vis at regnskapet ditt stemmer med kontoutskriften, og finn differansen når det ikke gjør det."
sourceHash: "27eb22e19144"
---
Å avstemme betyr å kontrollere at saldoen i Manager stemmer med saldoen på kontoutskriften på samme dato. Det avdekker manglende transaksjoner, duplikater, feil beløp og transaksjoner på feil konto. Gjør det for hver konto, hver gang det kommer en kontoutskrift.

## Tanken bak

Regnskapet ditt og bankens registreringer beskriver den samme kontoen, med én forskjell: **tidspunktet**. Du registrerer en betaling den dagen du foretar den. Banken registrerer den den dagen den blir behandlet.

Manager håndterer dette med klareringsdatoen på hver transaksjon (se [Bank- og kontantkontoer](/banking/bank-accounts/)):

- **Klarert saldo på en dato** = alt banken hadde behandlet til og med den datoen. Det er dette tallet som må være likt kontoutskriften.
- **Ventende** transaksjoner står i regnskapet ditt, men ikke på noen kontoutskrift ennå.

Øv deg på eksempelet nedenfor. Det starter med én feil i regnskapet. Når du har rettet den, bruker du knappen «+ Legg til» øverst for å prøve et feiltastet beløp, og deretter en sjekk banken ikke har behandlet ennå.

<div data-widget="reconciliation"></div>

## Avstem en konto

Slå på fanen `Bank Reconciliations` med `Customize`.

1. Åpne `Bank Reconciliations` og klikk på `New Bank Reconciliation`.
2. Fyll inn:
   - `Date`: sluttdatoen på kontoutskriften.
   - `Bank account`: kontoen.
   - `Statement balance`: den utgående saldoen som står på kontoutskriften.
3. Klikk på `Create`.

Manager sammenligner kontoutskriftens saldo med summen av alle transaksjoner på kontoen som var klarert på eller før den datoen.

| `Status` | Betydning |
|---|---|
| `Reconciled` | De to stemmer. Du er ferdig |
| `Not reconciled` | De er forskjellige. Kolonnen `Discrepancy` viser hvor mye |

Du krysser ikke av enkeltlinjer. Hvis summene stemmer på kontoutskriftens dato, er kontoen avstemt.

Klikk på `View` på en avstemming for å se oppstillingen, som du kan skrive ut og arkivere:

| Linje | Betydning |
|---|---|
| `Closing balance as per bank statement` | Tallet du skrev inn |
| `Pending deposit`, `Pending withdrawal` | Én linje for hver transaksjon som sto i regnskapet ditt på den datoen, men som banken ennå ikke hadde behandlet |
| `Adjusted closing balance as per bank statement` | Kontoutskriftens saldo etter disse ventende postene |
| `Closing balance as per balance sheet` | Kontoens saldo i regnskapet ditt på den datoen |
| `Discrepancy` | Differansen mellom de to siste. Null når kontoen er avstemt |

## Finn et avvik

Klikk på beløpet under `Discrepancy`. Manager leder deg gjennom kontrollen:

1. Den viser den utgående saldoen du skrev inn, og den fra avstemmingen før, hvis det finnes en. Kontroller at du har tastet dem riktig.
2. Den viser transaksjoner som fortsatt er ventende. Kontroller om noen av dem likevel hadde nådd banken innen kontoutskriftens dato. I så fall klikker du på `Edit` og skriver inn klareringsdatoen.
3. Den viser de klarerte transaksjonene siden forrige avstemming, med knappene `New Receipt` og `New Payment` for linjer som mangler. Nettobevegelsen i disse transaksjonene må være lik differansen mellom de to utgående saldoene.

Sammenlign listen med kontoutskriften.

| Hva du finner | Løsning |
|---|---|
| En linje på kontoutskriften som ikke står i Manager | Legg inn innbetalingen (i Manager kalt «Kvittering») eller betalingen som mangler. Bankgebyrer og renter er gjengangerne |
| En transaksjon i Manager som ikke står på kontoutskriften | Hvis den ikke har nådd banken ennå, redigerer du den og setter `Cleared` til `On a later date` uten dato, slik at den blir ventende. Hvis den ikke skal finnes, sletter du den |
| Den samme transaksjonen to ganger | Slett den ene |
| Et annet beløp | Rett beløpet i Manager |
| Riktig beløp, feil konto | Rediger transaksjonen og velg riktig bankkonto |
| En klareringsdato etter kontoutskriftens dato, eller før den, når kontoutskriften sier noe annet | Rett klareringsdatoen |

Nyttige knep:

- **Avviket er likt beløpet på én transaksjon:** den transaksjonen mangler eller er lagt inn to ganger.
- **Avviket er det dobbelte av beløpet på en transaksjon:** en innbetaling er lagt inn som en betaling, eller omvendt.
- **Avviket er delelig med 9:** to sifre er byttet om, for eksempel 540 tastet som 450.
- **Listen er lang:** Manager tilbyr å ta imot en utgående saldo for en dato midt i perioden. Les av saldoen for den dagen på kontoutskriften og skriv den inn. Den halvdelen som stemmer, er nå avstemt, og du kontrollerer bare den andre halvdelen. Gjenta, og snart ser du på noen få dager i stedet for en hel måned.
- **Avviket har eksistert siden en tidligere kontoutskrift:** avstem den tidligere datoen først. Arbeid deg fremover fra den siste datoen som stemte.

Når du har rettet årsaken, endres statusen til `Reconciled` av seg selv. Du trenger ikke å redigere avstemmingen.

## Sjekker og innskudd som er underveis

En sjekk som er skrevet ut 28. juni, og som banken behandler 3. juli, er riktig begge steder:

- I regnskapet ditt gikk pengene ut 28. juni. Resultatregnskapet for juni og balansen per 30. juni tar den med.
- På kontoutskriften per 30. juni står den ikke. Klareringsdatoen er 3. juli, så avstemmingen per 30. juni holder den utenfor.

Derfor må det være krysset av for `Can have pending transactions` på kontoen: det gir hver transaksjon en klareringsdato som er atskilt fra transaksjonens egen dato.

## Hvor ofte

Minst månedlig, for hver bankkonto og hvert kredittkort. Hvis du importerer kontoutskrifter ukentlig, tar det sekunder hver gang å kontrollere `Cleared balance` mot bankens saldo.

## Etter avstemmingen

Fanen `Bank and Cash Accounts` viser datoen i `Last Bank Reconciliation`. Når en hel periode er avstemt og kontrollert, bør du vurdere å sette [låsedatoen](/accountants/lock-date/).
