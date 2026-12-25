---
title: "Alkalmazottak"
description: "Vegye fel azokat, akiknek bért fizet, és értse meg az egyenleget, amelyet a Manager mindegyikükről vezet."
sourceHash: "8b2e4ff1237c"
---
Az `Employees` lap azokat a személyeket tartalmazza, akik az Ön bérjegyzékén szerepelnek. A Manager mindegyikükről folyamatos egyenleget vezet: mennyivel tartozik nekik a vállalkozás, vagy mennyivel tartoznak ők a vállalkozásnak.

Kapcsolja be az `Employees` lapot a `Customize` gombbal.

## Szüksége van erre a lapra?

::: note Ki számít alkalmazottnak
Ezt a helyi jog dönti el. Akit rendszeresen fizetnek, az ettől még lehet társtulajdonos vagy egyéni vállalkozó, akinek a jövedelme [tulajdonosi kivét](/assets/capital-accounts/), vagy alvállalkozó, aki [beszállító](/purchases/suppliers/). Akkor rögzítsen valakit alkalmazottként, ha az, amit fizet neki, munkabér.
:::

Ha egy bérszámfejtő szolgáltató vagy a könyvelője számítja ki a béreket és vezeti az egyes személyek nyilvántartását, lehet, hogy egyáltalán nincs szüksége az `Employees` és a `Payslips` lapra. Ehelyett minden bérfizetést néhány egyösszegű tételként rögzítsen a szolgáltatótól kapott adatok alapján: a kifizetett béreket, valamint a befizetett adót és egyéb összegeket. Ez az egyszerűbb megoldás ott, ahol a bérszámfejtési szabályok bonyolultak vagy gyakran változnak.

Akkor használja a lapokat, ha azt szeretné, hogy a Manager készítsen bérelszámolásokat, és mindenkiről egyenleget vezessen.

## Alkalmazott felvétele

Nyissa meg az `Employees` lapot, kattintson az `New Employee` gombra, töltse ki az űrlapot, majd kattintson a `Create` gombra.

| Mező | Mire való |
|---|---|
| `Name` | Megjelenik a kinyomtatott bérelszámolásokon |
| `Code` | Nem kötelező: az alkalmazott törzsszáma |
| `Address` | Megjelenik a kinyomtatott bérelszámolásokon |
| `Email` | A program ezt használja, amikor Ön e-mailben küldi el a bérelszámolásokat |
| `Currency` | Ha az alkalmazott külföldi pénznemben kapja a bérét |
| `Division` | Ha részlegeket használ |
| `Control account` | Ha egyéni ellenőrzőszámlákat hozott létre az alkalmazottakhoz |
| `Inactive` | Elrejti azt, aki már kilépett. Az előzményei megmaradnak. Ha visszatér, törölje a jelölést |

Ha azon a napon, amikor a Managert használni kezdte, bérrel tartozott egy alkalmazottnak, vagy ő tartozott Önnek, ezt a `Settings` → `Starting Balances` → `Employees` menüpontban adja meg. Lásd [Nyitóegyenlegek](/accountants/starting-balances/).

## Az alkalmazott egyenlege

Minden alkalmazott egyenlege a `Employee clearing account` nevű számlán található, amely a mérlegben a kötelezettségek között jelenik meg.

| Mi történik | Hatása az egyenlegre |
|---|---|
| Ön bérelszámolást állít ki | A nettó fizetéssel nő: Ön tartozik neki |
| Ön kifizeti a bérét | Csökken |
| Elszámolja az általa kifizetett költségeket | Nő |
| Ön előleget ad neki | Csökken, akár nulla alá is: ő tartozik Önnek |

A lista az egyenleget és egy állapotot mutat:

| `Status` | Jelentése |
|---|---|
| `Paid` | Az egyenleg nulla |
| `Unpaid` | Ön tartozik az alkalmazottnak |
| `Paid in advance` | Az alkalmazott tartozik Önnek, vagy a bérelszámolás előtt kapott fizetést |

Kattintson egy egyenlegre, hogy lássa a mögötte álló bérelszámolásokat és kifizetéseket.

A `Amount to pay` gomb felsorolja az összes alkalmazottat, akinek Ön pénzzel tartozik, ami jól jön a bérfizetés napján.

## A szokásos menet

1. **Készítsen bérelszámolást** minden alkalmazottnak a bérfizetési időszakra. Ez rögzíti a bérköltséget és azt, amivel Ön tartozik. Lásd [Bérelszámolások](/payroll/payslips/).
2. **Fizesse ki** az egyes alkalmazottakat. Rögzítsen kifizetést, amelynek sorában a `Employee clearing account` és az alkalmazott szerepel.
3. **Fizesse be az adóhatóságnak** és a nyugdíjpénztáraknak a levont összegeket.

## Előlegek és kölcsönök a munkatársaknak

Előleg adásához rögzítsen kifizetést a `Employee clearing account` → az alkalmazott számlájára. Az állapota `Paid in advance` lesz. A következő bérelszámolás csökkenti.

Sok hónap alatt törlesztett, hosszabb kölcsönhöz célszerűbb lehet külön egyéni ellenőrzőszámlát létrehozni az alkalmazottakhoz, például „Munkavállalói kölcsönök” néven, hogy a kölcsönök ne keveredjenek a ki nem fizetett bérekkel. Lásd [Ellenőrzőszámlák](/accountants/control-accounts/).

Egy másik megoldás, hogy a kölcsönt az alkalmazott egyenlegén kívül tartja, és a törlesztéseket a béréből vonja le:

1. Hozzon létre egy eszközszámlát a számlatükörben, például „Munkavállalói kölcsönök” néven.
2. Amikor átadja a kölcsönt, rögzítsen kifizetést erre a számlára.
3. Hozzon létre egy levonás típusú [bérelszámolás-tételt](/payroll/payslips/), például „Kölcsöntörlesztés” néven, amelynek a számlája a „Munkavállalói kölcsönök”.
4. Vegye fel a levonást minden bérelszámolásra, amíg a kölcsönt vissza nem fizetik.

Így minden bérelszámolás ugyanazzal az összeggel csökkenti a kölcsönt és az alkalmazott nettó fizetését. Egy egyszerű számla egyetlen összeget tart nyilván az összes munkatársra, ezért ez a megoldás olyan vállalkozásnak felel meg, amelynek csak néhány kölcsönt kell követnie.

## Beszámolók

| Beszámoló | Mit mutat |
|---|---|
| `Employee Summary` | A bérelszámolások összesítése alkalmazottanként egy időszakra |
| `Employee Statements (Transactions)` | Egy alkalmazott minden bérelszámolása és kifizetése |
| `Payslip Summary` | Az egyes bérelszámolás-tételek összesítése egy időszakra |
| `Payslip Totals per Item and Employee` | Ugyanez alkalmazottankénti bontásban |
