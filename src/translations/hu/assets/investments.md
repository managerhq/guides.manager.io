---
title: "Befektetések"
description: "Rögzítse a vállalkozás tulajdonában lévő részvényeket és más értékpapírokat, és mutassa ki őket piaci értéken."
sourceHash: "7a347889c95d"
---
Az `Investments` lap a vállalkozás tulajdonában lévő értékpapírokra szolgál: részvényekre, befektetési jegyekre, kötvényekre. A Manager nyilvántartja mindegyik mennyiségét, és a mérlegben piaci értéken mutatja ki őket.

Nem való lekötött betétekhez vagy megtakarítási számlákhoz, mert azok [bankszámlák](/banking/bank-accounts/), sem a vállalkozás saját berendezéseihez, mert azok [befektetett eszközök](/assets/fixed-assets/).

## Beállítás

1. Kapcsolja be az `Investments` lapot a `Customize` segítségével.
2. Kattintson a `New Investment` gombra. Töltse ki a `Name` mezőt, és ha szeretné, a `Code` mezőt is, például a tőzsdei jellel.

Két könyvelési számla jelenik meg: `Investments` (eszköz) és `Investment gains (losses)` (bevétel).

## Vásárlás

Rögzítsen kifizetést.

1. Kapcsolja be a mennyiség oszlopot: jelölje be a `Column` → `Qty` négyzetet.
2. A sorban válassza az `Investments` számlát, majd a befektetést.
3. Adja meg a megvásárolt mennyiséget a `Qty` mezőben, valamint az árat.

## Eladás

Rögzítsen ugyanígy pénzbevételt: az `Investments` számla, a befektetés, az eladott mennyiség a `Qty` mezőben és az ár. A mennyiséget pozitív számként adja meg. A kifizetés növeli az állományában lévő darabszámot, a pénzbevétel pedig csökkenti.

## Brókeri és egyéb díjak

Az eladást terhelő díj csökkenti a kapott pénzt. Vegye fel a pénzbevételre második sorként, egy költségszámlára, például „Brókeri díjak”, **negatív** összeggel.

::: example
Elad 10 részvényt 75.00-ös áron, és a bróker 15.00-öt megtart. A pénzbevételen van egy sor 10 részvényről 75.00-ös áron az `Investments` számlára, és egy −15.00 összegű sor a „Brókeri díjak” számlára. A végösszeg, 735.00, az, ami megérkezik a bankszámlájára.
:::

A vásárlást terhelő díj egy második, pozitív sor a kifizetésen. Hogy költségszámlára kerül-e, vagy az `Investments` → a befektetés számlára könyvelve a befektetés bekerülési értékét növeli, az az Önre vonatkozó adó- és számviteli szabályoktól függ. Kérdezze meg a könyvelőjét.

## Piaci árak

Nyissa meg a `Settings` → `Investment Market Prices` pontot, és kattintson a `New Investment Market Price` gombra. Adja meg a `Date` és az `Investment` mezőt, valamint az egységenkénti árat. Ha az árat külföldi pénznemben jegyzik, válassza ki a pénznemet.

Vegyen fel új árat, valahányszor frissíteni szeretné az értékelést: például minden hónap vagy év végén.

## Hogyan értékeli a Manager a befektetéseket

A mérleg minden befektetést a **mennyiség × a legutolsó piaci ár** értékén mutat ki, ahol a legutolsó ár a beszámoló dátumán vagy az előtt kelt.

Ennek az értéknek és a kifizetett összegnek a különbsége az eredménykimutatás `Investment gains (losses)` sorára kerül. Ahogy a külföldi pénznemeknél, a Manager ezt is minden beszámoló futtatásakor újra kiszámolja. Átértékelést soha nem kell könyvelnie.

Az `Investments` lap minden befektetésnél megmutatja a `Qty`, a `Market price` és a `Market value` értékét.

::: example
Vásárol 100 részvényt 20.00-ös áron: a bekerülési érték 2,000. Az év végén a piaci ár 23.00.

- Mérleg: `Investments` 2,300.
- Eredménykimutatás: `Investment gains (losses)` 300.

A következő évben mind a 100 részvényt eladja 22.00-ös áron, és 2,200-at kap. Az az év 100 veszteséget mutat. A két év alatt a nyereség 200, vagyis éppen annyi, amennyit valójában keresett.
:::

A `Reports` → `Realized investment gains (losses)` beszámoló a nyereségnek azt a részét mutatja, amely tényleges eladásokból származott.

Amíg egy befektetéshez nincs a beszámoló dátumán vagy az előtt kelt piaci ár, a befektetés azon az összegen szerepel, amennyit fizetett érte.

## Osztalék és kamat

Rögzítsen pénzbevételt egy bevételi számlára, például „Osztalékbevétel”. Ez nem változtatja meg a befektetés mennyiségét vagy értékét.
