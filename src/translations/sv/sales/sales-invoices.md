---
title: "Fakturor"
description: "Skapa en faktura, förstå alla alternativ i formuläret och läs av fakturornas status."
sourceHash: "dc61139d94e2"
---
En faktura talar om för en kund vad kunden är skyldig dig och när det ska vara betalt. I din bokföring gör den två saker per fakturadatumet: den bokför intäkten, och den bokför att kunden är skyldig dig pengar.

::: note Betalt på plats? Du behöver ingen faktura
En faktura är till för en kund som betalar senare. Om kunden betalar vid försäljningstillfället registrerar du i stället en inbetalning och väljer ditt försäljningskonto eller artikeln på dess rad: se [En kontantförsäljning](/banking/receipts-and-payments/#a-cash-sale). Undantaget är en försäljning med källskatt, som måste vara en faktura även om den betalas direkt.
:::

Slå på `Customers` och `Sales Invoices` med `Customize`.

## Skapa en faktura

Öppna `Sales Invoices` och klicka på `New Sales Invoice`.

### Formulärets övre del

| Fält | Vad du anger |
|---|---|
| `Issue date` | Fakturans datum. Intäkten räknas från det datumet |
| `Due date` | `Immediate`, `Net` ett antal dagar efter fakturadatumet, eller `By` ett bestämt datum |
| `Reference` | Fakturanumret. Markera `Automatic reference` så använder Manager nästa nummer efter det högsta som redan har använts. Bara siffrorna i befintliga referenser läses, så undvik prefix som INV- vid automatisk numrering: se [Listor och massverktyg](/customize/lists-and-bulk-tools/#reference-numbers) |
| `Customer` | Vem du fakturerar. Kundens betalningsvillkor och faktureringsadress fylls i |
| `Sales Quote`, `Sales Order` | Valfria kopplingar till den offert eller order som fakturan kom från. Visas när du har valt en kund |
| `Billing address` | Från kunden. Du kan ändra den för den här fakturan |
| `Exchange rate` | Bara för kunder i utländsk valuta |
| `Description` | Valfri rubrik för hela fakturan |

### Raderna

| Kolumn | Vad du anger |
|---|---|
| `Item` | En lagerartikel, icke-lagerartikel eller ett paket. När du väljer en fylls beskrivning, pris, konto och momskod i |
| `Account` | Intäktskontot för raden. Fylls i om du valde en artikel |
| `Description` | Vad du tar betalt för |
| `Qty` | Kvantitet |
| `Unit price` | Pris per styck |
| `Discount` | Visas om du slår på rabattkolumnen. En procentsats eller ett belopp |
| `Tax Code` | Visas när du har momskoder |
| `Project`, `Division` | Visas om du använder dem |

Radsumma = `Qty` × `Unit price` − `Discount`. Klicka på `Add line` för fler rader.

En rabatt som anges i kolumnen `Discount` bokförs inte på något eget konto. Den gör raden mindre, så att en lägre intäkt bokförs, precis som om du hade skrivit ett lägre pris. Vill du se lämnade rabatter som en egen siffra i bokföringen lägger du till en separat rad i stället: välj ett konto som ”Lämnade rabatter”, beskriv rabatten och ange den som ett negativt värde i `Unit price`.

Du behöver inga artiklar. I ett enkelt företag skriver du en beskrivning, väljer ditt försäljningskonto och anger ett pris. Artiklar sparar skrivarbete när du säljer samma saker gång på gång: se [Icke-lagerartiklar](#non-inventory-items) nedan.

### Alternativen

Under raderna finns en lista med kryssrutor. Var och en slår på en funktion för den här fakturan.

| Alternativ | Vad det gör |
|---|---|
| `Column` → `Line number`, `Description`, `Discount` | Visar de kolumnerna |
| `Amounts are tax inclusive` | Priserna du skrev innehåller redan moms. Om rutan är avmarkerad läggs momsen på ovanpå |
| `Rounding` | Avrundar fakturans totalbelopp. Differensen går till `Rounding expense` |
| `Withholding tax` | För kunder som måste hålla inne skatt när de betalar dig. Se [Källskatt](/tax/withholding-tax/) |
| `Early payment discount` | Erbjuder rabatt vid betalning inom ett visst antal dagar |
| `Late payment fees` | Tar ut en månatlig procentsats vid sen betalning. Se [Förseningsavgifter och rabatter för tidig betalning](/sales/late-fees-and-discounts/) |
| `Total amount in base currency` | För fakturor i utländsk valuta: skriver också ut totalbeloppet i din egen valuta |
| `Custom title` | Ersätter ordet ”Faktura” högst upp, till exempel med ”Skattefaktura” |
| `Custom theme` | Använder en annan layout. Se [Teman och sidfötter](/customize/themes-and-footers/) |
| `Hide` → `Due date`, `Balance due` | Utelämnar dem på den utskrivna fakturan |
| `Show item images`, `Show tax amount column` | Lägger till dem på den utskrivna fakturan |
| `Also acts as delivery note` | För fakturor med lagerartiklar: varorna lämnar ditt lager med den här fakturan. Se [De kvantiteter Manager håller reda på](/inventory/quantities/) |
| `Footers` | Text längst ned, till exempel bankuppgifter |
| `Closed invoice` | På befintliga fakturor. Döljer fakturan i listor där du väljer en faktura |

Klicka på `Create`. Du ser den färdiga fakturan.

::: tip Ställ in det en gång
Om du markerar samma alternativ på varje faktura gör du dem till standardvärden. Klicka på `Form Defaults` i listan `Sales Invoices`, fyll i formuläret så som en ny faktura ska börja och klicka på `Update`. Automatisk numrering, betalningsvillkor och sidfötter är de vanligaste. Se [Listor och massverktyg](/customize/lists-and-bulk-tools/).
:::

## Utgå från ett befintligt dokument

Du behöver sällan skriva en faktura från grunden.

| Utgångspunkt | Hur |
|---|---|
| En tidigare faktura för samma sak | Öppna den och klicka på `Clone` |
| En offert, order eller följesedel | Öppna den och välj `Copy to` → `New Sales Invoice`. Se [Offerter och order](/sales/quotes-and-orders/) |
| En inköpsfaktura för varor som du säljer vidare | Öppna den och välj `Copy to` → `New Sales Invoice`. Raderna följer med till dina försäljningspriser. Välj kunden |
| Fakturerbar tid och faktureringsbara kostnader | Från kolumnen `Uninvoiced` på fliken `Customers`. Se [Fakturerbar tid och kostnader](/sales/billable-time/) |

::: tip Uppdatera ett gammalt pris
En klonad eller kopierad faktura har kvar priserna från det dokument den kom från. Om du har ändrat en artikels pris sedan dess tömmer du fältet `Item` på raden och väljer samma artikel igen. Manager fyller i artikelns aktuella pris, tillsammans med dess vanliga beskrivning, kvantitet och momskod, så kontrollera dem efteråt. Det fungerar i alla formulär som har artiklar.
:::

## Skicka fakturan

Från fakturans visningssida:

- `Print` skriver ut den.
- `PDF` laddar ned den.
- `Email` skickar den som PDF-bilaga, när [e-post](/customize/email/) är inställd.

## Vad fakturan gör med din bokföring

En faktura på 1,000 plus 10 % moms:

| Konto | Debet | Kredit |
|---|--:|--:|
| Kundfordringar (kunden) | 1,100.00 | |
| Försäljning | | 1,000.00 |
| Moms ing/utg | | 100.00 |

Om raderna innehåller lagerartiklar flyttas varornas kostnad från `Inventory on hand` till `Inventory - cost` samma datum. Se [Lagervärdering](/inventory/costing/).

## Statusar

Kolumnen `Status` visar hur det står till med varje faktura.

| Status | Betydelse |
|---|---|
| `Coming due` | Obetald, och förfallodatumet har inte passerat |
| `Overdue` | Obetald, och förfallodatumet har passerat |
| `Paid in full` | Inget kvar att betala |
| `Overpaid` | Mer har tagits emot mot fakturan än dess totalbelopp |

`Balance due` visar vad som fortfarande är obetalt. Klicka på beloppet för att se de betalningar och krediteringar som har räknats av mot fakturan. Med `Days to Due Date` och `Days overdue` kan du sortera efter hur brådskande det är.

Hur du registrerar betalning beskrivs i [Få betalt](/sales/getting-paid/).

## Ändra eller makulera en faktura

- **Ett fel, innan kunden har agerat på fakturan:** välj `Edit` och rätta fakturan.
- **Kunden har redan fått den:** låt fakturan vara och utfärda en [kreditnota](/sales/credit-notes/), så att din och kundens bokföring visar samma dokument.
- **Skapad av misstag:** `Edit` och sedan `Delete`. En faktura som har en betalning mot sig kan inte raderas förrän betalningen har ändrats.

Om fakturans datum ligger i en låst period, se [Låsdatum](/accountants/lock-date/).

## Icke-lagerartiklar

Om du fakturerar samma tjänster gång på gång lägger du upp dem en gång under `Settings` → `Non-inventory Items`. Var och en har ett namn, en standardbeskrivning, ett försäljningspris, ett intäktskonto och en momskod. När du väljer artikeln på en rad fylls alltsammans i.

En icke-lagerartikel har varken lagerkvantitet eller kostnad. För varor som du har i lager använder du [lagerartiklar](/inventory/basics/).

## Fakturor som upprepas

För en kund som du fakturerar samma belopp varje månad lägger du upp en återkommande faktura under `Settings` → `Recurring Transactions`, eller öppnar en befintlig faktura och väljer `Copy to` → `New Recurring Sales Invoice`. Se [Återkommande transaktioner](/customize/recurring-transactions/).

## Användbara rapporter

| Rapport | Visar |
|---|---|
| `Aged Receivables` | Obetalda fakturor efter ålder |
| `Sales Invoice Totals by Customer` | Vem du sålde mest till under en period |
| `Sales Invoice Totals by Item` | Vad du sålde mest av |
| `Sales Invoice Totals by Custom Field` | Försäljning grupperad efter ett eget fält, till exempel säljare |

De tre summarapporterna räknar bara fakturor. En försäljning som har registrerats som en inbetalning utan faktura finns inte med, så deras summor kan vara lägre än dina försäljningskonton.

`Sales Invoice Totals by Custom Field` kan gruppera efter ett anpassat fält på fakturan, på fakturaraden, på kunden, på lagerartikeln eller på icke-lagerartikeln. Det täcker de flesta frågor: försäljning per säljare (ett fält på fakturan), per land (ett fält på kunden), per varumärke (ett fält på artikeln). Försäljning där fältet är tomt utelämnas ur rapporten. Se [Anpassade fält](/customize/custom-fields/).
