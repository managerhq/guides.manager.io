---
title: "Investice"
description: "Evidujte akcie a jiné cenné papíry, které firma drží, a vykazujte je v tržní hodnotě."
sourceHash: "7a347889c95d"
---
Karta `Investments` je určena pro cenné papíry, které firma vlastní: akcie, podílové listy fondů, dluhopisy. Manager sleduje množství každého z nich a v rozvaze je vykazuje v tržní hodnotě.

Není určena pro termínované vklady ani spořicí účty, což jsou [bankovní účty](/banking/bank-accounts/), ani pro vlastní vybavení firmy, což je [dlouhodobý majetek](/assets/fixed-assets/).

## Nastavení

1. Kartu `Investments` zapněte přes `Customize`.
2. Klikněte na `New Investment`. Vyplňte pole `Name` a případně `Code`, například burzovní symbol.

Objeví se dva účty: `Investments` (aktiva) a `Investment gains (losses)` (výnosy).

## Nákup

Zaznamenejte platbu.

1. Zapněte sloupec množství: zaškrtněte `Column` → `Qty`.
2. Na řádku vyberte účet `Investments` a poté investici.
3. Do pole `Qty` zadejte nakoupené množství a zadejte cenu.

## Prodej

Stejným způsobem zaznamenejte příjem: účet `Investments`, investice, do pole `Qty` prodané množství a cena. Množství zadejte jako kladné číslo. Platba kusy k vaší pozici přidává a příjem je z ní odebírá.

## Poplatky makléři a další poplatky

Poplatek při prodeji snižuje peníze, které obdržíte. Přidejte jej k příjmu jako druhý řádek na nákladový účet, například „Poplatky makléři“, se **zápornou** částkou.

::: example
Prodáte 10 akcií po 75.00 a makléř si ponechá 15.00. Příjem má řádek na 10 akcií po 75.00 na účet `Investments` a řádek na −15.00 na účet „Poplatky makléři“. Celková částka 735.00 je to, co dorazí na váš bankovní účet.
:::

Poplatek při nákupu je druhý, kladný řádek na platbě. Zda půjde na nákladový účet, nebo se přičte k pořizovací ceně investice zaúčtováním na `Investments` → investice, závisí na vašich daňových a účetních předpisech. Zeptejte se svého účetního.

## Tržní ceny

Přejděte do `Settings` → `Investment Market Prices` a klikněte na `New Investment Market Price`. Vyplňte `Date`, `Investment` a cenu za kus. Pokud je cena kótována v cizí měně, vyberte měnu.

Cenu přidejte, kdykoli chcete ocenění aktualizovat: například na konci každého měsíce nebo roku.

## Jak se investice oceňují

Rozvaha vykazuje každou investici v hodnotě **množství × poslední tržní cena** k datu sestavy nebo před ním.

Rozdíl mezi touto hodnotou a tím, co jste zaplatili, jde na účet `Investment gains (losses)` ve výkazu zisku a ztráty. Stejně jako u cizích měn to Manager počítá při každém spuštění sestavy. Přecenění nikdy neúčtujete.

Karta `Investments` zobrazuje u každé investice `Qty`, `Market price` a `Market value`.

::: example
Koupíte 100 akcií po 20.00: pořizovací cena 2,000. Na konci roku je tržní cena 23.00.

- Rozvaha: `Investments` 2,300.
- Výkaz zisku a ztráty: `Investment gains (losses)` 300.

V příštím roce prodáte všech 100 po 22.00 a obdržíte 2,200. Tento rok vykáže ztrátu 100. Za oba roky je zisk 200, což je to, co jste skutečně vydělali.
:::

`Reports` → `Realized investment gains (losses)` zobrazuje tu část zisků, která pochází ze skutečných prodejů.

Dokud pro investici neexistuje tržní cena s datem sestavy nebo dřívějším, je investice vedena v částce, kterou jste za ni zaplatili.

## Dividendy a úroky

Zaznamenejte příjem na výnosový účet, například „Výnosy z dividend“. Množství ani hodnotu investice to nemění.
