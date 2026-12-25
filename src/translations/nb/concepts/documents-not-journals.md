---
title: "Slik fører Manager regnskapet for deg"
navTitle: "Slik fører Manager regnskapet"
description: "Du registrerer det som skjedde, som en innbetaling, betaling eller faktura. Manager gjør det om til dobbelt bokholderi. Her ser du hvordan de to henger sammen."
sourceHash: "1e9c951303ec"
---
Eldre regnskapssystemer, og de fleste lærebøker, starter med journalen: du skriver en postering og fører den deretter i hovedboken. Manager gjør det omvendt. Du registrerer **det som skjedde**, med den typen dokument en bedrift allerede har, og Manager utleder posteringen.

## Du registrerer dokumenter

| Hva som skjedde | Hva du registrerer i Manager | Fane |
|---|---|---|
| Det kom penger inn på en bank- eller kontantkonto | En innbetaling (i Manager kalt «Kvittering») | `Receipts` |
| Det gikk penger ut av en bank- eller kontantkonto | En betaling | `Payments` |
| Du flyttet penger mellom dine egne kontoer | En overføring mellom kontoer | `Inter Account Transfers` |
| Du fakturerte en kunde som skal betale senere | En faktura | `Sales Invoices` |
| En leverandør fakturerte deg, og du skal betale senere | En kjøpsfaktura (i Manager kalt «Transport faktura») | `Purchase Invoices` |
| Du ga en kunde penger tilbake eller reduserte det kunden skylder | En kreditnota | `Credit Notes` |
| En leverandør reduserte det du skylder | En debetnota | `Debit Notes` |
| Noen betalte en kostnad for bedriften av egen lomme | Et utlegg | `Expense Claims` |
| Du beregnet lønnen til en ansatt | En lønnsslipp | `Payslips` |
| Alt som ikke passer noe annet sted | En postering | `Journal Entries` |

Hver fane slås på først når du trenger den. En bedrift som selger mot kontant betaling og ikke har varelager, klarer seg kanskje med `Bank and Cash Accounts`, `Receipts` og `Payments` og ingenting annet. Se [Velg fanene dine](/start/tabs/).

## Manager lager posteringene

Hvert dokument har et fast mønster. Noen eksempler, hvert på et beløp på 100 uten avgift:

**En betaling for husleie fra bankkontoen**

| Konto | Debet | Kredit |
|---|--:|--:|
| Leie | 100.00 | |
| Kontanter og kontantekvivalenter | | 100.00 |

**En faktura for konsulenttjenester**

| Konto | Debet | Kredit |
|---|--:|--:|
| Kundefordringer | 100.00 | |
| Konsulentinntekter | | 100.00 |

**En innbetaling fra den kunden, som betaler fakturaen**

| Konto | Debet | Kredit |
|---|--:|--:|
| Kontanter og kontantekvivalenter | 100.00 | |
| Kundefordringer | | 100.00 |

På dokumentene valgte du bare «hvilken bankkonto», «hvilken kunde» og «hvilken inntekts- eller utgiftskonto». Den andre siden fulgte av dokumenttypen.

Hele listen står i [Hva hver transaksjon bokfører](/reference/postings/).

## Hovedboken er alltid oppdatert

Manager lagrer ikke posteringer i hovedboken. Programmet regner dem ut fra dokumentene dine hver gang det viser et tall. Det gir tre nyttige ting:

- **Det finnes ikke noe eget steg for å bokføre.** Et dokument påvirker rapportene i det øyeblikket du lagrer det.
- **Å redigere retter opp alt.** Endrer du beløpet, datoen eller kontoen på en gammel faktura, viser alle rapporter endringen. Det er ingenting å reversere og føre på nytt.
- **Å slette fjerner det virkelig.** Et slettet dokument etterlater ingen spor i regnskapet.

Den friheten er grunnen til at Manager også har en [låsedato](/accountants/lock-date/): når en periode er endelig, låser du den, slik at ingen endrer den ved et uhell.

## Se posteringene bak et hvilket som helst tall

På fanen `Summary` er hver saldo en lenke. Klikk på tallet ved siden av `Accounts receivable`, så viser Manager hvem som skylder pengene. Klikk på saldoen til en kunde, så lister programmet opp fakturaene og innbetalingene som utgjør den. Klikk på tallet ved siden av en utgiftskonto, så ser du hver transaksjon på den, med kolonnene `Debit` og `Credit`.

Når et tall ser feil ut, finner du årsaken slik: klikk på det, og fortsett å klikke til du kommer til dokumentet.

## Kontoer du aldri trenger å opprette

Noen kontoer dukker opp av seg selv når du begynner å bruke en funksjon:

| Når du legger til | Legger Manager til kontoen |
|---|---|
| En bank- eller kontantkonto | `Cash & cash equivalents` |
| En kunde | `Accounts receivable` |
| En leverandør | `Accounts payable` |
| En lagervare | `Inventory on hand`, `Inventory - sales`, `Inventory - cost` |
| En ansatt | `Employee clearing account` |
| Et anleggsmiddel | `Fixed assets, at cost`, `Fixed assets, accumulated depreciation` |
| En skattekode | `Tax payable` |

Hver av dem er én enkelt linje i balansen som summerer mange mindre saldoer. `Accounts receivable` er summen av det alle kunder skylder; beløpet for hver kunde står på fanen `Customers`. Regnskapsførere kaller dette **kontrollkontoer**. Du kan gi dem nytt navn, og du kan dele dem opp, men du kan ikke slette dem mens funksjonen er i bruk. Mer i [Kontrollkontoer](/accountants/control-accounts/).

Inntekts- og utgiftskontoene utformer du selv. Se [Kontoplan](/accountants/chart-of-accounts/).

## Når Manager ikke vet hvor noe skal plasseres

Lagrer du en linje uten å velge konto, havner beløpet på en konto som heter `Suspense`. Den vises på fanen `Summary` bare når det står noe på den. Bruk den som en huskeliste: klikk på saldoen, åpne hver transaksjon og velg riktig konto. Et ferdig regnskap har ingen saldo på `Suspense`. Se [Kontoen Avregning](/accountants/suspense/).
