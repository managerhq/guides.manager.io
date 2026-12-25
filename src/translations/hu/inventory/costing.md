---
title: "Készletértékelés"
description: "Hogyan állapítja meg a Manager, mennyibe kerültek Önnek az eladott áruk. Átlagköltség, egységköltségek és a Készletköltség-korrekció, amelyet le kell futtatnia."
sourceHash: "88594c6d35e8"
---
Amikor elad egy cikket, a Managernek tudnia kell, mennyibe került Önnek az a cikk, hogy ki tudja mutatni a nyereséget. Ha ugyanazt a cikket az idők során különböző árakon vásárolta, melyik ár érvényes?

## Átlagköltség

A Manager **mozgó súlyozott átlagot** használ. Egy cikk összes darabját egyetlen közös készletként kezeli. Minden vásárlás hozzáadja a maga mennyiségét és költségét ehhez a közös készlethez. Egy darab költsége a közös készlet teljes költsége osztva a mennyiségével. Minden eladás ezen az átlagon vesz ki darabokat.

::: example
Vásárol 10 darabot 5.00-ért, majd 10 darabot 7.00-ért. 20 darabja van, amely 120.00-ba került, az átlag tehát 6.00. Elad 8 darabot: ezek költsége 48.00. Még mindig 12 darabja van 6.00-s áron, 72.00 értékben.
:::

Próbálja ki. Vásároljon különböző árakon, adjon el, és figyelje az átlagot.

<div data-widget="average-cost"></div>

Amit érdemes megfigyelni:

- Az új áron történő vásárlás a teljes raktáron lévő készlet átlagát elmozdítja.
- Az eladás nem mozdítja el az átlagot.
- Az eladási árnak semmi köze a költséghez.

## Hol tárolja a Manager a költséget: egységköltségek

A Manager az egyes cikkek darabonkénti költségét dátumozott listaként tárolja a `Settings` → `Inventory Unit Costs` menüpontban. Minden bejegyzésben szerepel a `Date`, a `Inventory Item` és az Ön alappénznemében megadott `Unit cost`.

Amikor elad egy cikket, leírja vagy felhasználja a gyártásban, a Manager megkeresi a cikk egységköltségét **a tranzakció napján vagy azt megelőzően**, és a legfrissebbet használja. Egy bejegyzés addig marad érvényben, amíg egy későbbi dátumú fel nem váltja.

| Ha | Akkor |
|---|---|
| A cikknek van egységköltsége az eladás napján vagy azt megelőzően | Az eladás költsége = mennyiség × ez az egységköltség |
| A cikknek egyáltalán nincs egységköltsége | Az eladás költsége = nulla. A mennyiségek ettől még változnak. A nyeresége túl magasnak látszik, amíg ezt ki nem javítja |

## Készletköltség-korrekció

Az egységköltségek **nem** frissülnek automatikusan minden vásárláskor. Ön frissíti őket a `Inventory Cost Correction` futtatásával.

Ez a művelet minden cikknél dátum szerinti sorrendben végigolvas minden vásárlást, eladást, leírást és gyártási megrendelést, minden ponton kiszámítja a mozgó átlagot, és az eredményt összeveti a meglévő egységköltségekkel. Ezután megmutatja, milyen módosításokat javasol.

### Futtatás

1. Lépjen a `Settings` → `Inventory Unit Costs` menüpontba, és kattintson a `Inventory Cost Correction` gombra. Vagy a `Inventory Items` lapon kattintson a `Total cost` oszlop fölötti `Recalculate` gombra.
2. A Manager cikkenként felsorolja azokat az egységköltségeket, amelyeket létrehozna, frissítene vagy törölne.
3. Amelyeket elfogad, azokat hagyja bejelölve, majd kattintson a `Apply Changes` gombra.

A beszámolói azonnal megváltoznak: az értékesítési költség, a nyereség és a készlet értéke mind az új egységköltségeket használja.

### Mikor futtassa

- Mielőtt megnézi egy időszak nyereségét: legalább havonta.
- Múltbeli dátumú vásárlások rögzítése vagy javítása után.
- Gyártási megrendelések rögzítése után.
- Év végén, az időszak zárolása előtt.

### Miért nem automatikus

Egyetlen vásárlás módosítása megváltoztathatja a cikk minden későbbi eladásának költségét, és mindennek a költségét, amit belőle gyártottak. Ha ez csendben, minden bizonylat mentésekor megtörténne, a múltbeli számok figyelmeztetés nélkül változnának. Ha Ön futtatja, Ön dönti el, mikor változnak a számok.

A művelet figyelembe veszi a [zárolás dátumát](/accountants/lock-date/): a zárolt időszak egységköltségeihez nem nyúl.

### Az egységköltségeket kézzel is megadhatja

`Settings` → `Inventory Unit Costs` → `New Inventory Unit Cost`. Hasznos standard költségszámításnál, vagy ha a cikknek az indulás napján szeretné megadni az első költségét.

## Ugyanaz a példa dátumokkal

| Dátum | Bizonylat | Menny. | Érték | Tulajdonban lévő mennyiség | Költség összesen | Átlag |
|---|---|--:|--:|--:|--:|--:|
| márc. 1. | Beszerzési számla, 10 darab 5.00-ért | +10 | +50.00 | 10 | 50.00 | 5.00 |
| márc. 8. | Beszerzési számla, 10 darab 7.00-ért | +10 | +70.00 | 20 | 120.00 | 6.00 |
| márc. 15. | Értékesítési számla, 8 darab 12.00-ért | −8 | −48.00 | 12 | 72.00 | 6.00 |

A `Inventory Cost Correction` egyetlen egységköltséget hoz létre a cikkhez: március 15., 6.00. A március 15-i eladás ezután így kerül könyvelésre:

| Könyvelési számla | Tartozás | Követel |
|---|--:|--:|
| Követelések/kinnlevőségek | 96.00 | |
| Készlet - értékesítés | | 96.00 |
| Készlet - költség | 48.00 | |
| Rendelkezésre álló készlet | | 48.00 |

Amíg le nem futtatja, a cikknek nincs egységköltsége, és az utolsó két sor nulla.

## Mi kerül bele a költségbe

| Bizonylat | Hatása a költségre |
|---|---|
| Beszerzési számla, kifizetés vagy költségelszámolás a cikkel | A sor összegét, a bizonylat árfolyamán alappénznemre átszámítva, hozzáadja a `Inventory on hand` számlához |
| `Freight-in` a beszerzési számlán | A fuvardíjat, a vámot és a hasonló költségeket hozzáadja a számlán szereplő készletcikkekhez, az egyes sorok értékének arányában elosztva |
| Beszerzési sor a cikkel és üres `Qty` mezővel | Az összeget hozzáadja a cikk értékéhez, a mennyiség megváltoztatása nélkül. Lásd [Más által kiszámlázott fuvardíj](#freight-billed-by-someone-else) |
| Terhelési értesítő | Kivezeti a visszaküldött áru összegét |
| Gyártási megrendelés | A kész cikk költsége a felhasznált anyagok költsége, plusz az Ön által hozzáadott egyéb költségek. Lásd [Készletcsomagok és gyártási megrendelések](/inventory/kits-and-production/) |
| Nyitóegyenleg | Tulajdonban lévő mennyiség × az Ön által megadott átlagköltség |

A visszaigényelhető adó nem része a költségnek.

### Példa a szállítási költségekre

Egy beszerzési számlán két sor van: az A cikk 600-ért és a B cikk 400-ért. A fuvardíj 100. Jelölje be a `Freight-in` négyzetet, és adjon hozzá egy 100 összegű sort.

- Az A cikk költsége 600 + 60 = 660 lesz.
- A B cikk költsége 400 + 40 = 440 lesz.

### Más által kiszámlázott fuvardíj

A `Freight-in` beállítás csak akkor működik, ha a fuvardíj ugyanazon a beszerzési számlán szerepel, mint az áru. Gyakran nem ez a helyzet: egy fuvarozó cég, egy vámügynök vagy a vámhivatal külön számláz Önnek, vagy Ön a helyszínen fizet nekik.

Ezeket a költségeket Ön adja hozzá a cikkekhez. A fuvardíjról szóló beszerzési számlán vagy kifizetésen:

1. Vegyen fel egy sort, és válassza ki azt a készletcikket, amelyhez a költség tartozik.
2. Törölje a `Qty` mező tartalmát, hogy üres legyen.
3. Összegként írja be a költséget, a leírásban pedig adja meg, hogy mi az.

Az összeg hozzáadódik a cikk értékéhez a `Inventory on hand` számlán. A mennyiség nem változik, így a cikk átlagköltsége nő. Minden cikkhez, amely a költségen osztozik, vegyen fel egy-egy sort.

::: example
Vásárol 100 darabot 4.00-ért egy beszállítótól. Egy futárcég 20.00-t számláz Önnek a kiszállításért. A futárcég számláján vegyen fel egy sort a cikkel, mennyiség nélkül, 20.00 összeggel. A cikkből most 100 darab van, amely 420.00-ba került: az átlag 4.20.
:::

Ugyanilyen sor a beszállító saját számláján is használható a `Freight-in` helyett, ha a költséget nem az érték arányában kell megosztani. Egy nehéz, olcsó cikkre a fuvardíj nagyobb része juthat, mint egy könnyű, drága cikkre. A megosztásról Ön dönt.

A két bizonylat dátuma eltérhet. A többletköltség a fuvardíjról szóló bizonylat dátumától számít. Utána futtassa le a `Inventory Cost Correction` műveletet.

## Mikor kerül elszámolásra a költség

Az értékesítési költség a **számla dátumával** kerül rögzítésre (készpénzes eladásnál a pénzbevétel dátumával), nem a kiszállítás dátumával. A bevétel és a hozzá tartozó költség ugyanabba az időszakba kerül.

## A nyitóegyenleghez is kell egységköltség

A nyitóegyenleg azt a mennyiséget és értéket adja meg, amellyel Ön indul. Egységköltséget nem hoz létre. A nyitóegyenlegek rögzítése után vagy futtassa le a `Inventory Cost Correction` műveletet, amint van néhány tranzakciója, vagy vegyen fel minden cikkhez egy egységköltséget az indulás napjának dátumával, amely megegyezik a cikk nyitó átlagköltségével.

## Az Értékelési módszer mező

Minden cikknek van `Valuation method` mezője, amelynek lehetőségei: `First in, first out`, `Weighted average cost` és `Manual`. Azt rögzíti, hogy Ön melyik módszert alkalmazza a cikkre, és oszlopként is megjeleníthető. A `Inventory Cost Correction` mozgó súlyozott átlagot számít.

A `Inventory Costing Calculation Worksheet` beszámoló egy adott napra vonatkozóan az „elsőként be, elsőként ki” vagy a súlyozott átlag módszerével is ki tudja számítani a zárókészlet értékét. Ez számítási segédlet, a könyvelését nem változtatja meg.

## Könyvelőknek

::: accountant
- A rendszer folyamatos készletnyilvántartást vezet. A beszerzések a készlet ellenőrzőszámláján aktiválódnak; az értékesítési költség az eladás napján, a dátumozott egységköltségen kerül elszámolásra.
- Az egységköltség törzsadatként tárolt idősor, nem tranzakciószintű réteg. Egy egységköltség-rekord módosítása vagy törlése újraértékel minden készletcsökkenést a saját időablakában.
- A korrekció időrendben halad végig minden cikken, vezeti a göngyölített mennyiséget és értéket, minden olyan napon, amelyen készletcsökkenés van, az egységköltséget az érték ÷ mennyiség hányadosára állítja, és az egymást követő azonos költségeket összevonja. Iterál, hogy a gyártási megrendelések láncai konvergáljanak.
- Azok a készletcsökkenések, amelyek a mennyiséget nulla alá vinnék, akkor kapnak költséget, amikor a későbbi készletnövekedések helyreállítják a nem negatív mennyiséget.
- A beszámoló készítésekor minden olyan cikknél, amelynek tulajdonban lévő mennyisége nulla vagy negatív, és maradványértéke van, ez az érték átkerül a `Negative inventory clearing` számlára. Lásd [Készletproblémák](/inventory/troubleshooting/).
- A `Inventory Value Summary` beszámolónak egyeznie kell a mérlegben szereplő készlet-ellenőrzőszámlákkal.
:::
