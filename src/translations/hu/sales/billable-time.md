---
title: "Számlázható idő és számlázható költségek"
navTitle: "Számlázható idő és költségek"
description: "Rögzítse menet közben a ledolgozott órákat és az ügyfél nevében kifizetett költségeket, majd számlázza ki őket később egyetlen lépésben."
sourceHash: "ae06c467bf8b"
---
Ha óradíjban dolgozik, vagy az ügyfél helyett fizet ki költségeket, amelyeket aztán továbbszámláz, kell egy hely, ahol ezek az összegek a számlázásig gyűlnek. A Managerben mindkettőre van ilyen.

## Számlázható idő

### Beállítás

Kapcsolja be a `Billable Time` lapot a `Customize` gombbal. Ha egy ügyfélnek szokásos óradíja van, adja meg az ügyfél adatlapján itt: `Autofill` → `Billable Time` → `Hourly rate`.

### Idő rögzítése

Nyissa meg a `Billable Time` lapot, és kattintson az `New Billable Time` gombra.

| Mező | Mit kell megadni |
|---|---|
| `Date` | A munkavégzés napja |
| `Customer` | Akinek a munka készült |
| `Description` | Az elvégzett munka. Ez lesz a számlasor szövege |
| `Hourly rate` | Az ügyfél adataiból töltődik ki |
| `Hours`, `Minutes` | A ráfordított idő |
| `Status` | Kezdetben `Uninvoiced`. Ne módosítsa: a számlázás átállítja Ön helyett |

A számlázható idő a kiszámlázandó munka nyilvántartása. Nem munkaidő-nyilvántartó: nincs benne kezdési és befejezési időpont, és a bérelszámolásokba sem kerül át.

Ha azt is rögzíteni szeretné, hogy ki végezte a munkát, vagy milyen jellegű munka volt, adjon a számlázható időhöz [egyéni mezőket](/customize/custom-fields/), például a munkatárs nevét vagy a szolgáltatástípusok listáját. Ezek oszlopként megjeleníthetők a lapon, ahol keresni és rendezni is lehet szerintük.

### Kiszámlázás

1. Nyissa meg az `Customers` lapot. A `Uninvoiced` oszlop ügyfelenként mutatja a még ki nem számlázott idő értékét.
2. Kattintson az összegre. A Manager felsorolja a bejegyzéseket.
3. Jelölje be azokat, amelyeket ki szeretne számlázni, és kattintson az `New Sales Invoice` gombra.

A Manager létrehoz egy számlát, amelyen minden bejegyzés külön sorban szerepel, a bejegyzések állapotát pedig erre módosítja: `Invoiced`. Ettől kezdve minden bejegyzésnél látszik, melyik számlára került.

A számla közönséges számla. A `Edit` gombbal elküldés előtt további sorokat adhat hozzá, módosíthatja az árat, vagy kedvezményt adhat. Induljon a `Uninvoiced` listából, és a többi sort utólag vegye fel: a számlán nincs olyan gomb, amellyel időt lehetne beemelni.

### Ha kevesebbet számláz, mint amennyit rögzített

| Mikor | Mi a teendő |
|---|---|
| Számlázás előtt, és soha nem fogja kiszámlázni | Szerkessze a bejegyzést, és az `Status` mezőt állítsa erre: `Written-off` |
| Számlázás előtt, és egy részét ki fogja számlázni | Szerkessze a bejegyzést, és csökkentse az időt vagy az óradíjat |
| Számlázás közben | Szerkessze az új számlát, és csökkentse az árat, vagy adjon meg a sorban egy értéket a `Discount` oszlopban |
| Számlázás után | [Jóváírás](/sales/credit-notes/), amelynek sora a `Billable time - invoiced` számlára szól, a számla kiválasztásával. Ha az ügyfél egyszerűen nem tud fizetni, inkább írja le a követelést: lásd [Naplóbejegyzések](/accountants/journal-entries/) |

### Állapotok

| Állapot | Jelentése |
|---|---|
| `Uninvoiced` | Rögzítve van, és számlázásra vár |
| `Invoiced` | Értékesítési számlán szerepel |
| `Written-off` | Nem lesz kiszámlázva. Szerkessze a bejegyzést, állítsa be az állapotot és azt a dátumot, amikor lemondott róla |

### Hogyan hat a könyvelésre

::: accountant
A számlázható időt a Manager a munka elvégzésekor számolja el árbevételként, nem a számlázáskor.

Egy 300 értékű bejegyzés rögzítésekor:

| Könyvelési számla | Tartozás | Követel |
|---|--:|--:|
| Számlázható idő (eszköz) | 300.00 | |
| Számlázható idő - mozgás (bevétel) | | 300.00 |

Számlázáskor ez a tétel a számla keltének napjával visszafordul, a számlasor pedig a `Billable time - invoiced` számla követel oldalára kerül:

| Könyvelési számla | Tartozás | Követel |
|---|--:|--:|
| Követelések/kinnlevőségek | 300.00 | |
| Számlázható idő - számlázva (bevétel) | | 300.00 |
| Számlázható idő - mozgás (bevétel) | 300.00 | |
| Számlázható idő (eszköz) | | 300.00 |

A két lépés együttes árbevétele 300, amely a munka elvégzésekor lett elszámolva. A mérlegben a `Billable time` sor a még ki nem számlázott, folyamatban lévő munkát mutatja. A leírás az első tételt fordítja vissza a leírás dátumával.

Ha a számlán módosítja az árat, csak a `Billable time - invoiced` sor változik. A visszafordítás mindig a rögzített 300-ról szól. Ha az időt 250-ért számlázza ki, az árbevétel végül 250 lesz: a korábban elszámolt 300, mínusz a visszafordított 300, plusz a kiszámlázott 250.
:::

Egyszerűbben: a ki nem számlázott idő eszközként jelenik meg az `Summary` lapon, és már árbevételnek számít.

A `Reports` → `Billable Time Summary` beszámoló ügyfelenkénti összesítést ad.

## Számlázható költségek

A számlázható költség olyan kiadás, amelyet Ön fizet ki az ügyfél helyett, és később továbbszámláz neki: futárdíj, eljárási díj, a munkájához szükséges anyag.

### Beállítás

Lépjen a `Settings` → `Billable Expenses` menüpontra, és jelölje be az `Enabled` négyzetet. A Manager felveszi a `Billable expenses` számlát.

### Költség rögzítése

Amikor a költségről kifizetést, beszerzési számlát vagy költségelszámolást rögzít, a sorban könyvelési számlaként válassza a `Billable expenses` számlát, majd válassza ki az ügyfelet az `Customer` mezőben.

A költség ekkor még nem az Ön ráfordítása. A mérlegben szerepel megtérítendő tételként.

Ugyanezt megteheti egy naplóbejegyzés sorában is. Ha a beszállító [terhelési értesítőt](/purchases/debit-notes/) küld egy olyan költségről, amelyet számlázhatóvá tett, az szintén a `Billable expenses` számlára és ugyanarra az ügyfélre kerül. Továbbszámlázandó negatív összegként jelenik meg.

::: note A költséget terhelő adó
- **Visszaigényelhető adó** (a beszerzések áfája vagy GST-je): a beszerzés sorában a szokott módon használja az adókódot (a Managerben: „Adó azonosító”). Az adó az adószámlájára kerül, és csak a nettó költség lesz számlázható.
- **Vissza nem igényelhető adó**: ne használjon adókódot, és a teljes árat adja meg. Az adó a továbbszámlázott költség része.
:::

### Kiszámlázás

A költség ugyanabban a `Uninvoiced` oszlopban jelenik meg az `Customers` lapon, a számlázható idő mellett. Kattintson az összegre, jelölje be a költségeket, és kattintson az `New Sales Invoice` gombra.

::: accountant
Számlázáskor a számlasor a `Billable expenses - invoiced` számla (bevétel) követel oldalára kerül, az eredeti költség pedig a `Billable expenses` eszközszámláról átkerül a `Billable expenses - cost` számlára (ráfordítás). Az eredménykimutatás így külön sorban mutatja a továbbszámlázott összeget és annak költségét.
:::

Ha a listában terhelési értesítőből származó negatív összeg is van, jelölje be azzal a költséggel együtt, amelyhez tartozik. Különben a teljes költséget számlázza ki az ügyfélnek, a beszállítótól kapott jóváírást pedig megtartja.

### Felár és engedmény

A számlasor kiinduló ára a költség. Módosítsa az árat a számlán, ha árrést tesz rá, vagy ha a költség egy részét magára vállalja. Csak a `Billable expenses - invoiced` számlára kerülő összeg változik. A `Billable expenses - cost` számlára mindig az kerül át, amit Ön kifizetett, így a két számla különbözete a továbbszámlázáson elért nyereség vagy veszteség.

::: example
350-et fizetett egy ügyfél munkájához szükséges anyagért, és 400-ért számlázza ki. A `Billable expenses - invoiced` számla 400-at, a `Billable expenses - cost` számla 350-et mutat, a nyereség pedig 50.
:::

### Költség, amelyet nem fog megtéríttetni

| Mikor | Mi a teendő |
|---|---|
| Számlázás előtt | Szerkessze a kifizetést vagy a beszerzési számlát, és a sorban a `Billable expenses` számlát cserélje egy közönséges költségszámlára. Ezzel a saját ráfordítása lesz |
| Számlázás közben | Csökkentse az árat, vagy adjon meg a számlasorban egy értéket a `Discount` oszlopban. A 100%-os kedvezmény a teljes költséget elengedi |
| Számlázás után | [Jóváírás](/sales/credit-notes/), amelynek sora a `Billable expenses - invoiced` számlára szól. Ez csökkenti az ügyfél tartozását, a költséget pedig változatlanul hagyja. Magát a `Billable expenses` számlát jóváíráson nem lehet kiválasztani |

### Költség kézi felvétele a számlára

A biztos út a `Uninvoiced` lista. Ha a továbbszámlázott összeget saját kezűleg írja be egy számlára, a sorban könyvelési számlaként válassza a `Billable expenses - invoiced` számlát. Ezután adja meg a Managernek, melyik költséghez tartozik:

- **A költség már rögzítve van.** Szerkessze a kifizetést vagy a beszerzési számlát. A `Billable expenses` sorban a `Invoice` mező értékét cserélje `Uninvoiced` helyett az adott értékesítési számlára.
- **A költség később keletkezik.** Rögzítésekor válassza a `Billable expenses` számlát, az ügyfelet, a `Invoice` mezőben pedig az adott értékesítési számlát.

::: warning
Ha ezt kihagyja, a költség a `Billable expenses` számlán marad, mintha még kiszámlázásra várna. Az eszközei és a nyeresége is magasabbnak látszanak a valósnál, amíg össze nem kapcsolja őket.
:::
