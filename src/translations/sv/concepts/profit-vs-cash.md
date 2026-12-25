---
title: "Vinst är inte pengar"
description: "Varför ett lönsamt företag kan få slut på pengar, vad faktureringsmetoden och kontantmetoden innebär och hur Manager låter dig se båda."
sourceHash: "eaab2c916b02"
---
Nya företagare tittar ofta på banksaldot för att bedöma hur det går för företaget. Det är fel siffra för det. Ett företag kan vara lönsamt och ha ont om pengar, eller gå med förlust och ha ett bra banksaldo.

## Varför de två skiljer sig åt

Fyra saker ändrar kassan utan att röra vinsten, eller vinsten utan att röra kassan:

| Händelse | Kassa | Vinst |
|---|---|---|
| Du fakturerar en kund som betalar nästa månad | Ingen ändring ännu | Ökar nu |
| En leverantör fakturerar dig och du betalar nästa månad | Ingen ändring ännu | Minskar nu |
| Du köper utrustning eller lager | Minskar nu | Ingen ändring ännu (det blir en kostnad senare, som avskrivning eller när lagret säljs) |
| Du tar ett lån, betalar tillbaka ett lån, eller ägaren sätter in eller tar ut pengar | Ändras | Ändras aldrig |

## Två sätt att räkna

**Faktureringsmetoden**, det vill säga bokföringsmässiga grunder, räknar intäkter när du tjänar dem (fakturadatumet) och kostnader när du ådrar dig dem (inköpsfakturans datum). Så mäter redovisningskonsulter hur det går för ett företag, och så sköter Manager din bokföring.

**Kontantmetoden** räknar intäkter när pengarna kommer in och kostnader när pengarna går ut. Vissa skattemyndigheter låter småföretag redovisa på det sättet.

Exemplet nedan är samma företag räknat på båda sätten. Det börjar med en faktura: ändra månaden då den utfärdas och månaden då den betalas. Använd sedan knappen ”+ Lägg till” högst upp för att lägga till delbetalningar, och därefter en inköpsfaktura och hyra.

<div data-widget="cash-accrual"></div>

## Samma exempel i en tabell

En kund faktureras 4,000 i januari, betalar hälften i februari och resten i mars. En inköpsfaktura på 1,500 är daterad i januari och betalas i februari. Hyran är 500 i månaden.

| Månad | Faktureringsmetoden: intäkter | Faktureringsmetoden: kostnader | Faktureringsmetoden: vinst | Kontantmetoden: intäkter | Kontantmetoden: kostnader | Kontantmetoden: vinst |
|---|--:|--:|--:|--:|--:|--:|
| Januari | 4,000 | 2,000 | 2,000 | 0 | 500 | (500) |
| Februari | 0 | 500 | (500) | 2,000 | 2,000 | 0 |
| Mars | 0 | 500 | (500) | 2,000 | 500 | 1,500 |
| April | 0 | 500 | (500) | 0 | 500 | (500) |
| **Totalt** | **4,000** | **3,500** | **500** | **4,000** | **3,500** | **500** |

Totalsummorna stämmer överens. Bara tidpunkten skiljer sig.

## I Manager väljer du per rapport

Du talar aldrig om för Manager att ”det här företaget använder kontantmetoden”. Du registrerar alltid fakturor på det datum de utfärdades och inbetalningar på det datum pengarna kom in. Sedan väljer du på varje rapport en `Accounting method`: `Accrual basis`, som är Managers namn på faktureringsmetoden, eller `Cash basis`.

- `Profit and Loss Statement`, `Balance Sheet`, `Trial Balance` och momsrapporterna har alla det här valet.
- Fliken `Summary` har en kryssruta, `Show balances on cash basis`, i formuläret som öppnas med `Edit`.

Med kontantmetoden räknar Manager varje faktura i proportion till hur mycket av den som har betalats. En faktura som är betald till hälften visar hälften av sin intäkt och hälften av sin moms. Obetalda fakturor försvinner ur `Accounts receivable` och `Accounts payable`.

::: tip Vilken ska jag använda?
Använd faktureringsmetoden för att styra företaget: den visar om du verkligen tjänar pengar. Använd kontantmetoden bara där dina skatteregler kräver det. Om du är osäker på vad som gäller för dig frågar du din redovisningskonsult eller skattemyndigheten.
:::

## Hålla koll på pengarna

Använd de här för att se vart pengarna tog vägen:

- Fliken `Bank and Cash Accounts` visar saldot på varje konto.
- Rapporten `Cash Flow Statement` förklarar hur kassan har ändrats under en period, uppdelat på löpande verksamhet, investeringsverksamhet och finansieringsverksamhet.
- Rapporten `Aged Receivables` visar vem som är skyldig dig pengar och hur länge. Obetalda fakturor är vinst som du ännu inte kan använda.

Mer i [Finansiella rapporter](/reports/financial-statements/).
