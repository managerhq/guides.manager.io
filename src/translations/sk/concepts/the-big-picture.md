---
title: "Účtovníctvo za desať minút"
navTitle: "Účtovníctvo za desať minút"
description: "Celá myšlienka účtovníctva na jednej stránke pre ľudí, ktorí ho nikdy neštudovali. S malou pekárňou, ktorú si môžete sami viesť."
sourceHash: "d15c51860822"
---
Na používanie Managera nemusíte byť účtovník. Potrebujete však mať približnú predstavu o tom, čo čísla na obrazovke znamenajú, pretože Manager vám ich ukazuje od prvého dňa. Táto stránka vám takú predstavu dá.

## Na čo účtovníctvo odpovedá

Vedenie účtovníctva odpovedá na dve otázky:

1. **Ako je na tom firma práve teraz?** Čo má a kto má na to nárok?
2. **Ako sa jej darilo za určité obdobie?** Zarobila viac, než spotrebovala?

Každá otázka má svoj výkaz. Prvým je **súvaha**. Druhým je **výkaz ziskov a strát**. V Manageri sú oba vedľa seba na prvej obrazovke, ktorú vidíte, na karte `Summary`.

## Päť druhov účtov

Všetko, čo zaznamenáte, sa triedi na **účty**. Účet je len pomenovaná kôpka, napríklad „peniaze v banke“ alebo „nájom“. Každý účet patrí k jednému z piatich druhov:

| Druh | Čo obsahuje | Príklady | Výkaz |
|---|---|---|---|
| **Aktíva** | Čo firma má | Peniaze v banke, peniaze, ktoré vám dlhujú zákazníci, zásoby, zariadenie | Súvaha |
| **Záväzky** | Čo firma dlhuje iným | Neuhradené faktúry dodávateľov, pôžičky, daň vybraná pre štát | Súvaha |
| **Vlastný kapitál** | Čo zostáva vlastníkom | Peniaze, ktoré vlastníci vložili, plus zisk ponechaný vo firme | Súvaha |
| **Výnosy** | Čo firma zarobila | Predaj, prijaté úroky | Výkaz ziskov a strát |
| **Náklady** | Čo firma spotrebovala, aby to zarobila | Nájom, mzdy, obstarávacia cena predaného tovaru | Výkaz ziskov a strát |

## Jediné pravidlo

Všetko, čo firma má, odniekiaľ prišlo. Buď to niekto požičal, alebo to poskytli vlastníci, alebo to firma zarobila. Preto vždy platí:

**Aktíva = Záväzky + Vlastný kapitál**

Tejto vete sa hovorí účtovná rovnica. Vďaka nej je súvaha „vyrovnaná“. Nie je to niečo, o čo sa musíte postarať vy: ak je každá udalosť zaznamenaná správne, rovnica nemôže neplatiť.

Zisk patrí vlastníkom, takže **zisk je súčasťou vlastného kapitálu**. Keď firma zarobí 100, jej aktíva vzrastú o 100 a rovnako aj vlastný kapitál. To je spojenie medzi oboma výkazmi.

## Každá udalosť sa dotkne dvoch účtov

Keďže rovnica musí platiť stále, nič sa nemôže zmeniť len na jednom mieste. Ak do banky prídu peniaze, vždy to má dôvod: zaplatil zákazník, prišla pôžička, vlastník doplnil prostriedky. Zaznamenávaniu oboch strán každej udalosti sa hovorí **podvojné účtovníctvo**.

Tie dve strany majú zvláštne názvy, **debet** a **kredit**. Zatiaľ ich berte ako „ľavú stranu“ a „pravú stranu“. Poriadne ich vysvetľuje ďalší návod, [Debet a kredit](/concepts/debits-and-credits/).

## Vyskúšajte si to: veďte pekáreň

Klikajte na udalosti nižšie v ľubovoľnom poradí. Sledujte dve veci: zápis, ktorý sa zaznamená, a dva pruhy, ktoré zostávajú vždy rovnako dlhé.

Príklad začína v malom, s piatimi udalosťami. Keď vám to bude dávať zmysel, tlačidlom „+ Pridať“ v jeho hornej časti pridajte oba výkazy, potom predaj na faktúru a pôžičky a potom zásoby.

<div data-widget="ledger"></div>

Čo sa oplatí vyskúšať:

V jednoduchej verzii:

- Kliknite na `Owner puts in 10,000`. Peňazí je 10,000 a nič sa nezarobilo. **Prijaté peniaze nie sú to isté ako výnos.**
- Kliknite na `Buy an oven for 3,000`. Dĺžka pruhov sa nezmení. **Kúpa niečoho, čo vydrží, nie je náklad.** Vymení jedno aktívum za iné.
- Kliknite na `Sell 400 of bread for cash` a potom na `Pay 600 rent`. Výnos stranu vlastníkov zväčšuje, náklad ju zmenšuje.

Po pridaní oboch výkazov tieto kliknutia zopakujte a sledujte, v ktorom výkaze sa každá udalosť prejaví.

Po pridaní predaja na faktúru a pôžičiek:

- Kliknite na `Borrow 5,000 from the bank`. Peniaze pribudnú a zisk nie. Ani pôžička nie je výnos.
- Kliknite na `Invoice a café 1,200 for cakes`. Zisk vzrastie, hoci žiadne peniaze neprišli. **Výnos vzniká vtedy, keď predáte, nie vtedy, keď dostanete zaplatené.**
- Kliknite na `The café pays 1,200`. Peniaze pribudnú. Zisk sa nezmení.
- Kliknite na `Owner takes out 500`. Peniaze ubudnú. Zisk sa nezmení. **Peniaze, ktoré si vlastník vyberie, nie sú náklad.**

Po pridaní zásob:

- Kliknite na `Buy 800 of flour on credit`. Zatiaľ žiadny náklad: múka je aktívum na vašej polici.
- Kliknite na `Invoice a café 1,200 for cakes`. Tentoraz predaj zároveň presunie suroviny za 500 z police do nákladov, takže zisk vzrastie o 700, nie o 1,200.

::: manager Ako to vyzerá v Manageri
Zápisy, ako sú tie vyššie, nikdy nepíšete. Vyplníte príjem, platbu, predajnú faktúru alebo nákupnú faktúru a zápis urobí Manager. Účty pekárne `Cash & cash equivalents`, `Accounts receivable` a `Accounts payable` sú účty, ktoré Manager vytvára za vás. Pozrite si [Ako Manager vedie účtovníctvo za vás](/concepts/documents-not-journals/).
:::

## Ten istý príklad v tabuľke

Ak radšej čítate, než klikáte, tu je jedna cesta mesiacom v pekárni.

| Udalosť | Aktíva | Záväzky | Vlastný kapitál | Doterajší zisk |
|---|--:|--:|--:|--:|
| Vlastník vloží 10,000 | 10,000 | 0 | 10,000 | 0 |
| Pôžička 5,000 z banky | 15,000 | 5,000 | 10,000 | 0 |
| Kúpa pece za 3,000 | 15,000 | 5,000 | 10,000 | 0 |
| Kúpa múky za 800 na faktúru | 15,800 | 5,800 | 10,000 | 0 |
| Faktúra kaviarni na 1,200 (koláče stáli 500) | 16,500 | 5,800 | 10,700 | 700 |
| Kaviareň zaplatí 1,200 | 16,500 | 5,800 | 10,700 | 700 |
| Platba nájmu 600 | 15,900 | 5,800 | 10,100 | 100 |

V každom riadku sa aktíva rovnajú záväzkom plus vlastnému kapitálu.

## Čo si zapamätať

- **Súvaha** je fotografia k jednému dátumu. **Výkaz ziskov a strát** je film o určitom období.
- Aktíva = Záväzky + Vlastný kapitál, vždy.
- Zisk je prírastok vlastného kapitálu, ktorý si firma zarobila sama.
- Peniaze a zisk sú rôzne veci. Prečo, vysvetľuje návod [Zisk nie sú peniaze](/concepts/profit-vs-cash/).
