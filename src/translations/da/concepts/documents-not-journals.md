---
title: "Sådan fører Manager regnskabet for dig"
navTitle: "Sådan fører Manager regnskabet"
description: "Du registrerer det, der er sket, som en indbetaling, en betaling eller en faktura. Manager omsætter det til dobbelt bogholderi. Her kan du se, hvordan de to ting hænger sammen."
sourceHash: "1e9c951303ec"
---
Ældre regnskabssystemer, og de fleste lærebøger, tager udgangspunkt i kassekladden: du skriver en postering og bogfører den derefter i hovedbogen. Manager gør det omvendt. Du registrerer, **hvad der er sket**, med den type bilag, en virksomhed i forvejen har, og Manager udleder posteringen.

## Du registrerer bilag

| Hvad der er sket | Hvad du indtaster i Manager | Fane |
|---|---|---|
| Der er kommet penge ind på en bank- eller kontantkonto | En indbetaling (i Manager: »Kvittering«) | `Receipts` |
| Der er gået penge ud fra en bank- eller kontantkonto | En betaling | `Payments` |
| Du har flyttet penge mellem dine egne konti | En intern kontooverførsel | `Inter Account Transfers` |
| Du har faktureret en kunde, der betaler senere | En salgsfaktura | `Sales Invoices` |
| En leverandør har faktureret dig, og du betaler senere | En købsfaktura | `Purchase Invoices` |
| Du har givet en kunde penge tilbage eller nedsat det, kunden skylder | En kreditnota | `Credit Notes` |
| En leverandør har nedsat det, du skylder | En debetnota | `Debit Notes` |
| Nogen har betalt en virksomhedsudgift af egen lomme | Et udgiftsbilag | `Expense Claims` |
| Du har beregnet en medarbejders løn | En lønseddel | `Payslips` |
| Alt det, der ikke passer andre steder | En postering | `Journal Entries` |

Hver fane slås først til, når du har brug for den. En virksomhed, der sælger kontant og ikke har varelager, bruger måske `Bank and Cash Accounts`, `Receipts` og `Payments` og ikke andet. Se [Vælg dine faner](/start/tabs/).

## Manager laver posteringerne

Hvert bilag har et fast mønster. Her er nogle eksempler, hvert på et beløb på 100 uden moms:

**En betaling af husleje fra bankkontoen**

| Konto | Debet | Kredit |
|---|--:|--:|
| Husleje | 100.00 | |
| Kontanter og lignende | | 100.00 |

**En salgsfaktura for rådgivning**

| Konto | Debet | Kredit |
|---|--:|--:|
| Tilgodehavender | 100.00 | |
| Rådgivningsindtægter | | 100.00 |

**En indbetaling fra den kunde, som betaler fakturaen**

| Konto | Debet | Kredit |
|---|--:|--:|
| Kontanter og lignende | 100.00 | |
| Tilgodehavender | | 100.00 |

På bilagene valgte du kun »hvilken bankkonto«, »hvilken kunde« og »hvilken indtægts- eller udgiftskonto«. Den anden side fulgte af bilagstypen.

Hele listen står i [Hvad hver transaktion bogfører](/reference/postings/).

## Hovedbogen er altid ajour

Manager gemmer ikke posteringer i hovedbogen. Programmet beregner dem ud fra dine bilag, hver gang det viser et tal. Det har tre nyttige følger:

- **Der er ikke noget »bogfør«-trin.** Et bilag påvirker rapporterne, i samme øjeblik du gemmer det.
- **En rettelse retter alt.** Ændrer du beløbet, datoen eller kontoen på en gammel faktura, afspejler alle rapporter ændringen. Der er intet, der skal tilbageføres og indtastes igen.
- **En sletning fjerner det for alvor.** Et slettet bilag efterlader ingen spor på kontiene.

Den frihed er grunden til, at Manager også har en [låsedato](/accountants/lock-date/): når en periode er endelig, låser du den, så ingen ændrer i den ved en fejl.

## Se posteringerne bag ethvert tal

På fanen `Summary` er hver saldo et link. Klik på tallet ud for `Accounts receivable`, så viser Manager, hvem der skylder pengene. Klik på en kundes saldo, så viser programmet de fakturaer og indbetalinger, den består af. Klik på tallet ud for en udgiftskonto, så ser du alle transaktioner på den med kolonnerne `Debit` og `Credit`.

Når et tal ser forkert ud, finder du årsagen sådan: klik på det, og bliv ved med at klikke, indtil du når frem til bilaget.

## Konti, du aldrig selv skal oprette

Nogle konti dukker op af sig selv, når du begynder at bruge en funktion:

| Når du tilføjer | Tilføjer Manager kontoen |
|---|---|
| En bank- eller kontantkonto | `Cash & cash equivalents` |
| En kunde | `Accounts receivable` |
| En leverandør | `Accounts payable` |
| En lagervare | `Inventory on hand`, `Inventory - sales`, `Inventory - cost` |
| En medarbejder | `Employee clearing account` |
| Et anlægsaktiv | `Fixed assets, at cost`, `Fixed assets, accumulated depreciation` |
| En momskode | `Tax payable` |

Hver af dem er en enkelt linje i balancen, som lægger mange mindre saldi sammen. `Accounts receivable` er det samlede beløb, som alle kunder skylder; beløbet for hver kunde står på fanen `Customers`. Bogholdere kalder dem **samlekonti** (i Manager: »Kontrol konto«). Du kan omdøbe dem, og du kan dele dem op, men du kan ikke slette dem, mens funktionen er i brug. Læs mere i [Samlekonti](/accountants/control-accounts/).

Indtægts- og udgiftskontiene bestemmer du selv over. Se [Kontoplan](/accountants/chart-of-accounts/).

## Når Manager ikke ved, hvor noget skal hen

Gemmer du en linje uden at vælge en konto, havner beløbet på en konto, der hedder `Suspense`. Den vises kun på fanen `Summary`, når der står noget på den. Brug den som en huskeliste: klik på saldoen, åbn hver transaktion, og vælg den rigtige konto. Et færdigt regnskab har ingen saldo på `Suspense`. Se [Kontoen »Til kontrolkonto«](/accountants/suspense/).
