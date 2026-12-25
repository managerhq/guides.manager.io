---
title: "Dine første transaktioner"
description: "En gennemgang på en halv time. Tilføj en bankkonto, registrér en betaling og en indbetaling, fakturér en kunde, få pengene ind, og aflæs resultatet på fanen Sum."
sourceHash: "a1d2e2c4a81c"
---
Denne gennemgang fører en ny, tom virksomhed igennem det, de fleste virksomheder gør hver uge. Brug gerne en testvirksomhed: opret en med navnet »Øvelse« fra skærmbilledet `Businesses`, og fjern den bagefter. Se [Øv dig i en testvirksomhed](/start/practice-business/).

## 1. Slå fanerne til

Klik på `Customize`, og sæt flueben ved `Bank and Cash Accounts`, `Receipts`, `Payments`, `Customers` og `Sales Invoices`. Klik på `Update`.

## 2. Tilføj en bankkonto

1. Åbn `Bank and Cash Accounts`, og klik på `New Bank or Cash Account`.
2. Skriv i `Name`, hvad du kalder kontoen, for eksempel »Erhvervskonto«.
3. Klik på `Create`.

Kontoen begynder på nul. Står der allerede penge på din rigtige konto, fortæller du Manager det under `Settings` → `Starting Balances`. Se [Udgangsbalancer](/accountants/starting-balances/). I denne gennemgang lader du den stå på nul.

Se nu på fanen `Summary`. Under `Assets` er der kommet en ny linje: `Cash & cash equivalents`. Den konto har Manager tilføjet for dig.

## 3. Registrér de penge, ejeren har skudt ind

Du kan ikke bruge penge fra en tom konto, så først registrerer du ejerens penge.

1. Slå fanen `Capital Accounts` til med `Customize`, åbn den, klik på `New Capital Account`, indtast ejerens navn, og klik på `Create`.
2. Åbn `Receipts`, og klik på `New Receipt`.
3. Udfyld `Date`. Vælg din bankkonto i `Received in`.
4. På den første linje vælger du `Capital Accounts` i `Account` og derefter ejeren.
5. Indtast 5,000 som beløb. Klik på `Create`.

På `Summary` står `Cash & cash equivalents` nu til 5,000.00, og det samme gør `Capital Accounts` under `Equity`. Resultatet er stadig nul: ejerens penge er ikke en indtægt.

## 4. Opret en udgiftskonto, og betal en regning

Manager har ikke en færdig liste over indtægts- og udgiftskonti. Du opretter dem, din virksomhed har brug for.

1. Gå til `Settings` → `Chart of Accounts`.
2. I den side, der hedder `Profit and Loss Statement`, klikker du på `New Account`.
3. Kald kontoen »Husleje«, og klik på `Create`. Gør det samme for »Salg« og »Kontorartikler«.

Betal nu huslejen:

1. Åbn `Payments`, og klik på `New Payment`.
2. Udfyld `Date`, og vælg bankkontoen i `Paid from`.
3. I `Payee` vælger du `Other` og skriver udlejerens navn.
4. På linjen vælger du `Rent` i `Account` og indtaster 800.
5. Klik på `Create`.

`Summary` viser nu `Rent` med 800.00 under udgifter, et nettotab på 800.00 og 4,200.00 i banken.

## 5. Fakturér en kunde

1. Åbn `Customers`, klik på `New Customer`, indtast et navn, og klik på `Create`.
2. Åbn `Sales Invoices`, og klik på `New Sales Invoice`.
3. Udfyld `Issue date`, og vælg en kunde i `Customer`.
4. På linjen skriver du en tekst i `Description`, vælger `Sales` i `Account` og indtaster 1 i `Qty` og 1,500 i `Unit price`.
5. Klik på `Create`.

Nu ser du fakturaen, som kunden vil se den. Brug `Print`, `PDF` eller `Email` til at sende den.

Se på `Summary`: `Accounts receivable` er 1,500.00, og `Sales` er 1,500.00. Du har et overskud på 700.00, og banksaldoen har ikke ændret sig. Salget tæller fra fakturadatoen, uanset om du har fået pengene eller ej.

I listen `Sales Invoices` viser fakturaen 1,500.00 i kolonnen `Balance due`.

## 6. Få pengene ind

1. Åbn fakturaen med `View`.
2. Klik på `Copy to` og derefter på `New Receipt`.
3. Manager udfylder kunden, kontoen `Accounts receivable`, fakturaen og det beløb, der stadig skyldes. Vælg bankkontoen i `Received in`, og udfyld `Date`.
4. Klik på `Create`.

Fakturaens status er nu `Paid in full`. På `Summary` er `Accounts receivable` tilbage på nul, og der står 5,700.00 i banken. Overskuddet er stadig 700.00, for betalingen har kun forvandlet ét aktiv (et tilgodehavende hos kunden) til et andet (penge).

## 7. Aflæs resultatet

Din fane `Summary` skulle nu vise:

| Balance | | Resultatopgørelse | |
|---|--:|---|--:|
| Kontanter og lignende | 5,700.00 | Salg | 1,500.00 |
| Kapital konti | 5,000.00 | Husleje | 800.00 |
| Overført resultat | 700.00 | Netto overskud (el. underskud) | 700.00 |

`Retained earnings` er Managers navn for det overskud, virksomheden har beholdt. Det er altid lig med hele overskuddet indtil nu, så balancen stemmer: 5,700 i aktiver, 5,000 fra ejeren plus 700, som virksomheden har tjent.

Klik på et hvilket som helst af tallene. Hvert af dem åbner de transaktioner, der ligger bag.

## Det har du lært

- Penge ind er en **indbetaling** (i Manager: »Kvittering«). Penge ud er en **betaling**. Begge kræver en bank- eller kontantkonto og en konto, der fortæller, hvad pengene vedrørte.
- En **salgsfaktura** registrerer en indtægt den dag, du fakturerer, og en gæld, som kunden skylder dig. En **indbetaling** mod `Accounts receivable` udligner gælden.
- Nogle konti opretter Manager. Indtægts- og udgiftskonti opretter du selv.
- `Summary` viser altid den aktuelle stilling. Der er intet, der skal bogføres eller afsluttes.

## Sådan kommer du videre

- [Sæt dit rigtige regnskab op](/start/setup-checklist/)
- [Bank- og kontantkonti](/banking/bank-accounts/)
- [Salgsfakturaer](/sales/sales-invoices/)
- [Regnskab på ti minutter](/concepts/the-big-picture/), hvis ordene ovenfor var nye for dig
