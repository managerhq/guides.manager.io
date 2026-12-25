---
title: "Egyéni beszámolók és speciális lekérdezések"
navTitle: "Egyéni beszámolók"
description: "Állítson össze saját beszámolót a főkönyvből, vagy saját nézetet bármelyik listához az oszlopok, a szűrők, a rendezés és a csoportosítás megválasztásával."
sourceHash: "1ab2f21e90d6"
---
Ha egyik beépített beszámoló sem ad választ a kérdésére, a Managerben két eszközzel tervezhet sajátot. Mindkettő ugyanabból a négy építőelemből áll:

| Elem | Mit határoz meg |
|---|---|
| `Select` | Mely oszlopok jelenjenek meg |
| `Where` | Mely sorok kerüljenek bele |
| `Order by` | Hogyan legyen rendezve |
| `Group by` | Mi szerint összesítsen |

A `Select` mindig ott van. A másik három jelölőnégyzet: jelölje be bármelyiket, hogy felvehesse a sorait.

| | Egyéni beszámolók | Speciális lekérdezések |
|---|---|---|
| Min dolgoznak | A főkönyvi tranzakciókon: a cég minden könyvelési tételén | Egyetlen lap sorain, például az értékesítési számlákon vagy az ügyfeleken |
| Hol találhatók | `Reports` → `Custom Reports` | Bármelyik listán a `Search` melletti legördülő menüben |
| Mire jók | „Költségek beszállítónként”, „értékesítés projektenként és havonta” | „1,000 feletti kifizetetlen számlák”, „egy adott város ügyfelei” |

## Speciális lekérdezések

A speciális lekérdezés egy lista elmentett nézete.

### Létrehozás

1. Nyissa meg a lapot, például ezt: `Sales Invoices`.
2. Nyissa le a `Search` mező melletti legördülő menüt, és kattintson az `New Advanced Query` lehetőségre.
3. Adjon neki nevet a `Name` mezőben.
4. A `Select` alatt válassza ki az oszlopokat.
5. Ha szeretné, adjon hozzá feltételeket, rendezést és csoportosítást.
6. Kattintson a `Create` gombra.

A lekérdezést a program ahhoz a laphoz menti el. Válassza ki ugyanabból a legördülő menüből, amikor csak szüksége van rá.

### Feltételek

Minden feltétel egy oszlopot hasonlít össze egy értékkel: egyenlő, tartalmazza, nagyobb mint, üres és így tovább. Egy sor csak akkor jelenik meg, ha minden feltétel teljesül rá.

### Csoportosítás

Ha egy oszlop szerint csoportosít, értékenként egy sort kap. A számoszlopokat a program összesíti.

### Példák

| Lap | Lekérdezés | Beállítás |
|---|---|---|
| `Sales Invoices` | Lejárt számlák ügyfelenként | Feltétel: a `Status` értéke `Overdue`. Csoportosítás: `Customer`. Oszlopok: `Customer`, `Balance due` |
| `Sales Invoices` | Az e havi számlák | Feltétel: a `Issue date` a hónapon belül van. Rendezés: `Issue date` |
| `Payments` | Egy adott kedvezményezettnek teljesített kifizetések | Feltétel: a `Payee` tartalmazza a nevet |
| `Inventory Items` | Újrarendelendő cikkek | Feltétel: a `Qty to order` nagyobb, mint 0. Oszlopok: `Item name`, `Qty to be available`, `Qty desired`, `Qty to order` |
| `Customers` | A keretüket túllépő ügyfelek | Feltétel: a `Available credit` kisebb, mint 0 |

Az egyéni mezők oszlopként, feltételként és csoportként is használhatók. Ez a fő oka annak, hogy érdemes felvenni őket: lásd [Egyéni mezők](/customize/custom-fields/).

Az eredményt a `Copy to clipboard` gombbal viheti át táblázatba.

## Egyéni beszámolók

Az egyéni beszámoló a főkönyvet kérdezi le: minden tartozik és követel tételt, amelyet a Manager a bizonylataiból levezet.

### Létrehozás

1. `Reports` → `Custom Reports` → `New Custom Report`.
2. Adjon meg egy nevet a `Name` mezőben, az időszakot pedig a `From` (kezdete) és a `To` (vége) mezőben.
3. Válassza ki a `Accounting method` értékét.
4. Állítsa össze a lekérdezést a `Select` elemmel, és ha szeretné, feltételekkel, rendezéssel és csoportosítással.
5. Kattintson a `Create` gombra.

Minden `Select` sorból egy oszlop lesz. Ha a mező neve hosszú, írjon be hozzá rövidebb fejlécet az `Alias` mezőbe. Ha a `Group by` be van jelölve, megadhatja az `Groups to collapse` beállítást is, amely minden csoportot egyetlen összesítő sorként mutat.

### Mit kérdezhet

Minden főkönyvi tétel ismeri a dátumát, a számláját, az összegét, a bizonylatot, amelyből származik, és ahol ennek van értelme, az ügyfelet, a beszállítót, a készletcikket, a projektet, a részleget és az adókódot. Így például ilyeneket kérdezhet:

| Kérdés | Csoportosítás | Feltétel |
|---|---|---|
| Költségek beszállítónként | Beszállító | A számla a költségcsoportjai egyikében van |
| Értékesítés projektenként | Projekt | A számla az Ön értékesítési számlája |
| Kiadások részlegenként és számlánként | Részleg, számla | – |

Kezdje szűk kijelöléssel és rövid időszakkal, nézze meg az eredményt, majd finomítson rajta.

Két dolog szokott meglepetést okozni:

- **A sorok könyvelési tételek, nem bizonylatok.** Egy készletcikket tartalmazó értékesítési számla a követelésekre, az értékesítésre, az adóra, a készletre és az értékesítés költségére is könyvel, ezért feltétel nélkül többször is megjelenik. Adjon hozzá egy számlára vonatkozó `Where` feltételt, hogy csak a kívánt tételek maradjanak.
- **A feltételeket „és” kapcsolja össze.** Egy tételnek mindegyiknek meg kell felelnie. „Vagy” nincs: ha „ezt vagy azt” szeretne kapni, zárjon ki helyette minden mást.

Ha egy beszámoló egy változatát szeretné elkészíteni, nyissa meg a `View` gombbal, kattintson a `Clone` gombra, és módosítsa a másolatot.

## Mikor melyiket használja

| Amit szeretne | Amit használjon |
|---|---|
| Más oszlopokat egy listán | `Edit columns`: lásd [Listák és tömeges eszközök](/customize/lists-and-bulk-tools/) |
| Bizonylatok szűrt vagy összesített listáját | Speciális lekérdezés |
| A számlák forgalmának összesítését valamilyen dimenzió szerint | Egyéni beszámoló |
| Szokásos beszámolókat | A [beépített beszámolók](/reports/all-reports/) |
