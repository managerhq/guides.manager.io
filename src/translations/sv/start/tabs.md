---
title: "Välj dina flikar"
description: "Ett nytt företag har fyra flikar. Slå på de övriga när du behöver dem. Vilka du ska välja för vanliga slags företag."
sourceHash: "6e2cf40a48ff"
---
Manager kan mycket, och de flesta företag behöver bara en del av det. Därför visar ett nytt företag fyra flikar som alltid finns där:

- `Summary`: din ekonomiska ställning och ditt resultat i en överblick.
- `Journal Entries`: för bokföringsmässiga justeringar.
- `Reports`: alla rapporter.
- `Settings`: hur företaget är uppsatt.

Allt annat slås på med `Customize`.

## Slå på och av flikar

1. Klicka på `Customize` under flikarna till vänster.
2. Markera de flikar du vill ha.
3. Klicka på `Update`.

Vissa flikar syns i listan först när du har markerat den flik de är beroende av. `Receipts` och `Payments` kräver `Bank and Cash Accounts`. `Sales Invoices` kräver `Customers`. `Credit Notes` kräver `Sales Invoices`.

Att slå av en flik raderar aldrig något. En flik som innehåller poster fortsätter att synas även om du avmarkerar den.

## Förslag för olika slags företag

| Du är | Börja med de här flikarna |
|---|---|
| Frilansare eller konsult | `Bank and Cash Accounts`, `Receipts`, `Payments`, `Customers`, `Sales Invoices`. Se [Ett enmansföretag som säljer tjänster](/start/service-business/) |
| En butik som säljer kontant | `Bank and Cash Accounts`, `Receipts`, `Payments`, `Inventory Items`, `Suppliers`, `Purchase Invoices` |
| Ett handels- eller grossistföretag | Ovanstående plus `Customers`, `Sales Invoices`, `Sales Orders`, `Purchase Orders`, `Delivery Notes`, `Goods Receipts` |
| Ett företag med personal | Lägg till `Employees` och `Payslips` |
| Ett företag med utrustning eller fordon | Lägg till `Fixed Assets` och `Depreciation Entries` |
| Ett bolag med flera delägare, eller en ensam ägare som sätter in och tar ut pengar | Lägg till `Capital Accounts` |

Börja i liten skala. Du kan lägga till en flik när som helst, och tidigare poster påverkas inte.

Färre flikar ger också ett enklare program överallt annars. De konton, rapporter, inställningar och formulärfält som hör till en flik visas först när fliken är påslagen.

## Flikar du kanske inte behöver

| Flik | Du klarar dig utan den om |
|---|---|
| `Customers`, `Sales Invoices` | Alla betalar dig på plats. Registrera en inbetalning (Manager kallar den ”Kvitto”) och skriv köparens namn |
| `Suppliers`, `Purchase Invoices` | Du betalar allt när du köper det, även om säljaren ger dig en faktura. Registrera en betalning |
| `Sales Quotes`, `Sales Orders`, `Purchase Quotes`, `Purchase Orders` | Du behöver inte pappersarbetet. Inget av dem ändrar dina konton |
| `Inter Account Transfers` | Du har ett enda bank- eller kontantkonto |
| `Inventory Transfers` | Allt lager finns på ett ställe |
| `Production Orders` | Du köper allt du säljer färdigt |
| `Employees`, `Payslips` | Någon annan sköter dina löner och du bokför bara totalbeloppen |
| `Capital Accounts` | Företaget är ett aktiebolag med aktieägare. Se [Kapitalkonton](/assets/capital-accounts/) |

## Alla flikar

| Flik | Vad den är till för | Kräver |
|---|---|---|
| `Summary` | Balansräkning och resultaträkning på en skärm | Alltid påslagen |
| `Bank and Cash Accounts` | Dina bankkonton, kassor och kreditkort | |
| `Receipts` | Mottagna pengar | `Bank and Cash Accounts` |
| `Payments` | Utbetalda pengar | `Bank and Cash Accounts` |
| `Inter Account Transfers` | Pengar som flyttas mellan dina egna konton | `Bank and Cash Accounts` |
| `Bank Reconciliations` | Avstämning av din bokföring mot kontoutdragen från banken | `Bank and Cash Accounts` |
| `Expense Claims` | Företagskostnader som någon har betalat ur egen ficka | |
| `Customers` | Personer och företag som du säljer till på kredit | |
| `Sales Quotes` | Offerter som du skickar till kunder | `Customers` |
| `Sales Orders` | Order som kunder har lagt | `Customers` |
| `Sales Invoices` | Fakturor som du skickar till kunder | `Customers` |
| `Credit Notes` | Minskningar av vad en kund är skyldig | `Sales Invoices` |
| `Late Payment Fees` | Avgifter på förfallna fakturor | `Sales Invoices` |
| `Delivery Notes` | Varor som har lämnats över till kunder | `Customers` |
| `Billable Time` | Timmar som du har arbetat åt kunder och ska fakturera senare | `Sales Invoices` |
| `Withholding Tax Receipts` | Intyg om skatt som kunder har hållit inne från betalningar | `Sales Invoices` |
| `Suppliers` | Personer och företag som du köper från på kredit | |
| `Purchase Quotes` | Offerter som du får eller begär från leverantörer | `Suppliers` |
| `Purchase Orders` | Order som du lägger hos leverantörer | `Suppliers` |
| `Purchase Invoices` | Fakturor som du får från leverantörer | `Suppliers` |
| `Debit Notes` | Minskningar av vad du är skyldig en leverantör | `Purchase Invoices` |
| `Goods Receipts` | Varor som har kommit från leverantörer | `Suppliers` |
| `Inventory Items` | Varor som du köper, tillverkar och säljer | |
| `Inventory Transfers` | Lager som flyttas mellan lagerplatser | `Inventory Items` |
| `Inventory Write-offs` | Lager som har försvunnit, skadats eller förbrukats | `Inventory Items` |
| `Production Orders` | Material som blir färdiga varor | `Inventory Items` |
| `Projects` | Intäkter och kostnader för enskilda uppdrag | |
| `Employees` | De personer du betalar lön till | |
| `Payslips` | Vad varje medarbetare har tjänat under en löneperiod | `Employees` |
| `Investments` | Aktier och andra värdepapper som företaget äger | |
| `Fixed Assets` | Utrustning, fordon, byggnader | |
| `Depreciation Entries` | Den årliga förslitningen av anläggningstillgångar | `Fixed Assets` |
| `Intangible Assets` | Programvara, licenser, patent | |
| `Amortization Entries` | Den årliga förbrukningen av immateriella tillgångar | `Intangible Assets` |
| `Capital Accounts` | Varje ägares andel i företaget | |
| `Special Accounts` | Lån, depositioner och andra konton som du behöver många av | |
| `Journal Entries` | Manuella debet- och kreditposter | Alltid påslagen |
| `Folders` | Gruppering av poster som hör ihop | |
| `Reports` | Alla rapporter | Alltid påslagen |
| `Settings` | Uppsättning | Alltid påslagen |

Varje flik förklaras i sin egen guide. Se [Alla flikar](/reference/tabs/) för länkar.
