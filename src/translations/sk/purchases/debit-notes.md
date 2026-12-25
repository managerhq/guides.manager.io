---
title: "Ťarchopisy"
description: "Zaevidujte zníženie sumy, ktorú dlhujete dodávateľovi, pri vrátení tovaru, chybne vyúčtovanej cene a dodatočných zľavách."
sourceHash: "c7f8e7cf32bd"
---
Ťarchopis je na strane nákupov obdobou dobropisu. Znižuje sumu, ktorú dlhujete dodávateľovi, a zároveň znižuje náklad alebo zásoby, ktoré ste zaevidovali.

Dodávatelia doklad, ktorý vám posielajú, zvyčajne nazývajú „dobropis“, pretože z ich pohľadu ním naozaj je. V Manageri ho zadáte ako ťarchopis.

Použite ho, keď:

- vraciate tovar dodávateľovi,
- dodávateľ vám vyúčtoval priveľa a opravuje to, alebo
- dodávateľ vám po vystavení faktúry poskytne dodatočnú zľavu.

Zapnite `Debit Notes` cez `Customize`. Manager takto na obrazovke nazýva ťarchopisy.

## Vytvorte ťarchopis

Z nákupnej faktúry: `Copy to` → `New Debit Note`. Odstráňte riadky, ktorých sa oprava netýka, a ostatné upravte.

Alebo kliknite na `New Debit Note`.

| Pole | Čo zadať |
|---|---|
| `Issue date` | Dátum uvedený na dobropise od dodávateľa |
| `Reference` | Číslo dokladu dodávateľa |
| `Supplier` | Od koho doklad je |
| `Purchase Invoice` | Faktúra, ktorej sa týka, alebo nechajte možnosť `Automatic` |
| Riadky | Rovnaké položky alebo účty ako na faktúre, s množstvami a cenami, ktoré sa stornujú |
| `Also acts as goods receipt` | Pri vrátených skladových položkách: tovar týmto ťarchopisom odchádza z vášho skladu |

Zadávajte kladné čísla.

Ak používate príjemky a vrátený tovar bol prijatý príjemkou, môžete namiesto toho nechať pole `Also acts as goods receipt` nezaškrtnuté a odchod tovaru zaevidovať príjemkou so záporným množstvom.

Ťarchopis slúži pre vašu vlastnú evidenciu. Dodávateľovi ho zvyčajne neposielate.

## Čo ťarchopis urobí

Ťarchopis na 100 plus 10 % daň:

| Účet | Debet | Kredit |
|---|--:|--:|
| Záväzky (dodávateľ) | 110.00 | |
| Nákladový účet alebo Skladové zásoby | | 100.00 |
| Splatná daň | | 10.00 |

- Ak faktúra nie je zaplatená, jej zostatok klesne.
- Ak ste už zaplatili, dodávateľ dlhuje vám. Jeho stav sa zmení na `Overpaid`. Preplatok sa použije na jeho ďalšiu faktúru.

Ak ste v poli `Purchase Invoice` vybrali zaplatenú faktúru, preplatok zostane na tejto faktúre a samotná faktúra bude mať stav `Overpaid`. Ak chcete, aby sa preplatok použil na ďalšiu faktúru, nechajte v poli možnosť `Automatic`. Pozrite si [Nákupné faktúry](/purchases/purchase-invoices/).

::: note Ak nákup nebol na faktúru
Ťarchopis znižuje účet `Accounts payable`. Ak ste nakúpili obyčajnou platbou, cez účet `Accounts payable` nič neprešlo, takže ťarchopis nepoužívajte. Keď sa vám peniaze vrátia, zaevidujte príjem na ten istý nákladový účet alebo tú istú položku ako pri nákupe.
:::

## Vrátenie peňazí

Ak vám dodávateľ peniaze vráti, namiesto toho, aby vám nechal preplatok:

1. `Receipts` → `New Receipt`.
2. `Paid by`: `Supplier` a vyberte dodávateľa.
3. Riadok: `Accounts payable` → dodávateľ. Suma: vrátená čiastka.
