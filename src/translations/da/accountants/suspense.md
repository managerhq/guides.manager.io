---
title: "Kontoen »Til kontrolkonto«"
description: "Hvad »Til kontrolkonto« er, hvad der får beløb til at havne på den, og hvordan du får den tømt."
sourceHash: "a7119c5a9774"
---
`Suspense` er der, hvor Manager lægger et beløb, når det ikke ved, hvor beløbet hører hjemme. Den lader dig gemme ufærdigt arbejde, uden at bøgerne kommer ud af balance.

Den vises på fanen `Summary`, under `Equity`, kun når den har en saldo. **Et færdigt regnskab har ingen linje med »Til kontrolkonto«.**

Du kan ikke oprette, omdøbe, flytte eller slette `Suspense`, og den står ikke i kontoplanen. Overalt hvor en formular viser `Suspense` med gråt i et tomt kontofelt, er det dér, beløbet havner, indtil du vælger noget.

## Hvad der får beløb til at havne på »Til kontrolkonto«

| Årsag | Sådan retter du det |
|---|---|
| En linje på en indbetaling (i Manager: »Kvittering«), betaling eller faktura har hverken `Account` eller `Item` | Åbn bilaget, og vælg kontoen |
| Importerede banktransaktioner, der endnu ikke er kategoriseret | Kategorisér dem: se [Importér kontoudtog](/banking/import-bank-statements/) |
| En linje bruger en samlekonto, men underkontoen mangler, for eksempel `Accounts receivable` uden kunde eller `Fixed assets, at cost` uden aktiv | Vælg kunden, leverandøren, aktivet, medarbejderen eller en anden underkonto |
| En postering, hvor debet og kredit ikke er lige store | Ret posteringen |
| En indbetaling eller betaling med flueben i `Fixed total`, hvor linjerne ikke summerer til totalen | Ret linjerne eller totalen |
| En indbetaling eller betaling, hvor der ikke er valgt en bankkonto | Vælg kontoen |
| En ikke lagerført vare, der ikke har fået angivet en konto | Angiv kontoen på varen under `Settings` → `Non-inventory Items` |
| En lønart, der ikke har fået angivet en konto | Angiv kontoen under `Settings` → `Payslip Items` |
| Et udgiftsbilag, hvor intet er valgt i `Paid by` | Åbn udgiftsbilaget, og vælg, hvem der betalte |

## Få den tømt

1. Klik på saldoen for `Suspense` på fanen `Summary`.
2. Manager viser alle de transaktioner, der bidrager til den.
3. Åbn hver enkelt med `Edit`, og gør den færdig.

Når den sidste er rettet, forsvinder linjen.

::: warning Tøm ikke »Til kontrolkonto« med en postering
En postering, der flytter saldoen et andet sted hen, får linjen til at forsvinde og efterlader hver eneste fejlbehæftede transaktion, som den var. Så er både balancen og resultatopgørelsen forkerte, og problemerne er langt sværere at finde. Ret selve transaktionerne.
:::

::: tip Mange på én gang
Står snesevis af transaktioner på »Til kontrolkonto« af samme årsag, for eksempel hundredvis af importerede banklinjer, så ret dem ikke én ad gangen. Brug [bankregler](/banking/bank-rules/) til importerede linjer eller `Batch Update` til alt andet. Se [Lister og masseværktøjer](/customize/lists-and-bulk-tools/).
:::

## Bør jeg nogensinde bogføre på »Til kontrolkonto« med vilje?

Af og til, kortvarigt. Kommer der penge ind, og ved du endnu ikke, hvad de er for, er det bedre at registrere dem uden konto end at gætte: de bliver stående på `Suspense`, hvor du ikke kan glemme dem. Gå tilbage og ret det, når du ved besked.

Brug den ikke som et blivende hjem for noget, og få den tømt, inden du udarbejder rapporter til en angivelse til skattemyndighederne eller til din revisor.
