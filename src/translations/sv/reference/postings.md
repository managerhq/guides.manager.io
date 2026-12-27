---
title: "Vad varje transaktion bokför"
description: "Referens: de debet- och kreditbokningar som Manager härleder från varje slags dokument, inklusive effekterna av moms, lager och utländsk valuta."
sourceHash: "68c539744401"
---
Manager sparar dokument och härleder huvudboken från dem. Den här sidan visar vad varje dokument bokför. Använd den för att förutse effekten av ett dokument, för att förklara en siffra eller när du skriver programvara som skapar dokument via [API:et](/admin/api/).

Konventioner:

- **D** står för debet och **K** för kredit.
- Bokningarna dateras på dokumentets datum om inget annat anges.
- ”Radens konto” betyder det konto som valts på raden, eller det konto som följer av artikeln på raden.
- Kontrollkonton bokförs alltid tillsammans med sitt underkonto: kunden, leverantören, medarbetaren, tillgången och så vidare.
- Belopp räknas om till basvalutan med dokumentets valutakurs.

## Dokument som inte bokför något

De här dokumenten registrerar avsikter eller fysiska förflyttningar. De påverkar aldrig ett kontosaldo.

| Dokument | Effekt |
|---|---|
| Offert, inköpsoffert | Ingen |
| Kundorder | `Qty reserved` |
| Inköpsorder | `Qty on order` |
| Följesedel | `Qty on hand` minskar. `Qty to deliver` minskar, eller så ökar `Qty to invoice` om varorna inte har fakturerats ännu |
| Godsmottagning | `Qty on hand` ökar. `Qty to receive` minskar, eller så ökar `Qty awaiting invoice` om varorna inte har fakturerats ännu |
| Lageröverföring | `Qty on hand` flyttas mellan lagerplatser |

Se [De kvantiteter Manager håller reda på](/inventory/quantities/).

## Bank och kassa

### Inbetalning (i Manager: Kvitto)

| | Konto |
|---|---|
| D | Bank- eller kontantkontot (inom `Cash & cash equivalents`), med totalbeloppet |
| K | Radens konto, med varje rads nettobelopp |
| K | Momskodens konto (normalt `Tax payable`), med momsen på varje rad |

Ytterligare effekter:

- En rad med en lagerartikel är en kontantförsäljning: den bokför också paret för kostnad för sålda varor som visas under Faktura, och minskar `Qty on hand` och `Qty owned`.
- En rad utan konto bokförs på `Suspense`.
- Med `Fixed total` bokförs en eventuell skillnad mellan totalbeloppet och raderna på `Suspense`.

### Betalning

| | Konto |
|---|---|
| D | Radens konto, med varje rads nettobelopp |
| D | Momskodens konto, med momsen på varje rad |
| K | Bank- eller kontantkontot, med totalbeloppet |

En rad med en lagerartikel debiterar `Inventory on hand` och ökar `Qty on hand` och `Qty owned`.

### Inbördes kontoöverföring

| | Konto |
|---|---|
| D | Bankkontot som tar emot pengarna |
| K | Bankkontot som pengarna betalas från |

De två bankkontona bokförs direkt. Kontot `Inter Account Transfers` används bara när en överföring registreras som en separat betalning och en separat inbetalning som båda konteras på det: se [Överföringar mellan konton](/banking/transfers/).

### Bankavstämning

Bokför ingenting. Den jämför ett saldo på kontoutdraget med de transaktioner som banken har behandlat.

## Försäljning

### Faktura

| | Konto |
|---|---|
| D | `Accounts receivable` (kunden, den här fakturan), med totalbeloppet |
| K | Radens konto, med varje rads nettobelopp. För en lagerartikel: `Inventory - sales`, eller artikelns eget intäktskonto |
| K | Momskodens konto, med momsen |

För varje rad med en lagerartikel dessutom:

| | Konto | Belopp |
|---|---|---|
| D | `Inventory - cost`, eller artikelns eget kostnadskonto | Antal × artikelns styckkostnad på fakturadatumet |
| K | `Inventory on hand` | Samma belopp |

Alternativ:

| Alternativ | Bokning |
|---|---|
| `Rounding` | Avrundningsdifferensen till `Rounding expense` |
| `Withholding tax` | D `Withholding tax receivable` (kunden), K `Accounts receivable`, med det innehållna beloppet |

Kvantiteter: `Qty owned` minskar. `Qty to deliver` ökar, eller så minskar `Qty on hand` om `Also acts as delivery note` är ikryssat. Om varorna levererades före fakturan minskar `Qty to invoice` och `Qty to deliver` ändras inte.

### Kreditnota

Det omvända mot en faktura.

| | Konto |
|---|---|
| D | Radens konto, netto |
| D | Momskodens konto, moms |
| K | `Accounts receivable` (kunden; den valda fakturan, eller automatiskt matchad) |

För lagerartiklar: D `Inventory on hand`, K `Inventory - cost`, till styckkostnaden på kreditnotans datum.

### Förseningsavgift

| | Konto |
|---|---|
| D | `Accounts receivable` (kunden, fakturan) |
| K | `Late payment fees` |

### Fakturerbar tid

| När | D | K |
|---|---|---|
| Registrerad | `Billable time` (kunden) | `Billable time - movement` |
| Fakturerad, på fakturadatumet | `Billable time - movement` | `Billable time` (kunden) |
| | (och fakturaraden krediterar `Billable time - invoiced`) | |
| Avskriven, på avskrivningsdatumet | `Billable time - movement` | `Billable time` (kunden) |

### Kvitto för källskatt

| | Konto |
|---|---|
| D | `Withholding tax` |
| K | `Withholding tax receivable` (kunden) |

## Inköp

### Inköpsfaktura

| | Konto |
|---|---|
| D | Radens konto, netto. För en lagerartikel: `Inventory on hand` |
| D | Momskodens konto, moms |
| K | `Accounts payable` (leverantören, den här fakturan), med totalbeloppet |

Alternativ:

| Alternativ | Bokning |
|---|---|
| `Freight-in` | Fraktbeloppet läggs på lagerraderna i proportion till deras värde |
| `Withholding tax` | D `Accounts payable`, K `Withholding tax payable` (leverantören) |

Kvantiteter: `Qty owned` ökar. `Qty to receive` ökar, eller så ökar `Qty on hand` om `Also acts as goods receipt` är ikryssat. Om varorna togs emot före fakturan minskar `Qty awaiting invoice` och `Qty to receive` ändras inte.

### Debetnota

Det omvända mot en inköpsfaktura: D `Accounts payable`; K radens konto eller `Inventory on hand`; K moms.

### Kostnadsutlägg

| | Konto |
|---|---|
| D | Radens konto, netto |
| D | Momskodens konto, moms |
| K | Beror på `Paid by`: en medarbetare → `Employee clearing account`; ett kapitalkonto → `Capital Accounts`; en kostnadsutläggsbetalare → `Expense claims` |

## Löner

### Lönespecifikation

| | Konto | Belopp |
|---|---|---|
| D | Varje inkomstposts kostnadskonto | Inkomster |
| K | Varje avdragsposts konto | Avdrag |
| K | `Employee clearing account` (medarbetaren) | Nettolön = inkomster − avdrag |
| D | Varje bidragsposts kostnadskonto | Bidrag |
| K | Varje bidragsposts skuldkonto | Bidrag |

## Tillgångar

### Avskrivningspost

| | Konto |
|---|---|
| D | `Fixed assets - depreciation`, eller tillgångens eget kostnadskonto |
| K | `Fixed assets, accumulated depreciation` (tillgången) |

### Avskrivningspostering

| | Konto |
|---|---|
| D | `Intangible assets - amortization` |
| K | `Intangible assets, accumulated amortization` (tillgången) |

### Avyttring av en anläggningstillgång eller immateriell tillgång

Inte ett dokument: den följer av att du kryssar i rutan för avyttring på tillgången. På avyttringsdatumet:

| | Konto | Belopp |
|---|---|---|
| D | Ackumulerade avskrivningar (tillgången) | Ackumulerade avskrivningar |
| D | `Fixed assets - loss on disposal`, eller det valda kontot | Bokfört värde |
| K | `Fixed assets, at cost` (tillgången) | Anskaffningsvärde |

Försäljningsintäkter som bokförs mot tillgångens anskaffningsvärde, daterade senast på avyttringsdatumet, minskar det belopp som går till förlust vid avyttring. Se [Anläggningstillgångar](/assets/fixed-assets/).

## Lager

### Lagernedskrivning

| | Konto | Belopp |
|---|---|---|
| D | Det valda nedskrivningskontot (standard: kostnadskontot för lagernedskrivningar) | Antal × styckkostnaden det datumet |
| K | `Inventory on hand` | Samma belopp |

### Produktionsorder

| | Konto | Belopp |
|---|---|---|
| K | `Inventory on hand`, för varje material | Antal × styckkostnad |
| K | Varje tillagt kostnadskonto för annat än lager | Det angivna beloppet |
| D | `Inventory on hand`, för den färdiga artikeln | Summan av ovanstående |

### Styckkostnad

Varje ”styckkostnad” ovan är artikelns post under `Settings` → `Inventory Unit Costs` med det senaste datumet som inte är senare än transaktionsdatumet. Finns ingen post är kostnaden noll. Se [Lagervärdering](/inventory/costing/).

## Journalpost

Exakt de debet- och kreditbelopp som angetts, plus momsrader där en momskod används. En differens i en post som inte balanserar bokförs på `Suspense`.

## Ingångssaldon

Varje ingångssaldo bokförs på sitt eget konto och får sin motpost från `Retained earnings`. Ingångssaldon kommer före alla daterade transaktioner. Se [Ingångssaldon](/accountants/starting-balances/).

## Moms

| På raden | Bokning |
|---|---|
| Belopp exklusive moms | Nettobeloppet till radens konto; momsen läggs på och bokförs på momskodens konto |
| Belopp inklusive moms | Moms = belopp ÷ (100 + skattesats) × skattesats, räknas ut ur beloppet; resten till radens konto |
| Kod med `Reverse charged` | Momsen bokförs två gånger, i debet och i kredit, och tar ut sig själv |
| Kod med `Pass-through (100%)` | Hela radbeloppet till momskodens konto |
| En kod med flera skattesatser | Varje del till sitt eget konto |

## Poster som Manager lägger till vid rapportering

De här sparas inte och är inte knutna till något dokument. De räknas fram varje gång en rapport körs.

| Post | Vad den gör | Se |
|---|---|---|
| Resultat till eget kapital | Varje bokning på ett intäkts- eller kostnadskonto räknas också in i `Retained earnings` i balansräkningen | [Årsskiftet](/accountants/year-end/) |
| Omvärdering av utländsk valuta | Räknar om varje saldo i utländsk valuta till den senaste kursen som inte är senare än rapportdatumet; differensen till `Foreign exchange gains (losses)` | [Valutakursvinster och valutakursförluster](/currencies/gains-and-losses/) |
| Omvärdering av investeringar | Räknar om varje investering till antal × senaste marknadspris; differensen till `Investment gains (losses)` | [Investeringar](/assets/investments/) |
| Negativt lager | Flyttar värdet på artiklar med noll eller negativt ägt antal från `Inventory on hand` till `Negative inventory clearing` | [Lagerproblem](/inventory/troubleshooting/) |
| Automatisk fakturamatchning | Räknar av inbetalningar, betalningar och krediteringar som inte anger någon faktura mot fakturor i förfallodatumordning | [Få betalt](/sales/getting-paid/) |
| Kontantmetoden | När en rapport använder `Cash basis`: tar bort den obetalda andelen av varje fakturas intäkt, kostnad och moms | [Vinst är inte pengar](/concepts/profit-vs-cash/) |
| Lån mellan avdelningar | Balanserar varje avdelning när en transaktion går över avdelningsgränser | [Avdelningar och projekt](/accountants/divisions-and-projects/) |
