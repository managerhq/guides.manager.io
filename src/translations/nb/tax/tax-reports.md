---
title: "Avgiftsrapporter og betaling av avgift"
navTitle: "Avgiftsrapporter"
description: "Hent tallene til avgiftsoppgaven, kontroller dem, og registrer betalingen til skattemyndighetene."
sourceHash: "b35b156167b0"
---
Ved slutten av hver avgiftsperiode trenger du to ting: tallene som skal inn i oppgaven, og en registrering av betalingen eller tilbakebetalingen. På skjermen bruker Manager ordet «skatt» om avgiften.

## Rapportene

De ligger i fanen `Reports` under overskriften `Tax Codes` når du har en skattekode.

| Rapport | Viser | Bruk den til |
|---|---|---|
| `Tax Summary` | For hver skattekode: avgift krevd inn på salg, avgift betalt på kjøp og nettobeløpet | Hovedtallene til oppgaven |
| `Tax Audit` | For hver skattekode: netto salg og kjøp og avgiften, med mulighet til å klikke seg ned til hver transaksjon | Å kontrollere tallene og svare på spørsmål om dem |
| `Tax Totals` | For hver skattekode og komponent: sum før avgift, avgift, sum inklusive avgift | Oppgaver som ber om avgiftspliktig omsetning |
| `Tax Transactions` | Hver avgiftsbelagte linje i perioden | En fullstendig liste, til gjennomgang eller eksport |
| `Tax Reconciliation` | Avgiftskontoene: inngående saldo, avgift som stammer fra skattekoder, betalinger og tilbakebetalinger, utgående saldo | Å vise at balansen stemmer med oppgavene dine |
| `Taxable Sales per Customer` | Avgiftspliktige salg gruppert etter kunde | Oppgaver som lister opp kunder |
| `Taxable Purchases per Supplier` | Avgiftspliktige kjøp gruppert etter leverandør | Oppgaver som lister opp leverandører |

## Opprett en rapport

1. Klikk på navnet på rapporten, deretter på `New Report`.
2. Skriv inn perioden i `From` og `To`.
3. Velg `Accounting method`:
   - `Accrual basis`: Avgiften regnes med på fakturadatoen.
   - `Cash basis`: Avgiften regnes med når fakturaen betales, i forhold til hvor mye som er betalt.
4. Klikk på `Create`.

Rapportene lagres. Neste periode åpner du rapporten for forrige periode, klikker på `Clone` og endrer datoene.

## Kontroller før du leverer

1. **Tøm kontoen `Suspense`**, og kategoriser alle importerte banktransaksjoner. Alt som ikke er kategorisert, mangler skattekode.
2. **Åpne `Tax Audit`**, og se gjennom transaksjonene for hver kode. Se etter kjøp med en kode som er ment for salg, og etter store eller ukjente beløp.
3. **Se etter manglende koder.** Klikk på saldoen til en inntektskonto i `Summary`, og kontroller at alle linjer som skal ha avgift, har det.
4. **Avstem.** I `Tax Reconciliation` skal den utgående saldoen på `Tax payable` være beløpet du skal betale nå, pluss alt som står ubetalt fra tidligere perioder.

## Registrer betalingen

Når du betaler skattemyndighetene:

1. `Payments` → `New Payment`.
2. `Paid from`: bankkontoen din. `Payee`: `Other`, skattemyndighetene.
3. Linje: `Account` `Tax payable`. Beløp: det du betalte. **Ingen skattekode.**

| Konto | Debet | Kredit |
|---|--:|--:|
| Betalbar skatt | 1,850.00 | |
| Kontanter og kontantekvivalenter | | 1,850.00 |

En tilbakebetaling fra skattemyndighetene er på samme måte en innbetaling (i Manager kalt «Kvittering») mot `Tax payable`.

Etter betalingen skal `Tax payable` bare vise avgift som har oppstått etter slutten av perioden du betalte for.

## Avrunding og justeringer

Oppgaver avrundes ofte til hele enheter. Hvis du betaler 1,850 og regnskapet sier 1,850.37, blir 0.37 stående på `Tax payable`. Fjern det med en liten postering mot en kostnads- eller inntektskonto.

Tilleggsavgift og renter som skattemyndighetene krever, er ikke avgift: Før dem på en utgiftskonto, ikke på `Tax payable`.

## Lås perioden

Etter levering setter du [låsedatoen](/accountants/lock-date/) til den siste dagen i perioden, slik at tallene du har rapportert, ikke kan endres.

## Landsspesifikke oppgaver

Oppgavene i noen land har poster som ikke svarer én til én til skattekoder. Se under `Extensions` i topplinjen for landet ditt: Flere av dem har et arbeidsark eller en oppgave i det offisielle oppsettet. Se [Utvidelser](/customize/extensions/).
