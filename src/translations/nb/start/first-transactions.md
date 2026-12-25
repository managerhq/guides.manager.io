---
title: "Dine første transaksjoner"
description: "En gjennomgang på en halvtime. Legg til en bankkonto, registrer en betaling og en innbetaling, fakturer en kunde, få betalt og les resultatet på fanen Sammendrag."
sourceHash: "a1d2e2c4a81c"
---
Denne gjennomgangen tar en ny, tom bedrift gjennom det de fleste bedrifter gjør hver uke. Bruk gjerne en testbedrift: opprett en som heter «Øving» fra skjermbildet `Businesses`, og fjern den etterpå. Se [Øv i en testbedrift](/start/practice-business/).

## 1. Slå på fanene

Klikk på `Customize` og kryss av for `Bank and Cash Accounts`, `Receipts`, `Payments`, `Customers` og `Sales Invoices`. Klikk på `Update`.

## 2. Legg til en bankkonto

1. Åpne `Bank and Cash Accounts` og klikk på `New Bank or Cash Account`.
2. Skriv det du kaller kontoen, i feltet `Name`, for eksempel «Driftskonto».
3. Klikk på `Create`.

Kontoen starter på null. Hvis den virkelige kontoen din allerede har penger på seg, forteller du Manager det under `Settings` → `Starting Balances`. Se [Startsaldoer](/accountants/starting-balances/). I denne gjennomgangen lar du den stå på null.

Se på fanen `Summary` nå. En ny linje har dukket opp under `Assets`: `Cash & cash equivalents`. Manager har lagt til den kontoen for deg.

## 3. Registrer penger eieren har satt inn

Du kan ikke bruke penger fra en tom konto, så først registrerer du eierens penger.

1. Slå på fanen `Capital Accounts` med `Customize`, åpne den, klikk på `New Capital Account`, skriv inn eierens navn og klikk på `Create`.
2. Åpne `Receipts` og klikk på `New Receipt`.
3. Fyll ut `Date`. Velg bankkontoen din i feltet `Received in`.
4. På den første linjen velger du `Capital Accounts` i feltet `Account`, og deretter velger du eieren.
5. Skriv inn 5,000 som beløp. Klikk på `Create`.

På `Summary` står `Cash & cash equivalents` nå i 5,000.00, og det samme gjør `Capital Accounts` under `Equity`. Resultatet er fortsatt null: eierens penger er ikke inntekt.

## 4. Opprett en utgiftskonto og betal en regning

Manager kommer ikke med en ferdig liste over inntekts- og utgiftskontoer. Du oppretter dem bedriften din trenger.

1. Gå til `Settings` → `Chart of Accounts`.
2. På siden `Profit and Loss Statement` klikker du på `New Account`.
3. Gi kontoen navnet «Leie» og klikk på `Create`. Gjør det samme for «Salg» og «Kontorrekvisita».

Betal så husleien:

1. Åpne `Payments` og klikk på `New Payment`.
2. Fyll ut `Date` og velg bankkontoen i feltet `Paid from`.
3. I feltet `Payee` velger du `Other` og skriver inn navnet på utleieren.
4. På linjen velger du `Rent` i feltet `Account` og skriver inn 800.
5. Klikk på `Create`.

`Summary` viser nå `Rent` med 800.00 under utgifter, et netto tap på 800.00 og 4,200.00 i banken.

## 5. Fakturer en kunde

1. Åpne `Customers`, klikk på `New Customer`, skriv inn et navn og klikk på `Create`.
2. Åpne `Sales Invoices` og klikk på `New Sales Invoice`.
3. Fyll ut `Issue date` og velg en kunde i feltet `Customer`.
4. På linjen skriver du noe i feltet `Description`, velger `Sales` i feltet `Account` og skriver inn 1 i `Qty` og 1,500 i `Unit price`.
5. Klikk på `Create`.

Nå ser du fakturaen slik kunden kommer til å se den. Bruk `Print`, `PDF` eller `Email` for å sende den.

Sjekk `Summary`: `Accounts receivable` er 1,500.00, og `Sales` er 1,500.00. Du har et overskudd på 700.00, og banksaldoen er ikke endret. Salget teller fra fakturadatoen, enten du har fått betalt eller ikke.

I listen under `Sales Invoices` viser fakturaen 1,500.00 i kolonnen `Balance due`.

## 6. Få betalt

1. Åpne fakturaen med `View`.
2. Klikk på `Copy to` og deretter på `New Receipt`.
3. Manager fyller ut kunden, kontoen `Accounts receivable`, fakturaen og beløpet som fortsatt er utestående. Velg bankkontoen i feltet `Received in` og fyll ut `Date`.
4. Klikk på `Create`.

Fakturaen har nå statusen `Paid in full`. På `Summary` er `Accounts receivable` tilbake på null, og det står 5,700.00 i banken. Overskuddet er fortsatt 700.00, for betalingen gjorde bare én eiendel (en fordring du hadde) om til en annen (penger).

## 7. Les resultatet

Fanen `Summary` skal nå vise:

| Balanse | | Resultatregnskap | |
|---|--:|---|--:|
| Kontanter og kontantekvivalenter | 5,700.00 | Salg | 1,500.00 |
| Kapitalregnskap | 5,000.00 | Leie | 800.00 |
| Overskudd | 700.00 | Netto overskudd (tap) | 700.00 |

`Retained earnings` er Managers navn på overskudd som bedriften har beholdt, det regnskapsførere kaller opptjent egenkapital. Det er alltid lik alt overskudd til nå, og derfor balanserer balansen: 5,700 i eiendeler, 5,000 fra eieren pluss 700 som er tjent.

Klikk på hvilket som helst av tallene. Hvert av dem åpner transaksjonene som ligger bak.

## Dette har du lært

- Penger inn er en **innbetaling** (i Manager kalt «Kvittering»). Penger ut er en **betaling**. Begge trenger en bank- eller kontantkonto og en konto som sier hva pengene gjaldt.
- En **faktura** registrerer inntekt den dagen du fakturerer, og en fordring på kunden. En **innbetaling** mot `Accounts receivable` gjør opp fordringen.
- Noen kontoer opprettes av Manager. Inntekts- og utgiftskontoer oppretter du selv.
- `Summary` viser alltid den aktuelle stillingen. Ingenting må bokføres eller avsluttes.

## Veien videre

- [Sett opp for alvor](/start/setup-checklist/)
- [Bank- og kontantkontoer](/banking/bank-accounts/)
- [Salgsfakturaer](/sales/sales-invoices/)
- [Regnskap på ti minutter](/concepts/the-big-picture/), hvis ordene ovenfor var nye for deg
