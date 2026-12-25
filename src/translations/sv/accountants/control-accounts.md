---
title: "Kontrollkonton"
description: "Raderna i balansräkningen som summerar dina kunder, leverantörer, bankkonton och andra reskontror, och hur du delar upp dem."
sourceHash: "9ddcd3f29660"
---
Ett kontrollkonto är en rad i balansräkningen som står för många enskilda saldon.

::: owner
`Accounts receivable` i din balansräkning säger att kunderna är skyldiga dig 12,400 sammanlagt. Raden säger inte vilka. Det gör fliken `Customers`: varje kund har sitt eget saldo, och saldona blir tillsammans 12,400. Raden i balansräkningen är kontrollkontot. Listan över kunder bakom den kallas en reskontra.
:::

## Kontrollkontona som Manager skapar

| Reskontra (flik) | Standardkontrollkonto | Var det ligger |
|---|---|---|
| `Bank and Cash Accounts` | `Cash & cash equivalents` | Tillgångar |
| `Customers` | `Accounts receivable` | Tillgångar |
| `Suppliers` | `Accounts payable` | Skulder |
| `Inventory Items` | `Inventory on hand` | Tillgångar |
| `Fixed Assets` | `Fixed assets, at cost` och `Fixed assets, accumulated depreciation` | Tillgångar |
| `Intangible Assets` | `Intangible assets, at cost` och `Intangible assets, accumulated amortization` | Tillgångar |
| `Investments` | `Investments` | Tillgångar |
| `Employees` | `Employee clearing account` | Skulder |
| `Capital Accounts` | `Capital Accounts` | Eget kapital |
| `Special Accounts` | `Special Accounts` | Tillgångar |

Vart och ett dyker upp när du lägger till den första posten på dess flik.

## Använda ett kontrollkonto i en transaktion

När du väljer ett kontrollkonto på en rad frågar Manager vilket underkonto du menar:

- `Accounts receivable` frågar efter `Customer` och, om du vill, `Invoice`.
- `Accounts payable` frågar efter `Supplier` och, om du vill, `Invoice`.
- `Fixed assets, at cost` frågar efter `Fixed asset`.
- `Capital Accounts` frågar efter kapitalkontot.
- `Employee clearing account` frågar efter `Employee`.

Om du lämnar underkontot tomt kan Manager inte veta vems saldo som ska ändras och bokför beloppet på `Suspense`.

## Varför du kan vilja ha fler än ett

Standardinställningen ger dig en rad per reskontra. Ibland räcker det inte:

| Situation | Egna kontrollkonton att skapa |
|---|---|
| Ett kreditkort är en skuld, inte en tillgång | Ett kontrollkonto ”Kreditkort” bland skulderna, för bankkonton |
| Du vill att varje bank visas på en egen rad | Ett kontrollkonto per bank |
| Lån till och från närstående parter, förda som specialkonton | ”Lånefordringar” under tillgångar och ”Låneskulder” under skulder |
| Fordon och maskiner visas var för sig | ”Fordon, anskaffningsvärde”, ”Maskiner, anskaffningsvärde” och motsvarande konton för ackumulerade avskrivningar |
| Råvaror och färdiga varor visas var för sig | Två kontrollkonton för lager |
| Kundfordringar och övriga fordringar | Två kontrollkonton för kunder |
| Löneskulder och personallån | Två kontrollkonton för medarbetare |

## Skapa ett eget kontrollkonto

1. Gå till `Settings` → `Control Accounts`.
2. Välj vilket slags reskontra det ska gälla.
3. Klicka på `New Control Account`.
4. Fyll i `Name` och, om du vill, `Code`, och välj den `Group` i balansräkningen där kontot hör hemma. Klicka på `Create`.

## Koppla poster till det

Så snart det finns minst ett eget kontrollkonto för en reskontra har varje post i den reskontran ett fält `Control account` i sitt formulär.

1. Öppna posten med `Edit`: bankkontot, kunden, anläggningstillgången och så vidare.
2. Välj kontrollkontot i `Control account`.
3. Klicka på `Update`.

Om du lämnar fältet tomt ligger posten kvar på standardkontrollkontot. Anläggningstillgångar har två fält, ett för anskaffningsvärdet och ett för de ackumulerade avskrivningarna.

Alla postens transaktioner, tidigare och kommande, flyttas genast till det nya kontrollkontot. Om ingen post längre använder standardkontrollkontot försvinner det ur kontoplanen. Det är fortfarande standard: en ny post med fältet `Control account` tomt tar fram det igen.

::: example Anläggningstillgångar per kategori
Ett företag vill ha mark och byggnader, motorfordon och inventarier på separata rader, var och en med sina egna ackumulerade avskrivningar.

1. Skapa under `Settings` → `Control Accounts` tre kontrollkonton för anläggningstillgångar till anskaffningsvärde: ”Mark och byggnader”, ”Motorfordon” och ”Inventarier”.
2. Skapa tre till för ackumulerade avskrivningar: ”Mark och byggnader, ackumulerade avskrivningar” och på samma sätt för de två andra.
3. Lägg alla sex i samma grupp i balansräkningen, så att varje rad med anskaffningsvärde står intill sin avskrivningsrad.
4. Redigera varje tillgång på fliken `Fixed Assets` och välj dess två kontrollkonton.
:::

::: example Ett kreditkort
1. `Settings` → `Control Accounts`, slaget bankkonton, `New Control Account`, namn ”Kreditkort”, grupp `Liabilities`.
2. `Bank and Cash Accounts` → `New Bank or Cash Account`, namn ”Företagets Visa”, `Control account` ”Kreditkort”.
3. Registrera kortköp som betalningar från ”Företagets Visa”. Registrera en avbetalning på kortskulden som en inbördes kontoöverföring från ditt bankkonto till ”Företagets Visa”.

Kortets saldo visas nu under skulder.
:::

## När du inte längre behöver ett

Öppna kontrollkontot med `Edit` och kryssa i `Inactive`. Det döljs i vallistor och behåller sin historik. Bara kontrollkonton som du själv har skapat kan göras inaktiva, inte de inbyggda.
