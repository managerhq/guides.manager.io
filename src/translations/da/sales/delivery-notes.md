---
title: "Følgesedler"
description: "Registrér, at varer forlader din virksomhed, adskilt fra faktureringen af dem."
sourceHash: "e7ca13e9f2eb"
---
En følgeseddel er en liste over varer, der er udleveret til en kunde. Den har antal og ingen priser. Den følger med varerne, og kunden skriver under på den. På skærmen kalder Manager den »Leveringsbemærkning«.

I Manager ændrer en følgeseddel kun lagerantal. Den berører aldrig dit regnskab.

## Har jeg brug for følgesedler?

| Din situation | Skal du bruge følgesedler? |
|---|---|
| Du sælger tjenesteydelser | Nej |
| Varerne afsendes, når du fakturerer, eller næsten samtidig | Nej. Sæt i stedet flueben ved `Also acts as delivery note` på dine fakturaer |
| Du afsender før eller efter faktureringen og har brug for at vide, hvad der mangler at blive leveret | Ja |
| Du har flere lagre og skal registrere, hvilket lager varerne er afsendt fra | Ja |

::: warning Vælg en af de to, hvis du sælger lagervarer
En faktura med lagervarer tager ikke af sig selv varer ned fra hylden i Manager. Den registrerer, at du skylder kunden varer (`Qty to deliver`). Varerne forlader `Qty on hand`, når du indtaster en følgeseddel, eller når der er sat flueben ved `Also acts as delivery note` på fakturaen.

Gør du ingen af delene, falder `Qty on hand` aldrig. Hvis du ikke vil bruge følgesedler, skal du sætte flueben ved `Also acts as delivery note` i `Form Defaults` for salgsfakturaer, så det er slået til på alle nye fakturaer.
:::

## Opret en følgeseddel

Slå `Delivery Notes` til. Det normale er at oprette den fra fakturaen eller salgsordren: åbn den, og vælg `Copy to` → `New Delivery Note`.

| Felt | Hvad du skal indtaste |
|---|---|
| `Delivery date` | Hvornår varerne blev afsendt |
| `Reference` | Følgesedlens nummer |
| `From` | Den lagerlokation, varerne er afsendt fra |
| `To` | Kunden |
| `Order number`, `Invoice number` | Henvisninger til salgsordren og salgsfakturaen |
| `Delivery address` | Fra kundens stamdata |
| Linjer | `Item`, `Description`, `Qty` |

Værd at vide om formularen:

- `Delivery address` udfyldes kun, hvis kunden har en `Delivery address` i sine stamdata. Manager bruger ikke faktureringsadressen i stedet, så skriv adressen, hvis feltet er tomt.
- En følgeseddel tager varer fra én lagerlokation. Varer, der afsendes fra to lokationer, kræver to følgesedler.
- Det er henvisningen til salgsordren, der gør, at Manager kan frigive ordrens `Qty reserved` og beregne dens `Status`. `Copy to` udfylder henvisningerne for dig. Hvis du indtaster en følgeseddel fra bunden, skal du selv vælge ordren og fakturaen.
- `Custom title` giver dokumentet et andet navn, for eksempel »Pakkeliste«.
- Varer, der kommer retur fra kunden: indtast en følgeseddel med et negativt `Qty`, som hører sammen med [kreditnotaen](/sales/credit-notes/), medmindre der er sat flueben ved `Also acts as delivery note` på kreditnotaen.

## Hvad den gør

For hver lagervare på følgesedlen:

- `Qty on hand` falder.
- `Qty to deliver` falder, hvis kunden allerede er blevet faktureret for varerne.
- `Qty to invoice` stiger, hvis kunden ikke er det. Det falder igen, når du fakturerer kunden.

`Qty owned` ændres ikke: ejendomsretten går over til kunden med fakturaen, ikke med leveringen. Det er forklaret med et eksempel, du kan prøve dig frem med, i [De antal, Manager holder styr på](/inventory/quantities/).

## Se, hvad der mangler at blive leveret

- Fanen `Customers`, kolonnen `Qty to deliver`: klik på et tal for at se varerne.
- Fanen `Inventory Items`, kolonnen `Qty to deliver`: klik på et tal for at se kunderne.
- Fanen `Sales Orders`, kolonnen `Qty reserved`: varer på ordrer, der hverken er faktureret eller leveret.

## Se, hvad der mangler at blive faktureret

Varer, du har leveret, før du fakturerede, er lette at glemme. Manager holder dem synlige:

- Fanen `Customers`, kolonnen `Qty to invoice`: klik på et tal for at se varerne.
- Fanen `Inventory Items`, kolonnen `Qty to invoice`: klik på et tal for at se kunderne.
