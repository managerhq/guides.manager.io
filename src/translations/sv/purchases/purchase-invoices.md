---
title: "Inköpsfakturor"
description: "Registrera de räkningar leverantörerna skickar, så att kostnaden hamnar på rätt datum och du vet vad du är skyldig."
sourceHash: "508da6b0f6c5"
---
En inköpsfaktura är en räkning från en leverantör som du betalar senare. Det är inte du som skapar den, utan leverantören. Du registrerar den i Manager så att din bokföring visar kostnaden och skulden.

::: note Betalt på plats? Du behöver ingen inköpsfaktura
Om du betalar när du köper finns det ingen skuld att bokföra. Registrera i stället en betalning och välj kostnadskontot eller artikeln på dess rad: se [Välja konto](/banking/receipts-and-payments/#choosing-the-account). Undantaget är ett inköp med källskatt, som måste vara en faktura även om det betalas direkt.
:::

Aktivera `Suppliers` och `Purchase Invoices` med `Customize`.

## Registrera en inköpsfaktura

Öppna `Purchase Invoices` och klicka på `New Purchase Invoice`.

| Fält | Vad du anger |
|---|---|
| `Issue date` | Det datum som står på leverantörens faktura |
| `Due date` | `Immediate`, `Net` ett antal dagar eller `By` ett datum |
| `Reference` | Leverantörens fakturanummer |
| `Supplier` | Vem fakturan kommer från |
| `Purchase Quote`, `Purchase Order` | Valfria länkar |
| `Description` | Valfritt |

Raderna:

| Kolumn | Vad du anger |
|---|---|
| `Item` | En lagerartikel eller icke-lagerartikel, om du använder sådana. Icke-lagerartiklar fungerar också för inköp: ge en sådan artikel ett inköpskonto och ett pris under `Settings` → `Non-inventory Items`, för något du köper regelbundet, så fylls raden i när du väljer den |
| `Account` | Vad inköpet gällde: ett kostnadskonto eller en tillgång som `Fixed assets, at cost` |
| `Description` | Valfri närmare beskrivning |
| `Qty`, `Unit price` | Antal och pris per styck |
| `Discount` | Om rabattkolumnen är påslagen |
| `Tax Code` | Momsen på raden, om du får dra av den |
| `Project`, `Division` | Om du använder dem |

Alternativ under raderna:

| Alternativ | Vad det gör |
|---|---|
| `Amounts are tax inclusive` | Priserna du har skrivit in är inklusive moms |
| `Freight-in` | Lägger frakt och liknande kostnader till anskaffningsvärdet för lagerartiklarna på fakturan. Se [Lagervärdering](/inventory/costing/). Om frakten faktureras av någon annan än varuleverantören, se [Frakt som faktureras av någon annan](/inventory/costing/#freight-billed-by-someone-else) |
| `Withholding tax` | Om du måste hålla inne skatt när du betalar den här leverantören |
| `Also acts as goods receipt` | För lagerartiklar: varorna kom tillsammans med den här fakturan. Se [De kvantiteter Manager håller reda på](/inventory/quantities/) |
| `Closed invoice` | Döljer fakturan i listor där du väljer en faktura |

Klicka på `Create`.

::: warning Leverantörens nummer eller dina egna, inte båda
`Reference` kan innehålla leverantörens fakturanummer, eller så markerar du `Automatic reference` och låter Manager numrera fakturorna. Den automatiska numreringen tar det högsta nummer som redan har använts och lägger till ett, så ett enda fakturanummer från en leverantör, som 884213, gör att nästa automatiska nummer blir 884214. Välj ett sätt och håll dig till det.
:::

För en räkning som liknar en du har registrerat tidigare öppnar du den tidigare fakturan och klickar på `Clone`. Om du har lagt en inköpsorder öppnar du den och använder `Copy to` → `New Purchase Invoice`. Se [Inköpsofferter, inköpsorder och godsmottagningar](/purchases/purchase-orders/).

::: tip Bifoga originalet
När du har sparat bifogar du en inskannad kopia eller ett foto av leverantörens faktura från visningsskärmen. Då hittar du den alltid, och din redovisningskonsult kan se den utan att behöva fråga.
:::

## Vad den gör med din bokföring

En räkning på 500 för reparationer plus 10 % moms:

| Konto | Debet | Kredit |
|---|--:|--:|
| Reparationer och underhåll | 500.00 | |
| Moms ing/utg | 50.00 | |
| Leverantörsskulder (leverantören) | | 550.00 |

Momsen du har betalat minskar det du är skyldig skattemyndigheten. Därför debiteras den på `Tax payable`.

Om en rad har en lagerartikel går beloppet till `Inventory on hand` i stället för till ett kostnadskonto. Det blir en kostnad när varorna säljs.

## Vilket konto du ska välja

| Räkningen gäller | Konto |
|---|---|
| En löpande kostnad: hyra, el, telefon, reparationer | Kostnadskontot |
| Varor för återförsäljning som du lagerför | Välj lagerartikeln på raden |
| Utrustning, fordon, möbler | `Fixed assets, at cost`, därefter tillgången. Skapa först tillgången på fliken `Fixed Assets` |
| Något du ska vidarefakturera till en kund | `Billable expenses`, därefter kunden. Se [Fakturerbar tid och faktureringsbara kostnader](/sales/billable-time/) |
| En kostnad som avser kommande månader, till exempel en årsförsäkring | Ett tillgångskonto, ”Förutbetalda kostnader”, som löses upp månad för månad med en [journalpost](/accountants/journal-entries/) |

## Status

Samma som för försäljningsfakturor, sett från ditt håll:

| Status | Betydelse |
|---|---|
| `Coming due` | Obetald, ännu inte förfallen |
| `Overdue` | Obetald, förfallodatumet har passerat |
| `Paid in full` | Inget kvar att betala |
| `Overpaid` | Du har betalat mer än fakturans totalbelopp |

Hur du betalar beskrivs i [Betala leverantörer](/purchases/paying-suppliers/).

### En faktura som visar Överbetald

`Overpaid` på en faktura betyder att mer har avräknats mot den än dess totalbelopp. Klicka på fakturans `Balance due` för att se alla transaktioner som har avräknats mot den. Orsaken är oftast någon av dessa:

| Orsak | Åtgärd |
|---|---|
| Betalningen registrerades med fel belopp | Redigera betalningen |
| Betalningen avräknades mot fel faktura | Redigera betalningen och välj rätt faktura |
| Du har verkligen betalat för mycket | Redigera betalningen och dela upp den på två rader: en med fakturans totalbelopp och fakturan vald, en med det överskjutande beloppet där `Invoice` får stå kvar på `Automatic`. Det överskjutande beloppet går till leverantörens övriga obetalda fakturor, med det äldsta förfallodatumet först, eller ligger kvar som tillgodohavande till nästa faktura |
| En debetnota kom efter att fakturan hade betalats | Antingen får du pengarna tillbaka och registrerar inbetalningen mot fakturan, eller så redigerar du debetnotan och tömmer fältet `Purchase Invoice` så att tillgodohavandet sparas till nästa faktura |

Tala om för leverantören vad du vill ha: pengarna tillbaka eller ett tillgodohavande hos leverantören.

## När din summa skiljer sig från leverantörens med ett öre

Manager räknar ut rabatt och moms rad för rad och avrundar varje rad. Vissa leverantörer summerar raderna först och drar sedan av rabatten eller lägger på momsen en enda gång. De två metoderna kan skilja sig åt med ett eller två ören.

::: example
Två rader på 11.55 och 24.59 med 3 % rabatt.

- Rad för rad: 11.20 + 23.85 = **35.05**
- På summan: 36.14 × 0.97 = 35.0558, avrundat till **35.06**
:::

Din faktura måste stämma med leverantörens, annars kommer leverantörens kontoutdrag och dina `Accounts payable` aldrig att stämma överens. Använd inte procentrabatt i det här fallet. Gör i stället något av följande:

- skriv de rabatterade priserna i `Unit price` och lägg det saknade öret på ett av dem, eller
- ställ om kolumnen `Discount` till `Exact amount` och ange rabatter som tillsammans blir leverantörens belopp.

Det spelar ingen roll vilken rad som får öret.

Om skillnaden beror på momsen markerar du `Amounts are tax inclusive` och anger priserna inklusive moms från leverantörens faktura.

## Räkningar som återkommer

Hyra, abonnemang och leasing kan läggas upp som återkommande inköpsfakturor under `Settings` → `Recurring Transactions`. Se [Återkommande transaktioner](/customize/recurring-transactions/).

## Registrera många räkningar snabbt

Med `Batch Create` på fliken `Purchase Invoices` kan du klistra in rader från ett kalkylblad. Se [Listor och massverktyg](/customize/lists-and-bulk-tools/).
