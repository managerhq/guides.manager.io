---
title: "Importer kontoutskrifter"
description: "Last ned en kontoutskriftsfil fra banken, importer den, og gjør linjene om til kategoriserte innbetalinger og betalinger."
sourceHash: "620e975c6a2b"
---
I stedet for å taste inn hver innbetaling (i Manager kalt «Kvittering») og betaling kan du laste ned en fil fra banken og la Manager opprette dem. Etterpå forteller du Manager hva hver av dem gjaldt.

## 1. Last ned en fil fra banken

Se etter «eksport» eller «last ned transaksjoner» i nettbanken. Velg ett av disse formatene hvis banken tilbyr det:

| Format | Filtype | Merknader |
|---|---|---|
| OFX, QFX, QBO | `.ofx`, `.qfx`, `.qbo` | Pålitelig |
| QIF | `.qif` | Pålitelig |
| MT940 | `.sta`, `.swi`, `.940` | Pålitelig |
| CAMT.052, CAMT.053 | `.camt052`, `.camt053`, `.xml` | Pålitelig |
| IIF | `.iif` | Pålitelig |
| CSV | `.csv` | Fungerer hvis filen har en overskriftsrad. Se nedenfor |

Kontoutskrifter i PDF kan ikke importeres.

### Hvis du bruker CSV

En CSV-fil er en enkel tabell, og bankene setter opp sine på forskjellige måter. Manager trenger:

- En første rad med kolonneoverskrifter.
- En datokolonne, for eksempel med overskriften ``Date`` eller ``Transaction Date``.
- En beløpskolonne, for eksempel med overskriften ``Amount``. Eller to kolonner, ``Debit`` og ``Credit``.
- Eventuelt ``Description``, ``Payee`` og ``Reference``.

Hvis filen fra banken har andre overskrifter, åpner du den i et regneark, gir overskriftene nye navn og lagrer den som CSV igjen.

En CSV-fil sier ikke om 03/04 er 3. april eller 4. mars. Manager finner det ut fra alle datoene i filen. En fil som bare dekker de tolv første dagene i en måned, gir ingenting å gå etter, så kontroller datoene etter at du har importert en slik fil. Bruk CSV bare hvis banken ikke tilbyr noen av de andre formatene.

## 2. Importer

1. Åpne `Bank and Cash Accounts`.
2. Klikk på `Import bank statement`.
3. Velg bankkontoen og filen. Klikk på `Next`.
4. Manager viser et sammendrag: saldoen før og etter, hvor mange transaksjoner som blir importert, og hvor mange som ble gjenkjent som allerede importert.
5. Klikk på `Import`.

Du kan også starte inne fra en konto: klikk på kontoens `Cleared balance` og deretter på `Import bank statement`. Da er kontoen allerede valgt.

Penger inn blir en innbetaling. Penger ut blir en betaling. Hver av dem opprettes uten konto og er derfor **ukategorisert**.

Hver av dem får datoen, beskrivelsen og referansen fra kontoutskriften og er klarert på sin egen dato. Hvem som betalte, eller hvem som fikk betalt, står tomt, fordi en kontoutskrift ikke sier om et navn er en kunde, en leverandør eller ingen av delene. Sett `Paid by` eller `Payee` med en bankregel eller ved å redigere transaksjonen.

### Overlappende kontoutskrifter er trygge

Hvis en linje i filen har samme dato og beløp som en klarert transaksjon som allerede ligger på bankkontoen, regner Manager den som allerede importert og hopper over den. Du kan altså laste ned «de siste 30 dagene» hver uke uten å få duplikater.

Den samme testen kan en sjelden gang hoppe over en linje som ikke er et duplikat. Hvis to forskjellige transaksjoner med samme beløp ble klarert samme dag, og du allerede hadde lagt inn den ene for hånd, kan ikke Manager vite hvilken av de to linjene i filen som er hvilken. Kontroller antallet transaksjoner som er gjenkjent som allerede importert, før du klikker på `Import`, og sammenlign `Cleared balance` med kontoutskriften etterpå.

### Låsedato

Linjer som er datert på eller før [låsedatoen](/accountants/lock-date/), hoppes over.

## 3. Kategoriser

Etter en import viser fanen `Bank and Cash Accounts` antall under `Uncategorized Receipts` og `Uncategorized Payments`. Inntil du har behandlet dem, står beløpene på kontoen `Suspense`.

Klikk på et antall. Manager viser de ukategoriserte transaksjonene for den kontoen.

For hver linje finnes det tre muligheter:

| Situasjon | Hva du gjør |
|---|---|
| En bankregel passer | Manager viser kontoen regelen foreslår. Kryss av for raden |
| Ingen regel passer, og denne typen transaksjon kommer igjen | Opprett en regel fra raden. Den er fylt ut med linjens beskrivelse for deg. Se [Bankregler](/banking/bank-rules/) |
| Et engangstilfelle | Åpne transaksjonen med `Edit` og velg kontoen |

Når du har krysset av for radene der forslaget er riktig, klikker du på `Batch Update`. Manager setter de foreslåtte kontoene på alle sammen på én gang.

Gjenta for betalingene.

## 4. Behandle spesielle linjer

Noen linjer er ikke vanlige inntekter eller kostnader.

| Linje på kontoutskriften | Slik kategoriserer du den |
|---|---|
| En kunde betaler en faktura | `Accounts receivable` → kunden. La fakturaen stå på automatisk, eller velg den |
| Du betaler en faktura fra en leverandør | `Accounts payable` → leverandøren |
| En overføring til eller fra en annen av kontoene dine | `Inter Account Transfers`. Se [Overføringer mellom kontoer](/banking/transfers/) |
| Utbetalt lønn | `Employee clearing account` → den ansatte |
| Eierens privatuttak eller innskudd | `Capital Accounts` → eieren |
| Ett innskudd som dekker flere fakturaer | Rediger innbetalingen og legg til én linje per faktura |

::: warning Ikke registrer det to ganger
Hvis du allerede har lagt inn en innbetaling for hånd for en kundebetaling, og den samme betalingen så kommer inn i en import med en annen dato, har du den to ganger. Legg enten inn betalinger for hånd, eller stol på importen for en gitt konto. Gjør du begge deler, må du sørge for at klareringsdatoen og beløpet på den du la inn for hånd, stemmer med kontoutskriften, slik at Manager gjenkjenner linjen som allerede importert.
:::

::: tip Import sparer tasting, ikke kontroll
Les gjennom det som ble importert, og hvordan det ble kategorisert. En regel kan treffe en transaksjon du ikke tenkte på da du skrev den.
:::

## 5. Kontroller saldoen

Når du har kategorisert, sammenligner du kontoens `Cleared balance` med utgående saldo på kontoutskriften. De skal være like. Deretter dokumenterer du det formelt med en [bankavstemming](/banking/reconciliation/).

## Angre en import

Hvis du importerte feil fil eller importerte til feil konto, åpner du `History` øverst til høyre i bedriften og angrer importen derfra. Eller bruk `Batch Delete` på fanene `Receipts` og `Payments` for å fjerne transaksjonene importen opprettet.
