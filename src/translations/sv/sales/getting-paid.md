---
title: "Få betalt"
description: "Registrera en kunds betalning mot en faktura. Delbetalningar, en betalning för flera fakturor, handpenning, och hur Manager själv matchar betalningar."
sourceHash: "1d26f8855b38"
---
När en kund betalar en faktura registrerar du en inbetalning (Manager kallar den ”Kvitto”). Inbetalningen bokas mot `Accounts receivable`, inte mot ett försäljningskonto: försäljningen räknades redan när du utfärdade fakturan. Bokar du den som försäljning igen räknas den två gånger.

## Den snabba vägen

1. Öppna fakturan med `View`.
2. Klicka på `Copy to` → `New Receipt`.
3. Manager fyller i kunden, kontot, fakturan och beloppet som återstår att betala. Ange `Date`, välj kontot i `Received in` och ändra beloppet om det är en delbetalning.
4. Klicka på `Create`.

## Den långa vägen

På en ny inbetalning:

1. `Paid by`: `Customer`, och välj kunden.
2. På raden, `Account`: `Accounts receivable`.
3. Två fält till visas. `Customer`: välj kunden. `Invoice`: välj fakturan, eller låt fältet visa `Automatic`.
4. Ange beloppet.

## Vad det gör med din bokföring

| Konto | Debet | Kredit |
|---|--:|--:|
| Kontantkonto och motsvarande (bankkontot) | 1,100.00 | |
| Kundfordringar (kunden) | | 1,100.00 |

Resultatet påverkas inte.

## Delbetalningar

Ange det belopp som du faktiskt har fått. Fakturan har kvar statusen `Coming due` eller `Overdue`, med ett lägre belopp i `Balance due`. Registrera nästa betalning på samma sätt.

## En betalning för flera fakturor

Antingen:

- lägger du till en rad för varje faktura, var och en med `Accounts receivable`, kunden, fakturan och beloppet för den fakturan, eller
- så använder du en enda rad, låter `Invoice` stå på `Automatic` och låter Manager fördela pengarna.

Från en rapport av typen `Customer Statements (Unpaid Invoices)` skapar `Copy to` → `New Receipt` en inbetalning med en rad för varje obetald faktura.

## Automatisk matchning

När pengar krediteras en kund utan att någon faktura anges räknar Manager av dem åt dig:

1. Kundens obetalda fakturor tas i ordning efter **förfallodatum**, det tidigaste först. Fakturor som förfaller samma dag tas i referensordning.
2. Den första betalas helt, och det som blir över förs vidare till nästa.
3. Det som finns kvar när alla fakturor är betalda står kvar hos kunden som ett tillgodohavande och används av kundens nästa faktura.

Om du anger en faktura på raden gäller den i stället för detta för det beloppet.

Prova själv. Kunden nedan har tre obetalda fakturor. Ange ett mottaget belopp och se vart det tar vägen. Använd sedan knappen ”+ Lägg till” högst upp för att ange en faktura på inbetalningsraden.

<div data-widget="allocation"></div>

Samma matchning gäller för kreditnotor där ingen faktura har valts, och på inköpssidan för betalningar som du gör till leverantörer.

::: tip När du ska ange fakturan
Låt det vara automatiskt när kunden helt enkelt betalar det den är skyldig, det äldsta först. Ange fakturan när kunden talar om vilken faktura betalningen gäller, särskilt om kunden bestrider en äldre.
:::

## Handpenning och förskottsbetalningar

En kund betalar innan du har fakturerat.

1. Registrera inbetalningen mot `Accounts receivable` → kunden. Det finns ingen faktura att välja.
2. Kundens `Status` blir `Overpaid` och saldot är negativt: du är skyldig kunden varor eller pengarna tillbaka.
3. När du utfärdar fakturan räknas handpenningen av mot den automatiskt.

Fram till dess är pengarna ingen intäkt. De finns på ditt bankkonto, men du har en skuld till kunden för dem.

Att tänka på:

- **Välj ingenting i `Item`** på raden för handpenningen, även om handpenningen gäller varor. En artikel skulle bokföra en försäljning. Försäljningen bokförs senare, av fakturan.
- **Moms.** En handpenning har vanligtvis ingen `Tax Code`, eftersom ingenting har levererats än. Vissa skattemyndigheter beskattar ändå handpenning när den tas emot. Kontrollera vilken regel som gäller där du är.
- **Någon annan betalar handpenningen.** Sätt `Paid by` till `Other` och skriv betalarens namn. På raden med `Accounts receivable` kan du sedan välja vilken kund som helst.
- **Handpenningen används bara av en faktura.** Om du senare registrerar försäljningen som en vanlig inbetalning mot ett intäktskonto står handpenningen orörd kvar hos kunden. Utfärda en faktura för försäljningen, och registrera en inbetalning mot den för den del som handpenningen inte täckte.
- **Kunden har äldre obetalda fakturor.** En handpenning som registreras så här räknas först av mot dem, med det äldsta förfallodatumet först, och det kanske inte är vad ni kom överens om. Vill du förhindra det håller du handpenningen utanför `Accounts receivable` så som beskrivs härnäst.

### Hålla en handpenning åtskild

Om en handpenning inte får slukas av andra fakturor, eller om du vill att handpenningar ska visas som en egen siffra i balansräkningen, lägger du den på ett [specialkonto](/assets/special-accounts/).

1. Skapa ett specialkonto för kundens handpenning, i ett kontrollkonto under skulder, till exempel ”Erhållna handpenningar från kunder”.
2. Registrera inbetalningen mot det specialkontot i stället för mot `Accounts receivable`. Kundens fakturor förblir obetalda, och specialkontot visar vad du håller.
3. När du fakturerar uppdraget lägger du till en rad på fakturan för samma specialkonto med handpenningen som ett negativt belopp. Fakturans totalbelopp är det som kunden har kvar att betala, och specialkontot går tillbaka till noll.

::: example
En kund med två obetalda fakturor betalar 5,000 i handpenning på en ny order. Om de 5,000 registreras mot `Accounts receivable` betalar de av de två gamla fakturorna. Om de registreras mot specialkontot förblir de gamla fakturorna obetalda. Ordern faktureras senare på 12,000 med en andra rad på −5,000 mot specialkontot, så att fakturan begär 7,000.
:::

Detta är valfritt. För de flesta företag räcker det enkla sättet ovan.

## Överbetalningar

Om en kund betalar mer än den är skyldig registrerar du det du har fått. Överskottet står kvar som ett tillgodohavande hos kunden. Låt det antingen stå kvar till nästa faktura eller [betala tillbaka det](/sales/credit-notes/).

## När matchningen överraskar dig

### En ny faktura är redan delvis betald

Du skapar en faktura, och dess `Balance due` är genast lägre än totalbeloppet. Kunden hade ett tillgodohavande, och Manager använde det. Oftast är det rätt: du ska inte kräva en kund på pengar som du redan har.

Om du inte väntade dig något tillgodohavande tar du reda på var det kom ifrån:

1. Klicka på fakturans `Balance due`. Listan visar vilken inbetalning eller vilken kreditnota som räknades av.
2. För hela bilden klickar du på kundens belopp i `Accounts receivable` på fliken `Customers`, eller skapar en rapport av typen `Customer Statements (Transactions)` för kunden.

De vanliga orsakerna:

| Orsak | Åtgärd |
|---|---|
| Kunden betalade verkligen för mycket eller i förskott | Ingen. Det är rätt |
| En inbetalning registrerades på fel kund | Redigera inbetalningen och välj rätt kund |
| En inbetalning eller en kreditnota som var avsedd för en viss faktura lämnades på `Automatic`, och den fakturan var inte den äldsta | Redigera posten och välj fakturan |

### En faktura visar `Overpaid`

Mer har räknats av mot fakturan än dess totalbelopp, så dess `Balance due` är negativt. Klicka på beloppet i `Balance due` för att se allt som har räknats av mot den, och redigera sedan den transaktion som är fel.

| Orsak | Åtgärd |
|---|---|
| Kunden betalade mer än fakturan | Redigera inbetalningen och dela upp den på två rader: fakturabeloppet med fakturan vald, och resten med `Invoice` kvar på `Automatic`. Resten går till kundens övriga obetalda fakturor eller står kvar som ett tillgodohavande |
| En inbetalning anger fel faktura | Redigera inbetalningen och välj den rätta |
| En kreditnota anger en faktura som redan var betald | Det är inget fel på kundens saldo. Vill du att krediten ska kunna gå vidare till andra fakturor redigerar du kreditnotan och tömmer `Sales Invoice` |
| Du angav en faktura på en inbetalning och kunden menade en annan | Se exemplet |

::: example Fel faktura angiven
En kund har två obetalda fakturor: en äldre på 5,000 och en nyare på 150.

1. Kunden betalar 150 utan att säga vad det gäller. Du registrerar det mot den äldre fakturan, som nu visar 4,850 att betala.
2. Kunden betalar 5,000 och säger att det gäller den äldre fakturan. Du registrerar det så.

Den äldre fakturan har nu statusen `Overpaid` med 150, och den nyare visar fortfarande 150 att betala, trots att kunden inte är skyldig något. Den första inbetalningen var misstaget. Redigera den och töm fältet `Invoice`. Manager flyttar de 150 till den faktura som fortfarande behöver dem, och båda visar `Paid in full`.
:::

En faktura med statusen `Overpaid` betyder inte att kundens totala saldo är fel. Kundens belopp i `Accounts receivable` är detsamma i båda fallen. Det betyder att pengarna ligger mot fel dokument. Red ut sådant innan du skickar kontoutdrag.

## Betalning med något annat än pengar

| Situation | Hur du registrerar det |
|---|---|
| Kunden returnerade varor eller ni kom överens om ett prisavdrag | En [kreditnota](/sales/credit-notes/) |
| Kunden höll inne skatt från betalningen | [Källskatt](/tax/withholding-tax/) |
| Du är skyldig samma part pengar i egenskap av leverantör och ni kommer överens om kvittning | En journalpost: debet `Accounts payable` → leverantören, kredit `Accounts receivable` → kunden |
| Skulden kommer aldrig att betalas | Skriv av den: se [Journalposter](/accountants/journal-entries/) |
| Banken drog en avgift från betalningen | Två rader på inbetalningen: `Accounts receivable` med hela fakturabeloppet, och en negativ rad mot ett kostnadskonto för bankavgifter med avgiften |

## Betalningar som kommer in via en bankimport

När du importerar ett kontoutdrag från banken kommer en kunds betalning in som en ej kategoriserad inbetalning. Kategorisera den mot `Accounts receivable` → kunden. En [bankregel](/banking/bank-rules/) kan göra det åt dig för kunder som betalar regelbundet.

## Kontrollera vem som har betalat

- Fliken `Sales Invoices`: sortera efter `Status` eller `Days overdue`.
- Fliken `Customers`: kolumnen `Accounts receivable`.
- `Reports` → `Aged Receivables`.
