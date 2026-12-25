---
title: "Nyitóegyenlegek"
description: "Hogyan vigyen át egy már működő céget a Managerbe. A kezdőnap kiválasztása, és annak rögzítése, amije a cégnek azon a napon volt, és amivel tartozott."
sourceHash: "54928ee58f72"
---
Egy vadonatúj cégnek nincs mit áthoznia: hagyja ki ezt az útmutatót. Egy már működő cégnek azon a napon, amikor a Managert használni kezdi, vannak bankszámlaegyenlegei, kifizetetlen számlái, árukészlete, berendezései és tartozásai. Ezek a nyitóegyenlegei.

## Válasszon kezdőnapot

Válassza ki azt a napot, amelytől kezdve minden tranzakciót a Managerben rögzít. A legegyszerűbb az üzleti év első napja, mert az adatokat átveheti az előző év zárómérlegéből. Bármelyik hónap első napja is megfelel.

A nyitóegyenlegek az **előző nap végén** fennálló egyenlegek.

A Managerben nincs mező a kezdőnap számára. A nyitóegyenlegek egyszerűen minden dátumozott tranzakció elé kerülnek. A kezdőnaphoz úgy tartja magát, hogy nem rögzít annál korábbi keltű szokásos tranzakciót.

## Hol kell megadni a nyitóegyenlegeket

Nyissa meg a `Settings` → `Starting Balances` menüpontot. A képernyő minden olyan számlafajtához felsorol egy szakaszt, amelynek lehet nyitóegyenlege. Nyisson meg egy szakaszt, és kattintson az `New Starting Balance` gombra.

| Szakasz | Mit kell megadni |
|---|---|
| `Bank and Cash Accounts` | A számla és a `Cleared balance`: a bankszámlakivonat szerinti egyenleg az induláskor |
| `Sales Invoices` | Olyan számlánál, amelyet az indulás előtt részben már kifizettek: a számla és a `Partial payment` |
| `Purchase Invoices` | Ugyanez, a beszállítói számlákra |
| `Inventory Items` | Mennyiségek és `Average cost` cikkenként |
| `Fixed Assets` | `Acquisition cost` és `Accumulated depreciation` eszközönként |
| `Intangible Assets` | Beszerzési költség és halmozott értékcsökkenés |
| `Investments` | Mennyiség és `Market price` |
| `Employees` | Az, hogy az egyenleg `Debit` vagy `Credit`, valamint az összeg |
| `Capital Accounts` | `Debit` vagy `Credit`, valamint az összeg |
| `Special Accounts` | `Debit` vagy `Credit`, valamint az összeg |
| `Balance Sheet Accounts` | A saját maga által létrehozott számlákhoz: `Debit` vagy `Credit`, valamint az összeg |
| `Exchange Rates` | Az egyes külföldi pénznemek árfolyama az induláskor |

A bevétel- és költségszámláknak nincs nyitóegyenlegük. Nulláról indulnak.

::: tip Tartozik vagy követel?
Az eszközök tartozik egyenlegűek. A kötelezettségek és a saját tőke követel egyenlegűek. Így az a kölcsön, amellyel Ön tartozik, követel egyenleg. Az alkalmazottnak járó, még ki nem fizetett bér követel egyenleg. Az a pénz, amellyel egy alkalmazott tartozik Önnek, tartozik egyenleg.
:::

## Bankszámlák

A `Cleared balance` mezőbe azt az egyenleget írja be, amelyet a bankszámlakivonat a kezdőnapot megelőző nap végén mutat.

Ha voltak olyan csekkek, amelyeket már kiállított, vagy olyan befizetések, amelyeket már megtett, de még nem szerepeltek a kivonaton, mindegyiket szokásos kifizetésként vagy pénzbevételként rögzítse a kiállítás napjával, és hagyja függőben. Lásd: [Banki egyeztetés](/banking/reconciliation/).

Ellenőrzésképpen nézze meg a `Bank and Cash Accounts` lapot. A `Cleared balance` értékének egyeznie kell a kivonattal, a `Actual balance` értékének pedig a régi könyvelés szerinti egyenleggel; a különbséget a `Pending deposits` és a `Pending withdrawals` adja ki.

## Ügyfelek és beszállítók

Egy ügyfélnek nincs egyetlen „nyitóegyenlege”. A Managernek tudnia kell, mely számlák kifizetetlenek, hogy a befizetéseket hozzájuk lehessen rendelni, és hogy az egyenlegközlők és a korosított beszámolók helyesek legyenek.

1. Minden olyan számlát, amely az induláskor kifizetetlen volt, hozzon létre az `Sales Invoices` lapon az **eredeti** kiállítási dátumával, fizetési határidejével és hivatkozási számával.
2. Ha egy számlát részben már kifizettek, nyissa meg a `Settings` → `Starting Balances` → `Sales Invoices` szakaszt, kattintson az `New Starting Balance` gombra, válassza ki a számlát, és a `Partial payment` mezőben adja meg a már beérkezett összeget.

A beszállítóknál ugyanígy járjon el a `Purchase Invoices` használatával.

Azt az ügyfelet, aki előre fizetett Önnek, vagy akinek Ön visszatérítéssel tartozott, jóváírásként kell rögzíteni.

::: warning A régi számlák és az idei nyereség
A kezdőnap előtti keltű számla a bevételét azon a korábbi napon mutatja ki. Ha az `Summary` lap a teljes időszakot mutatja, ez a bevétel benne van a nyereség összegében. Hogy kimaradjon, állítsa az Összesítés időszakát a folyó üzleti évre: az `Summary` lapon kattintson a `Edit` gombra, jelölje be az `Show balances for specified period` négyzetet, és állítsa be a dátumokat. Lásd: [Az Összesítés lap](/reports/summary/).
:::

## Készlet

Minden cikknél, a `Settings` → `Starting Balances` → `Inventory Items` szakaszban:

1. Válassza ki a cikket a `Inventory Item` mezőben.
2. Jelölje be a `Qty on hand` négyzetet, és adja meg a mennyiséget helyszínenként.
3. Ha vásárolt olyan árut, amely még nem érkezett meg, jelölje be a `Qty to receive` négyzetet, és adja meg beszállítónként. Ha eladott olyan árut, amelyet még nem adott át, jelölje be a `Qty to deliver` négyzetet, és adja meg ügyfelenként.
4. Adja meg az egységre jutó értéket az `Average cost` mezőben. A Manager megjeleníti a `Qty owned` és a `Total cost` értékét.

Ezután adjon meg egységköltséget a cikkhez, hogy az első értékesítések költséget is kapjanak: lásd [Készletértékelés](/inventory/costing/).

::: warning A régi számlák a készletet is mozgatják
Az a kifizetetlen számla, amelyet az eredeti dátumával rögzít, a rajta szereplő készletcikkeket is számításba veszi. Egy régi értékesítési számla kiveszi a mennyiségeit a készletből, egy régi beszerzési számla pedig beteszi a mennyiségeit a készletbe, a nyitóegyenlegen felül. Egy cikk nyitómennyisége tehát az ezen számlák **előtti** mennyiség:

- a régi, kifizetetlen értékesítési számlákon szereplő mennyiséget adja hozzá ahhoz, amit megszámolt, és
- a régi, kifizetetlen beszerzési számlákon szereplő mennyiséget hagyja ki.

Ha az árut már átadták vagy átvették, a régi számlán jelölje be a `Also acts as delivery note`, illetve a `Also acts as goods receipt` négyzetet. Ezután ellenőrizze, hogy a `Inventory Items` lapon a `Qty on hand` megegyezik-e azzal, ami a kezdőnapon valóban a polcon volt.
:::

## Befektetett eszközök

Először hozza létre az egyes eszközöket a `Fixed Assets` lapon. Ezután a `Starting Balances` → `Fixed Assets` szakaszban adja meg az eredeti `Acquisition cost` értéket és a kezdőnapig elszámolt `Accumulated depreciation` értéket. A kettő különbsége a könyv szerinti érték.

## Minden más a mérlegben

Kölcsönök, adótartozás, elhatárolt költségek, előre fizetett összegek: hozza létre a számlát a számlatükörben, majd adja meg az egyenlegét a `Balance Sheet Accounts` szakaszban.

A `Tax payable` számlánál az a legegyszerűbb, ha azt az összeget, amellyel az induláskor az adóhatóságnak tartozott, követel egyenlegként adja meg ezen a számlán.

## Hogyan egyezik a könyvelés

Minden nyitóegyenleg az ellenoldalát automatikusan a `Retained earnings` számlára könyveli. Soha nem kell kiegyenlítő összeget megadnia, és menet közben sem lesz semmi „egyenlegen kívül”.

Amikor mindent megadott, a `Retained earnings` értéke megegyezik az induláskori eszközök, csökkentve a kötelezettségekkel és a tulajdonosok tőkéjével, vagyis annyi, amennyinek lennie kell.

## Ellenőrizze a munkáját

1. Nyissa meg a `Reports` → `Balance Sheet` menüpontot, és készítsen beszámolót a kezdőnapot megelőző napra.
2. Hasonlítsa össze soronként a régi rendszer zárómérlegével.
3. Hasonlítsa össze a `Accounts receivable` összegét a kifizetetlen ügyfélszámlák régi listájával, a `Accounts payable` összegét pedig a kifizetetlen beszállítói számlákkal.

Ha a `Retained earnings` eltér a régi rendszertől, akkor valami hiányzik, rossz oldalra került, vagy a régi mérleg nem egyezett. Keresse meg az okot, és javítsa ki az érintett nyitóegyenleget. Ne könyveljen helyesbítést a `Retained earnings` számlára csak azért, hogy a számok egyezzenek: ez elrejti a hibát, és egy másik számlát hibásan hagy.

## Ha a régi rendszer tud főkönyvi kivonatot exportálni

Használja ellenőrzőlistaként. A kivonat minden mérlegsorának be kell kerülnie a Managerbe a fenti szakaszok valamelyikén keresztül. Az év végi főkönyvi kivonat eredménysorai már benne vannak a felhalmozott eredményben, ezeket nem kell rögzíteni.

Ha év közben indul, és az idei év eddigi bevételeit és költségeit is látni szeretné a Managerben, akkor vagy rögzítse az év eleje óta történt tranzakciókat, vagy könyveljen egyetlen naplóbejegyzést a kezdőnapot megelőző nappal, amely az egyes bevétel- és költségszámlák év eleje óta göngyölített összegét tartalmazza, a `Retained earnings` számlával szemben kiegyenlítve.
