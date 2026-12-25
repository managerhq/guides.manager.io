---
title: "Debetnotor"
description: "Registrera en minskning av det du är skyldig en leverantör, vid returer, för höga debiteringar och rabatter i efterhand."
sourceHash: "c7f8e7cf32bd"
---
En debetnota är inköpssidans motsvarighet till en kreditnota. Den minskar det du är skyldig en leverantör och minskar den kostnad eller det lager du har bokfört.

Leverantörer kallar oftast det dokument de skickar till dig för en ”kreditnota”, för från deras håll är det en sådan. I Manager registrerar du det som en debetnota.

Använd en debetnota när:

- du returnerar varor till leverantören,
- leverantören har debiterat för mycket och rättar det, eller
- leverantören ger dig en rabatt i efterhand, efter faktureringen.

Aktivera `Debit Notes` med `Customize`.

## Skapa en debetnota

Från inköpsfakturan: `Copy to` → `New Debit Note`. Ta bort de rader som inte berörs och justera resten.

Eller klicka på `New Debit Note`.

| Fält | Vad du anger |
|---|---|
| `Issue date` | Datumet på leverantörens kreditnota |
| `Reference` | Leverantörens dokumentnummer |
| `Supplier` | Vem den kommer från |
| `Purchase Invoice` | Den faktura den avser, eller låt fältet stå kvar på `Automatic` |
| Rader | Samma artiklar eller konton som på fakturan, med de kvantiteter och priser som återförs |
| `Also acts as goods receipt` | För returnerade lagerartiklar: varorna lämnar ditt lager med den här debetnotan |

Ange positiva tal.

Om du använder godsmottagningar och de returnerade varorna togs emot med en sådan kan du i stället låta `Also acts as goods receipt` vara omarkerat och registrera att varorna lämnar lagret med en godsmottagning som har negativ kvantitet.

En debetnota är till för din egen bokföring. Normalt skickar du den inte till leverantören.

## Vad den gör

En debetnota på 100 plus 10 % moms:

| Konto | Debet | Kredit |
|---|--:|--:|
| Leverantörsskulder (leverantören) | 110.00 | |
| Kostnadskontot, eller Lagersaldo | | 100.00 |
| Moms ing/utg | | 10.00 |

- Om fakturan är obetald sjunker dess saldo.
- Om du redan hade betalat är leverantören skyldig dig pengar. Leverantörens status blir `Overpaid`. Tillgodohavandet förbrukas av leverantörens nästa faktura.

Om du valde en betald faktura i `Purchase Invoice` ligger tillgodohavandet kvar på den fakturan, och själva fakturan visar `Overpaid`. Låt fältet stå kvar på `Automatic` om du vill att tillgodohavandet ska gå till nästa faktura. Se [Inköpsfakturor](/purchases/purchase-invoices/).

::: note Om inköpet inte var en faktura
En debetnota minskar `Accounts payable`. Om du köpte med en vanlig betalning gick ingenting via `Accounts payable`, så använd då ingen debetnota. När pengarna kommer tillbaka registrerar du en inbetalning (Manager kallar den ”Kvitto”) mot samma kostnadskonto eller artikel som inköpet.
:::

## Få pengarna tillbaka

Om leverantören betalar tillbaka i stället för att låta ett tillgodohavande stå kvar:

1. `Receipts` → `New Receipt`.
2. `Paid by`: `Supplier`, och välj leverantören.
3. Rad: `Accounts payable` → leverantören. Belopp: återbetalningen.
