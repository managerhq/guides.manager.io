---
title: "Leverandører"
description: "Legg inn bedriftene du kjøper fra på kreditt, og hold oversikt over hva du skylder hver av dem."
sourceHash: "d66bb6988759"
---
En leverandør i Manager er noen som sender deg fakturaer som du betaler senere. Du trenger ikke å opprette en leverandør for ting du betaler for der og da: registrer en [betaling](/banking/receipts-and-payments/) og skriv inn navnet.

Slå på fanen `Suppliers` med `Customize`.

## Legg til en leverandør

Åpne `Suppliers`, klikk på `New Supplier`, fyll ut skjemaet og klikk på `Create`.

| Felt | Hva det gjør |
|---|---|
| `Name` | Navnet på leverandøren |
| `Code` | Valgfritt. Du kan skrive koden i stedet for navnet |
| `Credit limit` | Det meste leverandøren lar deg skylde. Manager viser hvor mye som er igjen |
| `Currency` | Vises hvis du har utenlandske valutaer. Ordrer, fakturaer og debetnotaer for leverandøren er da i den valutaen |
| `Address` | Skrives ut på innkjøpsordrer |
| `Email` | Brukes når du sender en innkjøpsordre på e-post |
| `Division` | Vises hvis du bruker avdelinger |
| `Control account` | Vises hvis du har opprettet egne kontrollkontoer for leverandører |
| `Inactive` | Skjuler leverandøren i lister |

En leverandør med transaksjoner kan ikke slettes, fordi transaksjonene da ville miste leverandøren sin. Kryss av for `Inactive` i stedet. Inaktive leverandører blir liggende nederst i listen `Suppliers`, nedtonet, der du kan redigere dem og fjerne krysset igjen.

`Code` er nyttig til mer enn rask registrering: koden skiller to leverandører med samme navn fra hverandre, eller to bestillingsavdelinger i samme selskap som du har lagt inn som separate leverandører. Vil du registrere noe annet om en leverandør, for eksempel en kontaktperson, legger du til et [egendefinert felt](/customize/custom-fields/).

## Les listen

| Kolonne | Betydning |
|---|---|
| `Accounts payable` | Det du skylder leverandøren nå, i leverandørens valuta. Klikk for å se transaksjonene |
| `Status` | `Paid` når saldoen er null, `Unpaid` når du skylder leverandøren penger, `Overpaid` når leverandøren skylder deg |
| `Available credit` | `Credit limit` minus `Accounts payable` |
| `Qty to receive` | Varer leverandøren har fakturert, men som ikke har kommet |
| `Qty awaiting invoice` | Varer som har kommet, men som leverandøren ikke har fakturert |
| `Withholding tax payable` | Skatt du har holdt tilbake fra betalinger til leverandøren og fortsatt skylder skattemyndighetene |
| `Purchase Invoices`, `Purchase Orders`, `Purchase Quotes`, `Debit Notes`, `Goods Receipts`, `Payments` | Hvor mange det finnes av hver. Klikk for å se dem |

Summen av kolonnen `Accounts payable` er linjen `Accounts payable` i balansen din.

## Kontoutdrag og aldersfordeling

| Rapport | Viser |
|---|---|
| `Aged Payables` | Ubetalte kjøpsfakturaer (i Manager kalt «Transport fakturaer») etter hvor lenge de har vært forfalt. Bruk den til å planlegge betalinger |
| `Supplier Summary` | Inngående saldo, fakturert, betalt og utgående saldo for hver leverandør i en periode |
| `Supplier Statements (Unpaid Invoices)` | De ubetalte fakturaene fra én leverandør |
| `Supplier Statements (Transactions)` | Alt som har skjedd med én leverandør i en periode, slik at du kan kontrollere det mot kontoutdraget leverandøren har sendt deg |

Kontoutdrag for leverandører er til eget bruk. De sendes sjelden til leverandøren.

I `Supplier Statements (Transactions)` er debet og kredit sett fra det du skylder: en faktura er en kreditpostering, fordi den øker gjelden, og en betaling er en debetpostering.

Bare det som har gått gjennom `Accounts payable`, kommer med på et kontoutdrag. En regning du har betalt med en vanlig betaling mot en utgiftskonto, gjør det ikke, selv om du valgte leverandøren som `Payee`.

## Når du ikke trenger leverandører i det hele tatt

Hvis du betaler hver regning når den kommer, kan du hoppe over `Suppliers` og `Purchase Invoices` og registrere hver regning som en betaling mot en utgiftskonto. Du mister muligheten til å se hva du skylder, fordi du aldri skylder noe lenge.

Du kan kombinere de to: fakturaer for leverandørene som gir deg kreditt, vanlige betalinger for butikken, strøm og vann og alt som kjøpes med kort. Husk at en vanlig betaling ikke bruker opp et forskudd eller et tilgodehavende du har hos en leverandør, og at den ikke blir en del av historikken til den leverandøren. Til det må du legge inn en kjøpsfaktura og betale den.

Bruk leverandører og kjøpsfakturaer når:

- du betaler regninger en stund etter at du har fått dem,
- du vil at utgiftene skal telle i den måneden de hører hjemme, ikke i den måneden du betaler,
- du kjøper varer til lager på kreditt, eller
- du trenger en liste over hva du skylder.
