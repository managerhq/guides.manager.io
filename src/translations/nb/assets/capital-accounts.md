---
title: "Kapitalkontoer"
description: "Hold oversikt over hva hver eier har skutt inn i bedriften, tatt ut og tjent."
sourceHash: "7187821dab87"
---
En kapitalkonto viser én eiers andel i bedriften. Bruk den for enkeltpersonforetak, deltakere i ansvarlige selskaper og medlemmer av lignende eierdrevne bedrifter.

::: owner
Bedriften og eieren er atskilt i regnskapet, selv om loven behandler dem som ett. Når du flytter dine egne penger inn på bedriftens bankkonto, har ikke bedriften tjent dem: den skylder deg dem. Når du tar ut penger til deg selv, har ikke bedriften brukt dem: den har gitt deg tilbake noe av andelen din. Begge deler registreres på en kapitalkonto.
:::

## Oppsett

1. Slå på `Capital Accounts` med `Customize`.
2. Klikk på `New Capital Account` og legg inn navnet på eieren. Legg til én for hver eier.

Alle kapitalkontoene summeres til linjen `Capital Accounts` under egenkapital i balansen. Saldoen på hver av dem står i fanen `Capital Accounts`.

Hvor mange du trenger, avhenger av bedriften: én for et enkeltpersonforetak, én for hver deltaker i et ansvarlig selskap, én for hver begunstiget i en trust, én for hver andelseier i et fond.

Du kan gi balanselinjen et nytt navn, for eksempel «Eiers egenkapital» for et enkeltpersonforetak. Rediger kontoen under `Settings` → `Chart of Accounts`.

Når en eier trer ut, kan ikke kapitalkontoen slettes, fordi transaksjoner viser til den. Rediger den og kryss av for `Inactive`.

## Registrer transaksjoner med eiere

| Hva som skjedde | Registrer | Linje |
|---|---|---|
| Eieren skyter penger inn i bedriften | Innbetaling (i Manager kalt «Kvittering») | `Capital Accounts` → eieren |
| Eieren tar ut penger | Betaling | `Capital Accounts` → eieren |
| Bedriften betaler en privat regning for eieren | Betaling | `Capital Accounts` → eieren |
| Eieren betaler en kostnad for bedriften av egen lomme | [Utlegg](/purchases/expense-claims/) med eieren som `Paid by` | Utgiftskontoen |
| Eieren tar ut varer fra lageret til seg selv | [Lageravskrivning](/inventory/locations-and-write-offs/) | Konto: `Capital Accounts` → eieren |
| En betaling er delvis privat, for eksempel en telefonregning | Betaling med to linjer | Utgiftskontoen for bedriftens andel, `Capital Accounts` → eieren for resten |

Ingen av disse er inntekt eller utgift, så ingen av dem endrer resultatet.

## Underkontoer: se hva saldoen består av

Saldoen på en kapitalkonto er ett enkelt tall. Vil du se hvordan den er sammensatt, bruker du underkontoer. Gå til `Settings` → `Capital subaccounts` og opprett for eksempel:

- Innskutt kapital
- Privatuttak
- Andel av overskudd

De samme underkontoene gjelder for alle kapitalkontoer. Når du fører mot `Capital Accounts`, velger du da eieren og underkontoen.

`Reports` → `Capital Accounts Summary` viser inngående saldo, bevegelser per underkonto og utgående saldo for hver eier.

## Overskudd

Overskuddet legges ikke automatisk til kapitalkontoene. Det samler seg opp på `Retained earnings`.

- **Enkeltpersonforetak:** du kan la det stå der. Egenkapitalen er `Capital Accounts` pluss `Retained earnings`, og begge deler tilhører deg.
- **Ansvarlig selskap:** ved årsslutt fordeler du overskuddet mellom deltakerne med en postering. Da hoper ikke overskuddet seg opp på `Retained earnings` år etter år, og du ser hvor mye av det som nå tilhører hver deltaker.

| Konto | Debet | Kredit |
|---|--:|--:|
| Overskudd | 60,000.00 | |
| Kapitalregnskap → Deltaker A → Overskudd distribusjon | | 36,000.00 |
| Kapitalregnskap → Deltaker B → Overskudd distribusjon | | 24,000.00 |

«Overskudd» er Managers navn på kontoen for opptjent egenkapital. Se [Årsavslutning](/accountants/year-end/).

## Lønn til eieren

I mange land kan ikke innehaveren av et enkeltpersonforetak eller en deltaker i et ansvarlig selskap være ansatt i sin egen bedrift, og penger de tar ut, er privatuttak, ikke lønn. Før dem mot kapitalkontoen deres. Et styremedlem i et aksjeselskap som står på lønningslisten, er en [ansatt](/payroll/employees/). Spør regnskapsføreren din om hva som gjelder for deg.

## Aksjeselskaper

Egenkapitalen i et aksjeselskap er vanligvis aksjekapital og opptjent egenkapital, ikke kapitalkontoer. Opprett en konto «Aksjekapital» under `Equity` i kontoplanen. For en lånekonto for et styremedlem eller en aksjonær bruker du en [spesiell konto](/assets/special-accounts/) eller en gjeldskonto.
