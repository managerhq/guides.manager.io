---
title: "Kunder"
description: "Opret de personer og virksomheder, du sælger til på kredit, se, hvad hver enkelt skylder, og send kontoudtog."
sourceHash: "810b109ce1fd"
---
En kunde i Manager er en, du sender fakturaer til, og som betaler senere. Du behøver ikke at oprette en kunde for en, der betaler med det samme: registrér en [indbetaling](/banking/receipts-and-payments/), og skriv navnet.

Slå fanen `Customers` til under `Customize`.

## Opret en kunde

Åbn `Customers`, klik på `New Customer`, udfyld formularen, og klik på `Create`.

| Felt | Hvad det gør |
|---|---|
| `Name` | Kundens navn, som udskrives på dokumenter |
| `Code` | Valgfrit. Du kan skrive koden i stedet for navnet, når du vælger kunden |
| `Credit limit` | Det højeste beløb, du vil have til gode. Manager viser, hvor meget kredit der er tilbage. Du bliver ikke forhindret i at fakturere ud over grænsen |
| `Currency` | Vises, hvis du har fremmedvalutaer. Alle tilbud, ordrer, fakturaer og kreditnotaer til denne kunde er så i den valuta |
| `Billing address` | Udfyldes automatisk på tilbud, ordrer, fakturaer og kreditnotaer |
| `Delivery address` | Udfyldes på følgesedler. Vises, hvis du bruger fanen `Delivery Notes` |
| `Email` | Bruges, når du sender et dokument til kunden med e-mail |
| `Division` | Vises, hvis du bruger afdelinger |
| `Control account` | Vises, hvis du har oprettet dine egne samlekonti til kunder |
| `Autofill` → `Sales Invoice` → `Due date` | Dine betalingsbetingelser for denne kunde, for eksempel `Net` 30 `Days`. Nye fakturaer til kunden starter med disse betingelser |
| `Autofill` → `Billable Time` → `Hourly rate` | Vises, hvis du bruger fakturerbar tid |
| `Inactive` | Skjuler kunden på lister. Historikken bevares |

::: tip Hvad koder er gode til
Med en `Code` kan du skelne mellem to kunder med samme navn. Du kan også oprette hver afdeling eller filial hos en stor kunde som en kunde for sig, hver med sine egne fakturaer og sin egen saldo.
:::

Vil du gemme andre oplysninger om en kunde, for eksempel en leveringsrute eller et salgsdistrikt, kan du tilføje et [brugerdefineret felt](/customize/custom-fields/).

En ny kunde skylder ingenting. Hvis en kunde allerede skyldte dig penge, da du begyndte at bruge Manager, skal du indtaste kundens ubetalte fakturaer: se [Udgangsbalancer](/accountants/starting-balances/).

## Fjern en kunde

Du kan kun slette en kunde, så længe intet henviser til kunden: klik på `Edit` og derefter `Delete`. Når en kunde har fakturaer eller andre transaktioner, afviser Manager og viser, hvad der henviser til kunden. Sæt i stedet flueben ved `Inactive`. Fjern fluebenet, hvis kunden vender tilbage.

## Læs listen

Brug `Edit columns` til at vælge kolonner. De mest nyttige:

| Kolonne | Betydning |
|---|---|
| `Accounts receivable` | Hvad kunden skylder dig nu, i kundens valuta. Klik for at se de transaktioner, der ligger bag |
| `Status` | `Paid`, når saldoen er nul, `Unpaid`, når kunden skylder dig, `Overpaid`, når du skylder kunden |
| `Available credit` | `Credit limit` minus `Accounts receivable`. Tom, hvis der ikke er sat en grænse |
| `Uninvoiced` | Fakturerbar tid og fakturerbare udgifter for kunden, som du endnu ikke har faktureret. Klik for at fakturere dem |
| `Qty to deliver` | Varer, du har faktureret til kunden, men endnu ikke leveret |
| `Qty to invoice` | Varer, du har leveret til kunden, men endnu ikke faktureret |
| `Withholding tax receivable` | Skat, som kunden har tilbageholdt i betalinger, og som du venter på en attest for |
| `Sales Invoices`, `Sales Orders`, `Sales Quotes`, `Credit Notes`, `Delivery Notes`, `Receipts` | Hvor mange af hver slags kunden har. Klik på et tal for at se dem |

Summen af kolonnen `Accounts receivable` er linjen `Accounts receivable` i din balance.

## En kunde med kreditsaldo

`Overpaid` og et negativt beløb i `Accounts receivable` betyder, at du skylder kunden penge. Det sker, når:

- kunden har betalt et depositum, før du fakturerede,
- kunden har betalt to gange eller betalt for meget, eller
- du har udstedt en kreditnota, efter at kunden havde betalt.

Beløbet bliver automatisk brugt på kundens næste faktura. Vil du i stedet betale pengene tilbage, så se [Kreditnotaer og tilbagebetalinger](/sales/credit-notes/).

## Kontoudtog

Et kontoudtog er en oversigt, du sender til en kunde for at minde om, hvad kunden skylder. Der er to slags, begge under `Reports`. På skærmen hedder de »Kundeerklæringer«:

| Rapport | Viser | Brug den |
|---|---|---|
| `Customer Statements (Unpaid Invoices)` | Hver ubetalt faktura med forfaldsdato og restbeløb | Til at rykke for betaling |
| `Customer Statements (Transactions)` | Alle fakturaer, kreditnotaer og betalinger i en periode, med løbende saldo | Når en kunde vil afstemme sit bogholderi med dit |

Klik på rapporten og derefter på `New Report`, vælg kunde og datoer, og klik på `Create`. Fra kontoudtoget kan du vælge `Print`, lave en `PDF` eller sende det med `Email`.

Et kontoudtog påvirker ikke dit regnskab. På et kontoudtog med transaktioner er fakturaer debetposter (kunden skylder mere) og betalinger kreditposter (kunden skylder mindre).

::: note Kontantsalg står ikke på kontoudtog
Et kontoudtog viser det, der er gået over kundens saldo på `Accounts receivable`. Et salg, der kun er registreret som en indbetaling (i Manager: »Kvittering«) på en indtægtskonto, har aldrig berørt den saldo, så det kommer ikke med, heller ikke selvom du valgte kunden i `Paid by`.
:::

## Hvem skylder dig penge, og hvor længe

`Reports` → `Aged Receivables` viser ubetalte fakturaer efter, hvor længe de har været forfaldne. Se på den hver uge. Se [Alle rapporter](/reports/all-reports/).

## Kundeportal

I server- og cloududgaven kan du lade en kunde se sine egne dokumenter online.

### Opret en portal

Gå til `Settings` → `Customer Portals`, klik på `New Customer Portal`, vælg kunden, og sæt flueben ved det, kunden må se: salgstilbud, salgsordrer, salgsfakturaer, kreditnotaer, følgesedler.

### Giv kunden adgang

Der er hverken brugernavn eller adgangskode. Portalen er en webadresse, der indeholder en lang, tilfældig kode, og enhver, der har adressen, kan åbne den.

1. Klik på `View` ud for portalen under `Settings` → `Customer Portals`.
2. Feltet `Customer Portal` viser et link, `Go to Customer Portal`. Kopiér linkets adresse.
3. Send adressen til kunden.

### Hvad kunden ser

- En side, `Summary`, med kundens navn, faktureringsadresse, leveringsadresse og e-mail, sådan som du har registreret dem.
- En liste for hver dokumenttype, du har sat flueben ved. Fakturalisten viser for hver faktura totalbeløbet, restbeløbet, og om den er betalt.
- Hvert dokument kan åbnes og udskrives.

Portalen er skrivebeskyttet. Kunden kan ikke ændre noget og kan ikke se indbetalinger, kontoudtog eller rapporter. Den læser dine aktuelle data, så en ny eller ændret faktura er der, næste gang kunden kigger.

### Værd at vide

- Kundens browser skal kunne nå din Manager. I cloududgaven er det altid tilfældet. I serverudgaven skal din server kunne nås fra internettet. I desktopudgaven kan linket kun åbnes på din egen computer.
- Vil du ændre, hvad kunden ser, skal du redigere portalen og sætte eller fjerne flueben ved dokumenttyperne.
- Vil du lukke portalen, skal du redigere den og klikke på `Delete`. Adressen holder op med at virke med det samme.

::: warning Behandl linket som en nøgle
Enhver, der får fat i adressen, ser de samme dokumenter med dine priser på. Adressen kan ikke gættes, men den kan videresendes. Sæt kun flueben ved de dokumenttyper, kunden har brug for, og slet portalen, hvis adressen havner i de forkerte hænder.
:::

## En leverandør, der også er kunde

Opret parten én gang på hver fane. Fra kundens visningsside (`View`) kopierer `Copy to` → `New Supplier` oplysningerne over. De to saldi holdes adskilt. Vil du modregne den ene i den anden, så se [Betaling af leverandører](/purchases/paying-suppliers/).
