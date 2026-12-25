---
title: "Zisk nie sú peniaze"
description: "Prečo sa ziskovej firme môžu minúť peniaze, čo znamená akruálna a hotovostná metóda a ako vám Manager umožňuje vidieť obe."
sourceHash: "eaab2c916b02"
---
Noví podnikatelia často posudzujú, ako sa firme darí, podľa zostatku v banke. Na to je to nesprávne číslo. Firma môže byť zisková a mať málo peňazí, alebo byť v strate a mať zdravý zostatok v banke.

## Prečo sa tie dve čísla líšia

Štyri veci hýbu peniazmi bez toho, aby sa dotkli zisku, alebo ziskom bez toho, aby sa dotkli peňazí:

| Udalosť | Peniaze | Zisk |
|---|---|---|
| Vystavíte faktúru zákazníkovi, ktorý zaplatí budúci mesiac | Zatiaľ bez zmeny | Vzrastie hneď |
| Dodávateľ vám vystaví faktúru a zaplatíte budúci mesiac | Zatiaľ bez zmeny | Klesne hneď |
| Kúpite zariadenie alebo zásoby | Klesnú hneď | Zatiaľ bez zmeny (nákladom sa to stane neskôr, ako odpisy alebo keď sa zásoby predajú) |
| Vezmete si pôžičku, splatíte pôžičku alebo vlastník vloží či vyberie peniaze | Zmenia sa | Nikdy sa nezmení |

## Dva spôsoby počítania

**Akruálna metóda** počíta výnosy vtedy, keď ich zarobíte (dátum faktúry), a náklady vtedy, keď vám vzniknú (dátum faktúry od dodávateľa). Takto účtovníci merajú výkonnosť a takto vedie vaše účtovníctvo Manager.

**Hotovostná metóda** počíta výnosy vtedy, keď peniaze prídu, a náklady vtedy, keď peniaze odídu. Niektoré daňové úrady dovoľujú malým firmám vykazovať takto.

Príklad nižšie je tá istá firma počítaná oboma spôsobmi. Začína s jednou faktúrou: zmeňte mesiac, v ktorom je vystavená, a mesiac, v ktorom je uhradená. Potom tlačidlom „+ Pridať“ v hornej časti pridajte čiastočné úhrady a po nich faktúru od dodávateľa a nájom.

<div data-widget="cash-accrual"></div>

## Ten istý príklad v tabuľke

Zákazníkovi je v januári vyfakturovaných 4,000, polovicu zaplatí vo februári a zvyšok v marci. Faktúra od dodávateľa na 1,500 má januárový dátum a je uhradená vo februári. Nájom je 500 mesačne.

| Mesiac | Akruálna: výnosy | Akruálna: náklady | Akruálna: zisk | Hotovostná: výnosy | Hotovostná: náklady | Hotovostná: zisk |
|---|--:|--:|--:|--:|--:|--:|
| Január | 4,000 | 2,000 | 2,000 | 0 | 500 | (500) |
| Február | 0 | 500 | (500) | 2,000 | 2,000 | 0 |
| Marec | 0 | 500 | (500) | 2,000 | 500 | 1,500 |
| Apríl | 0 | 500 | (500) | 0 | 500 | (500) |
| **Spolu** | **4,000** | **3,500** | **500** | **4,000** | **3,500** | **500** |

Súčty sa zhodujú. Líši sa len načasovanie.

## V Manageri si vyberáte pri každom výkaze

Manageru nikdy nehovoríte „táto firma používa hotovostnú metódu“. Faktúry vždy zadávate s dátumom, keď boli vystavené, a príjmy s dátumom, keď peniaze prišli. Potom si pri každom výkaze vyberiete v poli `Accounting method` jednu z možností: `Accrual basis` alebo `Cash basis`.

- Túto možnosť majú `Profit and Loss Statement`, `Balance Sheet`, `Trial Balance` a všetky daňové výkazy.
- Karta `Summary` má vo formulári `Edit` zaškrtávacie políčko `Show balances on cash basis`.

Pri hotovostnej metóde Manager započíta každú faktúru v pomere k tomu, aká jej časť bola uhradená. Faktúra uhradená spolovice ukáže polovicu svojho výnosu a polovicu svojej dane. Neuhradené faktúry z účtov `Accounts receivable` a `Accounts payable` vypadnú.

::: tip Ktorú mám použiť?
Na riadenie firmy používajte akruálnu metódu: povie vám, či naozaj zarábate. Hotovostnú metódu používajte len tam, kde to vyžadujú vaše daňové predpisy. Ak si nie ste istí, ktorá sa vás týka, opýtajte sa svojho účtovníka alebo daňového úradu.
:::

## Sledovanie peňazí

Ak chcete vidieť, kam peniaze išli, použite toto:

- Karta `Bank and Cash Accounts` ukazuje zostatok každého účtu.
- `Cash Flow Statement` vysvetľuje zmenu stavu peňazí za obdobie v členení na prevádzkovú, investičnú a finančnú činnosť.
- `Aged Receivables` ukazuje, kto vám dlhuje peniaze a ako dlho. Neuhradené faktúry sú zisk, ktorý ešte nemôžete minúť.

Viac v návode [Finančné výkazy](/reports/financial-statements/).
