---
title: "Inköpsofferter, inköpsorder och godsmottagningar"
navTitle: "Order och godsmottagningar"
description: "Fråga leverantörer om priser, lägg beställningar och registrera att varorna har kommit, skilt från fakturan."
sourceHash: "5aa6aea78fda"
---
De här tre dokumenten omger inköpsfakturan. Inget av dem påverkar din bokföring.

| Dokument | Säger | Påverkar bokföringen | Påverkar lagerkvantiteter |
|---|---|---|---|
| Inköpsoffert | ”Vad skulle det här kosta?” eller ”Det här erbjöd leverantören” | Nej | Nej |
| Inköpsorder | ”Vi beställer det här” | Nej | `Qty on order` |
| Inköpsfaktura | ”Vi är skyldiga leverantören” | Ja | Ja |
| Godsmottagning | ”Varorna har kommit” | Nej | Ja |

Använd bara det du behöver. Ett företag som köper över disk behöver inget av dem.

## Kedjan

Varje dokument kan kopieras till nästa med `Copy to`:

1. Inköpsoffert → `New Purchase Order`
2. Inköpsorder → `New Goods Receipt` när varorna kommer
3. Inköpsorder → `New Purchase Invoice` när fakturan kommer

Det nya dokumentet länkas till det dokument det kom från.

`Copy to` går också från försäljning till inköp. Om du köper in varor först när en kund har beställt dem öppnar du offerten, kundordern eller försäljningsfakturan och använder `Copy to` → `New Purchase Order`. Raderna följer med och du väljer leverantör. När raderna kommer från flera leverantörer kopierar du en gång för varje leverantör och tar bort de rader som inte hör dit.

## Inköpsofferter

Aktivera `Purchase Quotes`. Använd dem för att registrera erbjudanden från leverantörer eller för att skicka en förfrågan.

Markera `Request for quotation` för att få ett dokument som listar vad du vill ha, utan priser, att skicka till leverantörer.

När leverantören svarar kan du antingen redigera förfrågan, ta bort markeringen i `Request for quotation` och fylla i leverantörens priser, eller låta förfrågan vara som den är och registrera erbjudandet som en andra inköpsoffert. Med det andra sättet finns båda kvar.

| Status | När |
|---|---|
| `Active` | Öppen |
| `Accepted` | En inköpsorder eller inköpsfaktura har skapats från den |
| `Cancelled` | Du har markerat `Cancelled` |

## Inköpsorder

Aktivera `Purchase Orders`. Klicka på `New Purchase Order`, ange leverantören och raderna och skicka ordern till leverantören med `Email`, `PDF` eller `Print`.

| Kolumn | Betydelse |
|---|---|
| `Order Amount` | Orderns värde |
| `Invoice Amount` | Summan av de inköpsfakturor som är länkade till ordern |
| `Invoice Status` | `Uninvoiced`, `Partially Invoiced` eller `Invoiced` |
| `Qty on order` | För lagerartiklar: det som ännu varken har fakturerats eller tagits emot |
| `Status` | `Pending`, `Completed` eller `Cancelled` |

En inköpsorder för lagerartiklar ökar `Qty on order` för de varorna. Då ser du att varor är på väg innan du av misstag beställer en gång till.

`Status` talar om ifall ordern fortfarande behöver din uppmärksamhet:

- `Pending` så länge någon lagerartikel på ordern varken har fakturerats eller tagits emot.
- `Completed` när varje lagerartikel på ordern antingen har fakturerats eller tagits emot, beroende på vilket som sker först.
- `Cancelled` om du har markerat `Cancelled`.

Det räcker med det ena, eftersom Manager därefter följer varorna för leverantören, inte för ordern. Varor som har fakturerats men ännu inte tagits emot visas i `Qty to receive`. Varor som har tagits emot men ännu inte fakturerats visas i `Qty awaiting invoice`. Båda är kolumner på flikarna `Suppliers` och `Inventory Items`. En order med statusen `Completed` kan alltså fortfarande ha varor eller en faktura som ska komma, och det är där du ska leta efter det. Skälen till detta finns i [Varför det fungerar så här](/inventory/quantities/#why-it-works-this-way).

En order utan lagerartiklar får statusen `Completed` när de länkade fakturorna tillsammans uppgår till `Order Amount`. Om en order har både lagerartiklar och andra rader följer `Status` bara lagerartiklarna, så kontrollera `Invoice Status` också.

Rader på en inköpsorder kan ha ett `Project`. Fliken [Projekt](/accountants/divisions-and-projects/) visar ofakturerade inköpsorder som åtaganden.

Markera `Cancelled` på en order som inte kommer att levereras.

## Godsmottagningar

En godsmottagning registrerar att varorna rent fysiskt har kommit. Den innehåller kvantiteter men inga priser.

### Behöver jag godsmottagningar?

| Din situation | Använda godsmottagningar? |
|---|---|
| Du har inget lager | Nej |
| Varor och faktura kommer samtidigt, eller nästan | Nej. Markera `Also acts as goods receipt` på inköpsfakturorna |
| Varorna kommer före eller efter fakturan, och du behöver veta vad som inte har kommit | Ja |
| Du har flera lagerplatser och behöver registrera var varorna hamnade | Ja |

::: warning Om du köper lagerartiklar: välj ett av de två sätten
En inköpsfaktura för lagerartiklar gör varorna till dina i Manager men ställer dem inte på hyllan. De väntar i `Qty to receive` tills en godsmottagning registreras, eller tills `Also acts as goods receipt` är markerat på fakturan.

Om du inte vill använda godsmottagningar markerar du `Also acts as goods receipt` i `Form Defaults` för inköpsfakturor.
:::

### Skapa en godsmottagning

Aktivera `Goods Receipts`. Kopiera från inköpsordern eller fakturan, eller klicka på `New Goods Receipt`.

| Fält | Vad du anger |
|---|---|
| `Date` | När varorna kom |
| `Reference` | Ditt eget nummer eller numret på leverantörens följesedel |
| `From` | Leverantören |
| `To` | Den lagerplats varorna lades på |
| Länkar till order och faktura | Inköpsordern och inköpsfakturan |
| Rader | `Item`, `Qty` |

Den ökar `Qty on hand`. Om leverantören redan har fakturerat varorna minskar den `Qty to receive`. Om inte ökar den `Qty awaiting invoice`, som minskar igen när du registrerar inköpsfakturan. Se [De kvantiteter Manager håller reda på](/inventory/quantities/).

## Delleveranser

Leverantören skickar 80 av 100 beställda.

1. Godsmottagning på 80. `Qty on hand` ökar med 80, och `Qty awaiting invoice` visar 80 tills fakturan registreras.
2. Om leverantören fakturerar alla 100 visar `Qty to receive` 20 tills resten kommer.
3. Om leverantören bara fakturerar 80 visar ordern `Partially Invoiced` och `Qty on order` visar 20.
