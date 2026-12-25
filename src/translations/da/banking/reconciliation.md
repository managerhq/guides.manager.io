---
title: "Bankafstemning"
description: "Dokumentér, at dine registreringer stemmer med kontoudtoget, og find forskellen, når de ikke gør."
sourceHash: "27eb22e19144"
---
At afstemme vil sige at kontrollere, at saldoen i Manager stemmer med saldoen på dit kontoudtog på samme dato. Det afslører manglende transaktioner, dubletter, forkerte beløb og transaktioner på den forkerte konto. Gør det for hver konto, hver gang der kommer et kontoudtog.

## Idéen

Dit bogholderi og bankens registreringer beskriver den samme konto, med én forskel: **tidspunktet**. Du registrerer en betaling den dag, du foretager den. Banken registrerer den den dag, den bliver behandlet.

Manager håndterer det med gennemførelsesdatoen på hver transaktion (se [Bank- og kontantkonti](/banking/bank-accounts/)):

- **Afstemt saldo på en dato** = alt, hvad banken havde behandlet til og med den dato. Det er det tal, der skal være lig med kontoudtoget.
- **Afventende** transaktioner står i dit bogholderi, men endnu ikke på et kontoudtog.

Øv dig på eksemplet nedenfor. Det begynder med én fejl i bogholderiet. Når du har rettet den, kan du bruge knappen »+ Tilføj« øverst til at prøve et forkert indtastet beløb og derefter en check, som banken endnu ikke har behandlet.

<div data-widget="reconciliation"></div>

## Afstem en konto

Slå fanen `Bank Reconciliations` til med `Customize`.

1. Åbn `Bank Reconciliations`, og klik på `New Bank Reconciliation`.
2. Angiv:
   - `Date`: kontoudtogets slutdato.
   - `Bank account`: kontoen.
   - `Statement balance`: den slutsaldo, der står på kontoudtoget.
3. Klik på `Create`.

Manager sammenligner kontoudtogets saldo med summen af alle transaktioner på kontoen, der var gennemført på eller før den dato.

| `Status` | Betydning |
|---|---|
| `Reconciled` | De to stemmer. Du er færdig |
| `Not reconciled` | De afviger. Kolonnen `Discrepancy` viser med hvor meget |

Du skal ikke krydse de enkelte linjer af. Hvis totalerne stemmer på kontoudtogets dato, er kontoen afstemt.

Klik på `View` ved en afstemning for at se opstillingen, som du kan udskrive til dit arkiv:

| Linje | Betydning |
|---|---|
| `Closing balance as per bank statement` | Det tal, du indtastede |
| `Pending deposit`, `Pending withdrawal` | Én linje for hver transaktion, der stod i dit bogholderi på den dato, men som banken endnu ikke havde behandlet |
| `Adjusted closing balance as per bank statement` | Kontoudtogets saldo efter disse afventende poster |
| `Closing balance as per balance sheet` | Kontoens saldo i dit bogholderi på den dato |
| `Discrepancy` | Forskellen mellem de to sidste. Nul, når kontoen er afstemt |

## Find en afvigelse

Klik på beløbet under `Discrepancy`. Manager fører dig gennem kontrollen:

1. Den viser den slutsaldo, du indtastede, og slutsaldoen fra afstemningen før, hvis der er en. Kontrollér, at du har tastet dem rigtigt.
2. Den viser de transaktioner, der stadig er afventende. Kontrollér, om nogen af dem i virkeligheden var nået frem til banken på kontoudtogets dato. Er det tilfældet, skal du klikke på `Edit` og angive gennemførelsesdatoen.
3. Den viser de gennemførte transaktioner siden den forrige afstemning, med knapperne `New Receipt` og `New Payment` til linjer, der mangler. Nettobevægelsen på disse transaktioner skal være lig med forskellen mellem de to slutsaldi.

Sammenlign listen med kontoudtoget.

| Hvad du finder | Løsning |
|---|---|
| En linje på kontoudtoget, som ikke står i Manager | Indtast den manglende indbetaling (i Manager: »Kvittering«) eller betaling. Bankgebyrer og renter er de sædvanlige syndere |
| En transaktion i Manager, som ikke står på kontoudtoget | Hvis den endnu ikke er nået frem til banken, skal du redigere den og sætte `Cleared` til `On a later date` uden dato, så den er afventende. Hvis den ikke burde findes, skal du slette den |
| Den samme transaktion to gange | Slet den ene |
| Et andet beløb | Ret beløbet i Manager |
| Rigtigt beløb, forkert konto | Redigér transaktionen, og vælg den rigtige bankkonto |
| En gennemførelsesdato efter kontoudtogets dato, eller før den, når kontoudtoget siger noget andet | Ret gennemførelsesdatoen |

Nyttige kneb:

- **Afvigelsen er lig med beløbet på én transaktion:** den transaktion mangler eller står der to gange.
- **Afvigelsen er det dobbelte af en transaktions beløb:** en indbetaling er indtastet som en betaling eller omvendt.
- **Afvigelsen er delelig med 9:** to cifre er blevet byttet om, for eksempel 540 tastet som 450.
- **Listen er lang:** Manager tilbyder at tage imod en slutsaldo for en dato midt i perioden. Aflæs den dags saldo på dit kontoudtog, og indtast den. Den halvdel, der stemmer, er nu afstemt, og du kontrollerer kun den anden halvdel. Gentag det, og snart ser du på nogle få dage i stedet for en måned.
- **Afvigelsen har eksisteret siden et tidligere kontoudtog:** afstem den tidligere dato først. Arbejd dig fremad fra den seneste dato, der stemte.

Når du har rettet årsagen, skifter status af sig selv til `Reconciled`. Du behøver ikke at redigere afstemningen.

## Checks og indbetalinger, der er undervejs

En check, der er udstedt den 28. juni, og som banken behandler den 3. juli, er korrekt begge steder:

- I dit bogholderi forlod pengene kontoen den 28. juni. Resultatopgørelsen for juni og balancen pr. 30. juni har den med.
- På kontoudtoget pr. 30. juni står den ikke. Dens gennemførelsesdato er den 3. juli, så afstemningen pr. 30. juni udelader den.

Det er derfor, der skal være sat flueben ved `Can have pending transactions` på kontoen: det giver hver transaktion en gennemførelsesdato, der er adskilt fra dens egen dato.

## Hvor ofte

Mindst en gang om måneden, for hver bankkonto og hvert kreditkort. Hvis du importerer kontoudtog hver uge, tager det få sekunder hver gang at kontrollere `Cleared balance` mod bankens saldo.

## Efter afstemningen

Fanen `Bank and Cash Accounts` viser datoen i `Last Bank Reconciliation`. Når en hel periode er afstemt og kontrolleret, bør du overveje at sætte [låsedatoen](/accountants/lock-date/).
