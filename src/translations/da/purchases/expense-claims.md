---
title: "Udgiftsbilag"
description: "Registrér virksomhedens omkostninger, som nogen har betalt af egen lomme, og betal dem pengene tilbage."
sourceHash: "c3de8b983313"
---
En medarbejder køber printerpapir med sit eget kort. Ejeren betaler en forretningsfrokost kontant af sin egen pung. Virksomheden har ikke betalt, så der er ingen betaling at registrere, men der er en udgift, og virksomheden skylder nu den person penge.

Et udgiftsbilag registrerer begge dele.

Brug også et udgiftsbilag til en omkostning for virksomheden, der er betalt med et privat kreditkort. Opret ikke det private kort som en bankkonto.

Udgiftsbilag kan også bruges til godtgørelser: en sats pr. kilometer for brug af egen bil eller en daglig kostgodtgørelse. Der er ikke betalt til nogen butik, men virksomheden har en omkostning og skylder personen penge. Beskriv godtgørelsen i `Payee` eller `Description`, for eksempel »Kørselsgodtgørelse«, og indtast antal og sats på linjen.

Slå `Expense Claims` til under `Customize`.

## Hvem kan være betaler

| Betaler | Oprettes under | Virksomheden skylder dem derefter via |
|---|---|---|
| En medarbejder | Fanen `Employees` | `Employee clearing account` |
| En ejer | Fanen `Capital Accounts` | Ejerens kapitalkonto |
| Alle andre | `Settings` → `Expense Claim Payers` | `Expense claims` |

En person kan være oprettet flere af disse steder. En interessent kan for eksempel også være oprettet som betaler af udgiftsbilag, så de daglige udlæg holdes ude af kapitalkontoen. Personen står så to gange på listen `Paid by`, så giv de to poster navne, du kan kende fra hinanden.

## Indtast et udgiftsbilag

Åbn `Expense Claims`, og klik på `New Expense Claim`.

| Felt | Hvad du skal indtaste |
|---|---|
| `Date` | Datoen på bonen |
| `Reference` | Valgfrit |
| `Paid by` | Den person, der betalte |
| `Payee` | Den butik eller leverandør, pengene gik til |
| `Description` | Valgfrit |
| Linjer | `Account` (udgiften), `Description`, `Qty`, `Unit price`, `Tax Code` |
| `Amounts are tax inclusive` | Sæt flueben, hvis beløbene på bonen er inklusive moms, som de plejer at være |

Vedhæft et foto af bonen, når du har gemt.

Hvis omkostningen skal viderefaktureres til en kunde, så vælg `Billable expenses` som konto og derefter kunden. Se [Fakturerbar tid og fakturerbare udgifter](/sales/billable-time/).

## Hvad det gør

Et udgiftsbilag fra en medarbejder på 66.00 for kontormaterialer inklusive 10 % moms:

| Konto | Debet | Kredit |
|---|--:|--:|
| Kontormaterialer | 60.00 | |
| Skyldig moms | 6.00 | |
| Medarbejderkonto (medarbejderen) | | 66.00 |

## Betal personen pengene tilbage

Registrér en betaling på den samme konto, som udgiftsbilaget blev krediteret på:

| Betaleren var | Betalingslinje |
|---|---|
| En medarbejder | `Employee clearing account` → medarbejderen. Eller læg beløbet til medarbejderens næste lønudbetaling: Udlægget er allerede med i saldoen |
| En ejer | Ofte ingenting. Udlægget øgede det, virksomheden skylder ejeren, ligesom et indskud. Hvis du alligevel udbetaler det: `Capital Accounts` → ejeren |
| En betaler af udgiftsbilag | `Expense claims` → betaleren |

En direktør eller en ejer af en enkeltmandsvirksomhed, der er oprettet som betaler af udgiftsbilag, vil måske ikke have pengene tilbage. Udlign så udlægget med en [postering](/accountants/journal-entries/): Debitér `Expense claims` → betaleren, og kreditér direktørens mellemregningskonto eller ejerens egenkapitalkonto.

## Udgiftsbilag eller betaling?

| Hvem betalte | Brug |
|---|---|
| Virksomheden, fra sin bankkonto, sit kort eller sin kasse | En betaling |
| En person, af egne penge | Et udgiftsbilag |
| En leverandør på kredit | En købsfaktura |

`Reports` → `Expense Claims Summary` viser udlæg, tilbagebetalinger og den skyldige saldo for hver betaler af udgiftsbilag. Den medtager ikke udlæg fra medarbejdere, som indgår i hver medarbejders saldo på fanen `Employees`, eller fra ejere, som indgår i deres kapitalkonti. Hvis du vil have alles udlæg i den samme rapport, så opret alle som betalere af udgiftsbilag.
