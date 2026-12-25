---
title: "Dina första transaktioner"
description: "En genomgång på en halvtimme. Lägg till ett bankkonto, registrera en betalning och en inbetalning, fakturera en kund, få betalt och läs av resultatet på fliken Sammanfattning."
sourceHash: "a1d2e2c4a81c"
---
Den här genomgången tar ett nytt, tomt företag genom det som de flesta företag gör varje vecka. Använd gärna ett testföretag: skapa ett som heter ”Övning” från skärmen `Businesses` och ta bort det efteråt. Se [Öva i ett testföretag](/start/practice-business/).

## 1. Slå på flikarna

Klicka på `Customize` och markera `Bank and Cash Accounts`, `Receipts`, `Payments`, `Customers` och `Sales Invoices`. Klicka på `Update`.

## 2. Lägg till ett bankkonto

1. Öppna `Bank and Cash Accounts` och klicka på `New Bank or Cash Account`.
2. I `Name` skriver du vad du kallar kontot, till exempel ”Företagskonto”.
3. Klicka på `Create`.

Kontot börjar på noll. Om ditt riktiga konto redan innehåller pengar talar du om det för Manager under `Settings` → `Starting Balances`. Se [Ingångssaldon](/accountants/starting-balances/). I den här genomgången låter du det stå på noll.

Titta på fliken `Summary` nu. En ny rad har dykt upp under `Assets`: `Cash & cash equivalents`. Det kontot har Manager lagt till åt dig.

## 3. Registrera pengar som ägaren har satt in

Du kan inte betala från ett tomt konto, så registrera först ägarens pengar.

1. Slå på fliken `Capital Accounts` med `Customize`, öppna den, klicka på `New Capital Account`, ange ägarens namn och klicka på `Create`.
2. Öppna `Receipts` och klicka på `New Receipt`.
3. Ange `Date`. Välj ditt bankkonto i `Received in`.
4. På första raden väljer du `Capital Accounts` i `Account` och sedan ägaren.
5. Ange 5,000 som belopp. Klicka på `Create`.

På `Summary` står `Cash & cash equivalents` på 5,000.00, och det gör även `Capital Accounts` under `Equity`. Vinsten är fortfarande noll: ägarens pengar är ingen intäkt.

## 4. Skapa ett kostnadskonto och betala en räkning

Manager levereras inte med en färdig lista över intäkts- och kostnadskonton. Du skapar dem som ditt företag behöver.

1. Gå till `Settings` → `Chart of Accounts`.
2. På sidan `Profit and Loss Statement` klickar du på `New Account`.
3. Döp kontot till ”Hyra” och klicka på `Create`. Gör likadant för ”Försäljning” och ”Kontorsmaterial”.

Betala nu hyran:

1. Öppna `Payments` och klicka på `New Payment`.
2. Ange `Date` och välj bankkontot i `Paid from`.
3. I `Payee` väljer du `Other` och skriver hyresvärdens namn.
4. På raden väljer du `Rent` i `Account` och anger 800.
5. Klicka på `Create`.

`Summary` visar nu `Rent` 800.00 under kostnader, en nettoförlust på 800.00 och 4,200.00 på banken.

## 5. Fakturera en kund

1. Öppna `Customers`, klicka på `New Customer`, ange ett namn och klicka på `Create`.
2. Öppna `Sales Invoices` och klicka på `New Sales Invoice`.
3. Ange `Issue date` och välj `Customer`.
4. På raden skriver du en `Description`, väljer `Sales` i `Account` och anger 1 i `Qty` och 1,500 i `Unit price`.
5. Klicka på `Create`.

Nu ser du fakturan så som kunden kommer att se den. Använd `Print`, `PDF` eller `Email` för att skicka den.

Kontrollera `Summary`: `Accounts receivable` är 1,500.00 och `Sales` är 1,500.00. Du har en vinst på 700.00 och banksaldot har inte ändrats. Försäljningen räknas från fakturadatumet, oavsett om du har fått betalt eller inte.

I listan `Sales Invoices` visar fakturan 1,500.00 i kolumnen `Balance due`.

## 6. Få betalt

1. Öppna fakturan med `View`.
2. Klicka på `Copy to` och sedan på `New Receipt`.
3. Manager fyller i kunden, kontot `Accounts receivable`, fakturan och det belopp som återstår att betala. Välj bankkontot i `Received in` och ange `Date`.
4. Klicka på `Create`.

Fakturans status är nu `Paid in full`. På `Summary` är `Accounts receivable` tillbaka på noll och på banken finns 5,700.00. Vinsten är fortfarande 700.00, eftersom betalningen bara gjorde om en tillgång (en fordran på kunden) till en annan (pengar).

## 7. Läs av resultatet

Din flik `Summary` bör visa:

| Balansräkning | | Resultaträkning | |
|---|--:|---|--:|
| Kontantkonto och motsvarande | 5,700.00 | Försäljning | 1,500.00 |
| Kapitalkonto | 5,000.00 | Hyra | 800.00 |
| Balanserade vinstmedel | 700.00 | Nettovinst (förlust) | 700.00 |

`Retained earnings` är Managers namn på vinst som företaget har behållit. Det är alltid lika med all vinst hittills, så balansräkningen balanserar: 5,700 i tillgångar, 5,000 från ägaren plus 700 som företaget har tjänat.

Klicka på vilken siffra som helst. Var och en öppnar transaktionerna bakom den.

## Vad du har lärt dig

- Pengar in är en **inbetalning** (Manager kallar den ”Kvitto”). Pengar ut är en **betalning**. Båda behöver ett bank- eller kontantkonto och ett konto som talar om vad pengarna gällde.
- En **faktura** till en kund bokför en intäkt den dag du fakturerar och en skuld som kunden har till dig. En **inbetalning** mot `Accounts receivable` reglerar skulden.
- Vissa konton skapas av Manager. Intäkts- och kostnadskonton skapar du själv.
- `Summary` visar alltid den aktuella ställningen. Inget behöver föras över till huvudboken eller stängas.

## Vart härnäst

- [Kom igång på riktigt](/start/setup-checklist/)
- [Bank- och kontantkonton](/banking/bank-accounts/)
- [Fakturor](/sales/sales-invoices/)
- [Bokföring på tio minuter](/concepts/the-big-picture/), om orden ovan var nya för dig
