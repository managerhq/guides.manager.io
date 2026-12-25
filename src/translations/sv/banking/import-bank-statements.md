---
title: "Importera kontoutdrag"
description: "Ladda ner en kontoutdragsfil från din bank, importera den och gör raderna till kategoriserade inbetalningar och betalningar."
sourceHash: "620e975c6a2b"
---
I stället för att skriva in varje inbetalning och betalning kan du ladda ner en fil från din bank och låta Manager skapa dem. Sedan talar du om för Manager vad var och en avsåg.

## 1. Ladda ner en fil från din bank

Leta efter ”exportera” eller ”ladda ner transaktioner” i din internetbank. Välj ett av de här formaten om det erbjuds:

| Format | Filändelse | Kommentar |
|---|---|---|
| OFX, QFX, QBO | `.ofx`, `.qfx`, `.qbo` | Pålitligt |
| QIF | `.qif` | Pålitligt |
| MT940 | `.sta`, `.swi`, `.940` | Pålitligt |
| CAMT.052, CAMT.053 | `.camt052`, `.camt053`, `.xml` | Pålitligt |
| IIF | `.iif` | Pålitligt |
| CSV | `.csv` | Fungerar om filen har en rubrikrad. Se nedan |

Kontoutdrag i PDF-format kan inte importeras.

### Om du använder CSV

En CSV-fil är en enkel tabell, och bankerna ställer upp sina på olika sätt. Manager behöver:

- En första rad med kolumnrubriker.
- En datumkolumn, med till exempel rubriken ``Date`` eller ``Transaction Date``.
- En beloppskolumn, med till exempel rubriken ``Amount``. Eller två kolumner, ``Debit`` och ``Credit``.
- Om du vill även ``Description``, ``Payee`` och ``Reference``.

Om din banks fil har andra rubriker öppnar du den i ett kalkylprogram, byter namn på rubrikerna och sparar den som CSV igen.

En CSV-fil talar inte om ifall 03/04 är den 3 april eller den 4 mars. Manager räknar ut det med hjälp av alla datum i filen. En fil som bara täcker de första tolv dagarna i en månad ger ingenting att gå på, så kontrollera datumen när du har importerat en sådan. Använd CSV bara om din bank inte erbjuder något av de andra formaten.

## 2. Importera

1. Öppna `Bank and Cash Accounts`.
2. Klicka på `Import bank statement`.
3. Välj bankkontot och filen. Klicka på `Next`.
4. Manager visar en sammanställning: saldot före och efter, hur många transaktioner som kommer att importeras och hur många som kändes igen som redan importerade.
5. Klicka på `Import`.

Du kan också börja inifrån ett konto: klicka på kontots `Cleared balance` och sedan på `Import bank statement`. Kontot är då redan valt.

Pengar in blir en inbetalning (Manager kallar den ”Kvitto”). Pengar ut blir en betalning. Båda skapas utan konto och är alltså **okategoriserade**.

Var och en får datum, beskrivning och referens från kontoutdraget och räknas som behandlad av banken på sitt eget datum. Vem som betalade, eller vem som fick betalt, lämnas tomt, eftersom ett kontoutdrag inte säger om ett namn är en kund, en leverantör eller ingetdera. Fyll i `Paid by` eller `Payee` med en bankregel eller genom att redigera transaktionen.

### Överlappande kontoutdrag är ofarliga

Om en rad i filen har samma datum och belopp som en transaktion som redan finns på bankkontot och är behandlad av banken, betraktar Manager den som redan importerad och hoppar över den. Du kan alltså ladda ner ”de senaste 30 dagarna” varje vecka utan att få dubbletter.

Samma kontroll kan i sällsynta fall hoppa över en rad som inte är en dubblett. Om två olika transaktioner på samma belopp behandlades av banken samma dag och du redan hade fört in en av dem för hand, kan Manager inte avgöra vilken av de två som filens rader avser. Kontrollera antalet transaktioner som kändes igen som redan importerade innan du klickar på `Import`, och jämför `Cleared balance` med kontoutdraget efteråt.

### Låsdatum

Rader som är daterade på eller före [låsdatumet](/accountants/lock-date/) hoppas över.

## 3. Kategorisera

Efter en import visar fliken `Bank and Cash Accounts` antal under `Uncategorized Receipts` och `Uncategorized Payments`. Tills du har tagit hand om dem ligger beloppen på kontot `Suspense`.

Klicka på ett antal. Manager listar de okategoriserade transaktionerna för det kontot.

För varje rad finns det tre möjligheter:

| Situation | Vad du gör |
|---|---|
| En bankregel matchar | Manager visar det konto som regeln föreslår. Kryssa i raden |
| Ingen regel matchar och den här typen av transaktion kommer att återkomma | Skapa en regel utifrån raden. Den fylls i med radens beskrivning åt dig. Se [Bankregler](/banking/bank-rules/) |
| En engångspost | Öppna transaktionen med `Edit` och välj kontot |

När du har kryssat i de rader vars förslag är rätt klickar du på `Batch Update`. Manager sätter de föreslagna kontona på alla på en gång.

Gör likadant för betalningarna.

## 4. Ta hand om särskilda rader

Vissa rader är inte vanliga intäkter eller kostnader.

| Rad på kontoutdraget | Hur du kategoriserar den |
|---|---|
| En kund som betalar en faktura | `Accounts receivable` → kunden. Låt fakturan stå på automatiskt val, eller välj den |
| Du betalar en leverantörs faktura | `Accounts payable` → leverantören |
| En överföring till eller från ett annat av dina konton | `Inter Account Transfers`. Se [Överföringar mellan konton](/banking/transfers/) |
| Utbetalda löner | `Employee clearing account` → medarbetaren |
| Ägarens uttag eller insättningar | `Capital Accounts` → ägaren |
| En insättning som täcker flera fakturor | Redigera inbetalningen och lägg till en rad per faktura |

::: warning Registrera det inte två gånger
Om du redan har fört in en inbetalning för hand för en kundbetalning, och samma betalning sedan kommer in i en import med ett annat datum, får du den två gånger. För antingen in betalningar för hand eller förlita dig på importer för ett visst konto. Om du gör båda delarna ska du se till att den handinförda transaktionens belopp och datum för bankens behandling stämmer med kontoutdraget, så att Manager känner igen raden som redan importerad.
:::

::: tip Import sparar skrivarbete, inte kontroll
Läs igenom vad som importerades och hur det kategoriserades. En regel kan matcha en transaktion som du inte hade i tankarna när du skrev den.
:::

## 5. Kontrollera saldot

När du har kategoriserat jämför du kontots `Cleared balance` med det utgående saldot på ditt kontoutdrag. De ska vara lika. Dokumentera det sedan formellt med en [bankavstämning](/banking/reconciliation/).

## Ångra en import

Om du importerade fel fil eller till fel konto öppnar du `History` uppe till höger i företaget och ångrar importen därifrån. Eller använd `Batch Delete` på flikarna `Receipts` och `Payments` för att ta bort de transaktioner som importen skapade.
