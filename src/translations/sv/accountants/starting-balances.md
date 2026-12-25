---
title: "Ingångssaldon"
description: "Så för du in ett befintligt företag i Manager. Välj ett startdatum och registrera vad du ägde och var skyldig den dagen."
sourceHash: "54928ee58f72"
---
Ett helt nystartat företag har ingenting att föra in: hoppa över den här guiden. Ett företag som redan finns har banksaldon, obetalda fakturor, lager, utrustning och skulder den dag det börjar använda Manager. Det är företagets ingångssaldon, alltså de ingående balanserna.

## Välj ett startdatum

Välj den dag från vilken alla transaktioner ska registreras i Manager. Första dagen i ett räkenskapsår är enklast, eftersom du kan hämta siffrorna från förra årets utgående balansräkning. Första dagen i vilken månad som helst fungerar också.

Dina ingångssaldon är saldona **vid slutet av dagen före**.

Manager har inget fält för startdatumet. Ingångssaldon placeras helt enkelt före alla daterade transaktioner. Du håller dig till ditt startdatum genom att inte registrera vanliga transaktioner som är daterade före det.

## Var ingångssaldon registreras

Gå till `Settings` → `Starting Balances`. Skärmen visar ett avsnitt för varje slags konto som kan ha ett ingångssaldo. Öppna ett avsnitt och klicka på `New Starting Balance`.

| Avsnitt | Vad du anger |
|---|---|
| `Bank and Cash Accounts` | Kontot och dess `Cleared balance`: saldot på kontoutdraget vid starten |
| `Sales Invoices` | För en faktura som var delvis betald före starten: fakturan och `Partial payment` |
| `Purchase Invoices` | Samma sak, för inköpsfakturor |
| `Inventory Items` | Kvantiteter och `Average cost` för varje artikel |
| `Fixed Assets` | `Acquisition cost` och `Accumulated depreciation` för varje tillgång |
| `Intangible Assets` | Anskaffningsvärde och ackumulerade avskrivningar |
| `Investments` | Kvantitet och `Market price` |
| `Employees` | Om saldot är `Debit` eller `Credit`, och beloppet |
| `Capital Accounts` | `Debit` eller `Credit`, och beloppet |
| `Special Accounts` | `Debit` eller `Credit`, och beloppet |
| `Balance Sheet Accounts` | För konton som du har skapat själv: `Debit` eller `Credit`, och beloppet |
| `Exchange Rates` | Kursen för varje utländsk valuta vid starten |

Intäkts- och kostnadskonton har inga ingångssaldon. De börjar från noll.

::: tip Debet eller kredit?
Tillgångar är debet. Skulder och eget kapital är kredit. Ett lån som du är skyldig är alltså kredit. Löner som du är skyldig en medarbetare är kredit. Pengar som en medarbetare är skyldig dig är debet.
:::

## Bankkonton

Ange saldot som kontoutdraget visar vid slutet av dagen före ditt startdatum, i `Cleared balance`.

Om checkar som du hade skrivit ut eller insättningar som du hade gjort ännu inte fanns på kontoutdraget registrerar du var och en som en vanlig betalning eller en vanlig inbetalning, daterad den dag den gjordes, och låter posten stå som väntande. Se [Bankavstämning](/banking/reconciliation/).

Kontrollera på fliken `Bank and Cash Accounts`. `Cleared balance` ska vara lika med kontoutdraget, och `Actual balance` ska vara lika med saldot i din gamla bokföring, där `Pending deposits` och `Pending withdrawals` utgör skillnaden.

## Kunder och leverantörer

Det finns inget samlat ”ingående saldo” för en kund. Manager behöver veta vilka fakturor som är obetalda, så att betalningar kan matchas och kontoutdrag och åldersanalyser blir rätt.

1. Skapa varje faktura som var obetald vid starten på fliken `Sales Invoices`, med sitt **ursprungliga** fakturadatum, förfallodatum och referens.
2. Om en faktura hade betalats delvis går du till `Settings` → `Starting Balances` → `Sales Invoices`, klickar på `New Starting Balance`, väljer fakturan och anger det redan mottagna beloppet i `Partial payment`.

Gör på samma sätt för leverantörer med `Purchase Invoices`.

En kund som hade betalat dig i förskott, eller som du var skyldig en återbetalning, registreras som en kreditnota.

::: warning Gamla fakturor och årets vinst
En faktura som är daterad före ditt startdatum bär sin intäkt på det tidigare datumet. Om fliken `Summary` visar all tid ingår den intäkten i vinstsiffran. Ställ in sammanfattningens period på ditt innevarande räkenskapsår för att utesluta den: klicka på `Edit` på fliken `Summary`, kryssa i `Show balances for specified period` och ange datumen. Se [Fliken Sammanfattning](/reports/summary/).
:::

## Lager

För varje artikel, under `Settings` → `Starting Balances` → `Inventory Items`:

1. Välj `Inventory Item`.
2. Kryssa i `Qty on hand` och ange kvantiteten på varje plats.
3. Om du hade köpt varor som inte hade kommit fram kryssar du i `Qty to receive` och anger dem per leverantör. Om du hade sålt varor som du inte hade lämnat över kryssar du i `Qty to deliver` och anger dem per kund.
4. Ange `Average cost` per enhet. Manager visar `Qty owned` och `Total cost`.

Lägg sedan till en styckkostnad för artikeln så att dina första försäljningar får en kostnad: se [Lagervärdering](/inventory/costing/).

::: warning Gamla fakturor flyttar också lager
En obetald faktura som du registrerar med sitt ursprungliga datum räknar fortfarande sina lagerartiklar. En gammal försäljningsfaktura tar ut sina enheter ur lagret, och en gammal inköpsfaktura lägger in sina enheter i lagret, utöver ingångssaldot. Den ingående kvantiteten för en artikel är alltså kvantiteten **före** de fakturorna:

- lägg enheterna på gamla obetalda försäljningsfakturor till det du räknade, och
- utelämna enheterna på gamla obetalda inköpsfakturor.

Om varorna redan hade lämnats över eller tagits emot kryssar du i `Also acts as delivery note` eller `Also acts as goods receipt` på den gamla fakturan. Kontrollera sedan att `Qty on hand` på fliken `Inventory Items` är lika med det som verkligen fanns på hyllan på ditt startdatum.
:::

## Anläggningstillgångar

Skapa först varje tillgång på fliken `Fixed Assets`. Ange sedan under `Starting Balances` → `Fixed Assets` tillgångens ursprungliga `Acquisition cost` och `Accumulated depreciation` fram till startdatumet. Skillnaden är dess bokförda värde.

## Allt annat i balansräkningen

Lån, skatteskulder, upplupna kostnader, förutbetalda kostnader: skapa kontot i kontoplanen och ange sedan dess saldo under `Balance Sheet Accounts`.

För `Tax payable` är det enklaste att ange det du var skyldig skattemyndigheten vid starten som kredit på det kontot.

## Hur det balanserar

Varje ingångssaldo bokför automatiskt sin motsida på `Retained earnings`. Du anger aldrig något balanserande belopp, och ingenting är ”i obalans” medan du är halvvägs.

När du har registrerat allt är `Retained earnings` lika med tillgångar minus skulder minus ägarnas kapital vid starten, och det är precis vad det ska vara.

## Kontrollera ditt arbete

1. Öppna `Reports` → `Balance Sheet` och skapa en rapport per dagen före ditt startdatum.
2. Jämför den rad för rad med den utgående balansräkningen från ditt gamla system.
3. Jämför summan av `Accounts receivable` med din gamla lista över obetalda försäljningsfakturor, och `Accounts payable` med obetalda inköpsfakturor.

Om `Retained earnings` avviker från det gamla systemet saknas något, eller så har något registrerats på fel sida, eller så balanserade inte den gamla balansräkningen. Hitta orsaken och rätta det ingångssaldot. Bokför inte en justering på `Retained earnings` för att tvinga siffrorna att stämma: det döljer felet och lämnar ett annat konto fel.

## Om ditt gamla system kan exportera en råbalans

Använd den som checklista. Varje balansrad i den måste hamna i Manager genom något av avsnitten ovan. Resultatrader i en råbalans per årsskiftet ingår redan i de balanserade vinstmedlen och registreras inte.

Om du börjar mitt i ett år och vill ha årets intäkter och kostnader hittills i Manager kan du antingen registrera transaktionerna sedan årets början, eller bokföra en journalpost daterad dagen före ditt startdatum med de ackumulerade summorna för året på varje intäkts- och kostnadskonto, balanserad mot `Retained earnings`.
