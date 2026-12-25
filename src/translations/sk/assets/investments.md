---
title: "Investície"
description: "Evidujte akcie a iné cenné papiere, ktoré firma drží, a vykazujte ich v trhovej hodnote."
sourceHash: "7a347889c95d"
---
Karta `Investments` je určená na cenné papiere, ktoré firma vlastní: akcie, podielové listy fondov, dlhopisy. Manager sleduje množstvo každého z nich a v súvahe ich vykazuje v trhovej hodnote.

Nie je určená na termínované vklady ani sporiace účty, čo sú [bankové účty](/banking/bank-accounts/), ani na vlastné vybavenie firmy, čo je [dlhodobý majetok](/assets/fixed-assets/).

## Nastavenie

1. Zapnite `Investments` cez `Customize`.
2. Kliknite na `New Investment`. Vyplňte pole `Name` a prípadne aj `Code`, napríklad burzový symbol.

Objavia sa dva účty: `Investments` (aktíva) a `Investment gains (losses)` (výnosy).

## Nákup

Zaevidujte platbu.

1. Zapnite stĺpec množstva: zaškrtnite `Column` → `Qty`.
2. Na riadku vyberte účet `Investments` a potom investíciu.
3. Zadajte kúpené `Qty` a cenu.

## Predaj

Rovnakým spôsobom zaevidujte príjem: účet `Investments`, investícia, predané `Qty` a cena. Množstvo zadajte ako kladné číslo. Platba kusy do vašej pozície pridáva a príjem ich z nej odoberá.

## Poplatky maklérovi a iné poplatky

Poplatok pri predaji znižuje peniaze, ktoré dostanete. Pridajte ho k príjmu ako druhý riadok na nákladový účet, napríklad „Poplatky maklérovi“, so **zápornou** sumou.

::: example
Predáte 10 akcií po 75.00 a maklér si nechá 15.00. Príjem má riadok s 10 akciami po 75.00 na účet `Investments` a riadok s −15.00 na účet „Poplatky maklérovi“. Súčet 735.00 je suma, ktorá príde na váš bankový účet.
:::

Poplatok pri nákupe je druhý, kladný riadok na platbe. Či pôjde na nákladový účet, alebo sa pripočíta k obstarávacej cene investície tak, že ho zaúčtujete na `Investments` → investícia, závisí od vašich daňových a účtovných predpisov. Opýtajte sa svojho účtovníka.

## Trhové ceny

Prejdite na `Settings` → `Investment Market Prices` a kliknite na `New Investment Market Price`. Vyplňte `Date`, `Investment` a cenu za kus. Ak je cena uvedená v cudzej mene, vyberte menu.

Cenu pridajte vždy, keď chcete ocenenie aktualizovať: napríklad na konci každého mesiaca alebo roka.

## Ako sa investície oceňujú

Súvaha vykazuje každú investíciu v hodnote **množstvo × posledná trhová cena** k dátumu výkazu alebo pred ním.

Rozdiel medzi touto hodnotou a tým, čo ste zaplatili, ide na účet `Investment gains (losses)` vo výkaze ziskov a strát. Podobne ako pri cudzích menách to Manager vypočíta pri každom spustení výkazu. Precenenie nikdy neúčtujete.

Karta `Investments` zobrazuje pri každej investícii `Qty`, `Market price` a `Market value`.

::: example
Kúpite 100 akcií po 20.00: obstarávacia cena 2,000. Na konci roka je trhová cena 23.00.

- Súvaha: `Investments` 2,300.
- Výkaz ziskov a strát: `Investment gains (losses)` 300.

V ďalšom roku predáte všetkých 100 po 22.00 a dostanete 2,200. Tento rok vykáže stratu 100. Za oba roky spolu je zisk 200, čo je presne to, čo ste naozaj zarobili.
:::

`Reports` → `Realized investment gains (losses)` zobrazuje tú časť ziskov, ktorá vznikla zo skutočných predajov.

Kým pre investíciu neexistuje trhová cena s dátumom v deň výkazu alebo pred ním, vykazuje sa v sume, ktorú ste za ňu zaplatili.

## Dividendy a úroky

Zaevidujte príjem na výnosový účet, napríklad „Výnosy z dividend“. Množstvo ani hodnotu investície to nemení.
