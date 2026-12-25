---
title: "A készletkezelés alapjai"
description: "Mi a készletcikk, hogyan hozható létre, és mi történik, amikor megveszi és eladja."
sourceHash: "8b1343ea0c40"
---
A készletcikk olyan fizikai áru, amelyet Ön megvásárol vagy előállít, raktáron tart és elad. A Manager két dolgot követ róla: **hány darab** van belőle, és **mennyibe került** Önnek.

Akkor használjon készletcikkeket, ha tudnia kell a mennyiségeket vagy az egyes termékeken elért nyereséget. Ha csak szolgáltatást értékesít, vagy a megvásárolt árut azonnal felhasználja, nincs rájuk szüksége. A rendszeresen számlázott szolgáltatásokhoz és díjakhoz nem készletcikkeket használjon: lásd [Értékesítési számlák](/sales/sales-invoices/).

## A lényeg egy bekezdésben

A készlet megvásárlása nem költség. Pénzt cserél árura, az áru pedig a mérlegben, a `Inventory on hand` számlán szerepel. Amikor elad egy cikket, két dolog történik: az eladási ár bevétel (`Inventory - sales`), az adott cikk bekerülési értéke pedig a `Inventory on hand` számláról egy költségszámlára kerül (`Inventory - cost`). A kettő különbsége az eladáson elért bruttó nyereség.

## Cikk létrehozása

Kapcsolja be a `Inventory Items` lapot a `Customize` gombbal. Nyissa meg, és kattintson az `New Inventory Item` gombra.

| Mező | Mire való |
|---|---|
| `Item code` | Nem kötelező. Raktári kód vagy cikkszám (SKU). „Kód - név” formában jelenik meg. Ne használjon sorozatszámokat: minden egyes darab külön cikk lenne |
| `Item name` | Így szerepel a cikk a bizonylatokon |
| `Unit Name` | Nem kötelező: darab, doboz, kg, méter. A mennyiségek után jelenik meg nyomtatásban. Egy cikknek egy mértékegysége van, ezért ebben az egységben vásárolja, adja el és számolja |
| `Valuation method` | Címke, amely rögzíti, hogy Ön melyik módszert alkalmazza. Arról, hogy a Manager hogyan számítja a bekerülési értéket, lásd [Készletértékelés](/inventory/costing/) |
| `Division` | Ha részlegeket használ |
| `Control account` | Ha egyéni ellenőrzőszámlákat hozott létre a készlethez |
| `Reorder point` | Jelölje be, ha meg szeretné adni a `Qty desired` értékét: azt a szintet, amelyet tartani kíván. A Manager ezután megmondja, mennyit kell rendelnie |
| `Custom income account` | Jelölje be, ha a cikk eladásait a `Inventory - sales` számlától eltérő számlára szeretné könyvelni |
| `Custom expense account` | Jelölje be, ha az értékesítési költségét a `Inventory - cost` számlától eltérő számlára szeretné könyvelni |
| `Autofill` → `Line description` | A sorba kerülő szöveg, amikor a cikket kiválasztják |
| `Autofill` → `Purchases` → `Unit price` | Az Ön szokásos beszerzési ára |
| `Autofill` → `Sales` → `Unit price` | Az Ön szokásos eladási ára |
| `Autofill` → `Tax Code` | A sorba kerülő adókód |
| `Hide item name on printed documents` | Csak a kódot nyomtatja ki |
| `Inactive` | Elrejti azt a cikket, amelyet már nem árusít |

Ha később módosítja egy cikk automatikusan kitöltött árait vagy szövegét, az csak az új bizonylatokra hat. A már rögzített bizonylatok megtartják az adataikat.

Az új cikknek nincs mennyisége. A már meglévő készlethez adjon meg nyitóegyenleget: lásd [Nyitóegyenlegek](/accountants/starting-balances/).

Amikor felveszi az első cikket, négy számla jelenik meg a számlatükörben:

| Számla | Típus | Mit tartalmaz |
|---|---|---|
| `Inventory on hand` | Eszköz | Az Ön tulajdonában lévő készlet bekerülési értéke |
| `Inventory - sales` | Bevétel | A készletcikkek eladásai |
| `Inventory - cost` | Költség | Az eladott cikkek bekerülési értéke |
| `Negative inventory clearing` | Eszköz | Általában üres. Lásd [Készletproblémák](/inventory/troubleshooting/) |

## Készlet vásárlása

Válassza ki a cikket a beszerzési számla sorában (vagy a kifizetés sorában, ha azonnal fizet). Adja meg a mennyiséget és a kifizetett árat.

10 darab vásárlása 5.00 egységáron:

| Könyvelési számla | Tartozás | Követel |
|---|--:|--:|
| Rendelkezésre álló készlet | 50.00 | |
| Fizetendő számlák | | 50.00 |

Költség még nincs.

## Készlet eladása

Válassza ki a cikket az értékesítési számla sorában (vagy készpénzes eladásnál a pénzbevétel sorában). Adja meg a mennyiséget és az eladási árat.

4 darab eladása 12.00 egységáron, amelyek darabonként 5.00-ba kerültek:

| Könyvelési számla | Tartozás | Követel |
|---|--:|--:|
| Követelések/kinnlevőségek | 48.00 | |
| Készlet - értékesítés | | 48.00 |
| Készlet - költség | 20.00 | |
| Rendelkezésre álló készlet | | 20.00 |

Bruttó nyereség: 28.00. A második sorpárt Önnek soha nem kell beírnia. A Manager adja hozzá, a cikknek az eladás napján érvényes egységköltségével.

::: warning Két dolog, amelyet meg kell tennie, hogy ez működjön
**1. Közölje a Managerrel, mikor érkezik meg és mikor távozik fizikailag az áru.** A számla azt változtatja meg, hogy kié az áru. A polcra nem teszi fel és onnan nem veszi le, hacsak be nem jelöli a `Also acts as goods receipt` (beszerzési számlák) vagy a `Also acts as delivery note` (értékesítési számlák) négyzetet, vagy nem rögzít külön áruátvételeket és szállítóleveleket. Lásd [A Manager által követett mennyiségek](/inventory/quantities/).

**2. Tartsa naprakészen az egységköltségeket.** Az eladás költsége a cikk egységköltségéből adódik, az egységköltségek pedig akkor frissülnek, amikor lefuttatja a `Inventory Cost Correction` műveletet. Ha egy cikknek nincs egységköltsége, az eladásai nulla költséggel kerülnek rögzítésre. Lásd [Készletértékelés](/inventory/costing/).
:::

## Visszáru és csere

Azt az árut, amely olyan ügyféltől érkezik vissza, akinek számlát állított ki, [jóváírással](/sales/credit-notes/) rögzítse. Azt az árut, amelyet olyan beszállítónak küld vissza, aki számlát állított ki Önnek, [terhelési értesítővel](/purchases/debit-notes/) rögzítse.

Ha nincs számla, mert az árut a helyszínen kifizették, a cserét egyetlen bizonylaton is rögzítheti. Minden cikknek adjon külön sort, és a visszahozott cikkhez **negatív** mennyiséget írjon be.

| Ki | Bizonylat | Pozitív mennyiség | Negatív mennyiség |
|---|---|---|---|
| Az ügyfél kicserél egy cikket | Pénzbevétel | A cikk, amelyet az ügyfél elvisz | A cikk, amelyet az ügyfél visszahoz |
| Ön kicserél egy cikket a beszállítónál | Kifizetés | A cikk, amelyet Ön kap | A cikk, amelyet Ön visszaküld |

A visszaadott cikknél ugyanazt az árat és adókódot használja, mint az eredeti eladásnál vagy vásárlásnál. A végösszeg az árkülönbözet. A negatív végösszeg azt jelenti, hogy a pénz az ellenkező irányba megy: pénzbevétel esetén Ön fizet vissza az ügyfélnek.

::: example
Egy ügyfél, aki 195-öt fizetett készpénzben egy lámpáért, visszahozza, és helyette egy 87-be kerülő lámpakészletet visz el. Rögzítsen egy pénzbevételt két sorral: lámpakészlet, mennyiség 1, ár 87, és lámpa, mennyiség −1, ár 195. A végösszeg −108, ennyit ad vissza az ügyfélnek. A lámpák száma eggyel nő, a lámpakészleteké eggyel csökken.
:::

Ügyfélnél pénzbevételt, beszállítónál kifizetést használjon, ne fordítva. A pénzbevétel eladásként kezeli a sorait, így a visszahozott cikk visszafordítja a bevételt és az értékesítési költséget. A kifizetés vásárlásként kezeli a sorait, így a visszaküldött cikk az Ön által megadott áron kerül ki a `Inventory on hand` számláról.

## A Készletcikkek lap értelmezése

A lista ezekkel az oszlopokkal indul:

| Oszlop | Jelentése |
|---|---|
| `Item name` | |
| `Qty owned` | Hány darab van az Ön tulajdonában |
| `Average cost` | `Total cost` ÷ `Qty owned` |
| `Total cost` | Mennyibe került Önnek a tulajdonában lévő készlet. Ennek az oszlopnak az összege az Ön `Inventory on hand` számlájának egyenlege |

Ennél sokkal több mennyiségi oszlop létezik. Az `Edit columns` gombbal veheti fel őket. Mindegyik magyarázata megtalálható itt: [A Manager által követett mennyiségek](/inventory/quantities/).

Kattintson bármelyik számra, hogy lássa a mögötte álló tranzakciókat.

## Egy egyszerű, bevált beállítás

Kis boltnak vagy kereskedőnek, akinek nincs szüksége szállítólevelekre és áruátvételekre:

1. Kapcsolja be a `Inventory Items`, a `Suppliers` és a `Purchase Invoices` lapot, valamint az `Customers` és az `Sales Invoices` lapot is, ha halasztott fizetéssel is értékesít.
2. A beszerzési számlák `Form Defaults` beállításában jelölje be a `Also acts as goods receipt` négyzetet. Az értékesítési számlák `Form Defaults` beállításában jelölje be a `Also acts as delivery note` négyzetet.
3. Hozza létre a cikkeit az eladási árakkal.
4. Rögzítse a vásárlásokat és az eladásokat, ahogy megtörténnek.
5. Havonta egyszer, vagy mielőtt megnézi a nyereséget, futtassa le a `Inventory Cost Correction` műveletet.
6. Időnként számolja meg a készletét, és írja le a különbözetet. Lásd [Leltárhelyek, átvitelek és leírások](/inventory/locations-and-write-offs/).

## Beszámolók

| Beszámoló | Mit mutat |
|---|---|
| `Inventory Value Summary` | Cikkenként egy időszakra: nyitóérték, beszerzések, gyártás, korrekciók, értékesítési költség, záróérték |
| `Inventory Quantity Summary` | Ugyanez darabszámban |
| `Inventory Profit Margin` | Eladások, értékesítési költség, nyereség és árrés cikkenként |
| `Inventory Price List` | Az Ön eladási árai |
| `Inventory Quantity by Location` | A készleten lévő mennyiség leltárhelyenként |
