---
title: "Fliken Sammanfattning"
description: "Så läser du den första skärmen i varje företag, ställer in perioden den omfattar och använder den för att hitta problem."
sourceHash: "8e867a6b164a"
---
`Summary` är den första fliken i varje företag. Den visar dina två viktigaste finansiella rapporter sida vid sida, alltid aktuella:

| Till vänster: `Balance Sheet` | Till höger: `Profit and Loss Statement` |
|---|---|
| Vad företaget har och är skyldigt | Vad det tjänade och förbrukade |
| `Assets`, `Liabilities`, `Equity` | Intäkter, kostnader, `Net profit (loss)` |
| En ställning en viss dag | En summa över en period |

Kontona och deras ordning kommer från din [kontoplan](/accountants/chart-of-accounts/).

## Så läser du den

Börja med fem tal.

| Titta på | Det visar |
|---|---|
| `Net profit (loss)` | Om företaget gick med vinst eller förlust under perioden |
| `Cash & cash equivalents` | Hur mycket pengar du har |
| `Accounts receivable` | Hur mycket kunderna är skyldiga dig |
| `Accounts payable` | Hur mycket du är skyldig leverantörerna |
| Summan av `Equity` | Vad som skulle bli kvar till ägarna om allt såldes och alla skulder betalades till bokfört värde |

Två kontroller av att bokföringen är i ordning:

- Tillgångar = Skulder + Eget kapital. Det gäller alltid i Manager.
- Det finns ingen rad för `Suspense`. Om den finns är något ofärdigt: se [Kontot Avräkningskonto](/accountants/suspense/).

Om orden är nya för dig, läs [Bokföring på tio minuter](/concepts/the-big-picture/).

## Varje tal är en länk

Klicka på vilket saldo som helst för att se vad det består av.

- `Accounts receivable` → listan över kunder med saldon → en kunds fakturor och betalningar → dokumentet.
- Ett kostnadskonto → varje transaktion som bokförts på det.
- `Retained earnings` → intäkts- och kostnadsbokningarna bakom det.

Knappen `Transactions` listar varje bokning i företaget.

## Ställ in perioden

Ett nytt företag visar allt som någonsin har registrerats. Det går bra det första året. Därefter skulle resultaträkningssidan visa alla år hoplagda, så du ställer in en period.

1. Klicka på `Edit` bredvid rubriken på fliken `Summary`.
2. Kryssa i `Show balances for specified period`.
3. Ange `From`: den första dagen i ditt innevarande räkenskapsår.
4. Låt `To` stå kvar på dagens datum, eller välj ett datum. Med dagens datum är skärmen alltid aktuell, och transaktioner med framtida datum utelämnas tills deras dag kommer.
5. Klicka på `Update`.

Balansräkningen visas då per datumet i `To`, och resultaträkningen omfattar tiden från `From` till `To`.

I början av varje räkenskapsår går du tillbaka och flyttar fram datumet i `From`. Mer än så krävs inte för att börja ett nytt år i Manager: se [Årsskiftet](/accountants/year-end/).

::: tip Har du bytt från ett annat system?
Om du har lagt in gamla obetalda fakturor daterade före ditt startdatum ska du ställa in perioden direkt. Annars räknas intäkterna på de gamla fakturorna in i den vinst som visas.
:::

## Andra alternativ i formuläret Redigera

| Alternativ | Vad det gör |
|---|---|
| `Show balances on cash basis` | Utelämnar obetalda fakturor, så att intäkter och kostnader räknas när de betalas. Påverkar bara visningen. Se [Vinst är inte pengar](/concepts/profit-vs-cash/) |
| `Show account codes` | Visar varje kontos kod bredvid namnet |
| `Exclude zero balances` | Döljer konton som är tomma |
| `Groups to collapse` | Visar de valda grupperna som en rad var, så att skärmen blir kortare |

## Balanserade vinstmedel och nettovinst

`Retained earnings` till vänster innehåller redan det belopp för `Net profit (loss)` som visas till höger. Vinsten tillhör ägarna, så den är en del av eget kapital från det ögonblick den tjänas in. Manager har inget steg som ”för över” den vid årsskiftet.

## Sammanfattning är inte en rapport som du skickar

Det är en arbetsskärm. För en rapport att skriva ut, e-posta eller lämna till en bank använder du fliken `Reports`: se [Finansiella rapporter](/reports/financial-statements/).

## Dölja siffror

Två små ikoner nära arbetsytans överkant är till hjälp när någon tittar över axeln på dig eller när du delar din skärm: den ena fäller ihop fliklistan, den andra döljer de finansiella siffrorna.
