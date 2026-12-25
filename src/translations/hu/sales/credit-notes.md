---
title: "Jóváírások és visszatérítések"
description: "Csökkentse az ügyfél tartozását visszáru, hiba vagy engedmény esetén, és fizessen vissza pénzt."
sourceHash: "d6652e82c708"
---
A jóváírás a számla ellentéte. Csökkenti az ügyfél Önnel szembeni tartozását, és ugyanennyivel csökkenti az Ön árbevételét. Akkor használja, ha:

- az ügyfél árut küld vissza,
- túl sokat számlázott,
- a számlázás után engedményben állapodnak meg, vagy
- a számlát nem kellett volna kiállítani, de az ügyfél már megkapta.

Kapcsolja be a `Credit Notes` lapot a `Customize` gombbal.

## Jóváírás létrehozása

A leggyorsabb a számlából kiindulni: nyissa meg, majd `Copy to` → `New Credit Note`. A Manager átmásolja az ügyfelet és a sorokat, és a jóváírást összekapcsolja a számlával. Törölje azokat a sorokat, amelyeket nem ír jóvá, és igazítsa ki a mennyiségeket vagy az árakat.

Vagy kattintson az `New Credit Note` gombra a `Credit Notes` lapon.

| Mező | Mit kell megadni |
|---|---|
| `Issue date` | A jóváírás dátuma |
| `Reference` | A jóváírás száma |
| `Customer` | Akinek a javára a jóváírás szól |
| `Sales Invoice` | A számla, amelyre vonatkozik. Hagyja `Automatic` értéken, ha azt szeretné, hogy a Manager az ügyfél legrégebbi számláira számolja el a jóváírást |
| Sorok | Amit jóváír: ugyanaz a cikk vagy könyvelési számla, mennyiség és ár, mint a számlán |
| `Amounts are tax inclusive` | Ugyanúgy, mint a számlán |
| `Also acts as delivery note` | Visszaküldött készletcikkekhez: az áru ezzel a jóváírással kerül vissza a készletbe |

A mennyiségeket és az összegeket pozitív számként adja meg. A jóváírás már önmagában „mínuszt” jelent.

::: tip Árengedmény visszaküldött áru nélkül
Ha egy készletcikk árából enged, és az áru az ügyfélnél marad, abban a sorban hagyja üresen a `Qty` mezőt, az engedmény összegét pedig az `Unit price` mezőbe írja. Mennyiség nélkül a jóváírás csökkenti az árbevételt, a készlethez viszont nem nyúl.
:::

Ha szállítóleveleket használ, és nem jelöli be a `Also acts as delivery note` négyzetet, a visszaérkező árut olyan [szállítólevéllel](/sales/delivery-notes/) rögzítse, amelyen a `Qty` negatív.

## Mit eredményez

Egy 200 értékű jóváírás 10% adóval:

| Könyvelési számla | Tartozás | Követel |
|---|--:|--:|
| Értékesítés | 200.00 | |
| Fizetendő adó | 20.00 | |
| Követelések/kinnlevőségek (az ügyfél) | | 220.00 |

- Ha a számla még nincs kifizetve, az esedékes egyenlege 220-szal csökken.
- Ha a számlát már kifizették, az ügyfélnek mostantól 220 túlfizetése van a folyószámláján. Az állapota erre változik: `Overpaid`.

Készletcikkeknél a visszaküldött áru visszakerül a `Inventory on hand` számlára, az értékesítés költsége pedig visszafordul.

## A pénz visszafizetése

Ha az ügyfélnek túlfizetése van, és nem akarja a következő alkalomra megtartani, hanem visszakéri a pénzt, rögzítsen kifizetést:

1. `Payments` → `New Payment`.
2. `Payee`: `Customer`, és válassza ki az ügyfelet.
3. Sor: `Account` `Accounts receivable`, majd az ügyfél. Összeg: a visszatérítés.
4. `Create`.

Az ügyfél egyenlege visszaáll nullára. Az összeget pozitív számként adja meg. Ha a visszatérítés egyetlen számlához tartozik, válassza ki a `Invoice` mezőben; egyébként hagyja `Automatic` értéken.

::: warning A kifizetés csak pénzt mozgat
A `Accounts receivable` számlára könyvelt visszatérítés nem csökkenti az árbevételt és az adót, és árut sem tesz vissza a készletbe. Ezt a jóváírás végzi el. Ha az ügyfélnek visszáru vagy túlszámlázás miatt jár visszatérítés, előbb állítsa ki a jóváírást, és utána fizesse ki az így keletkező túlfizetést.
:::

## Készpénzes eladás visszatérítése

Az az eladás, amelyet számla nélkül, pénzbevételként rögzített, soha nem ment át a `Accounts receivable` számlán, ezért a jóváírásnak nincs mit csökkentenie. Fordítsa vissza az eladást úgy, ahogyan rögzítette: pénzbevétellel, negatív számokkal.

1. Nyissa meg az eredeti pénzbevételt, és kattintson a `Clone` gombra, vagy kezdjen újat az `New Receipt` gombbal.
2. Minden visszatérítendő tételhez tartson meg egy sort, ugyanazzal a `Item` vagy `Account` értékkel és ugyanazzal az `Tax Code` értékkel, mint az eladáskor.
3. A visszaérkező áruknál a `Qty` legyen negatív. Ha nincs `Qty` oszlop, jelölje be: `Column` → `Qty`. Ha visszáru nélkül enged az árból, hagyja üresen a `Qty` mezőt, és az összeget negatív számként adja meg.
4. `Create`. A pénzbevétel végösszege negatív: a pénz elhagyja a bankszámlát, az árbevétel és az adó pedig csökken.

::: warning Cikkek eladását ne kifizetéssel térítse vissza
Kifizetésen a készletcikk azt jelenti, hogy Ön megvásárolja. Az így rögzített visszatérítést a Manager beszerzésként kezeli: nem fordítja vissza sem az eladást, sem annak költségét, és megváltoztatja a cikk átlagos bekerülési értékét. A negatív mennyiségű pénzbevételt viszont fordított eladásként kezeli. Az áru visszakerül a `Inventory on hand` számlára, az értékesítés költsége pedig visszafordul.
:::

Ha a készpénzes vevő ügyfélként is fel van véve, és pénz helyett inkább jóváírást kér a folyószámlájára, kiállíthat helyette jóváírást.

## Melyiket használja

| Helyzet | Teendő |
|---|---|
| A számlán hiba van, és még nem küldte el | Szerkessze a számlát |
| A számlát elküldte, és egy részét vissza kell fordítani | Jóváírás arról a részről |
| A számlát elküldte, és teljes egészében hibás | Jóváírás a teljes összegről, majd új, helyes számla |
| Számla nélküli készpénzes eladást térít vissza | Negatív pénzbevétel. Lásd [Készpénzes eladás visszatérítése](#refunding-a-cash-sale) |
| Az ügyfél véletlenül túl sokat fizetett | Nem kell jóváírás. A túlfizetés már az ügyfél javára szól. Térítse vissza kifizetéssel, vagy hagyja meg a következő számlára |
| Az ügyfél soha nem fog fizetni | Jóváírás, ha az adószabályok megengedik az adó visszaigénylését; különben behajthatatlan követelést leíró [naplóbejegyzés](/accountants/journal-entries/) |
