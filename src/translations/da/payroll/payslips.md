---
title: "Lønsedler"
description: "Opret lønarter, lav en lønseddel, udbetal lønnen til medarbejderen, og afregn det, du har trukket. Med et gennemregnet eksempel."
sourceHash: "594e5123bd7a"
---
En lønseddel viser, hvad en medarbejder har tjent i en lønperiode, hvad der er trukket fra, og hvad medarbejderen får udbetalt. I dit bogholderi bogfører den lønomkostningen og det, du skylder medarbejderen, skattemyndighederne og andre.

En lønseddel flytter ingen penge. Udbetalingen til medarbejderen er et særskilt trin.

::: note Manager beregner ikke skat
Manager kender ikke dit lands indkomstskattetabeller eller satser for sociale bidrag. Du beregner selv fradragene, eller du bruger en beregner fra dine skattemyndigheder, og indtaster beløbene. Se under `Extensions` på den øverste bjælke: for nogle lande findes der en udvidelse til løn.
:::

## 1. Opret lønarter

Lønarter er byggestenene: de typer indtjening, fradrag og bidrag, der står på dine lønsedler. På skærmen kalder Manager dem »Lønseddel - varer«. Opret dem én gang under `Settings` → `Payslip Items`.

| Type | Hvad det er | Eksempler | Du vælger |
|---|---|---|---|
| Indtjening | Det, medarbejderen tjener | Fast løn, timeløn, overarbejde, bonus, provision | En udgiftskonto, for eksempel »Løn« |
| Fradrag | Trækkes fra medarbejderens løn | Indeholdt indkomstskat, medarbejderens pensionsbidrag, afdrag på lån | Som regel en gældskonto, for eksempel »Skyldig lønskat« |
| Bidrag | Betales af dig oven i medarbejderens løn | Arbejdsgiverens pensionsbidrag, arbejdsgiverens sociale bidrag | En udgiftskonto og en gældskonto |

Opret først kontiene i din [kontoplan](/accountants/chart-of-accounts/). Typiske konti:

- Udgifter: »Løn og gager«, »Arbejdsgiverbidrag til pension«
- Gæld: »Skyldig lønskat«, »Skyldig pension«

En lønart uden konto sender sine beløb til `Suspense`.

Nogle ting, der hjælper, når du skal vælge lønarter og konti:

- **Lønarter er det, medarbejderen ser. Konti er det, du ser.** Flere lønarter kan dele én konto. »Almindelig løn«, »Feriepenge« og »Overarbejde« kan alle gå til »Løn og gager« eller hver til sin egen konto, hvis du vil have dem adskilt i resultatopgørelsen. Undersøg, om dine skattemyndigheder kræver, at visse typer løn indberettes særskilt.
- **Vælg kontoen for et fradrag ved at spørge, hvem der får pengene.** Skatten går til skattemyndighederne og fagforeningskontingentet til fagforeningen, så det er gældskonti. Et fradrag, som virksomheden selv beholder, for eksempel afdrag på et personalelån, går til den aktivkonto, hvor lånet står. Se [Forskud og lån til medarbejdere](/payroll/employees/#advances-and-loans-to-staff).
- **Et bidrag er både en omkostning og en gæld.** Du betaler det oven i medarbejderens løn, så det er en udgift. Du har endnu ikke afregnet det, så det er også en gæld. Derfor har en lønart af typen bidrag to konti. Arbejdsgiverens og medarbejderens pensionsbidrag kan dele én gældskonto, da begge går til den samme pensionskasse.
- **Gamle lønarter.** Sæt flueben ved `Inactive` på en lønart, du ikke længere bruger. Den bliver stående på tidligere lønsedler.

## 2. Opret en lønseddel

Slå `Payslips` til med `Customize`. Klik på `New Payslip`.

| Felt | Hvad du indtaster |
|---|---|
| `Date` | Lønningsdagen eller den sidste dag i lønperioden |
| `Reference` | Valgfrit |
| `Employee` | Hvem den er til |
| `Description` | For eksempel »Løn for marts« |
| Linjerne under `Earnings` | `Item`, valgfri `Description`, `Units` og sats (for eksempel timer × timesats; ved fast løn 1 × beløbet) |
| Linjerne under `Deductions` | `Item`, `Amount` |
| Linjerne under `Contributions` | `Item`, `Amount` |
| `Show totals for the period` | Udskriver totaler for året til dato på lønsedlen. Indtast den dato, totalerne skal regnes fra |

Klik på `Create`. Lønsedlen viser `Gross pay`, `Deduction`, `Net pay` og `Contribution`.

- **Brutto løn** = indtjening i alt
- **Netto betaling** = bruttoløn − fradrag. Det er nettolønnen, som medarbejderen får udbetalt.
- **Bidrag** ændrer ikke nettolønnen.

## 3. Gennemregnet eksempel

Maria tjener 3,000 om måneden. Du indeholder 450 i indkomstskat og 150 til hendes pension. Du betaler derudover 240 til hendes pension.

| | Beløb |
|---|--:|
| Indtjening: Fast løn | 3,000.00 |
| Fradrag: Indkomstskat | 450.00 |
| Fradrag: Pension (medarbejder) | 150.00 |
| **Netto betaling** | **2,400.00** |
| Bidrag: Pension (arbejdsgiver) | 240.00 |

Hvad lønsedlen gør ved dine konti:

| Konto | Debet | Kredit |
|---|--:|--:|
| Løn og gager | 3,000.00 | |
| Arbejdsgiverbidrag til pension | 240.00 | |
| Skyldig lønskat | | 450.00 |
| Skyldig pension | | 390.00 |
| Medarbejderkonto (Maria) | | 2,400.00 |

Din lønomkostning for måneden er 3,240. Du skylder Maria 2,400, skattemyndighederne 450 og pensionskassen 390.

## 4. Udbetal lønnen til medarbejderen

Der er tre måder at begynde betalingen på. De ender alle i den samme postering.

| Situation | Gør sådan |
|---|---|
| Én lønseddel til én medarbejder | Åbn lønsedlen, og klik på `Copy to` → `New Payment`. Linjen er udfyldt med `Employee clearing account`, medarbejderen og nettolønnen. Vælg bankkontoen i `Paid from` |
| Alle på én gang, på lønningsdagen | Åbn `Amount to pay` på fanen `Employees`, og klik på `New Payment`. Betalingen har én linje for hver medarbejder, du skylder, med det skyldige beløb. Skriv for eksempel »Lønudbetaling« i `Payee` |
| Manuelt | `Payments` → `New Payment`. `Paid from`: din bankkonto. Linje: `Account` `Employee clearing account`, derefter medarbejderen. Beløb: det, du betaler |

Hvis du skylder en medarbejder for mere end én lønseddel eller også for udgiftsbilag, betaler du hele saldoen på én linje. Klik på saldoen på fanen `Employees` for at se, hvad den består af.

Når du registrerer en betaling, bliver der ikke sendt nogen penge. Du skal også foretage bankoverførslerne, skrive checkene eller fylde lønningsposerne.

| Konto | Debet | Kredit |
|---|--:|--:|
| Medarbejderkonto (Maria) | 2,400.00 | |
| Kontanter og lignende | | 2,400.00 |

Marias saldo er tilbage på nul.

::: warning Bogfør ikke udbetalt løn som en udgift
Udgiften blev bogført af lønsedlen. Hvis betalingen også går til »Løn«, bliver din lønomkostning dobbelt så stor, og `Employee clearing account` bliver ved med at vokse. Betalinger til medarbejdere går til `Employee clearing account`.
:::

## 5. Afregn fradragene

Når du betaler skattemyndighederne, registrerer du en betaling til »Skyldig lønskat«. Når du betaler pensionskassen, registrerer du en betaling til »Skyldig pension«. Disse konti skal gå i nul efter hver betaling.

## Lønsedler, der gentages

Til medarbejdere med fast løn, hvis lønseddel er den samme hver måned, opretter du en gentagen lønseddel under `Settings` → `Recurring Transactions`. Se [Gentagne transaktioner](/customize/recurring-transactions/).

## Send lønsedler

Brug `Print`, `PDF` eller `Email` i visningen af en lønseddel. Hvis du vil udskrive en hel lønkørsel på én gang, bruger du `Batch View` på fanen `Payslips`.

## Projekter og afdelinger

Indtjeningslinjer kan have et `Project` og en `Division`, så lønomkostningen kan henføres til en opgave eller en afdeling.

## Ofte stillede spørgsmål

**En medarbejder har fået udbetalt et forkert beløb.** Redigér lønsedlen. Medarbejderens saldo viser forskellen, som du udligner med den næste betaling.

**Feriepenge, sygeløn, tillæg.** Opret en lønart af typen indtjening for hver slags, du vil se særskilt på lønsedler og i `Payslip Summary`.

**Personalegoder, der beskattes, men ikke udbetales kontant.** Tilføj dem som en lønart af typen indtjening, og træk det samme beløb fra med en lønart af typen fradrag, så nettolønnen er uændret, mens totalerne til skatteberegningen er rigtige.

**Selvstændige konsulenter.** En selvstændig, der fakturerer dig, er en leverandør, ikke en medarbejder.
