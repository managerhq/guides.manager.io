---
title: "Ställ in valutor"
description: "Ange basvalutan, lägg upp utländska valutor och ange valutakurser."
sourceHash: "679d68fe80f9"
---
Valutainställningarna finns under `Settings` → `Currencies`. De består av tre delar: `Base Currency`, `Foreign Currencies` och `Exchange Rates`.

## Basvaluta

Den valuta som din bokföring och dina rapporter är i. Vanligtvis valutan i det land där du bedriver verksamhet och betalar skatt.

Öppna `Base Currency` och fyll i:

| Fält | Exempel |
|---|---|
| `Code` | USD |
| `Name` | US-dollar |
| Symbol före beloppet | $ |
| Symbol efter beloppet | (tomt) |
| Antal decimaler | 2 |

::: warning Ange den en gång för alla
Välj basvalutan innan du för in transaktioner och ändra den inte efteråt. Om du ändrar koden eller antalet decimaler senare räknas inga belopp om.
:::

## Utländska valutor

Öppna `Foreign Currencies` och klicka på `New Foreign Currency` för varje valuta som du handlar i. Fälten är desamma som för basvalutan.

Markera en valuta som `Inactive` när du slutar använda den.

När du lägger upp den första utländska valutan skapas kontot `Foreign exchange gains (losses)`, och valutafält börjar visas på bankkonton, kunder, leverantörer, medarbetare och specialkonton.

## Valutakurser

Öppna `Exchange Rates` och klicka på `New Exchange Rate`.

| Fält | Vad du anger |
|---|---|
| `Date` | Det datum som kursen gäller från |
| `Currency` | Den utländska valutan |
| `Exchange rate` | Hur många enheter av basvalutan en enhet av den utländska valutan är värd |

Formuläret lyder till exempel `1 EUR = [ ] USD`. Om du har kursen åt andra hållet använder du knappen bredvid fältet för att vända på den, så att det står `1 USD = [ ] EUR`.

### Hur kurserna används

- En kurs gäller **från sitt datum fram till nästa kurs** som du anger för den valutan. Du behöver inte en kurs för varje dag.
- När ett dokument behöver en kurs tar Manager den senaste på eller före dokumentets datum.
- När en rapport värderar ett utländskt saldo tar den den senaste på eller före rapportdatumet.

### Hur ofta du ska ange kurser

| Din situation | Ange kurser |
|---|---|
| En handfull utländska transaktioner per år | På datumet för varje transaktion, och vid årsslutet |
| Regelbunden utrikeshandel | Minst en gång i månaden, vid månadsslutet |
| Utländska banksaldon som har betydelse för ditt resultat | Varje gång du tar fram rapporter |

Ange alltid en kurs för din **balansdag**, så att balansräkningen värderar utländska saldon till balansdagskursen.

::: warning En saknad kurs betyder 1
Om Manager inte hittar någon kurs alls för en valuta används 1: en euro räknas som en dollar. Ingenting varnar dig. Om ett utländskt saldo ser helt fel ut kontrollerar du att valutan har valutakurser.
:::

### Hämta kurser

Gå till `Settings` → `Web Services` och aktivera valutakurstjänsten. Då visas en uppdateringsknapp bredvid fälten för valutakurs, som hämtar kursen för det aktuella datumet.

### Kontrollera kurserna på dokument

Varje dokument behåller den kurs som det sparades med. Listan `Exchange Rates` har kolumnen `Transactions`, som visar hur många transaktioner som faller inom perioden för varje kurs. Klicka på den för att jämföra varje transaktions egen kurs med kursen i tabellen, och för att uppdatera flera på en gång om du har angett kurser i efterhand.

## Märk vem och vad som är i utländsk valuta

På var och en av följande väljer du valutan i fältet `Currency`:

- [Bank- och kontantkonton](/banking/bank-accounts/)
- [Kunder](/sales/customers/)
- [Leverantörer](/purchases/suppliers/)
- [Medarbetare](/payroll/employees/)
- [Specialkonton](/assets/special-accounts/)

Lämna fältet tomt för basvalutan.

::: warning Välj valutan före den första transaktionen
Ange valutan för en kund, en leverantör eller ett bankkonto när du skapar posten. Om du ändrar den senare tolkas alla befintliga belopp för den posten om som belopp i den nya valutan.
:::

En kund som faktureras i två valutor behöver två kundposter, en per valuta.

## Ingångssaldon

Om du börjar med utländska saldon anger du kursen för varje valuta under `Settings` → `Starting Balances` → `Exchange Rates`. Den räknar om utländska ingångssaldon och är den kurs som används tills du anger en daterad kurs. Se [Ingångssaldon](/accountants/starting-balances/).
