---
title: "Az Összesítés lap"
description: "Hogyan olvassa minden cég első képernyőjét, hogyan állítsa be az általa lefedett időszakot, és hogyan keressen vele hibákat."
sourceHash: "8e867a6b164a"
---
Az `Summary` minden cég első lapja. Egymás mellett mutatja a két fő pénzügyi kimutatást, mindig naprakészen:

| Balra: `Balance Sheet` | Jobbra: `Profit and Loss Statement` |
|---|---|
| Amije a vállalkozásnak van, és amivel tartozik | Amit megkeresett és elköltött |
| `Assets`, `Liabilities`, `Equity` | Bevételek, költségek, `Net profit (loss)` |
| Helyzet egy adott napon | Összeg egy időszakra |

A számlák és a sorrendjük a [számlatükörből](/accountants/chart-of-accounts/) származnak.

## Hogyan olvassa

Kezdje öt számmal.

| Ezt nézze meg | Ezt tudja meg belőle |
|---|---|
| `Net profit (loss)` | Nyereséges vagy veszteséges volt-e a vállalkozás az időszakban |
| `Cash & cash equivalents` | Mennyi pénze van |
| `Accounts receivable` | Mennyivel tartoznak Önnek az ügyfelek |
| `Accounts payable` | Mennyivel tartozik Ön a beszállítóknak |
| A `Equity` összesen | Mi maradna a tulajdonosoknak, ha mindent eladnának, és minden tartozást kifizetnének könyv szerinti értéken |

Két ellenőrzés, amely megmutatja, hogy a könyvek rendben vannak-e:

- Eszközök = Kötelezettségek + Saját tőke. A Managerben ez mindig igaz.
- Nincs `Suspense` sor. Ha van, valami befejezetlen: lásd [A Függő számla](/accountants/suspense/).

Ha ezek a szavak újak Önnek, olvassa el ezt: [Számvitel tíz percben](/concepts/the-big-picture/).

## Minden szám hivatkozás

Kattintson bármelyik egyenlegre, hogy lássa, miből áll össze.

- `Accounts receivable` → az egyenleggel rendelkező ügyfelek listája → egy ügyfél számlái és befizetései → a bizonylat.
- Egy költségszámla → minden rá könyvelt tranzakció.
- `Retained earnings` → a mögötte álló bevétel- és költségtételek.

A `Transactions` gomb a cég összes könyvelési tételét felsorolja.

## Az időszak beállítása

Egy új cég mindent megmutat, amit valaha rögzítettek benne. Az első évben ez rendben is van. Ezután azonban az eredménykimutatási oldal az összes évet összeadva mutatná, ezért be kell állítania egy időszakot.

1. Az `Summary` lapon kattintson a cím melletti `Edit` gombra.
2. Jelölje be a `Show balances for specified period` négyzetet.
3. Adja meg a kezdő dátumot a `From` mezőben: a folyó üzleti év első napját.
4. A záró dátumot a `To` mezőben hagyja a mai napon, vagy válasszon egy dátumot. Ha a mai nap marad, a képernyő mindig aktuális, a jövőbeli dátumú tranzakciók pedig kimaradnak, amíg el nem jön a napjuk.
5. Kattintson a `Update` gombra.

Ezután a mérleg a `To` mezőben megadott napra vonatkozik, az eredménykimutatás pedig a `From` és a `To` dátum közötti időszakot fedi le.

Minden üzleti év elején térjen vissza ide, és tegye előbbre a `From` dátumot. A Managerben ennyiből áll az új év megkezdése: lásd [Évzárás](/accountants/year-end/).

::: tip Másik rendszerről tért át?
Ha a kezdő dátuma előtti dátummal régi, kifizetetlen számlákat rögzített, azonnal állítsa be az időszakot. Különben ezeknek a régi számláknak a bevétele is benne lesz a megjelenített nyereségben.
:::

## A szerkesztőűrlap további beállításai

| Beállítás | Mire való |
|---|---|
| `Show balances on cash basis` | Kihagyja a kifizetetlen számlákat, így a bevételek és a költségek a kifizetésükkor számítanak. Csak a megjelenítést érinti. Lásd: [A nyereség nem pénz](/concepts/profit-vs-cash/) |
| `Show account codes` | Minden számla neve mellett megjeleníti a számlaszámát |
| `Exclude zero balances` | Elrejti azokat a számlákat, amelyeken nincs semmi |
| `Groups to collapse` | A kiválasztott csoportokat egy-egy sorként mutatja, hogy a képernyő rövidebb legyen |

## A felhalmozott eredmény és a nettó nyereség

A bal oldalon látható `Retained earnings` már tartalmazza a jobb oldalon látható `Net profit (loss)` összegét. A nyereség a tulajdonosoké, ezért attól a pillanattól a saját tőke része, hogy megkeresték. A Managerben nincs olyan lépés, amely év végén „átvezetné”.

## Az Összesítés nem elküldhető beszámoló

Ez egy munkaképernyő. Ha nyomtatható, e-mailben elküldhető vagy a banknak átadható kimutatásra van szüksége, használja a `Reports` lapot: lásd [Pénzügyi kimutatások](/reports/financial-statements/).

## A számok elrejtése

A munkaterület tetejének közelében két kis ikon segít, ha valaki a válla fölött nézi a képernyőt, vagy ha megosztja a képernyőjét: az egyik összecsukja a lapok listáját, a másik elrejti a pénzügyi adatokat.
