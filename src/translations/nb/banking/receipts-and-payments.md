---
title: "Innbetalinger og betalinger"
description: "Registrer penger som kommer inn og går ut. Alle feltene i skjemaene, med gjennomgang av de vanligste tilfellene."
sourceHash: "1afc8d0c0824"
---
En **innbetaling** (i Manager kalt «Kvittering») registrerer penger som kommer inn på en bank- eller kontantkonto. En **betaling** registrerer penger som går ut av en. Til sammen dekker de det meste av det en liten bedrift registrerer.

De to skjemaene er speilbilder av hverandre, så denne veiledningen beskriver innbetalingen og nevner hvor betalingen skiller seg ut.

## Registrer en innbetaling

Åpne `Receipts` og klikk på `New Receipt`.

| Felt | Hva du fyller inn |
|---|---|
| `Date` | Dagen pengene ble mottatt |
| `Reference` | Valgfritt: et kvitteringsnummer eller referansen fra kontoutskriften |
| `Paid by` | Hvem som betalte: `Customer`, `Supplier` eller `Other`. Med `Other` kan du skrive inn et hvilket som helst navn |
| `Received in` | Bank- eller kontantkontoen pengene gikk inn på |
| `Cleared` | Bare for kontoer som kan ha ventende transaksjoner. Se [Bank- og kontantkontoer](/banking/bank-accounts/) |
| `Description` | Valgfri oppsummering av hele innbetalingen |

Så kommer linjene. Hver linje sier hva en del av pengene gjaldt.

| Kolonne | Hva du fyller inn |
|---|---|
| `Item` | Valgfritt. En lagervare eller en ikke-lagerført vare. Fyller ut resten av linjen |
| `Account` | Hva pengene gjaldt |
| `Description` | Valgfrie detaljer |
| `Qty`, `Unit price` | Vises hvis du slår på disse kolonnene. Ellers er det bare ett felt, `Amount` |
| `Tax Code` | Vises når du har skattekoder |
| `Project`, `Division` | Vises hvis du bruker dem og kontoen tillater dem |

Klikk på `Add line` for å fordele én innbetaling på flere kontoer. Klikk på `Create` når du er ferdig.

På en **betaling** blir `Paid by` til `Payee`, og `Received in` blir til `Paid from`. Alt annet er likt.

## Velge konto

Kontoen svarer på spørsmålet «hva gjaldt disse pengene?».

| Situasjon | Konto du velger |
|---|---|
| Et kontantsalg | Inntektskontoen din for salg, eller velg lagervaren |
| En kunde betaler en faktura | `Accounts receivable`, deretter kunden, deretter fakturaen |
| Du betaler en faktura fra en leverandør | `Accounts payable`, deretter leverandøren, deretter fakturaen |
| Du betaler en regning du aldri la inn som faktura | Utgiftskontoen: husleie, strøm, drivstoff |
| Eieren setter inn eller tar ut penger | `Capital Accounts`, deretter eieren |
| Du betaler lønn til en ansatt | `Employee clearing account`, deretter den ansatte |
| Du kjøper utstyr | `Fixed assets, at cost`, deretter anleggsmiddelet |
| Du betaler avgift til myndighetene | `Tax payable` |
| Et lån du mottar eller betaler tilbake | Lånekontoen |
| Mottatte bankrenter, betalte bankgebyrer | En inntektskonto, en utgiftskonto |

Hvis du ikke er sikker på om noe i det hele tatt er en inntekt eller en kostnad, kan du lese [Verken inntekt eller utgift](/concepts/not-income-not-expense/).

Hvis du lar `Account` stå tomt, havner beløpet på `Suspense` til du kommer tilbake og velger en konto.

## Avgift på innbetalinger og betalinger

Beløp på innbetalinger og betalinger regnes som **inklusive** avgift hvis du ikke sier noe annet. Hvis du mottok 110 og skattekoden er 10 %, skriver du inn 110, og Manager regner ut at 100 er inntekt og 10 er avgift. På skjermen bruker Manager ordet «skatt» om avgiften, for eksempel i «Skattekode».

Kryss av for `Amounts are tax exclusive` hvis beløpene du skriver inn, er før avgift.

Dette er motsatt av fakturaer, der beløpene er uten avgift hvis du ikke krysser av for `Amounts are tax inclusive`. Se [Avgift på transaksjoner](/tax/tax-on-transactions/).

## Valg under linjene

| Valg | Hva det gjør |
|---|---|
| `Column` → `Line number`, `Description`, `Qty`, `Unit price`, `Discount` | Legger disse kolonnene til på linjene |
| `Amounts are tax exclusive` | Avgiften legges på toppen av beløpene |
| `Fixed total` | Du skriver inn totalbeløpet som faktisk gikk gjennom banken. Hvis linjene summerer seg til noe annet, havner differansen på `Suspense`. Nyttig når du kjenner totalen, men ennå ikke har funnet ut av fordelingen |
| `Custom title` | Endrer overskriften på det utskrevne dokumentet |
| `Footers` | Legger til tekst nederst på det utskrevne dokumentet |

## Gjennomgåtte eksempler

### Et kontantsalg

En kunde kjøper varer for 55.00 inklusive 10 % avgift og betaler kontant.

- `Received in`: Butikkasse. `Paid by`: `Other`.
- Linje: `Account` Salg, `Tax Code` 10 %, beløp 55.00.

Manager registrerer 50.00 i salg og 5.00 i skyldig avgift.

Et kontantsalg trenger ikke å betales med sedler og mynter. Det er ethvert salg der kunden betaler på stedet, slik at det ikke trengs noen faktura. En butikk med mange små salg kan legge inn én innbetaling for hele dagens omsetning i stedet for én per salg.

::: note Hva et kontantsalg ikke gjør
En innbetaling som går rett til en inntektskonto eller en vare, berører aldri `Accounts receivable`. Den bruker derfor ikke opp et tilgodehavende kunden har hos deg, og den vises ikke på kundens kontoutdrag, selv om du velger kunden i `Paid by`. Trenger du en av delene, utsteder du en salgsfaktura og registrerer innbetalingen mot den. Det samme gjelder når du kjøper fra en leverandør med en vanlig betaling.
:::

### En kunde betaler en faktura

Den raske måten: åpne fakturaen, klikk på `Copy to` → `New Receipt`, velg bankkontoen og klikk på `Create`. Se [Få betalt](/sales/getting-paid/).

### Én betaling som dekker flere ting

Du betaler 1,340 til en jernvarehandel: 900 for materialer til et oppdrag, 240 for verktøy og 200 for rengjøringsmidler.

- Tre linjer, hver med sin egen konto og sitt eget beløp.

Kontoutskriften viser ett uttak på 1,340, og det gjør Manager også, samtidig som kostnadene dine er riktig fordelt.

### En refusjon fra en leverandør

- `Paid by`: `Supplier`, velg leverandøren.
- Linje: den samme utgiftskontoen som det opprinnelige kjøpet ble ført på. Refusjonen reduserer den kostnaden.

Hvis det opprinnelige kjøpet var en kjøpsfaktura (i Manager «Transport faktura») med en debetnota, bruker du `Accounts payable` og leverandøren i stedet. Se [Debetnotaer](/purchases/debit-notes/).

### En betaling som blir avvist

En kundes sjekk kommer i retur uten dekning, eller banken trekker tilbake et innskudd. Se [Avviste og tilbakeførte betalinger](/banking/bounced-payments/).

## Listene

Listene `Receipts` og `Payments` viser datoen, når transaksjonen ble klarert, referansen, hvem som betalte eller fikk betalt, bankkontoen, beskrivelsen, kontoene som er brukt, og beløpet. Bruk `Search` for å finne en transaksjon etter beløp, navn eller referanse.

Overføringer mellom kontoer står ikke i disse listene. De har sin egen fane. Alle tre typene vises samlet når du klikker på saldoen til en konto på fanen `Bank and Cash Accounts`.

## Flytt mange linjer til en annen konto

`Find & recode`, nederst på fanene `Receipts` og `Payments`, endrer kontoen eller skattekoden på mange linjer på én gang.

1. Klikk på `Find & recode`. Manager viser innbetalingslinjer (eller betalingslinjer), én rad per linje, slik at én linje i en oppdelt transaksjon kan endres uten at de andre berøres.
2. Skriv i søkefeltet for å snevre inn listen. Det søker i dato, bankkonto, beskrivelse, konto og skattekode.
3. Kryss av for linjene som skal endres.
4. Velg nederst det nye i `Account`, den nye skattekoden eller begge deler. Det du lar stå tomt, blir som det er.
5. Klikk på `Bulk Update`.

Linjer med en vare vises ikke, fordi det er varen som bestemmer kontoen deres.

::: example Dele én inntektskonto i tre
En cateringbedrift har ført alt salg på én konto, «Salg». Eieren vil nå se bryllup og private arrangementer hver for seg. Hun gir «Salg» det nye navnet «Bedriftscatering», legger til to inntektskontoer, finner bryllupsinnbetalingene i `Find & recode`, krysser av for dem og flytter dem til «Bryllup». Så gjør hun det samme for private arrangementer.
:::

Det er også den raske løsningen når en [bankregel](/banking/bank-rules/) har sendt importerte linjer til feil konto, eller når regnskapsføreren din ved årsslutt bestemmer at en hel gruppe betalinger hører hjemme på en annen utgiftskonto.

## Innbetalinger og betalinger du ikke taster inn

- **Importerte kontoutskrifter** oppretter innbetalinger og betalinger for deg. Se [Importer kontoutskrifter](/banking/import-bank-statements/).
- **Gjentakende** innbetalinger og betalinger, for eksempel husleie, kan settes opp én gang. Se [Gjentakende transaksjoner](/customize/recurring-transactions/).
- **Kopier til** fra en faktura fyller ut en innbetaling eller betaling for den.
