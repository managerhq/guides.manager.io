---
title: "De kvantiteter Manager håller reda på"
navTitle: "Kvantitetstyper"
description: "Antal på lager, antal ägda, att leverera, att ta emot, reserverat och alla de andra. Vad var och en betyder, vad som ändrar den och en simulator där du kan prova."
sourceHash: "7a78d14c9cc2"
---
De flesta lagersystem har en enda siffra per artikel: hur många det finns. Manager har flera, eftersom frågan ”hur många har vi?” har mer än ett ärligt svar.

Anta att du i går fakturerade en kund för 10 stolar och att stolarna fortfarande står i ditt lager och väntar på budet. Hur många stolar har du? Tio står där. Ingen av dem är din. Manager visar båda sakerna.

## Två frågor

**Vem äger det?** Ägandet ändras med **fakturor**. En inköpsfaktura gör varorna till dina. En försäljningsfaktura gör dem till kundens. Det är ägandet som bokföringen bryr sig om: lagervärdet i balansräkningen är värdet av det du äger.

**Var finns det?** Platsen ändras med **godsmottagningar och följesedlar**. En godsmottagning lägger varorna på din hylla. En följesedel tar dem därifrån. De här dokumenten innehåller inga belopp och påverkar aldrig bokföringen.

Glappet mellan de två frågorna ger ytterligare två siffror: varor som du äger men som inte har kommit, och varor på din hylla som inte längre är dina.

## Kvantitetskolumnerna

Klicka på `Edit columns` på fliken `Inventory Items` för att visa dem.

| Kolumn | Betydelse | Hur den räknas fram |
|---|---|---|
| `Qty on hand` | Finns fysiskt hos dig | Mottagna varor minus levererade varor |
| `Qty to receive` | Du har fått fakturan, men varorna har inte kommit | Inköpsfakturor minus godsmottagningar |
| `Qty to deliver` | Du har fakturerat men inte lämnat över varorna | Försäljningsfakturor minus följesedlar |
| `Qty owned` | Det som tillhör dig | `Qty on hand` + `Qty to receive` − `Qty to deliver` |
| `Qty reserved` | Utlovat på försäljningsordrar som ännu inte har fakturerats eller levererats | Från försäljningsordrar |
| `Qty available` | Det du fortfarande kan lova en ny kund | `Qty on hand` − `Qty to deliver` − `Qty reserved` |
| `Qty on order` | På inköpsordrar som ännu inte har fakturerats eller tagits emot | Från inköpsordrar |
| `Qty to be available` | Det du kan sälja när allt som är på väg har kommit | `Qty available` + `Qty to receive` + `Qty on order` |
| `Qty desired` | Den lagernivå du vill hålla | Återbeställningspunkten som är angiven på artikeln |
| `Qty to order` | Hur många du ska köpa för att komma tillbaka till önskad nivå | `Qty desired` − `Qty to be available`, när det är mer än noll |

Den du ska komma ihåg:

**Antal ägda = Antal på lager + Mängd att ta emot − Mängd att leverera**

## Prova själv

Registrera dokument för en artikel och se vad som händer med siffrorna.

Exemplet börjar med de fyra dokument och fyra kvantiteter som betyder mest. Klicka på en inköpsfaktura, en godsmottagning, en försäljningsfaktura och en följesedel, och prova dem sedan i en annan ordning: leverera innan du fakturerar, eller fakturera innan varorna kommer.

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

### Hur ordrar släpps

En orderrad slutar räknas som reserverad, eller som på beställning, så snart den **antingen** har fakturerats **eller** levererats, beroende på vilket som sker först. Därefter följs antalet i `Qty to deliver` eller `Qty to receive`, eller så är det helt enkelt borta.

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

## Gå ned på detaljnivå

Varje kvantitet är en länk.

| Klicka på | För att se |
|---|---|
| `Qty on hand` | Antal på varje lagerplats, sedan transaktionerna |
| `Qty owned` | Alla transaktioner för artikeln, med löpande summa |
| `Qty to deliver` | Vilka kunder som väntar |
| `Qty to receive` | Vilka leverantörer som ännu inte har levererat |
| `Qty reserved` | Försäljningsordrarna |
| `Qty on order` | Inköpsordrarna |

## Återbeställning

Kryssa i `Reorder point` på en artikel och ange `Qty desired`. Lägg till kolumnen `Qty to order` i listan. Sortera på den, så har du en inköpslista som redan tar hänsyn till lager som är på väg och lager som redan är utlovat.

## Negativt ”Antal på lager”

Manager låter `Qty on hand` gå under noll och visar det i rött. Det betyder att mer har lämnat lagret än vad som har kommit in, enligt det du har registrerat. Vanliga orsaker: en godsmottagning som inte har registrerats, ett inköp som har registrerats efter försäljningen eller en inköpsfaktura utan `Also acts as goods receipt`. Se [Lagerproblem](/inventory/troubleshooting/).
