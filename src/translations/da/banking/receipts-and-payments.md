---
title: "Indbetalinger og betalinger"
description: "Registrér penge, der kommer ind og går ud. Alle felter i formularerne, med gennemgang af de almindelige tilfælde."
sourceHash: "1afc8d0c0824"
---
En **indbetaling** (i Manager: »Kvittering«) registrerer penge, der går ind på en bank- eller kontantkonto. En **betaling** registrerer penge, der går ud af en. Tilsammen dækker de det meste af det, en lille virksomhed registrerer.

De to formularer er spejlbilleder af hinanden, så denne vejledning beskriver indbetalingen og nævner, hvor betalingen afviger.

## Registrér en indbetaling

Åbn `Receipts`, og klik på `New Receipt`.

| Felt | Hvad du skal angive |
|---|---|
| `Date` | Den dag, pengene blev modtaget |
| `Reference` | Valgfrit: et kvitteringsnummer eller referencen fra kontoudtoget |
| `Paid by` | Hvem der betalte: `Customer`, `Supplier` eller `Other`. Med `Other` kan du skrive et hvilket som helst navn |
| `Received in` | Den bank- eller kontantkonto, pengene gik ind på |
| `Cleared` | Kun for konti, der kan have afventende transaktioner. Se [Bank- og kontantkonti](/banking/bank-accounts/) |
| `Description` | Valgfri sammenfatning af hele indbetalingen |

Derefter kommer linjerne. Hver linje fortæller, hvad en del af pengene vedrørte.

| Kolonne | Hvad du skal angive |
|---|---|
| `Item` | Valgfrit. En lagervare eller en ikke lagerført vare. Udfylder resten af linjen |
| `Account` | Hvad pengene vedrørte |
| `Description` | Valgfri uddybning |
| `Qty`, `Unit price` | Vises, hvis du slår de kolonner til. Ellers er der et enkelt `Amount` |
| `Tax Code` | Vises, når du har momskoder |
| `Project`, `Division` | Vises, hvis du bruger dem, og kontoen tillader dem |

Klik på `Add line` for at fordele en indbetaling på flere konti. Klik på `Create`, når du er færdig.

På en **betaling** bliver `Paid by` til `Payee` og `Received in` til `Paid from`. Alt andet er ens.

## Valg af konto

Kontoen besvarer spørgsmålet »hvad vedrørte disse penge?«.

| Situation | Konto, du skal vælge |
|---|---|
| Et kontantsalg | Din indtægtskonto for salg, eller vælg lagervaren |
| En kunde betaler en faktura | `Accounts receivable`, derefter kunden og derefter fakturaen |
| Du betaler en leverandørs faktura | `Accounts payable`, derefter leverandøren og derefter fakturaen |
| Du betaler en regning, som du aldrig har indtastet som faktura | Udgiftskontoen: husleje, elektricitet, brændstof |
| Ejeren skyder penge ind eller hæver penge | `Capital Accounts`, derefter ejeren |
| Du udbetaler løn til en medarbejder | `Employee clearing account`, derefter medarbejderen |
| Du køber udstyr | `Fixed assets, at cost`, derefter aktivet |
| Du betaler moms til myndighederne | `Tax payable` |
| Et lån, du optager eller afdrager på | Lånekontoen |
| Modtagne bankrenter, betalte bankgebyrer | En indtægtskonto, en udgiftskonto |

Hvis du er i tvivl om, hvorvidt noget overhovedet er en indtægt eller en udgift, så læs [Det, der hverken er indtægter eller udgifter](/concepts/not-income-not-expense/).

Hvis du lader `Account` stå tom, går beløbet til `Suspense`, indtil du vender tilbage og vælger en.

## Moms på indbetalinger og betalinger

Beløb på indbetalinger og betalinger behandles som **inklusive** moms, medmindre du angiver andet. Hvis du har modtaget 110, og momskoden er 10 %, indtaster du 110, og Manager regner ud, at 100 er indtægt og 10 er moms.

Sæt flueben ved `Amounts are tax exclusive`, hvis de beløb, du indtaster, er før moms.

Det er det modsatte af fakturaer, hvor beløbene er eksklusive moms, medmindre du sætter flueben ved `Amounts are tax inclusive`. Se [Moms på transaktioner](/tax/tax-on-transactions/).

## Indstillinger under linjerne

| Indstilling | Hvad den gør |
|---|---|
| `Column` → `Line number`, `Description`, `Qty`, `Unit price`, `Discount` | Tilføjer disse kolonner til linjerne |
| `Amounts are tax exclusive` | Momsen lægges oven i beløbene |
| `Fixed total` | Du indtaster det samlede beløb, der faktisk blev bevæget i banken. Hvis linjerne tilsammen giver noget andet, går forskellen til `Suspense`. Nyttigt, når du kender totalen, men endnu ikke har fundet ud af fordelingen |
| `Custom title` | Ændrer overskriften på det udskrevne dokument |
| `Footers` | Tilføjer tekst nederst på det udskrevne dokument |

## Gennemregnede eksempler

### Et kontantsalg

En kunde køber varer for 55.00 inklusive 10 % moms og betaler kontant.

- `Received in`: Butikskasse. `Paid by`: `Other`.
- Linje: `Account` Salg, `Tax Code` 10%, beløb 55.00.

Manager registrerer et salg på 50.00 og skyldig moms på 5.00.

Et kontantsalg behøver ikke at blive betalt med sedler og mønter. Det er ethvert salg, hvor kunden betaler på stedet, så der ikke er brug for en faktura. En butik med mange små salg kan indtaste én indbetaling for hele dagens omsætning i stedet for én pr. salg.

::: note Hvad et kontantsalg ikke omfatter
En indbetaling, der går direkte til en indtægtskonto eller en vare, berører aldrig `Accounts receivable`. Den bruger derfor ikke af et tilgodehavende, kunden har hos dig, og den kommer ikke med på kundens kontoudtog, heller ikke selvom du vælger kunden i `Paid by`. Har du brug for en af delene, skal du udstede en salgsfaktura og registrere indbetalingen på den. Det samme gælder, når du køber hos en leverandør med en almindelig betaling.
:::

### En kunde betaler en faktura

Den hurtige måde: åbn fakturaen, klik på `Copy to` → `New Receipt`, vælg bankkontoen, og klik på `Create`. Se [Sådan får du dine penge](/sales/getting-paid/).

### Én betaling, der dækker flere ting

Du betaler 1,340 til et byggemarked: 900 for materialer til en opgave, 240 for værktøj og 200 for rengøringsartikler.

- Tre linjer, hver med sin egen konto og sit eget beløb.

Kontoudtoget viser én hævning på 1,340, og det gør Manager også, mens dine udgifter er fordelt korrekt.

### En refusion fra en leverandør

- `Paid by`: `Supplier`, vælg leverandøren.
- Linje: den samme udgiftskonto, som det oprindelige køb blev ført på. Refusionen reducerer den udgift.

Hvis det oprindelige køb var en købsfaktura med en debetnota, skal du i stedet bruge `Accounts payable` og leverandøren. Se [Debetnotaer](/purchases/debit-notes/).

### En betaling, der bliver afvist

En kundes check kommer retur uden at være indløst, eller banken trækker en indbetaling tilbage. Se [Afviste og tilbageførte betalinger](/banking/bounced-payments/).

## Listerne

Listerne `Receipts` og `Payments` viser datoen, hvornår transaktionen blev gennemført, referencen, hvem der betalte eller blev betalt, bankkontoen, beskrivelsen, de anvendte konti og beløbet. Brug `Search` til at finde en transaktion ud fra beløb, navn eller reference.

Interne kontooverførsler står ikke i disse lister. De har deres egen fane. Alle tre slags vises samlet, når du klikker på en kontos saldo på fanen `Bank and Cash Accounts`.

## Flyt mange linjer til en anden konto

`Find & recode`, som står nederst på fanerne `Receipts` og `Payments`, ændrer kontoen eller momskoden på mange linjer på én gang.

1. Klik på `Find & recode`. Manager viser indbetalingslinjer (eller betalingslinjer) med én række pr. linje, så en enkelt linje i en fordelt transaktion kan ændres uden de andre.
2. Skriv i søgefeltet for at indsnævre listen. Der søges i dato, bankkonto, beskrivelse, konto og momskode.
3. Sæt flueben ved de linjer, der skal ændres.
4. Vælg nederst den nye `Account`, den nye momskode eller begge dele. Det, du lader stå tomt, forbliver, som det er.
5. Klik på `Bulk Update`.

Linjer med en vare vises ikke, fordi varen bestemmer deres konto.

::: example Én indtægtskonto deles i tre
En cateringvirksomhed har registreret alt salg på én konto, »Salg«. Indehaveren vil nu se bryllupper og private arrangementer hver for sig. Hun omdøber »Salg« til »Erhvervscatering«, tilføjer to indtægtskonti, finder bryllupsindbetalingerne i `Find & recode`, sætter flueben ved dem og flytter dem til »Bryllupper«. Derefter gør hun det samme for private arrangementer.
:::

Det er også den hurtige løsning, når en [bankregel](/banking/bank-rules/) har sendt importerede linjer til den forkerte konto, eller når din revisor ved årets udgang beslutter, at en hel gruppe betalinger hører hjemme på en anden udgiftskonto.

## Indbetalinger og betalinger, du ikke selv indtaster

- **Importerede kontoudtog** opretter indbetalinger og betalinger for dig. Se [Importér kontoudtog](/banking/import-bank-statements/).
- **Gentagne** indbetalinger og betalinger, for eksempel husleje, kan sættes op én gang. Se [Gentagne transaktioner](/customize/recurring-transactions/).
- **Kopier til** fra en faktura udfylder en indbetaling eller betaling for den.
