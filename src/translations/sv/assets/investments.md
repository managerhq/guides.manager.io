---
title: "Investeringar"
description: "Registrera aktier och andra värdepapper som företaget äger, och visa dem till marknadsvärde."
sourceHash: "7a347889c95d"
---
Fliken `Investments` är till för värdepapper som företaget äger: aktier, fondandelar, obligationer. Manager håller reda på antalet av varje och visar dem i balansräkningen till marknadsvärde.

Den är inte till för fasträntekonton eller sparkonton, som är [bankkonton](/banking/bank-accounts/), eller för företagets egen utrustning, som är en [anläggningstillgång](/assets/fixed-assets/).

## Kom igång

1. Aktivera `Investments` med `Customize`.
2. Klicka på `New Investment`. Ange ett `Name` och om du vill en `Code`, till exempel börskoden.

Två konton tillkommer: `Investments` (tillgång) och `Investment gains (losses)` (intäkt).

## Köpa

Registrera en betalning.

1. Slå på kvantitetskolumnen: markera `Column` → `Qty`.
2. Välj kontot `Investments` på raden och därefter investeringen.
3. Ange köpt `Qty` och priset.

## Sälja

Registrera en inbetalning (Manager kallar den ”Kvitto”) på samma sätt: kontot `Investments`, investeringen, såld `Qty` och priset. Ange kvantiteten som ett positivt tal. En betalning lägger till andelar i ditt innehav och en inbetalning tar bort dem.

## Courtage och andra avgifter

En avgift vid en försäljning minskar det belopp du får. Lägg till den på inbetalningen som en andra rad, mot ett kostnadskonto som ”Courtage”, med ett **negativt** belopp.

::: example
Du säljer 10 aktier för 75.00 styck och mäklaren behåller 15.00. Inbetalningen har en rad med 10 aktier à 75.00 mot `Investments` och en rad med −15.00 mot ”Courtage”. Summan, 735.00, är det som kommer in på ditt bankkonto.
:::

En avgift vid ett köp är en andra, positiv rad på betalningen. Om den ska gå till ett kostnadskonto eller läggas till investeringens anskaffningsvärde, genom att bokföras mot `Investments` → investeringen, beror på dina skatte- och redovisningsregler. Fråga din redovisningskonsult.

## Marknadspriser

Gå till `Settings` → `Investment Market Prices` och klicka på `New Investment Market Price`. Ange `Date`, `Investment` och priset per andel. Om priset anges i en utländsk valuta väljer du valutan.

Lägg till ett pris varje gång du vill uppdatera värderingen: till exempel vid varje månadsslut eller årsslut.

## Hur investeringar värderas

Balansräkningen visar varje investering till **kvantitet × det senaste marknadspriset** på rapportdatumet eller tidigare.

Skillnaden mellan det värdet och det du betalade går till `Investment gains (losses)` i resultaträkningen. Precis som med utländska valutor räknar Manager ut detta varje gång en rapport tas fram. Du bokför aldrig någon omvärdering.

Fliken `Investments` visar `Qty`, `Market price` och `Market value` för varje investering.

::: example
Du köper 100 aktier för 20.00 styck: anskaffningsvärde 2,000. Vid årets slut är marknadspriset 23.00.

- Balansräkning: `Investments` 2,300.
- Resultaträkning: `Investment gains (losses)` 300.

Nästa år säljer du alla 100 för 22.00 styck och får 2,200. Det året visar en förlust på 100. Över de två åren är vinsten 200, och det är vad du faktiskt har tjänat.
:::

`Reports` → `Realized investment gains (losses)` visar den del av vinsterna som kommer från faktiska försäljningar.

Tills det finns ett marknadspris för en investering som är daterat på rapportdatumet eller tidigare tas den upp till det du betalade för den.

## Utdelningar och ränta

Registrera en inbetalning mot ett intäktskonto som ”Utdelningsintäkter”. Den ändrar inte investeringens kvantitet eller värde.
