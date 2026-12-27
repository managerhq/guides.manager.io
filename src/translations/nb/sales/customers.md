---
title: "Kunder"
description: "Legg inn personene og bedriftene du selger til på kreditt, les av hva hver av dem skylder, og send kontoutdrag."
sourceHash: "810b109ce1fd"
---
En kunde i Manager er noen du sender fakturaer til, og som betaler senere. Du trenger ikke noe kundekort for en som betaler på stedet: registrer en [innbetaling](/banking/receipts-and-payments/) og skriv inn navnet.

Slå på fanen `Customers` med `Customize`.

## Legg til en kunde

Åpne `Customers`, klikk på `New Customer`, fyll ut skjemaet og klikk på `Create`.

| Felt | Hva det gjør |
|---|---|
| `Name` | Kundens navn, som skrives ut på dokumenter |
| `Code` | Valgfritt. Du kan skrive koden i stedet for navnet når du velger kunden |
| `Credit limit` | Det meste du er villig til å ha utestående. Manager viser hvor mye kreditt som er igjen. Programmet hindrer deg ikke i å fakturere utover grensen |
| `Currency` | Vises hvis du har utenlandske valutaer. Alle tilbud, ordrer, fakturaer og kreditnotaer til denne kunden er da i den valutaen |
| `Billing address` | Fylles ut automatisk på tilbud, ordrer, fakturaer og kreditnotaer |
| `Delivery address` | Fylles ut på pakksedler. Vises hvis du bruker fanen `Delivery Notes` |
| `Email` | Brukes når du sender et dokument til kunden på e-post |
| `Division` | Vises hvis du bruker avdelinger |
| `Control account` | Vises hvis du har opprettet egne kontrollkontoer for kunder |
| `Autofill` → `Sales Invoice` → `Due date` | Betalingsbetingelsene dine for denne kunden, for eksempel `Net` 30 `Days`. Nye fakturaer til kunden starter med disse betingelsene |
| `Autofill` → `Billable Time` → `Hourly rate` | Vises hvis du bruker fakturerbar tid |
| `Inactive` | Skjuler kunden i lister. Historikken beholdes |

::: tip Hva koder er nyttige til
En `Code` skiller to kunder med samme navn fra hverandre. Den gjør det også mulig å legge inn hver avdeling eller filial hos én stor kunde som en egen kunde, med egne fakturaer og egen saldo.
:::

Alt annet du vil ta vare på om en kunde, for eksempel en leveringsrute eller et salgsdistrikt, legger du inn i et [egendefinert felt](/customize/custom-fields/).

En ny kunde skylder ingenting. Hvis en kunde allerede skyldte deg penger da du begynte å bruke Manager, legger du inn de ubetalte fakturaene: se [Startsaldoer](/accountants/starting-balances/).

## Fjern en kunde

Du kan bare slette en kunde så lenge ingenting viser til den: `Edit`, deretter `Delete`. Når en kunde har fakturaer eller andre transaksjoner, nekter Manager og viser hva som viser til kunden. Kryss av for `Inactive` i stedet. Fjern krysset hvis kunden kommer tilbake.

## Les listen

Bruk `Edit columns` til å velge kolonner. De nyttigste:

| Kolonne | Betydning |
|---|---|
| `Accounts receivable` | Det kunden skylder deg nå, i kundens valuta. Klikk for å se transaksjonene bak tallet |
| `Status` | `Paid` når saldoen er null, `Unpaid` når kunden skylder deg penger, `Overpaid` når du skylder kunden penger |
| `Available credit` | `Credit limit` minus `Accounts receivable`. Tomt hvis det ikke er satt noen grense |
| `Uninvoiced` | Fakturerbar tid og fakturerbare utgifter for kunden som du ikke har fakturert ennå. Klikk for å fakturere dem |
| `Qty to deliver` | Varer du har fakturert kunden for, men ikke levert ennå |
| `Qty to invoice` | Varer du har levert til kunden, men ikke fakturert ennå |
| `Withholding tax receivable` | Skatt kunden har holdt tilbake fra betalinger, og som du venter på bekreftelse for |
| `Sales Invoices`, `Sales Orders`, `Sales Quotes`, `Credit Notes`, `Delivery Notes`, `Receipts` | Hvor mange kunden har av hver type. Klikk på et tall for å se dem |

Summen av kolonnen `Accounts receivable` er linjen `Accounts receivable` i balansen din.

## En kunde med tilgodehavende

`Overpaid` og et negativt beløp i `Accounts receivable` betyr at du skylder kunden penger. Det skjer når:

- kunden betalte et forskudd før du fakturerte,
- kunden betalte to ganger eller betalte for mye, eller
- du utstedte en kreditnota etter at kunden hadde betalt.

Tilgodehavendet brukes automatisk opp av kundens neste faktura. Vil du heller betale pengene tilbake, se [Kreditnotaer og tilbakebetalinger](/sales/credit-notes/).

## Kontoutdrag

Et kontoutdrag er en oversikt du sender en kunde for å minne om hva kunden skylder. Det finnes to typer, begge under `Reports`:

| Rapport | Viser | Bruk den |
|---|---|---|
| `Customer Statements (Unpaid Invoices)` | Hver ubetalte faktura med forfallsdato og utestående beløp | Til å purre på betaling |
| `Customer Statements (Transactions)` | Alle fakturaer, kreditnotaer og betalinger i en periode, med løpende saldo | Når en kunde vil kontrollere sitt eget regnskap mot ditt |

Klikk på rapporten, deretter på `New Report`, velg kunde og datoer, og klikk på `Create`. Fra kontoutdraget kan du velge `Print`, lage en `PDF` eller sende det med `Email`.

Et kontoutdrag påvirker ikke regnskapet ditt. I et utdrag med transaksjoner står fakturaer i debet (kunden skylder mer) og betalinger i kredit (kunden skylder mindre).

::: note Kontantsalg står ikke på kontoutdrag
Et kontoutdrag viser det som har gått gjennom kundens saldo i `Accounts receivable`. Et salg som bare er registrert som en innbetaling (i Manager kalt «Kvittering») mot en inntektskonto, har aldri vært innom den saldoen, så det kommer ikke med, selv om du valgte kunden i `Paid by`.
:::

## Hvem som skylder deg penger, og hvor lenge siden forfall

`Reports` → `Aged Receivables` viser ubetalte fakturaer etter hvor lenge de har vært forfalt. Se på den hver uke. Se [Alle rapporter](/reports/all-reports/).

## Kundeportal

I server- og skyutgaven kan du la en kunde se sine egne dokumenter på nettet.

### Sett opp en portal

Gå til `Settings` → `Customer Portals`, klikk på `New Customer Portal`, velg kunden og kryss av for det kunden skal få se: tilbud, ordrer, fakturaer, kreditnotaer, pakksedler.

### Gi kunden tilgang

Det finnes verken brukernavn eller passord. Portalen er en nettadresse som inneholder en lang, tilfeldig identifikator, og alle som har adressen, kan åpne den.

1. Gå til `Settings` → `Customer Portals` og klikk på `View` ved portalen.
2. Feltet `Customer Portal` viser en lenke, `Go to Customer Portal`. Kopier adressen til lenken.
3. Send adressen til kunden.

### Hva kunden ser

- En side kalt `Summary` med navn, fakturaadresse, leveringsadresse og e-postadresse slik du har registrert dem.
- En liste for hver dokumenttype du krysset av for. Fakturalisten viser totalbeløpet og det utestående beløpet for hver faktura, og om den er betalt.
- Hvert dokument kan åpnes og skrives ut.

Portalen er skrivebeskyttet. Kunden kan ikke endre noe, og kan ikke se innbetalinger, kontoutdrag eller rapporter. Den leser de levende dataene dine, så en ny eller endret faktura vises neste gang kunden ser etter.

### Verdt å vite

- Kundens nettleser må kunne nå din Manager. I skyutgaven er det alltid tilfellet. I serverutgaven må serveren din være tilgjengelig fra internett. I skrivebordsutgaven åpnes lenken bare på din egen datamaskin.
- Vil du endre hva kunden ser, redigerer du portalen og setter eller fjerner kryss for dokumenttyper.
- Vil du stenge portalen, redigerer du den og klikker på `Delete`. Adressen slutter å virke med en gang.

::: warning Behandle lenken som en nøkkel
Alle som får tak i adressen, ser de samme dokumentene, med prisene dine på. Den kan ikke gjettes, men den kan sendes videre. Kryss bare av for de dokumenttypene kunden trenger, og slett portalen hvis adressen havner i gale hender.
:::

## En leverandør som også er kunde

Opprett parten én gang på hver fane. Fra kundens `View`-skjerm kopierer `Copy to` → `New Supplier` opplysningene over. De to saldoene holdes atskilt. Vil du motregne den ene mot den andre, se [Betale leverandører](/purchases/paying-suppliers/).
