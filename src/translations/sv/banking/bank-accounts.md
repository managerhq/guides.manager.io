---
title: "Bank- och kontantkonton"
description: "Lägg upp dina bankkonton, kassor och kreditkort, och förstå de saldon som Manager visar för vart och ett."
sourceHash: "cf1b30d7cb99"
---
Ett bank- eller kontantkonto i Manager är varje ställe där företaget förvarar pengar: ett företagskonto, ett sparkonto, en butikskassa, en handkassa, en betaltjänst som PayPal eller ett kreditkort. Manager behandlar alla på samma sätt.

Slå på fliken `Bank and Cash Accounts` med `Customize` om du inte redan har gjort det.

## Lägg upp ett konto

1. Öppna `Bank and Cash Accounts` och klicka på `New Bank or Cash Account`.
2. Fyll i formuläret och klicka på `Create`.

| Fält | Vad du anger |
|---|---|
| `Name` | Vad du kallar kontot, till exempel ”ANZ företagskonto” eller ”Butikskassa” |
| `Code` | Valfri kort kod |
| `Currency` | Visas bara om du har utländska valutor. Lämna tomt för din basvaluta |
| `Division` | Visas bara om du använder avdelningar |
| `Control account` | Visas bara om du har skapat egna kontrollkonton för bankkonton. Använd det för att visa ett kreditkort som en skuld: se [Kontrollkonton](/accountants/control-accounts/) |
| `International Bank Account Number (IBAN)` | Kryssa i för att ange IBAN |
| `Can have pending transactions` | Kryssa i för konton där en betalning kan registreras innan banken har behandlat den. Förklaras nedan |
| `Credit limit` | Kryssa i för att ange en checkräkningskredit eller en kortgräns |
| `Inactive` | Döljer ett avslutat konto i listorna |

Ett nytt konto har saldot noll. För att lägga in de pengar som redan finns på det går du till `Settings` → `Starting Balances` → `Bank and Cash Accounts`. Se [Ingångssaldon](/accountants/starting-balances/).

::: note Lägg bara upp konton som tillhör företaget
Lägg inte upp ett privat bankkonto eller ett privat kort som bara används för företaget då och då. Registrera i stället det som köptes med det som ett [kostnadsutlägg](/purchases/expense-claims/).
:::

När du lägger upp ditt första konto skapas två konton i din kontoplan: `Cash & cash equivalents`, som summerar alla dina bank- och kontantkonton i balansräkningen, och `Inter Account Transfers`, som förklaras i [Överföringar mellan konton](/banking/transfers/).

## Pengar in, pengar ut

Tre flikar registrerar rörelser på ett bank- eller kontantkonto:

| Flik | Registrerar |
|---|---|
| `Receipts` | Pengar som har tagits emot |
| `Payments` | Pengar som har betalats ut |
| `Inter Account Transfers` | Pengar som har flyttats från ett av dina konton till ett annat |

Se [Inbetalningar och betalningar](/banking/receipts-and-payments/).

## Kolumnerna

| Kolumn | Betydelse |
|---|---|
| `Uncategorized Receipts`, `Uncategorized Payments` | Importerade transaktioner som fortfarande saknar konto. Klicka på siffran för att ta hand om dem |
| `Cleared balance` | Summan av de transaktioner som banken har behandlat. Den ska stämma med ditt kontoutdrag |
| `Pending deposits` | Pengar som du har registrerat som mottagna men som banken ännu inte har behandlat |
| `Pending withdrawals` | Betalningar som du har registrerat men som banken ännu inte har behandlat |
| `Actual balance` | `Cleared balance` + `Pending deposits` − `Pending withdrawals`. Vad som finns på kontot när allt har gått igenom. Det här är saldot i din bokföring |
| `Last Bank Reconciliation` | Datumet för kontots senaste bankavstämning |

Använd `Edit columns` för att välja vilka som visas.

## Väntande och behandlade transaktioner

Vissa transaktioner tar tid. Du skriver ut en check den 28:e och leverantören löser in den den 4:e. Du tar emot kortbetalningar på fredagen och pengarna kommer in på ditt konto på måndagen.

Om `Can have pending transactions` är ikryssat på kontot har varje inbetalning (Manager kallar den ”Kvitto”), betalning och överföring som rör kontot ett fält som heter `Cleared`:

| Val | Betydelse |
|---|---|
| `On the same date` | Banken behandlade transaktionen på transaktionsdatumet |
| `On a later date` | Ange det datum då den syntes på kontoutdraget. Lämna datumet tomt så länge du fortfarande väntar: transaktionen har då statusen `Pending` |

I din bokföring räknas transaktionen från sitt eget datum. När du jämför med kontoutdraget räknas den från det datum då banken behandlade den. Det är den skillnaden som gör att [bankavstämningen](/banking/reconciliation/) fungerar.

För en butikskassa lämnar du `Can have pending transactions` okryssat. Kontanter är aldrig väntande. Du kan också lämna det okryssat för ett bankkonto som du bara fyller på genom att importera kontoutdrag: importerade transaktioner räknas alltid som behandlade på sitt eget datum.

### När en väntande transaktion har gått igenom

På fliken `Bank and Cash Accounts` klickar du på beloppet under `Pending deposits` eller `Pending withdrawals` för kontot. Manager listar de transaktioner som fortfarande väntar. Klicka på `Edit` för den som har nått banken och ange datumet från kontoutdraget.

## Kontantkonton

Skapa ett kontantkonto för varje ställe där du förvarar kontanter: ”Butikskassa”, ”Handkassa”. Registrera kontantförsäljning som inbetalningar till kassan, och när du sätter in dagskassan på banken registrerar du det som en överföring mellan konton från kassan till bankkontot.

Räkna kontanterna regelbundet och jämför med saldot i Manager. Om de skiljer sig åt registrerar du en betalning (för lite i kassan) eller en inbetalning (för mycket i kassan) mot ett konto som till exempel ”Kassadifferenser”.

## Kreditkort

Ett kreditkort som tillhör företaget är ett bankkonto med negativt saldo. Köp är betalningar från kortet, så saldot minskar. Återbetalningar och betalning av kortfakturan för upp det igen.

1. Lägg upp kortet som ett bankkonto. Kryssa i `Credit limit` för att ange kortets kreditgräns.
2. Registrera varje köp som en betalning från kortet.
3. Registrera betalningen av kortfakturan som en överföring mellan konton från ditt bankkonto till kortet.

Om du redan var skyldig pengar på kortet när du började använda Manager anger du dess ingångssaldo som ett negativt belopp.

Du kan visa kortet i balansräkningen på två sätt. Båda är korrekta.

| Var kortet visas | Hur | Bra för |
|---|---|---|
| Inom `Cash & cash equivalents`, som en minskning | Gör ingenting. Det här är standardinställningen | Att med en blick se hur mycket pengar du har kvar när kortet är betalt |
| Som en skuld | Skapa ett eget kontrollkonto för bankkonton under skulder, till exempel med namnet ”Kreditkort”, och välj det i `Control account` på kortet. Se [Kontrollkonton](/accountants/control-accounts/) | Att se vad du har och vad du är skyldig var för sig. Bättre om du inte betalar hela kortskulden varje månad |

På fliken `Bank and Cash Accounts` är kortets saldo negativt i båda fallen. Under skulder på fliken `Summary` visas samma saldo som ett positivt belopp som du är skyldig.

## Importera kontoutdrag i stället för att skriva in

Om din bank låter dig ladda ner kontoutdrag kan du importera dem och kategorisera raderna i stället för att föra in varje inbetalning och betalning för hand. Se [Importera kontoutdrag](/banking/import-bank-statements/).
