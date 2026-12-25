---
title: "Så fungerar flera valutor"
description: "Tankarna bakom utländska valutor i Manager, med en faktura i euro som du kan experimentera med."
sourceHash: "e65e509fb28f"
---
Om du bara har med en enda valuta att göra kan du hoppa över det här avsnittet. Om du har ett bankkonto i en annan valuta, eller kunder eller leverantörer som fakturerar och betalar i en annan valuta, läser du vidare.

## Tre grundtankar

### 1. En basvaluta

Din bokföring förs i en valuta, din **basvaluta**. Alla rapporter är i den. Varje belopp i en annan valuta räknas om till basvalutan i bokföringen.

### 2. Saldon som lever i en utländsk valuta

Vissa saker har ett saldo som egentligen är i en annan valuta: ett eurokonto på banken innehåller euro, och en kund som du fakturerar i euro är skyldig dig euro. Manager håller reda på **beloppet i utländsk valuta** och dess **värde i basvalutan** sida vid sida.

Följande kan vara i en utländsk valuta:

- bank- och kontantkonton
- kunder
- leverantörer
- medarbetare
- specialkonton

Allt annat är alltid i basvalutan: dina intäkts- och kostnadskonton, lager, anläggningstillgångar, kapitalkonton och övriga balanskonton.

### 3. Valutakurserna ändras, så värdena ändras

En euro som någon är skyldig dig är värd olika många dollar varje dag. Därför gäller:

- När en transaktion sker räknas den om till **den dagens kurs**, och dess värde i basvalutan ligger sedan fast.
- När du tittar på en rapport visas varje utländskt saldo som fortfarande är öppet till **den senaste kursen på eller före rapportdatumet**.
- Skillnaden är en **valutakursvinst eller valutakursförlust**.

Manager gör den omvärderingen av sig självt, varje gång en rapport öppnas. Du bokför den aldrig.

## Prova själv

Din bokföring är i amerikanska dollar. Du fakturerar en kund 1,000 euro. Exemplet börjar med två valutakurser: den dag du fakturerar och den dag du får betalt. Ändra dem.

Använd sedan knappen ”+ Lägg till” högst upp i exemplet för att lägga till en månadsrapport däremellan, och därefter en faktura som förblir obetald.

<div data-widget="currency"></div>

Saker att prova:

- Sätt kurserna lika. Ingen vinst eller förlust.
- Höj kursen på betalningsdagen. Eurona blir till fler dollar än du bokförde som försäljning: en vinst.
- Med månadsrapporten tillagd höjer du kursen i slutet av januari. Fordran är värd fler dollar: en vinst uppstår i januari, trots att ingenting har betalats. Det är en **orealiserad** vinst.
- Ändra kursen på betalningsdagen igen. När kunden väl betalar bestäms vinsten av vad som faktiskt kom in. Det är en **realiserad** vinst.
- Med den obetalda fakturan tillagd kryssar du ur `The customer pays in February`. Fordran förblir öppen och fortsätter att omvärderas.

## Samma exempel i siffror

| Datum | Händelse | Kurs (1 EUR =) | I bokföringen |
|---|---|--:|---|
| 10 jan | Faktura på 1,000 EUR | 1.10 USD | Kundfordran och försäljning på 1,100 USD |
| 31 jan | Månadsslut | 1.12 USD | Kundfordran visas till 1,120 USD. Vinst i januari: 20 |
| 15 feb | Kunden betalar; din bank växlar till 1,150 USD | 1.15 USD | Banken ökar med 1,150 USD. Kundfordran är reglerad. Vinst i februari: 30 |

Total vinst: 50, det vill säga 1,150 mottaget minus 1,100 bokfört som försäljning.

## Vem bestämmer valutan på ett dokument

På de flesta dokument väljer du ingen valuta. Den följer av vem eller vad dokumentet gäller.

| Dokument | Dess valuta är valutan för |
|---|---|
| Offert, kundorder, försäljningsfaktura; kreditnota | Kunden |
| Inköpsoffert, inköpsorder, inköpsfaktura; debetnota | Leverantören |
| Inbetalning, betalning | Bank- eller kontantkontot |
| Lönespecifikation | Medarbetaren |
| Journalpost, kostnadsutlägg | Du väljer den i formuläret |

För att fakturera någon i euro gör du alltså kunden till en eurokund.

## Vart vinster och förluster tar vägen

Till ett enda konto i resultaträkningen: `Foreign exchange gains (losses)`. Manager lägger upp det när du skapar din första utländska valuta.

## Vad du behöver göra

1. Ange din basvaluta och lägg upp de utländska valutorna. Se [Ställ in valutor](/currencies/setup/).
2. Ange valutakurser regelbundet: åtminstone vid varje månadsslut och årsslut.
3. Märk bankkonton, kunder och leverantörer med deras valuta.
4. För in transaktioner som vanligt. Se [Transaktioner i utländsk valuta](/currencies/transactions/).

Hur du förstår siffrorna för vinst och förlust tas upp i [Valutakursvinster och valutakursförluster](/currencies/gains-and-losses/).
