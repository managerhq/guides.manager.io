---
title: "Lønnsslipper"
description: "Sett opp lønnsslippelementer, opprett en lønnsslipp, betal den ansatte og betal videre det du har trukket. Med et gjennomgått eksempel."
sourceHash: "594e5123bd7a"
---
En lønnsslipp viser hva en ansatt har tjent i en lønnsperiode, hva som er trukket fra, og hva den ansatte får utbetalt. I regnskapet ditt bokfører den lønnskostnaden og det du skylder den ansatte, skattemyndighetene og andre.

En lønnsslipp flytter ingen penger. Å betale den ansatte er et eget trinn.

::: note Manager beregner ikke skatt
Manager kjenner ikke skattetabellene eller trygdeavgiftssatsene i landet ditt. Du regner ut fradragene selv, eller bruker en kalkulator fra skattemyndighetene, og legger inn beløpene. Sjekk `Extensions` på topplinjen: for noen land finnes det en lønnsutvidelse.
:::

## 1. Sett opp lønnsslippelementer

Lønnsslippelementene er byggeklossene: de typene inntekt, fradrag og bidrag som står på lønnsslippene dine. Sett dem opp én gang under `Settings` → `Payslip Items`.

| Type | Hva det er | Eksempler | Du velger |
|---|---|---|---|
| Inntekt | Det den ansatte tjener | Fastlønn, timelønn, overtid, bonus, provisjon | En utgiftskonto, for eksempel «Lønn» |
| Fradrag | Trekkes fra den ansattes lønn | Forskuddstrekk, den ansattes pensjonsinnskudd, avdrag på lån | Vanligvis en gjeldskonto, for eksempel «Skyldig skattetrekk» |
| Bidrag | Betales av deg i tillegg til den ansattes lønn | Arbeidsgivers pensjonsinnskudd, arbeidsgiveravgift | En utgiftskonto og en gjeldskonto |

Opprett først kontoene i [kontoplanen](/accountants/chart-of-accounts/). Typiske kontoer:

- Kostnader: «Lønnskostnader», «Arbeidsgivers pensjonsinnskudd»
- Gjeld: «Skyldig skattetrekk», «Skyldig pensjon»

Et element uten konto sender beløpene sine til `Suspense`.

Noe som kan hjelpe når du skal bestemme deg for elementer og kontoer:

- **Elementene er det den ansatte ser. Kontoene er det du ser.** Flere elementer kan dele én konto. «Ordinær lønn», «Feriepenger» og «Overtid» kan alle føres på «Lønnskostnader», eller på hver sin konto hvis du vil ha dem atskilt i resultatregnskapet. Sjekk om skattemyndighetene krever at noen typer lønn rapporteres for seg.
- **Velg kontoen for et fradrag ved å spørre hvem som får pengene.** Skatten går til skattemyndighetene og fagforeningskontingenten til fagforeningen, så dette er gjeldskontoer. Et fradrag som bedriften selv beholder, for eksempel avdrag på et lån til en ansatt, føres på eiendelskontoen der lånet står. Se [Forskudd og lån til ansatte](/payroll/employees/#advances-and-loans-to-staff).
- **Et bidrag er både en kostnad og en gjeld.** Du betaler det i tillegg til den ansattes lønn, så det er en kostnad. Du har ikke betalt det videre ennå, så det er også en gjeld. Derfor har et bidragselement to kontoer. Arbeidsgivers og den ansattes pensjonsinnskudd kan dele én gjeldskonto, siden begge går til den samme pensjonskassen.
- **Gamle elementer.** Kryss av for `Inactive` på et element du ikke lenger bruker. Det blir stående på tidligere lønnsslipper.

## 2. Opprett en lønnsslipp

Slå på `Payslips` med `Customize`. Klikk på `New Payslip`.

| Felt | Hva du legger inn |
|---|---|
| `Date` | Lønningsdatoen, eller den siste dagen i lønnsperioden |
| `Reference` | Valgfritt |
| `Employee` | Hvem den gjelder |
| `Description` | For eksempel «Lønn for mars» |
| Linjer under `Earnings` | `Item`, valgfri `Description`, `Units` og sats (for eksempel timer × timesats; for fastlønn 1 × beløpet) |
| Linjer under `Deductions` | `Item`, `Amount` |
| Linjer under `Contributions` | `Item`, `Amount` |
| `Show totals for the period` | Skriver ut totaler hittil i år på lønnsslippen. Legg inn datoen totalene skal regnes fra |

Klikk på `Create`. Lønnsslippen viser `Gross pay`, `Deduction`, `Net pay` og `Contribution`.

- **Bruttolønn** = sum inntekt
- **Nettolønn** = bruttolønn − fradrag. Dette er det den ansatte får utbetalt.
- **Bidrag** endrer ikke nettolønnen.

## 3. Gjennomgått eksempel

Maria tjener 3,000 i måneden. Du trekker 450 i skatt og 150 til pensjonen hennes. I tillegg betaler du 240 til pensjonen hennes.

| | Beløp |
|---|--:|
| Inntekt: Fastlønn | 3,000.00 |
| Fradrag: Skattetrekk | 450.00 |
| Fradrag: Pensjon (ansatt) | 150.00 |
| **Nettolønn** | **2,400.00** |
| Bidrag: Pensjon (arbeidsgiver) | 240.00 |

Dette gjør lønnsslippen med kontoene dine:

| Konto | Debet | Kredit |
|---|--:|--:|
| Lønnskostnader | 3,000.00 | |
| Arbeidsgivers pensjonsinnskudd | 240.00 | |
| Skyldig skattetrekk | | 450.00 |
| Skyldig pensjon | | 390.00 |
| Ansatt Lønnings Utbetaling (Maria) | | 2,400.00 |

Lønnskostnaden din for måneden er 3,240. Du skylder Maria 2,400, skattemyndighetene 450 og pensjonskassen 390.

## 4. Betal den ansatte

Det er tre måter å starte betalingen på. Alle ender i den samme bokføringen.

| Situasjon | Gjør dette |
|---|---|
| Én lønnsslipp for én ansatt | Åpne lønnsslippen og klikk på `Copy to` → `New Payment`. Linjen er fylt ut med `Employee clearing account`, den ansatte og nettolønnen. Velg bankkontoen i `Paid from` |
| Alle på én gang, på lønningsdagen | Åpne `Amount to pay` på fanen `Employees` og klikk på `New Payment`. Betalingen har én linje for hver ansatt du skylder penger, med beløpet du skylder. I `Payee` skriver du for eksempel «Lønn» |
| For hånd | `Payments` → `New Payment`. `Paid from`: bankkontoen din. Linje: `Account` `Employee clearing account`, og deretter den ansatte. Beløp: det du betaler |

Hvis du skylder en ansatt for mer enn én lønnsslipp, eller for utlegg i tillegg, betaler du hele saldoen på én linje. Klikk på saldoen på fanen `Employees` for å se hva den består av.

Å registrere en betaling sender ingen penger. Du må også gjennomføre bankoverføringene, skrive ut sjekkene eller fylle lønningsposene.

| Konto | Debet | Kredit |
|---|--:|--:|
| Ansatt Lønnings Utbetaling (Maria) | 2,400.00 | |
| Kontanter og kontantekvivalenter | | 2,400.00 |

Marias saldo er tilbake på null.

::: warning Ikke før utbetalt lønn som en kostnad
Kostnaden ble bokført av lønnsslippen. Hvis betalingen også føres på «Lønn», blir lønnskostnaden din doblet, og `Employee clearing account` fortsetter å vokse. Betalinger til ansatte føres på `Employee clearing account`.
:::

## 5. Betal videre det du har trukket

Når du betaler skattemyndighetene, registrerer du en betaling til «Skyldig skattetrekk». Når du betaler pensjonskassen, registrerer du en betaling til «Skyldig pensjon». Disse kontoene skal gå tilbake til null etter hver betaling.

## Lønnsslipper som gjentas

For ansatte med fastlønn, der lønnsslippen er den samme hver måned, setter du opp en gjentakende lønnsslipp under `Settings` → `Recurring Transactions`. Se [Gjentakende transaksjoner](/customize/recurring-transactions/).

## Sende lønnsslipper

Fra visningen av en lønnsslipp bruker du `Print`, `PDF` eller `Email`. For å skrive ut en hel lønnskjøring på én gang bruker du `Batch View` på fanen `Payslips`.

## Prosjekter og avdelinger

Inntektslinjer kan ha et `Project` og en `Division`, slik at lønnskostnaden kan belastes et oppdrag eller en avdeling.

## Vanlige spørsmål

**En ansatt fikk utbetalt feil beløp.** Rediger lønnsslippen. Saldoen viser differansen, som du gjør opp med neste betaling.

**Feriepenger, sykepenger, godtgjørelser.** Opprett et inntektselement for hver type du vil se for seg på lønnsslippene og i `Payslip Summary`.

**Naturalytelser som er skattepliktige, men ikke utbetales i penger.** Legg dem til som et inntektselement og trekk det samme beløpet fra med et fradragselement, slik at nettolønnen er uendret mens grunnlaget for skatt blir riktig.

**Oppdragstakere.** En oppdragstaker som fakturerer deg, er en leverandør, ikke en ansatt.
