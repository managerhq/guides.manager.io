---
title: "A Függő számla"
description: "Mi a Függő számla, mi juttat rá összegeket, és hogyan lehet kiüríteni."
sourceHash: "a7119c5a9774"
---
A `Suspense` az a hely, ahová a Manager az összeget teszi, ha nem tudja, hová tartozik. Lehetővé teszi, hogy a befejezetlen munkát elmentse anélkül, hogy a könyvek egyensúlya megbomlana.

Az `Summary` lapon, a `Equity` alatt jelenik meg, és csak akkor, ha van egyenlege. **A kész könyvelésben nincs Függő számla sor.**

A `Suspense` számlát nem lehet létrehozni, átnevezni, áthelyezni vagy törölni, és a számlatükörben sem szerepel. Ahol egy űrlap üres számlamezőjében szürkével a `Suspense` felirat látható, oda kerül az összeg, amíg Ön nem választ valamit.

## Mi juttat összegeket a Függő számlára

| Ok | Hogyan javítható |
|---|---|
| Egy pénzbevétel, kifizetés vagy számla sorában nincs megadva sem a `Account`, sem a `Item` | Nyissa meg a bizonylatot, és válassza ki a számlát |
| Importált banki tranzakciók, amelyek még nincsenek kategorizálva | Kategorizálja őket: lásd [Bankszámlakivonatok importálása](/banking/import-bank-statements/) |
| Egy sor ellenőrzőszámlát használ, de hiányzik az alszámla, például `Accounts receivable` ügyfél nélkül vagy `Fixed assets, at cost` eszköz nélkül | Válassza ki az ügyfelet, a beszállítót, az eszközt, az alkalmazottat vagy más alszámlát |
| Olyan naplóbejegyzés, amelynek tartozik és követel összege eltér | Javítsa ki a bejegyzést |
| Olyan pénzbevétel vagy kifizetés, amelynél be van jelölve a `Fixed total`, de a sorok összege nem adja ki a végösszeget | Javítsa ki a sorokat vagy a végösszeget |
| Olyan pénzbevétel vagy kifizetés, amelynél nincs kiválasztva bankszámla | Válassza ki a számlát |
| Olyan nem készletcikk, amelyhez nincs számla beállítva | Állítsa be a számlát a cikken a `Settings` → `Non-inventory Items` menüpontban |
| Olyan bérelszámolás-tétel, amelyhez nincs számla beállítva | Állítsa be a számlát a `Settings` → `Payslip Items` menüpontban |
| Olyan költségelszámolás, amelynél a `Paid by` mezőben semmi sincs kiválasztva | Nyissa meg a költségelszámolást, és válassza ki, ki fizetett |

## Kiürítés

1. Az `Summary` lapon kattintson a `Suspense` egyenlegére.
2. A Manager felsorol minden tranzakciót, amely hozzájárul az egyenleghez.
3. Nyissa meg mindegyiket a `Edit` gombbal, és egészítse ki.

Amikor az utolsó is rendben van, a sor eltűnik.

::: warning Ne naplóbejegyzéssel ürítse ki a Függő számlát
Az a naplóbejegyzés, amely máshová viszi át az egyenleget, eltünteti a sort, de minden hibás tranzakciót úgy hagy, ahogy volt. Ilyenkor a mérleg és az eredménykimutatás egyaránt hibás, a problémákat pedig sokkal nehezebb megtalálni. Magukat a tranzakciókat javítsa ki.
:::

::: tip Sok egyszerre
Ha több tucat tranzakció ugyanazon okból van a Függő számlán, például több száz importált banki sor, ne egyenként javítsa őket. Az importált sorokhoz használjon [banki szabályokat](/banking/bank-rules/), minden máshoz pedig a `Batch Update` funkciót. Lásd: [Listák és tömeges eszközök](/customize/lists-and-bulk-tools/).
:::

## Könyveljek-e valaha szándékosan a Függő számlára?

Néha, rövid időre. Ha pénz érkezik, és még nem tudja, mire szól, jobb számla nélkül rögzíteni, mint találgatni: a `Suspense` számlán marad, ahol nem feledkezhet meg róla. Amint megtudta, térjen vissza, és javítsa ki.

Ne használja semminek az állandó helyeként, és ürítse ki, mielőtt beszámolókat készít adóbevalláshoz vagy a könyvelőjének.
