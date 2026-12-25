---
title: "Investiții"
description: "Înregistrați acțiunile și celelalte valori mobiliare pe care le deține afacerea și prezentați-le la valoarea de piață."
sourceHash: "7a347889c95d"
---
Tabul `Investments` este pentru valorile mobiliare pe care le deține afacerea: acțiuni, unități de fond, obligațiuni. Manager urmărește cantitatea din fiecare și le prezintă în bilanț la valoarea lor de piață.

Nu este pentru depozite la termen sau conturi de economii, care sunt [conturi bancare](/banking/bank-accounts/), și nici pentru echipamentele proprii ale afacerii, care sunt [mijloace fixe](/assets/fixed-assets/).

## Configurare

1. Activați `Investments` cu `Customize`.
2. Faceți clic pe `New Investment`. Completați `Name` și, opțional, `Code`, de exemplu simbolul bursier.

Apar două conturi: `Investments` (activ) și `Investment gains (losses)` (venit).

## Cumpărare

Înregistrați o plată.

1. Activați coloana de cantitate: bifați `Column` → `Qty`.
2. Pe linie alegeți contul `Investments` și apoi investiția.
3. Introduceți în `Qty` cantitatea cumpărată, apoi prețul.

## Vânzare

Înregistrați o chitanță în același fel: contul `Investments`, investiția, cantitatea vândută în `Qty` și prețul. Introduceți cantitatea ca număr pozitiv. O plată adaugă unități la deținerea dumneavoastră, iar o chitanță le scoate.

## Comisioane de brokeraj și alte comisioane

Un comision la vânzare reduce banii pe care îi primiți. Adăugați-l pe chitanță ca a doua linie, pe un cont de cheltuieli cum ar fi „Comisioane de brokeraj”, cu sumă **negativă**.

::: example
Vindeți 10 acțiuni la 75.00, iar brokerul reține 15.00. Chitanța are o linie de 10 acțiuni la 75.00 în `Investments` și o linie de −15.00 în „Comisioane de brokeraj”. Totalul, 735.00, este suma care ajunge în contul dumneavoastră bancar.
:::

Un comision la cumpărare este o a doua linie, pozitivă, pe plată. Dacă merge pe un cont de cheltuieli sau se adaugă la costul investiției, prin înregistrarea lui în `Investments` → investiția, depinde de regulile dumneavoastră fiscale și contabile. Întrebați-vă contabilul.

## Prețuri de piață

Mergeți la `Settings` → `Investment Market Prices` și faceți clic pe `New Investment Market Price`. Completați `Date`, alegeți investiția în `Investment` și introduceți prețul pe unitate. Dacă prețul este cotat într-o valută străină, alegeți valuta.

Adăugați un preț ori de câte ori vreți ca evaluarea să fie adusă la zi: la fiecare sfârșit de lună sau de an, de exemplu.

## Cum sunt evaluate investițiile

Bilanțul prezintă fiecare investiție la **cantitate × cel mai recent preț de piață** cu data raportului sau cu o dată anterioară.

Diferența dintre această valoare și ce ați plătit merge în `Investment gains (losses)`, în contul de profit și pierdere. Ca la valutele străine, Manager calculează acest lucru de fiecare dată când se generează un raport. Nu înregistrați niciodată o reevaluare.

Tabul `Investments` arată `Qty`, `Market price` și `Market value` pentru fiecare.

::: example
Cumpărați 100 de acțiuni la 20.00: cost 2,000. La sfârșitul anului, prețul de piață este 23.00.

- Bilanț: `Investments` 2,300.
- Profit și pierdere: `Investment gains (losses)` 300.

Anul următor le vindeți pe toate cele 100 la 22.00 și primiți 2,200. Acel an arată o pierdere de 100. Pe cei doi ani câștigul este de 200, adică exact cât ați câștigat în realitate.
:::

`Reports` → `Realized investment gains (losses)` arată partea din câștiguri care provine din vânzări efective.

Până când pentru o investiție există un preț de piață cu data raportului sau cu o dată anterioară, ea figurează la suma pe care ați plătit-o.

## Dividende și dobânzi

Înregistrați o chitanță pe un cont de venituri cum ar fi „Venituri din dividende”. Ea nu modifică nici cantitatea, nici valoarea investiției.
