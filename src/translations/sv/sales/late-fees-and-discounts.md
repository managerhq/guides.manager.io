---
title: "Förseningsavgifter och rabatter för tidig betalning"
description: "Ta ut en avgift av kunder som betalar sent, och belöna dem som betalar tidigt."
sourceHash: "6f0ed76f5a3a"
---
## Förseningsavgifter

En förseningsavgift är en extra debitering på en förfallen faktura. I Manager är den ett litet eget dokument som ökar det kunden är skyldig på den fakturan.

### Komma igång

1. Slå på fliken `Late Payment Fees` med `Customize`.
2. Markera `Late payment fees` på varje faktura som ska kunna få avgifter och ange den månatliga procentsatsen. Vill du ha det på varje ny faktura ställer du in det i `Form Defaults` för fakturor.

### Ta ut avgifterna

Manager lägger inte på avgifter i tysthet. Programmet räknar ut vilka som har förfallit och frågar dig.

1. Öppna fliken `Late Payment Fees`. Om det finns avgifter att ta ut visar Manager ett meddelande med antalet väntande.
2. Öppna listan över väntande avgifter. Varje rad är en förfallen faktura med den avgift som Manager har räknat ut.
3. Markera dem du vill ta ut och klicka på `New Late Payment Fee`.

Så räknas avgiften ut:

- Den första avgiften förfaller dagen efter fakturans förfallodatum.
- Varje senare avgift förfaller en månad efter den föregående.
- Beloppet är det som då återstår att betala på fakturan multiplicerat med den månatliga procentsatsen.

::: example Avgift på avgift
En faktura på 100.00 har en avgift på 1.5 % i månaden. Dagen efter förfallodagen föreslår Manager en avgift på 1.50, och beloppet att betala blir 101.50. En månad senare är fakturan fortfarande obetald, så nästa avgift är 1.5 % av 101.50, alltså 1.52. Varje avgift räknas på det som kunden är skyldig inklusive tidigare avgifter.
:::

Detaljer som är bra att känna till:

- **En avgift per faktura åt gången.** Om en faktura ligger flera månader efter visar listan över väntande avgifter bara nästa avgift. Skapa den, så visar listan den därpå följande. Upprepa tills inget väntar. Det behövs eftersom varje avgift beror på den föregående.
- **Korta månader.** ”En månad senare” följer kalendern. En avgift daterad den 31 oktober följs av den 30 november och sedan den 30 december.
- **Klockan går från den senaste avgiften på fakturan**, även en som du har lagt in för hand. En manuell avgift daterad i dag skjuter nästa automatiska avgift till en månad från i dag.
- **En betald faktura får inga fler avgifter.** Avgifterna upphör när beloppet att betala når noll.
- En faktura som är markerad som `Closed invoice` ger inte längre upphov till avgifter.

::: tip Göra upp om ett lägre belopp
Om ni kommer överens om en lägre avgift för att få en gammal faktura betald raderar du de avgifter som redan har tagits ut på fliken `Late Payment Fees`, lägger in det överenskomna beloppet som en avgift för hand och avmarkerar `Late payment fees` på fakturan så att inga fler föreslås.
:::

Du kan också lägga in en avgift för hand: `New Late Payment Fee`, sedan `Date`, `Customer`, `Sales Invoice` och `Amount`.

### Vad den gör

| Konto | Debet | Kredit |
|---|--:|--:|
| Kundfordringar (kunden, på den fakturan) | 15.00 | |
| Förseningsavgifter (intäkt) | | 15.00 |

Fakturans belopp att betala ökar med avgiften. Intäktskontot `Late payment fees` läggs till i din kontoplan av Manager. Du kan byta namn på det eller flytta det till en annan grupp under `Settings` → `Chart of Accounts`.

## Rabatter för tidig betalning

En rabatt för tidig betalning, även kallad kassarabatt, är ett erbjudande: betala inom ett visst antal dagar och betala mindre.

### Erbjuda rabatten

Markera `Early payment discount` på fakturan. Ange rabatten som en procentsats eller ett belopp, och antalet dagar i `If paid within`.

Erbjudandet skrivs ut på fakturan. Ingenting ändras i din bokföring än, eftersom du inte vet om kunden kommer att utnyttja det.

Dagarna räknas från fakturans fakturadatum. En procentsats räknas på fakturans totalbelopp, inklusive moms.

Det här är inte samma sak som kolumnen `Discount` på raderna. En radrabatt sänker priset för alla, direkt. En rabatt för tidig betalning är villkorad och gäller hela fakturan.

### När kunden utnyttjar rabatten

Kunden betalar det lägre beloppet i tid. Registrera inbetalningen på det du faktiskt fick.

Fakturan har nu ett litet belopp kvar att betala: rabatten. Manager märker att fakturan betalades inom rabattperioden och tar upp den som en väntande rabatt på fliken `Credit Notes`. Öppna listan över väntande rabatter, markera fakturan och klicka på `New Credit Note`. Kreditnotan nollar det återstående beloppet och minskar dina intäkter med rabatten.

För att få rabatten måste kunden ha betalat allt utom rabatten senast på sista dagen. En mindre delbetalning ger ingen rabatt.

::: example
En faktura på 300.00 plus 10 % moms blir totalt 330.00 och erbjuder 5 % vid betalning inom 10 dagar. Rabatten är 16.50.

Kunden betalar 313.50 dag 8. Du registrerar en inbetalning på 313.50 mot fakturan, vilket lämnar 16.50 kvar att betala. Manager tar upp fakturan som en väntande rabatt. `New Credit Note` skapar detta:

| Konto | Debet | Kredit |
|---|--:|--:|
| Försäljning | 15.00 | |
| Moms ing/utg | 1.50 | |
| Kundfordringar (kunden, på den fakturan) | | 16.50 |

Fakturan har nu statusen `Paid in full`.
:::

Kreditnotan får det datum då du skapar den. Den använder samma konton och momskoder som fakturaraderna och fördelar rabatten proportionellt mellan dem, så att både intäkter och moms minskar.

::: warning Moms på rabatten
På de flesta håll minskar en rabatt för tidig betalning det beskattningsbara priset, och det är vad kreditnotan gör. På vissa håll ska moms fortfarande betalas på hela priset. Om det gäller dig redigerar du kreditnotan och tar bort momskoden från raderna, så att hela rabatten minskar intäkterna. Fråga din redovisningskonsult vilken regel som gäller.
:::

### När kunden betalar sent

Kunden är skyldig hela beloppet. Om kunden ändå betalade det lägre beloppet förblir fakturan delvis obetald. Kräv in mellanskillnaden eller utfärda en kreditnota på den för hand.
