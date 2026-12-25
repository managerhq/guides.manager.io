---
title: "Återkommande transaktioner"
description: "Lägg upp fakturor, inköpsfakturor, lönespecifikationer och journalposter som upprepas, och skapa dem varje period med några få klick."
sourceHash: "1a0ba54e5fab"
---
Vissa transaktioner är likadana varje månad: hyra, en faktura för ett fast arvode, en lön, en amortering på ett lån. En återkommande transaktion är en mall med ett schema. När det är dags påminner Manager dig och skapar dokumentet åt dig.

## Vad som kan återkomma

Offerter, kundorder, försäljningsfakturor, inköpsorder, inköpsfakturor, inbetalningar, betalningar, inbördes kontoöverföringar, lönespecifikationer och journalposter. Var och en blir tillgänglig när dess flik är aktiverad.

## Skapa en

**Från ett befintligt dokument** (enklast): öppna dokumentet med `View`, klicka på `Copy to` och välj `New Recurring Sales Invoice` eller motsvarande. Manager kopierar innehållet; du lägger till schemat.

**Från början:** gå till `Settings` → `Recurring Transactions`, välj typ och klicka på knappen `New Recurring …`.

### Schemat

| Fält | Betydelse |
|---|---|
| Nästa utskick | Vilket datum nästa dokument ska få |
| `Every` | Hur ofta: ett antal månader, veckor eller dagar. För årsvis anger du 12 månader |
| Dag i månaden | För månadsscheman: samma dag varje månad, eller den sista dagen |
| Slutar | `Until further notice`, eller ett visst datum |

Resten av formuläret är detsamma som för det vanliga dokumentet: kund eller leverantör, rader, belopp, momskoder. Återkommande försäljningsfakturor har dessutom betalningsvillkoren i dagar.

## Hur de skapas

Återkommande transaktioner **skapas inte i det tysta**. Manager väntar på att du bekräftar, så att ingenting bokförs eller skickas till en kund utan att du vet om det.

1. När en malls nästa datum är inne visas en siffra bredvid den berörda fliken, och på fliken visas ett meddelande om att återkommande transaktioner väntar.
2. Klicka på meddelandet för att se listan över väntande transaktioner.
3. Kryssa i dem som ska skapas och klicka på `Batch Create`.

Varje dokument:

- dateras på sitt schemalagda datum,
- får nästa automatiska referensnummer och
- är ett vanligt dokument från och med då. Om du redigerar det ändras inte mallen.

Mallens nästa datum flyttas sedan fram ett intervall.

::: tip Komma ikapp
Om du inte har öppnat Manager på tre månader ligger en månadsmall tre perioder efter. Varje `Batch Create` skapar en period, så upprepa tills ingenting väntar längre.
:::

## Ändra eller avsluta

Gå till `Settings` → `Recurring Transactions`, öppna mallen och redigera den. Ändringarna gäller dokument som skapas från och med då. Om du vill avsluta den anger du ett slutdatum eller raderar mallen. Dokument som redan har skapats påverkas inte.

Om du vill hoppa över en period, till exempel när en kund pausar ett abonnemang en månad, redigerar du mallen och flyttar fram nästa utskick till det datum då du nästa gång vill ha ett dokument.

Om du bara vill ändra ett enda dokument skapar du det först och redigerar sedan dokumentet.

## Sådant som varierar lite

Om beloppet ändras varje gång, som på en elräkning, sparar en återkommande transaktion ändå arbete: skapa den från listan över väntande transaktioner och ändra sedan beloppet på dokumentet.

## Idéer

| Återkommande | För |
|---|---|
| Försäljningsfaktura | Hyra som debiteras hyresgäster, fasta arvoden, abonnemang, serviceavtal |
| Inköpsfaktura | Hyra, leasing, försäkringspremier i delbetalningar, programvaruabonnemang |
| Betalning | Amorteringar på lån, stående överföringar |
| Lönespecifikation | Medarbetare med fast månadslön |
| Journalpost | Att lösa upp en förutbetald kostnad månad för månad, en månatlig periodisering |
| Inbördes kontoöverföring | En regelbunden överföring till ett sparkonto eller ett konto för skattereserv |
