---
title: "De kvantiteter Manager håller reda på"
navTitle: "Kvantitetstyper"
description: "Antal på lager, antal ägda, att leverera, att fakturera, att ta emot, reserverat och alla de andra. Vad var och en betyder, vad som ändrar den och en simulator där du kan prova."
sourceHash: "41f0388ef16c"
---
De flesta lagersystem har en enda siffra per artikel: hur många det finns. Manager har flera, eftersom frågan ”hur många har vi?” har mer än ett ärligt svar.

Anta att du i går fakturerade en kund för 10 stolar och att stolarna fortfarande står i ditt lager och väntar på budet. Hur många stolar har du? Tio står där. Ingen av dem är din. Manager visar båda sakerna.

## Två frågor

**Vem äger det?** Ägandet ändras med **fakturor**. En inköpsfaktura gör varorna till dina. En försäljningsfaktura gör dem till kundens. Det är ägandet som bokföringen bryr sig om: lagervärdet i balansräkningen är värdet av det du äger.

**Var finns det?** Platsen ändras med **godsmottagningar och följesedlar**. En godsmottagning lägger varorna på din hylla. En följesedel tar dem därifrån. De här dokumenten innehåller inga belopp och påverkar aldrig bokföringen.

Glappet mellan de två frågorna ger ytterligare två siffror: varor som du äger men som inte har kommit, och varor på din hylla som inte längre är dina.

Glappet kan också gå åt andra hållet, när varorna flyttas före fakturan: varor på din hylla som inte är dina ännu, och varor som har lämnat lagret men fortfarande är dina. Det ger ytterligare två.

## Kvantitetskolumnerna

Klicka på `Edit columns` på fliken `Inventory Items` för att visa dem.

| Kolumn | Betydelse | Hur den räknas fram |
|---|---|---|
| `Qty on hand` | Finns fysiskt hos dig | Mottagna varor minus levererade varor |
| `Qty to receive` | Du har fått fakturan, men varorna har inte kommit | Inköpsfakturor minus godsmottagningar |
| `Qty awaiting invoice` | Varorna har kommit, men leverantören har inte fakturerat dig | Godsmottagningar minus inköpsfakturor |
| `Qty to deliver` | Du har fakturerat men inte lämnat över varorna | Försäljningsfakturor minus följesedlar |
| `Qty to invoice` | Du har lämnat över varorna men inte fakturerat | Följesedlar minus försäljningsfakturor |
| `Qty owned` | Det som tillhör dig | `Qty on hand` + `Qty to receive` − `Qty awaiting invoice` − `Qty to deliver` + `Qty to invoice` |
| `Qty reserved` | Utlovat på försäljningsordrar som ännu inte har fakturerats eller levererats | Från försäljningsordrar |
| `Qty available` | Det du fortfarande kan lova en ny kund | `Qty on hand` − `Qty to deliver` − `Qty reserved` |
| `Qty on order` | På inköpsordrar som ännu inte har fakturerats eller tagits emot | Från inköpsordrar |
| `Qty to be available` | Det du kan sälja när allt som är på väg har kommit | `Qty available` + `Qty to receive` + `Qty on order` |
| `Qty desired` | Den lagernivå du vill hålla | Återbeställningspunkten som är angiven på artikeln |
| `Qty to order` | Hur många du ska köpa för att komma tillbaka till önskad nivå | `Qty desired` − `Qty to be available`, när det är mer än noll |

`Qty to deliver` och `Qty to invoice` är två sidor av ett och samma saldo, som förs för varje kund: försäljningsfakturor minus följesedlar. När en kund har fakturerats för mer än du har levererat är skillnaden `Qty to deliver`. När du har levererat mer än du har fakturerat är den `Qty to invoice`. En kund har aldrig båda för samma artikel.

`Qty to receive` och `Qty awaiting invoice` fungerar på samma sätt för varje leverantör.

Eftersom saldot förs för varje kund och varje leverantör tar det ena inte ut det andra. Om du är skyldig en kund 10 stolar och har levererat 4 stolar till en annan utan att fakturera visar artikeln `Qty to deliver` 10 och `Qty to invoice` 4.

Den du ska komma ihåg, när fakturan alltid kommer först:

**Antal ägda = Antal på lager + Mängd att ta emot − Mängd att leverera**

Den fullständiga versionen, för när varor också flyttas före fakturan:

**Antal ägda = Antal på lager + Mängd att ta emot − Mängd som väntar på faktura − Mängd att leverera + Mängd att fakturera**

## Prova själv

Registrera dokument för en artikel och se vad som händer med siffrorna.

Exemplet börjar med de fyra dokument och fyra kvantiteter som betyder mest. Klicka på en inköpsfaktura, en godsmottagning, en försäljningsfaktura och en följesedel, och prova dem sedan i en annan ordning: leverera innan du fakturerar, eller ta emot varor innan leverantören fakturerar dig. `Qty to invoice` och `Qty awaiting invoice` dyker upp i exemplet första gången du behöver dem.

När det är klart för dig använder du knappen ”+ Lägg till” högst upp i exemplet för att ta med fakturor som flyttar lager i ett steg, sedan ordrar och sedan återbeställning.

<div data-widget="inventory-qty"></div>

## Vad varje dokument ändrar

`q` är antalet på raden. Ett streck betyder ingen ändring.

| Dokument | Ägda | På lager | Att ta emot | Att leverera | Reserverat | På beställning |
|---|---|---|---|---|---|---|
| Inköpsorder | – | – | – | – | – | +q |
| Inköpsfaktura | +q | – | +q | – | – | −q om den är kopplad till ordern |
| Inköpsfaktura med `Also acts as goods receipt` | +q | +q | – | – | – | −q om den är kopplad |
| Godsmottagning | – | +q | −q | – | – | −q om den är kopplad och ännu inte fakturerad |
| Debetnota (retur till leverantör) | −q | – | −q | – | – | – |
| Debetnota med `Also acts as goods receipt` | −q | −q | – | – | – | – |
| Kundorder | – | – | – | – | +q | – |
| Försäljningsfaktura | −q | – | – | +q | −q om den är kopplad till ordern | – |
| Försäljningsfaktura med `Also acts as delivery note` | −q | −q | – | – | −q om den är kopplad | – |
| Följesedel | – | −q | – | −q | −q om den är kopplad och ännu inte fakturerad | – |
| Kreditnota (retur från kund) | +q | – | – | −q | – | – |
| Kreditnota med `Also acts as delivery note` | +q | +q | – | – | – | – |
| Inbetalning med artikeln på en rad (kontantförsäljning) | −q | −q | – | – | – | – |
| Betalning eller kostnadsutlägg med artikeln (kontantinköp) | +q | +q | – | – | – | – |
| Lagernedskrivning | −q | −q | – | – | – | – |
| Lageröverföring | – | −q på den ena lagerplatsen, +q på den andra | – | – | – | – |
| Produktionsorder | Färdig artikel +, material − | Samma | – | – | – | – |

Kontantförsäljning och kontantinköp flyttar varorna direkt: det finns inget ”att leverera”-stadium när kunden går ut med varorna.

### När varorna flyttas före fakturan

Tabellen ovan utgår från att fakturan kommer först. När varorna flyttas först ändras den andra kvantiteten i paret:

| Dokument | Vad som ändras |
|---|---|
| Följesedel för varor som ännu inte har fakturerats | `Qty to invoice` +q, och `Qty to deliver` ändras inte |
| Försäljningsfaktura för varor som redan har levererats | `Qty to invoice` −q, och `Qty to deliver` ändras inte |
| Godsmottagning av varor som ännu inte har fakturerats | `Qty awaiting invoice` +q, och `Qty to receive` ändras inte |
| Inköpsfaktura för varor som redan har tagits emot | `Qty awaiting invoice` −q, och `Qty to receive` ändras inte |

Ägda och på lager ändras som i tabellen ovan.

Manager matchar fakturor och förflyttningar per kund och artikel, eller per leverantör och artikel, inte dokument för dokument. Försäljningsfakturan behöver inte ange följesedeln, och ingen av dem behöver vara kopplad till en försäljningsorder.

Ett dokument kan göra lite av varje. Om en kund har fakturerats för 6 stolar som fortfarande står hos dig och du levererar 10, minskar `Qty to deliver` med 6 och `Qty to invoice` ökar med 4.

### Hur ordrar släpps

En orderrad slutar räknas som reserverad, eller som på beställning, så snart den **antingen** har fakturerats **eller** levererats, beroende på vilket som sker först. Därefter följs antalet för kunden eller leverantören, inte för ordern, eller så är det helt enkelt borta:

| Vad som hände först | Vart antalet tar vägen |
|---|---|
| Försäljningsfaktura | `Qty to deliver`, tills du levererar |
| Följesedel | `Qty to invoice`, tills du fakturerar |
| Inköpsfaktura | `Qty to receive`, tills varorna kommer |
| Godsmottagning | `Qty awaiting invoice`, tills leverantören fakturerar dig |

Det är därför det räcker med det ena för att ordern ska vara avklarad. Vilken halva som än återstår finns det en kvantitet som fortsätter att påminna dig om den.

För att det ska fungera måste fakturan eller följesedeln vara kopplad till ordern. Det är den när du skapar den med `Copy to` från ordern eller väljer ordern i dess formulär.

## Kryssrutan som avgör allt

På en försäljningsfaktura: `Also acts as delivery note`.
På en inköpsfaktura: `Also acts as goods receipt`.

| | Rutan ikryssad | Rutan inte ikryssad |
|---|---|---|
| Försäljningsfaktura | Varorna lämnar `Qty on hand` nu | Varorna ligger kvar på lager och visas i `Qty to deliver` tills du registrerar en följesedel |
| Inköpsfaktura | Varorna läggs till `Qty on hand` nu | Varorna visas i `Qty to receive` tills du registrerar en godsmottagning |

Det här är ett val på varje dokument, inte en inställning för företaget eller artikeln. Manager bryr sig inte om huruvida flikarna `Delivery Notes` och `Goods Receipts` är påslagna.

::: warning Det vanligaste lagerfelet
Om du aldrig kryssar i rutan och aldrig registrerar följesedlar eller godsmottagningar står `Qty on hand` kvar där det började, medan `Qty to deliver` och `Qty to receive` växer utan gräns. `Qty owned` är fortfarande rätt.

Bestäm hur du arbetar och ställ sedan in det i `Form Defaults`:

- **Varorna följer med fakturan:** kryssa i båda rutorna i `Form Defaults` för försäljningsfakturor och inköpsfakturor.
- **Varorna flyttas separat:** lämna rutorna tomma och använd flikarna `Delivery Notes` och `Goods Receipts`.
:::

## Genomräknat exempel

Du säljer stolar. Ingenting i lager.

| Steg | Dokument | På lager | Att ta emot | Att leverera | Ägda | Reserverat | På beställning |
|---|---|--:|--:|--:|--:|--:|--:|
| 1 | Inköpsorder på 20 | 0 | 0 | 0 | 0 | 0 | 20 |
| 2 | Inköpsfaktura på 20, kopplad till ordern | 0 | 20 | 0 | 20 | 0 | 0 |
| 3 | Godsmottagning av 20 | 20 | 0 | 0 | 20 | 0 | 0 |
| 4 | Kundorder på 8 | 20 | 0 | 0 | 20 | 8 | 0 |
| 5 | Försäljningsfaktura på 8, kopplad till ordern | 20 | 0 | 8 | 12 | 0 | 0 |
| 6 | Följesedel på 8 | 12 | 0 | 0 | 12 | 0 | 0 |

Efter steg 4 är `Qty available` 12: tjugo på hyllan, åtta utlovade. Efter steg 5 är det fortfarande 12: tjugo på hyllan, åtta som tillhör en kund.

Samma försäljning när varorna går ut först. Steg 1 till 4 är som ovan.

| Steg | Dokument | På lager | Att leverera | Att fakturera | Ägda | Reserverat |
|---|---|--:|--:|--:|--:|--:|
| 4 | Kundorder på 8 | 20 | 0 | 0 | 20 | 8 |
| 5 | Följesedel på 8, kopplad till ordern | 12 | 0 | 8 | 20 | 0 |
| 6 | Försäljningsfaktura på 8 | 12 | 0 | 0 | 12 | 0 |

Efter steg 5 har stolarna lämnat lagret, ordern reserverar inte längre något, och du äger fortfarande 20: de åtta i `Qty to invoice` är dina tills du fakturerar dem.

## Gå ned på detaljnivå

Varje kvantitet är en länk.

| Klicka på | För att se |
|---|---|
| `Qty on hand` | Antal på varje lagerplats, sedan transaktionerna |
| `Qty owned` | Alla transaktioner för artikeln, med löpande summa |
| `Qty to deliver` | Vilka kunder som väntar |
| `Qty to invoice` | Vilka kunder som har varor som du inte har fakturerat |
| `Qty to receive` | Vilka leverantörer som ännu inte har levererat |
| `Qty awaiting invoice` | Vilka leverantörer som ännu inte har fakturerat dig |
| `Qty reserved` | Försäljningsordrarna |
| `Qty on order` | Inköpsordrarna |

## Återbeställning

Kryssa i `Reorder point` på en artikel och ange `Qty desired`. Lägg till kolumnen `Qty to order` i listan. Sortera på den, så har du en inköpslista som redan tar hänsyn till lager som är på väg och lager som redan är utlovat.

## Varför det fungerar så här

Tre val i hur Manager räknar är värda att känna till skälen för.

### En order behöver bara det ena av de två

Det kan verka som om en order borde vara öppen tills den både har fakturerats och levererats. Manager släpper den efter det första av de två, av de här skälen:

- **Alla använder inte båda dokumenten.** Om du kryssar i `Also acts as delivery note`, eller inte följer leveranser alls, skulle en regel som väntade på båda lämna varje order öppen för alltid.
- **Bara ett dokument behöver vara kopplat till ordern.** Den andra halvan hittas per kund och artikel, så den räknas även om ingen har valt ordern på den.
- **Ingenting går förlorat.** Den halva som återstår glöms inte bort, den flyttas: till `Qty to deliver` eller `Qty to invoice` för en försäljning, till `Qty to receive` eller `Qty awaiting invoice` för ett inköp. De siffrorna står kvar tills det andra dokumentet registreras.

En order svarar alltså på en enda fråga: finns det något på den som ingen har gjort något åt ännu? Vad du fortfarande är skyldig en kund, eller vad en kund fortfarande är skyldig dig, är en fråga om kunden, och det är där Manager besvarar den.

### Fakturor och leveranser matchas per artikel, inte en och en

Tio stolar av samma slag är utbytbara. Om du har levererat 10 till en kund på tre turer och fakturerar dem en gång i slutet av månaden spelar det ingen roll vilken fakturarad som täcker vilken tur: 10 levererade och 10 fakturerade lämnar ingenting utestående.

Det är därför en försäljningsfaktura inte behöver ange sina följesedlar, och därför samlingsfakturering av många små leveranser fungerar utan extra steg.

### Varje kund och varje leverantör räknas för sig

Varor som du är skyldig en kund täcks inte av varor som du har levererat till någon annan. Om de två lades ihop skulle 10 stolar som du fortfarande är skyldig en kund och 10 som har levererats utan faktura till en annan visas som ingenting att göra, fast det finns två saker att göra. Detsamma gäller leverantörer.

## Negativt ”Antal på lager”

Manager låter `Qty on hand` gå under noll och visar det i rött. Det betyder att mer har lämnat lagret än vad som har kommit in, enligt det du har registrerat. Vanliga orsaker: en godsmottagning som inte har registrerats, ett inköp som har registrerats efter försäljningen eller en inköpsfaktura utan `Also acts as goods receipt`. Se [Lagerproblem](/inventory/troubleshooting/).
