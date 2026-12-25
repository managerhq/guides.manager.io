---
title: "Bank- og kontantkontoer"
description: "Legg inn bankkontoer, kontantkasser og kredittkort, og forstå saldoene Manager viser for hver av dem."
sourceHash: "cf1b30d7cb99"
---
En bank- eller kontantkonto i Manager er ethvert sted der bedriften oppbevarer penger: en brukskonto, en sparekonto, en kontantkasse, en småkasse, en betalingstjeneste som PayPal eller et kredittkort. Manager behandler alle på samme måte.

Slå på fanen `Bank and Cash Accounts` med `Customize` hvis du ikke allerede har gjort det.

## Legg til en konto

1. Åpne `Bank and Cash Accounts` og klikk på `New Bank or Cash Account`.
2. Fyll ut skjemaet og klikk på `Create`.

| Felt | Hva du fyller inn |
|---|---|
| `Name` | Det du kaller kontoen, for eksempel «ANZ bedriftskonto» eller «Butikkasse» |
| `Code` | Valgfri kort kode |
| `Currency` | Vises bare hvis du har utenlandske valutaer. La feltet stå tomt for basisvalutaen |
| `Division` | Vises bare hvis du bruker avdelinger |
| `Control account` | Vises bare hvis du har opprettet egne kontrollkontoer for bankkontoer. Bruk feltet til å vise et kredittkort som gjeld: se [Kontrollkontoer](/accountants/control-accounts/) |
| `International Bank Account Number (IBAN)` | Kryss av for å registrere IBAN |
| `Can have pending transactions` | Kryss av for kontoer der en betaling kan registreres før banken har behandlet den. Forklart nedenfor |
| `Credit limit` | Kryss av for å registrere en kassekreditt eller en kortgrense |
| `Inactive` | Skjuler en avsluttet konto fra listene |

En ny konto har null i saldo. Pengene som allerede står på den, legger du inn under `Settings` → `Starting Balances` → `Bank and Cash Accounts`. Se [Startsaldoer](/accountants/starting-balances/).

::: note Legg bare til kontoer som tilhører bedriften
Ikke legg til en privat bankkonto eller et privat kort som bare av og til brukes for bedriften. Registrer i stedet det som ble kjøpt med det, som et [utlegg](/purchases/expense-claims/).
:::

Når du legger til den første kontoen, opprettes to kontoer i kontoplanen: `Cash & cash equivalents`, som summerer alle bank- og kontantkontoene dine i balansen, og `Inter Account Transfers`, som er forklart i [Overføringer mellom kontoer](/banking/transfers/).

## Penger inn, penger ut

Tre faner registrerer bevegelser på en bank- eller kontantkonto:

| Fane | Registrerer |
|---|---|
| `Receipts` | Penger du har mottatt |
| `Payments` | Penger du har betalt |
| `Inter Account Transfers` | Penger flyttet fra en av kontoene dine til en annen |

Se [Innbetalinger og betalinger](/banking/receipts-and-payments/).

## Kolonnene

| Kolonne | Betydning |
|---|---|
| `Uncategorized Receipts`, `Uncategorized Payments` | Importerte transaksjoner som fortsatt mangler en konto. Klikk på tallet for å behandle dem |
| `Cleared balance` | Summen av transaksjonene banken har behandlet. Den skal stemme med kontoutskriften |
| `Pending deposits` | Penger du har registrert som mottatt, men som banken ikke har behandlet ennå |
| `Pending withdrawals` | Betalinger du har registrert, men som banken ikke har behandlet ennå |
| `Actual balance` | `Cleared balance` + `Pending deposits` − `Pending withdrawals`. Det som står på kontoen når alt har gått gjennom. Dette er saldoen i regnskapet ditt |
| `Last Bank Reconciliation` | Datoen for den siste avstemmingen av kontoen |

Bruk `Edit columns` til å velge hvilke kolonner som vises.

## Ventende og klarert

Noen transaksjoner tar tid. Du skriver ut en sjekk den 28., og leverandøren løser den inn den 4. Du tar imot kortbetalinger på fredag, og pengene kommer inn på kontoen på mandag.

Hvis det er krysset av for `Can have pending transactions` på kontoen, har hver innbetaling (i Manager kalt «Kvittering»), betaling og overføring på den et felt som heter `Cleared`:

| Valg | Betydning |
|---|---|
| `On the same date` | Banken behandlet transaksjonen på transaksjonsdatoen |
| `On a later date` | Skriv inn datoen den sto på kontoutskriften. La datoen stå tom så lenge du fortsatt venter: transaksjonen er da `Pending` |

I regnskapet ditt teller transaksjonen fra sin egen dato. Når du sammenligner med kontoutskriften, teller den fra datoen den ble klarert. Det er denne forskjellen som får [bankavstemmingen](/banking/reconciliation/) til å fungere.

For en kontantkasse lar du `Can have pending transactions` stå uten kryss. Kontanter er aldri ventende. Du kan også la det stå uten kryss for en bankkonto du bare fyller ved å importere kontoutskrifter: importerte transaksjoner er alltid klarert på sin egen dato.

### Når en ventende transaksjon blir klarert

På fanen `Bank and Cash Accounts` klikker du på tallet under `Pending deposits` eller `Pending withdrawals` for kontoen. Manager viser transaksjonene som fortsatt venter. Klikk på `Edit` ved den som har nådd banken, og skriv inn datoen fra kontoutskriften.

## Kontantkontoer

Opprett en kontantkonto for hvert sted du oppbevarer fysiske kontanter: «Butikkasse», «Småkasse». Registrer kontantsalg som innbetalinger inn i kassen, og når du setter dagens omsetning i banken, registrerer du det som en overføring mellom kontoer fra kassen til bankkontoen.

Tell kontantene jevnlig og sammenlign med saldoen i Manager. Hvis de avviker, registrerer du en betaling (kassemanko) eller en innbetaling (kasseoverskudd) mot en konto som for eksempel «Kassedifferanser».

## Kredittkort

Et kredittkort som tilhører bedriften, er en bankkonto med negativ saldo. Kjøp er betalinger fra kortet, så saldoen går ned. Refusjoner og betaling av kortregningen bringer den opp igjen.

1. Legg til kortet som en bankkonto. Kryss av for `Credit limit` for å registrere kortets kredittgrense.
2. Registrer hvert kjøp som en betaling fra kortet.
3. Registrer betalingen av kortregningen som en overføring mellom kontoer fra bankkontoen til kortet.

Hvis du allerede skyldte penger på kortet da du begynte å bruke Manager, legger du inn startsaldoen som et negativt beløp.

Du kan vise kortet i balansen på to måter. Begge er riktige.

| Hvor kortet vises | Hvordan | Passer når du vil |
|---|---|---|
| Inne i `Cash & cash equivalents`, der det reduserer summen | Ikke gjør noe. Dette er standarden | Se med ett blikk hvor mye penger du har igjen når kortet er betalt |
| Som gjeld | Opprett en egen kontrollkonto for bankkontoer under gjeld, for eksempel kalt «Kredittkort», og velg den i `Control account` på kortet. Se [Kontrollkontoer](/accountants/control-accounts/) | Se det du har og det du skylder, hver for seg. Bedre hvis du ikke betaler ned hele kortet hver måned |

På fanen `Bank and Cash Accounts` er kortets saldo negativ uansett. Under gjeld på fanen `Summary` vises den samme saldoen som et positivt skyldig beløp.

## Importer kontoutskrifter i stedet for å taste

Hvis banken lar deg laste ned kontoutskrifter, kan du importere dem og kategorisere linjene i stedet for å legge inn hver innbetaling og betaling for hånd. Se [Importer kontoutskrifter](/banking/import-bank-statements/).
