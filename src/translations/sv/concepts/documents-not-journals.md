---
title: "Så sköter Manager bokföringen åt dig"
navTitle: "Så sköter Manager bokföringen"
description: "Du registrerar det som hände som en inbetalning, en betalning eller en faktura. Manager gör om det till dubbel bokföring. Så här hänger de två ihop."
sourceHash: "1e9c951303ec"
---
Äldre bokföringssystem, och de flesta läroböcker, utgår från grundboken: du skriver en bokföringspost och för sedan över den till huvudboken. Manager arbetar åt andra hållet. Du registrerar **det som hände**, med det slags dokument som ett företag redan har, och Manager härleder bokföringsposten.

## Du registrerar dokument

| Vad som hände | Vad du registrerar i Manager | Flik |
|---|---|---|
| Pengar kom in på ett bank- eller kontantkonto | En inbetalning (Manager kallar den ”Kvitto”) | `Receipts` |
| Pengar lämnade ett bank- eller kontantkonto | En betalning | `Payments` |
| Du flyttade pengar mellan dina egna konton | En inbördes kontoöverföring | `Inter Account Transfers` |
| Du fakturerade en kund som betalar senare | En faktura | `Sales Invoices` |
| En leverantör fakturerade dig och du betalar senare | En inköpsfaktura | `Purchase Invoices` |
| Du gav en kund pengar tillbaka eller minskade vad kunden är skyldig | En kreditnota | `Credit Notes` |
| En leverantör minskade vad du är skyldig | En debetnota | `Debit Notes` |
| Någon betalade en företagskostnad ur egen ficka | Ett kostnadsutlägg | `Expense Claims` |
| Du räknade ut en medarbetares lön | En lönespecifikation | `Payslips` |
| Allt som inte passar någon annanstans | En journalpost | `Journal Entries` |

Varje flik slås på först när du behöver den. Ett företag som säljer kontant och inte har något lager kan klara sig med `Bank and Cash Accounts`, `Receipts` och `Payments` och inget annat. Se [Välj dina flikar](/start/tabs/).

## Manager skapar bokföringsposterna

Varje dokument har ett fast mönster. Några exempel, vart och ett på beloppet 100 utan moms:

**En betalning av hyra från bankkontot**

| Konto | Debet | Kredit |
|---|--:|--:|
| Hyra | 100.00 | |
| Kontantkonto och motsvarande | | 100.00 |

**En faktura för konsulttjänster**

| Konto | Debet | Kredit |
|---|--:|--:|
| Kundfordringar | 100.00 | |
| Konsultintäkter | | 100.00 |

**En inbetalning från samma kund, som betalar fakturan**

| Konto | Debet | Kredit |
|---|--:|--:|
| Kontantkonto och motsvarande | 100.00 | |
| Kundfordringar | | 100.00 |

På dokumenten valde du bara ”vilket bankkonto”, ”vilken kund” och ”vilket intäkts- eller kostnadskonto”. Den andra sidan följde av dokumentets slag.

Hela listan finns i [Vad varje transaktion bokför](/reference/postings/).

## Huvudboken är alltid aktuell

Manager lagrar inga huvudboksposter. Programmet räknar fram dem ur dina dokument varje gång det visar en siffra. Av det följer tre användbara saker:

- **Det finns inget steg där du ”bokför” i efterhand.** Ett dokument påverkar rapporterna i samma ögonblick som du sparar det.
- **En ändring rättar allt.** Om du ändrar beloppet, datumet eller kontot på en gammal faktura visar varje rapport ändringen. Det finns inget att vända och registrera på nytt.
- **Att radera tar verkligen bort.** Ett raderat dokument lämnar inga spår i kontona.

Den friheten är skälet till att Manager också har ett [låsdatum](/accountants/lock-date/): när en period är slutgiltig låser du den så att ingen ändrar den av misstag.

## Se posterna bakom vilken siffra som helst

På fliken `Summary` är varje saldo en länk. Klicka på siffran bredvid `Accounts receivable`, så visar Manager vem som är skyldig pengarna. Klicka på en kunds saldo, så räknas de fakturor och inbetalningar upp som det består av. Klicka på siffran bredvid ett kostnadskonto, så ser du alla transaktioner på det, med kolumnerna `Debit` och `Credit`.

När en siffra ser fel ut är det så här du tar reda på varför: klicka på den, och fortsätt klicka tills du kommer fram till dokumentet.

## Konton som du aldrig behöver skapa

Vissa konton dyker upp av sig själva när du börjar använda en funktion:

| När du lägger till | Lägger Manager till kontot |
|---|---|
| Ett bank- eller kontantkonto | `Cash & cash equivalents` |
| En kund | `Accounts receivable` |
| En leverantör | `Accounts payable` |
| En lagerartikel | `Inventory on hand`, `Inventory - sales`, `Inventory - cost` |
| En medarbetare | `Employee clearing account` |
| En anläggningstillgång | `Fixed assets, at cost`, `Fixed assets, accumulated depreciation` |
| En momskod | `Tax payable` |

Vart och ett är en enda rad i balansräkningen som summerar många mindre saldon. `Accounts receivable` är summan av vad alla kunder är skyldiga; beloppet för varje kund finns på fliken `Customers`. Redovisningskonsulter kallar dem **kontrollkonton** eller samlingskonton. Du kan byta namn på dem och du kan dela upp dem, men du kan inte radera dem så länge funktionen används. Mer i [Kontrollkonton](/accountants/control-accounts/).

Intäkts- och kostnadskontona utformar du själv. Se [Kontoplan](/accountants/chart-of-accounts/).

## När Manager inte vet var något ska hamna

Om du sparar en rad utan att välja konto hamnar beloppet på ett konto som heter `Suspense`. Det visas på fliken `Summary` bara när det innehåller något. Se det som en att göra-lista: klicka på saldot, öppna varje transaktion och välj rätt konto. En färdig bokföring har inget saldo på `Suspense`. Se [Kontot Avräkningskonto](/accountants/suspense/).
