---
title: "Leverandører"
description: "Opret de virksomheder, du køber hos på kredit, og hold styr på, hvad du skylder hver af dem."
sourceHash: "d66bb6988759"
---
En leverandør i Manager er en, der sender dig fakturaer, som du betaler senere. Du behøver ikke oprette en leverandør for det, du betaler med det samme: registrér en [betaling](/banking/receipts-and-payments/), og skriv navnet.

Slå fanen `Suppliers` til under `Customize`.

## Opret en leverandør

Åbn `Suppliers`, klik på `New Supplier`, udfyld formularen, og klik på `Create`.

| Felt | Hvad det gør |
|---|---|
| `Name` | Leverandørens navn |
| `Code` | Valgfrit. Du kan skrive koden i stedet for navnet |
| `Credit limit` | Det højeste beløb, leverandøren lader dig skylde. Manager viser, hvor meget der er tilbage |
| `Currency` | Vises, hvis du har fremmedvaluta. Ordrer, fakturaer og debetnotaer til leverandøren er så i den valuta |
| `Address` | Udskrives på indkøbsordrer |
| `Email` | Bruges, når du sender en indkøbsordre med e-mail |
| `Division` | Vises, hvis du bruger afdelinger |
| `Control account` | Vises, hvis du har oprettet egne samlekonti til leverandører |
| `Inactive` | Skjuler leverandøren på lister |

En leverandør med transaktioner kan ikke slettes, for så ville transaktionerne miste deres leverandør. Sæt i stedet flueben i `Inactive`. Leverandører, der ikke er i brug, bliver stående nederst på listen `Suppliers` i en svagere farve, hvor du kan redigere dem og fjerne fluebenet igen.

`Code` kan bruges til mere end hurtig indtastning: Koden skelner mellem to leverandører med samme navn eller mellem to ordreafdelinger i samme virksomhed, som du har oprettet som hver sin leverandør. Vil du registrere andet om en leverandør, for eksempel en kontaktperson, så tilføj et [brugerdefineret felt](/customize/custom-fields/).

## Læs listen

| Kolonne | Betydning |
|---|---|
| `Accounts payable` | Hvad du skylder leverandøren nu, i leverandørens valuta. Klik for at se transaktionerne |
| `Status` | `Paid`, når saldoen er nul, `Unpaid`, når du skylder leverandøren penge, `Overpaid`, når leverandøren skylder dig |
| `Available credit` | `Credit limit` minus `Accounts payable` |
| `Qty to receive` | Varer, som leverandøren har faktureret, men som ikke er kommet endnu |
| `Qty awaiting invoice` | Varer, som er kommet, men som leverandøren ikke har faktureret |
| `Withholding tax payable` | Skat, som du har tilbageholdt i betalinger til leverandøren og stadig skylder skattemyndighederne |
| `Purchase Invoices`, `Purchase Orders`, `Purchase Quotes`, `Debit Notes`, `Goods Receipts`, `Payments` | Hvor mange der er af hver. Klik for at se dem |

Summen af kolonnen `Accounts payable` er linjen `Accounts payable` på din balance.

## Kontoudtog og aldersfordeling

| Rapport | Viser |
|---|---|
| `Aged Payables` | Ubetalte leverandørfakturaer fordelt efter, hvor længe de har været forfaldne. Brug den til at planlægge betalinger |
| `Supplier Summary` | Primosaldo, faktureret, betalt og ultimosaldo for hver leverandør i en periode |
| `Supplier Statements (Unpaid Invoices)` | Én leverandørs ubetalte fakturaer |
| `Supplier Statements (Transactions)` | Alt med én leverandør i en periode, så du kan afstemme med det kontoudtog, leverandøren har sendt dig |

Kontoudtog for leverandører er til eget brug. De sendes sjældent til leverandøren.

På `Supplier Statements (Transactions)` er debet og kredit set ud fra, hvad du skylder: En faktura er en kreditpostering, fordi den øger gælden, og en betaling er en debetpostering.

Kun det, der er gået over `Accounts payable`, står på et kontoudtog. En regning, du har betalt med en almindelig betaling til en udgiftskonto, står der ikke, heller ikke selvom du valgte leverandøren som `Payee`.

## Når du slet ikke har brug for leverandører

Hvis du betaler hver regning, når den kommer, kan du springe `Suppliers` og `Purchase Invoices` over og registrere hver regning som en betaling på en udgiftskonto. Du mister muligheden for at se, hvad du skylder, fordi du aldrig skylder noget ret længe.

Du kan blande de to metoder: fakturaer for de leverandører, der giver dig kredit, og almindelige betalinger for butikken, el, vand og varme og alt, der købes med kort. Husk, at en almindelig betaling ikke bruger af et depositum eller et tilgodehavende, du har hos en leverandør, og at den ikke indgår i leverandørens historik. Vil du det, skal du indtaste en købsfaktura og betale den.

Brug leverandører og købsfakturaer, når:

- du betaler regninger et stykke tid efter, at du har modtaget dem,
- du vil have udgifterne talt med i den måned, de hører til, og ikke i den måned, du betaler,
- du køber varer til lager på kredit, eller
- du har brug for en liste over, hvad du skylder.
