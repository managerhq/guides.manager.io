---
title: "Forrásadó"
description: "Amikor az ügyfeleknek vissza kell tartaniuk az Önnek járó összeg egy részét, és be kell fizetniük az államnak, vagy Önnek kell ugyanezt megtennie a beszállítókkal."
sourceHash: "342a3184fd9f"
---
Egyes országokban a számla kifizetőjének egy bizonyos százalékot vissza kell tartania, és a beszállító nevében be kell fizetnie az adóhatóságnak. A beszállító kevesebb pénzt kap, és igazolást kap arról, hogy az adót beszámíthatja. A Manager képernyőin a forrásadó neve „Adóelőleg”.

Ez nem azonos a forgalmi adóval, az áfával vagy a GST-vel, amelyeket [adókódokkal](/tax/tax-codes/) kezel. Ha az Ön országában nincs forrásadó, hagyja ki ezt az oldalt.

Nem azonos az alkalmazottak béréből levont adóval sem, amely a [bérelszámoláson](/payroll/payslips/) szereplő levonás.

A Manager mindkét irányt kezeli.

| Irány | Ki tartja vissza | Beállítás |
|---|---|---|
| Követelés | Az ügyfelei tartják vissza abból, amit Önnek fizetnek | `Withholding tax receivable` |
| Kötelezettség | Ön tartja vissza abból, amit a beszállítóknak fizet | `Withholding tax payable` |

## Bekapcsolás

Nyissa meg a `Settings` → `Withholding tax` menüpontot, és jelölje be az egyiket vagy mindkettőt. Mindegyik felveszi a saját mérlegszámláját, a számlákon pedig megjelenik az `Withholding tax` jelölőnégyzet.

Forrásadó csak számlákon rögzíthető. A pénzbevételen és a kifizetésen nincs ilyen jelölőnégyzet, ezért a forrásadóval járó értékesítést értékesítési számlaként kell rögzíteni akkor is, ha azonnal kifizetik.

## Amikor az ügyfelek tartanak vissza Öntől

### A számlán

Az értékesítési számlán jelölje be az `Withholding tax` négyzetet, és adjon meg százalékot az `Rate` mezőben vagy összeget az `Amount` mezőben.

Az `Rate` mező százaléka a számla végösszegére vonatkozik, a rajta lévő forgalmi adóval, áfával vagy GST-vel együtt. Ha Önre más szabály érvényes, például az adó nélküli összeg százaléka, vagy soronként eltérő kulcsok, számítsa ki maga az összeget, és az `Amount` mezőbe írja be.

A számla végösszege nem változik. A visszatartott rész kikerül abból, amivel az ügyfél Önnek tartozik, és egy külön, szintén ügyfelenként vezetett egyenlegre kerül: ez az `Withholding tax receivable`.

::: example
Számla 1,000-ről. Az ügyfélnek 10%-ot kell visszatartania.

| Könyvelési számla | Tartozás | Követel |
|---|--:|--:|
| Követelések/kinnlevőségek (ügyfél) | 900.00 | |
| Adóelőleg követelés (ügyfél) | 100.00 | |
| Értékesítés | | 1,000.00 |

Az ügyfél 900-at fizet Önnek, és a számla teljesen ki van egyenlítve.
:::

Az `Customers` lapon van egy `Withholding tax receivable` oszlop, amely azt mutatja, mennyit tartottak vissza az egyes ügyfelek, amiről még nem adtak igazolást.

A [jóváíráson](/sales/credit-notes/) ugyanez az `Withholding tax` jelölőnégyzet található. Akkor használja, amikor olyan számlát ír jóvá, amelyből adót tartottak vissza, hogy a visszatartott összeg is csökkenjen.

### Amikor megérkezik az igazolás

Az ügyfél igazolást ad Önnek arról, hogy a 100-at befizette az adóhatóságnak.

A leggyorsabb az `Customers` lapról indulni: kattintson az ügyfél összegére az `Withholding tax receivable` oszlopban, majd az `New Receipt` gombra. Az ügyfél már ki van töltve. Adja meg a `Date` és az `Amount` mezőt, a `Description` mezőbe pedig írjon leírást, például az igazolás számát.

Vagy kapcsolja be az `Withholding Tax Receipts` lapot a `Customize` gombbal, és kattintson az `New Withholding Tax Receipt` gombra. A lap felsorolja az összes rögzített igazolást.

| Könyvelési számla | Tartozás | Követel |
|---|--:|--:|
| Adóelőleg | 100.00 | |
| Adóelőleg követelés (ügyfél) | | 100.00 |

Az `Withholding tax` számla eszköz: az Ön nevében már megfizetett adó, amelyet beszámíthat a saját adófizetési kötelezettségébe. A számla akkor jelenik meg, amikor rögzítette az első forrásadó-igazolást.

### Amikor a beszámítást érvényesíti az adóbevallásában

A beszámítást az adóbevallásban érvényesíti, nem a Managerben. Utána vezesse ki az érvényesített összeget egy [naplóbejegyzéssel](/accountants/journal-entries/), amelynek követel oldalán az `Withholding tax` számla áll. Hogy mi kerül a tartozik oldalra, az attól függ, kinek az adóját fedezte:

| Az adó | Tartozik |
|---|---|
| A vállalkozás adója, például társasági adó | Az a ráfordítás- vagy adókötelezettség-számla, amelyet csökkent |
| A tulajdonos személyi jövedelemadója, mint egyéni vállalkozónál vagy személyegyesítő társaságnál | A tulajdonos tőkeszámlája, kivétként |

| Könyvelési számla | Tartozás | Követel |
|---|--:|--:|
| Jövedelemadó-ráfordítás | 100.00 | |
| Adóelőleg | | 100.00 |

A könyvelője megmondja, melyik eset érvényes Önre.

## Amikor Ön tart vissza a beszállítóktól

### A beszerzési számlán

Rögzítse a beszerzési számlát a teljes költségen, a szokásos könyvelési számláival és adókódjaival. Ezután jelölje be az `Withholding tax` négyzetet, és adja meg a százalékot vagy az összeget. A visszatartás nem az Ön költsége: a költség a teljes összegen marad, csak az csökken, amivel a beszállítónak tartozik.

::: example
Egy beszállító számlája 2,000-ről. Önnek 5%-ot kell visszatartania.

| Könyvelési számla | Tartozás | Követel |
|---|--:|--:|
| Tanácsadási díjak | 2,000.00 | |
| Fizetendő számlák (beszállító) | | 1,900.00 |
| Fizetendő adóelőleg (beszállító) | | 100.00 |

A beszállítónak 1,900-at fizet.
:::

A `Suppliers` lapon van egy `Withholding tax payable` oszlop.

### Befizetés az adóhatóságnak

A `Suppliers` lapon kattintson a beszállító összegére a `Withholding tax payable` oszlopban, majd az `New Payment` gombra. A kifizetés úgy nyílik meg, hogy a `Withholding tax payable` sora, a beszállító és a fennálló összeg már ki van töltve. Válassza ki a bankszámlát, és mentse.

A `Payments` lapról is indulhat: a sorban válassza a `Withholding tax payable` számlát, majd a beszállítót.

| Könyvelési számla | Tartozás | Követel |
|---|--:|--:|
| Fizetendő adóelőleg (beszállító) | 100.00 | |
| Készpénz és készpénz-helyettesítők | | 100.00 |

Ez nem változtat azon, amivel a beszállítónak tartozik. A fennmaradó 1,900-at fizesse ki neki a szokásos módon.

Ha a beszállítóknak igazolást kell adnia, vagy fel kell sorolnia őket egy bevallásban, a `Withholding tax payable` oszlop egyes összegei mögötti képernyő felsorolja az adott beszállítónál visszatartott és befizetett összes összeget.

## Amit helyben kell ellenőriznie

Az adókulcsok, az, hogy mely kifizetésekre vonatkozik a szabály, hogy a százalék a forgalmi adó előtti vagy utáni összegre értendő-e, és hogy milyen az igazolás, mind az országától függ. Kérdezze meg a könyvelőjét vagy az adóhatóságot, és ha a számítás nem a számla egyszerű százaléka, az `Rate` helyett az `Amount` mezőt töltse ki.
