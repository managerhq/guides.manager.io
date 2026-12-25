---
title: "Överföringar mellan konton"
description: "Flytta pengar mellan dina egna bank- och kontantkonton utan att det ser ut som en intäkt eller en kostnad."
sourceHash: "5e8de1d3eefe"
---
Att flytta pengar från ett av dina konton till ett annat gör inte företaget rikare eller fattigare. Det får inte synas som en intäkt på det ena kontot och en kostnad på det andra. Manager har ett eget dokument för detta: överföringen mellan konton.

Typiska överföringar:

- Sätta in kontanterna från kassan på banken
- Fylla på handkassan
- Flytta pengar till ett sparkonto
- Betala av ett kreditkort
- Flytta medel mellan ett konto i utländsk valuta och ditt huvudkonto

## Registrera en överföring

Slå på `Inter Account Transfers` med `Customize`. Öppna fliken och klicka på `New Inter Account Transfer`.

| Fält | Vad du anger |
|---|---|
| `Date` | Den dag då pengarna flyttades |
| `Reference` | Valfritt |
| `Description` | Valfritt |
| `Paid from` | Det konto som pengarna lämnade |
| `Amount` | Hur mycket |
| `Received in` | Det konto som pengarna gick till |

Om något av kontona kan ha väntande transaktioner har varje sida sitt eget fält `Cleared`, eftersom pengarna kan lämna den ena banken på måndagen och nå den andra på onsdagen.

Klicka på `Create`. Det ena kontot minskar och det andra ökar med samma belopp.

En överföring syns inte på flikarna `Receipts` eller `Payments`. Du ser den på fliken `Inter Account Transfers` och bland transaktionerna på vart och ett av de två kontona.

Att registrera en överföring flyttar inga pengar. Du måste fortfarande göra överföringen hos banken, eller bära dit kontanterna.

## Överföringar mellan valutor

Om de två kontona har olika valutor visas ett andra `Amount` bredvid `Received in`. Ange vad som lämnade det första kontot och vad som kom in på det andra. Den valutakurs som banken gav dig följer av de två beloppen.

Om båda kontona är i utländska valutor, och dessa är olika, visas också fältet `Exchange rate` så att Manager kan värdera överföringen i din basvaluta. Se [Transaktioner i utländsk valuta](/currencies/transactions/).

## Överföringar och importerade kontoutdrag

När du importerar kontoutdrag för båda kontona dyker en överföring upp två gånger: som en betalning i det ena kontots utdrag och som en inbetalning (Manager kallar den ”Kvitto”) i det andras. Om du kategoriserade den ena som en kostnad och den andra som en intäkt skulle båda bli fel.

Kategorisera båda på kontot `Inter Account Transfers` och välj det andra bankkontot på var och en:

| Importerad rad | Konto | Välj sedan |
|---|---|---|
| Betalning på 2,000 från huvudkontot | `Inter Account Transfers` | Sparkonto |
| Inbetalning på 2,000 till sparkontot | `Inter Account Transfers` | Huvudkonto |

De två tar ut varandra. `Inter Account Transfers` är ett avräkningskonto: pengar passerar igenom det, och det ska sluta på noll.

Om du bara importerar kontoutdrag för det ena av de två kontona registrerar du i stället överföringen för hand som en överföring mellan konton och hoppar över den importerade raden. Annars får det andra kontot aldrig sin sida.

::: warning Ett saldo på Inbördes kontoöverföringar
Om `Inter Account Transfers` visar ett saldo på fliken `Summary` saknas den ena sidan av en överföring: en betalning har kategoriserats dit men inte den motsvarande inbetalningen, eller så skiljer sig beloppen åt. Klicka på saldot för att se transaktionerna och hitta den som saknar motpost.
:::

En [bankregel](/banking/bank-rules/) kan göra detta åt dig. Till exempel: beskrivningen innehåller `TRANSFER TO SAVINGS`, konto `Inter Account Transfers`.
