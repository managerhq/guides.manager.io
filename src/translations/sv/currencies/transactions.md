---
title: "Transaktioner i utländsk valuta"
description: "Fakturor, inbetalningar, betalningar och överföringar där en utländsk valuta ingår, bland annat hur du betalar en utländsk faktura från ett bankkonto i basvalutan."
sourceHash: "0b6732fe6993"
---
Att föra in en transaktion i utländsk valuta går till som med vilken annan transaktion som helst, med ett eller två extra fält. Vilka fält som visas beror på valutorna hos det som ingår.

## Samma valuta på båda sidor

En eurokund betalar in på ditt eurokonto. En euroleverantör får betalt från det.

Dokumentet är i euro. Fältet `Exchange rate` visas högst upp.

- Lämna det tomt, så fyller Manager i den senaste kursen på eller före dokumentdatumet från din tabell `Exchange Rates`.
- Eller skriv in den faktiska kursen.

Kursen sparas på dokumentet och följer med det. Om du ändrar tabellen senare påverkas inte sparade dokument.

Detsamma gäller fakturor: en försäljningsfaktura till en eurokund är i euro och har fältet `Exchange rate`.

## Olika valutor: fältet för valutabelopp

Ofta är de två sidorna i olika valutor. En eurokund betalar, och pengarna landar på ditt dollarkonto som dollar.

När kontot på en rad tillhör någon vars valuta skiljer sig från dokumentets valuta visas ett extra fält på den raden, märkt med den andra valutans kod. Vi kallar det **valutabeloppet**.

Du anger då båda beloppen, och det är precis de uppgifter som står på ditt kontoutdrag och på fakturan:

| Fält | Ange |
|---|---|
| Radens belopp | Vad som rörde sig på bankkontot, i bankkontots valuta |
| Valutabeloppet | Vad det reglerar, i kundens eller leverantörens valuta |

Valutakursen följer av de två beloppen. Du behöver aldrig räkna ut den.

Fältet visas på rader mot `Accounts receivable`, `Accounts payable`, `Employee clearing account`, specialkonton och bankkonton.

### Exempel: en eurofaktura som betalas in på ett dollarkonto

Du har fakturerat en eurokund 1,000 EUR. Din bank krediterar ditt konto med 1,150 USD.

På inbetalningen:

- `Received in`: bankkontot i USD.
- Rad: `Accounts receivable` → kunden → fakturan.
- Belopp: 1,150.00.
- Valutabelopp (EUR): 1,000.00.

Fakturan är betald i sin helhet, i euro. Ditt bankkonto har ökat med 1,150 dollar.

### Exempel: betala en euroleverantör från ett dollarkonto

Leverantörens faktura är på 2,000 EUR. Din bank debiterar ditt konto med 2,240 USD.

På betalningen:

- `Paid from`: bankkontot i USD.
- Rad: `Accounts payable` → leverantören → fakturan.
- Belopp: 2,240.00.
- Valutabelopp (EUR): 2,000.00.

### Exempel: en kund i basvalutan betalar in på ett utländskt konto

En dollarkund betalar 500 USD av sin faktura till ditt eurokonto, som krediteras med 455 EUR.

- `Received in`: bankkontot i EUR. Belopp: 455.00.
- Valutabelopp (USD): 500.00.

### Om du lämnar valutabeloppet tomt

Manager räknar om med hjälp av tabellen `Exchange Rates` per dokumentdatumet. Resultatet stämmer sällan exakt med fakturan, och då blir ett litet saldo kvar på den. Ange valutabeloppet så snart du känner till det.

## Överföringar mellan dina egna konton

På en [överföring mellan konton](/banking/transfers/) där kontona har olika valutor visas ett andra `Amount` bredvid `Received in`. Ange vad som lämnade det ena kontot och vad som kom in på det andra.

| Konton | Du anger |
|---|---|
| Basvaluta ↔ utländsk valuta | Båda beloppen. Kursen följer av dem |
| Utländsk valuta ↔ en annan utländsk valuta | Båda beloppen, plus `Exchange rate` för valutan på det konto som pengarna betalas från, så att överföringen kan värderas i basvalutan |

## Bankavgifter och bankens marginal

Din banks kurs är oftast sämre än marknadskursen, och banken kan ta ut en avgift. Registrera det som faktiskt hände: det belopp som verkligen kom in på eller lämnade ditt konto. Bankens marginal hamnar i `Foreign exchange gains (losses)` utan något extra arbete. En separat avgift som visas på kontoutdraget är en separat betalning, eller en andra rad på samma betalning, mot ett konto för bankavgifter.

## Journalposter och kostnadsutlägg

De här två har ett eget fält `Currency`. Välj en utländsk valuta, så är alla belopp på dokumentet i den och räknas om till dokumentets `Exchange rate`.

## Lager och anläggningstillgångar som köps i utländsk valuta

Lager och anläggningstillgångar redovisas alltid i basvalutan. En utländsk inköpsfaktura räknas om till sin egen valutakurs, och det värdet i basvalutan blir artikelns anskaffningsvärde. Det omvärderas inte senare. Se till att valutakursen på en sådan faktura är rätt, eftersom den bestämmer ditt anskaffningsvärde.

## Skriva ut en utländsk faktura med en totalsumma i basvalutan

På en försäljningsfaktura till en utländsk kund kryssar du i `Total amount in base currency` för att även skriva ut totalsumman i din egen valuta. Vissa skattemyndigheter kräver det.
