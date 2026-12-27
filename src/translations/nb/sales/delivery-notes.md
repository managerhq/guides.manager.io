---
title: "Pakksedler"
description: "Registrer at varer forlater lokalene dine, atskilt fra faktureringen av dem."
sourceHash: "e7ca13e9f2eb"
---
En pakkseddel lister opp varer som er overlevert til en kunde. Den har antall, men ingen priser. Den følger varene, og kunden signerer den.

I Manager endrer en pakkseddel bare lagerbeholdningen. Den berører aldri regnskapet ditt.

## Trenger jeg pakksedler?

| Din situasjon | Bruke pakksedler? |
|---|---|
| Du selger tjenester | Nei |
| Varene sendes når du fakturerer, eller omtrent samtidig | Nei. Kryss av for `Also acts as delivery note` på fakturaene dine i stedet |
| Du sender varer før eller etter fakturering, og må vite hva som gjenstår å levere | Ja |
| Du har flere lagre og må registrere hvilket lager varene gikk ut fra | Ja |

::: warning Selger du lagervarer, må du velge én av de to
En faktura for lagervarer tar ikke i seg selv varer ned fra hyllen din i Manager. Den registrerer at du skylder kunden varer (`Qty to deliver`). Varene går ut av `Qty on hand` når du legger inn en pakkseddel, eller når det er krysset av for `Also acts as delivery note` på fakturaen.

Gjør du ingen av delene, går `Qty on hand` aldri ned. Hvis du ikke vil bruke pakksedler, krysser du av for `Also acts as delivery note` i `Form Defaults` for fakturaer, slik at valget er slått på for hver ny faktura.
:::

## Opprett en pakkseddel

Slå på `Delivery Notes`. Det vanlige er å gå fra fakturaen eller ordren: åpne den og velg `Copy to` → `New Delivery Note`.

| Felt | Hva du skriver inn |
|---|---|
| `Delivery date` | Når varene ble sendt |
| `Reference` | Pakkseddelnummeret |
| `From` | Lagerstedet varene gikk ut fra |
| `To` | Kunden |
| `Order number`, `Invoice number` | Koblinger til ordren og fakturaen |
| `Delivery address` | Fra kundekortet |
| Linjer | `Item`, `Description`, `Qty` |

Verdt å vite om skjemaet:

- `Delivery address` fylles bare ut hvis kunden har en `Delivery address` på kundekortet. Manager bruker ikke fakturaadressen i stedet, så skriv inn adressen hvis feltet er tomt.
- En pakkseddel tar varer fra ett lagersted. Varer som går ut fra to lagersteder, trenger to pakksedler.
- Det er koblingen til ordren som gjør at Manager kan frigi ordrens `Qty reserved` og regne ut ordrens `Status`. `Copy to` fyller ut koblingene for deg. Hvis du skriver en pakkseddel fra bunnen av, velger du ordren og fakturaen selv.
- `Custom title` gir dokumentet et annet navn, for eksempel «Pakkliste».
- Varer som kommer tilbake fra kunden: legg inn en pakkseddel med negativt antall i `Qty` som hører sammen med [kreditnotaen](/sales/credit-notes/), med mindre det er krysset av for `Also acts as delivery note` på kreditnotaen.

## Hva den gjør

For hver lagervare på pakkseddelen:

- `Qty on hand` går ned.
- `Qty to deliver` går ned, hvis kunden allerede er fakturert for varene.
- `Qty to invoice` går opp, hvis kunden ikke er det. Det går ned igjen når du fakturerer kunden.

`Qty owned` endres ikke: eiendomsretten går over til kunden med fakturaen, ikke med leveransen. Dette er forklart med et eksempel du kan prøve deg fram med, i [Antallene Manager holder rede på](/inventory/quantities/).

## Se hva som gjenstår å levere

- Fanen `Customers`, kolonnen `Qty to deliver`: klikk på et tall for å se varene.
- Fanen `Inventory Items`, kolonnen `Qty to deliver`: klikk på et tall for å se kundene.
- Fanen `Sales Orders`, kolonnen `Qty reserved`: varer på ordrer som verken er fakturert eller levert.

## Se hva som gjenstår å fakturere

Varer du har levert før du har fakturert, er lette å glemme. Manager holder dem synlige:

- Fanen `Customers`, kolonnen `Qty to invoice`: klikk på et tall for å se varene.
- Fanen `Inventory Items`, kolonnen `Qty to invoice`: klikk på et tall for å se kundene.
