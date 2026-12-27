---
title: "Beszerzési árajánlatok, megrendelések és áruátvételek"
navTitle: "Megrendelések és áruátvételek"
description: "Kérjen árakat a beszállítóktól, adjon le megrendeléseket, és rögzítse az áru beérkezését a számlától külön."
sourceHash: "5aa6aea78fda"
---
Ez a három bizonylat a beszerzési számlát veszi körül. Egyik sem hat a főkönyvi számláira.

| Bizonylat | Mit mond | Hat a főkönyvi számlákra | Hat a készletmennyiségekre |
|---|---|---|---|
| Beszerzési árajánlat | „Mennyibe kerülne ez?” vagy „Ezt ajánlotta a beszállító” | Nem | Nem |
| Beszerzési megrendelés | „Ezt megrendeljük” | Nem | `Qty on order` |
| Beszerzési számla | „Tartozunk a beszállítónak” | Igen | Igen |
| Áruátvétel | „Az áru megérkezett” | Nem | Igen |

Csak azt használja, amire szüksége van. Annak a vállalkozásnak, amely a pultnál, azonnal fizetve vásárol, egyikre sincs szüksége.

## A lánc

Mindegyik átmásolható a következőbe a `Copy to` paranccsal:

1. Beszerzési árajánlat → `New Purchase Order`
2. Beszerzési megrendelés → `New Goods Receipt`, amikor az áru megérkezik
3. Beszerzési megrendelés → `New Purchase Invoice`, amikor a számla megérkezik

Az új bizonylat össze van kapcsolva azzal, amelyikből készült.

A `Copy to` az értékesítésből a beszerzésbe is átvezet. Ha csak akkor vásárol árut, amikor egy ügyfél már megrendelte, nyissa meg az értékesítési árajánlatot, az értékesítési rendelést vagy az értékesítési számlát, és használja a `Copy to` → `New Purchase Order` parancsot. A sorok átkerülnek, a beszállítót pedig Ön választja ki. Ha a sorok több beszállítótól származnak, másolja át a bizonylatot beszállítónként egyszer, és törölje a nem odatartozó sorokat.

## Beszerzési árajánlatok

Kapcsolja be a `Purchase Quotes` lapot. Itt rögzítheti a beszállítók ajánlatait, vagy ajánlatkérést küldhet.

Jelölje be a `Request for quotation` négyzetet, ha olyan bizonylatot szeretne készíteni, amely árak nélkül sorolja fel, mire van szüksége, és amelyet elküldhet a beszállítóknak.

Amikor a beszállító válaszol, vagy szerkessze az ajánlatkérést, törölje a `Request for quotation` jelölést, és töltse ki a beszállító áraival, vagy hagyja az ajánlatkérést változatlanul, és az ajánlatot rögzítse második beszerzési árajánlatként. A második módszerrel mindkettő megmarad a nyilvántartásban.

| Állapot | Mikor |
|---|---|
| `Active` | Nyitott |
| `Accepted` | Beszerzési megrendelés vagy beszerzési számla készült belőle |
| `Cancelled` | Bejelölte a `Cancelled` négyzetet |

## Beszerzési megrendelések

Kapcsolja be a `Purchase Orders` lapot. Kattintson a `New Purchase Order` gombra, adja meg a beszállítót és a sorokat, majd küldje el a beszállítónak az `Email`, a `PDF` vagy a `Print` gombbal.

| Oszlop | Jelentése |
|---|---|
| `Order Amount` | A megrendelés értéke |
| `Invoice Amount` | A hozzá kapcsolt beszerzési számlák összege |
| `Invoice Status` | `Uninvoiced`, `Partially Invoiced` vagy `Invoiced` |
| `Qty on order` | Készletcikkeknél: amit még sem ki nem számláztak, sem át nem vettek |
| `Status` | `Pending`, `Completed` vagy `Cancelled` |

A készletcikkekre szóló beszerzési megrendelés megnöveli e cikkek `Qty on order` értékét, így láthatja, hogy már úton van az áru, és nem rendel újra tévedésből.

Az `Status` megmutatja, hogy a megrendeléssel van-e még teendő:

- `Pending`, amíg van rajta olyan készletcikk, amelyet még sem ki nem számláztak, sem át nem vettek.
- `Completed`, amint minden rajta lévő készletcikket vagy kiszámláztak, vagy átvettek, attól függően, melyik történik előbb.
- `Cancelled`, ha bejelölte a `Cancelled` négyzetet.

Bármelyik elég, mert ettől kezdve a Manager az árut a beszállítónál követi, nem a megrendelésnél. A már kiszámlázott, de még át nem vett áru a `Qty to receive` oszlopban látszik. A már átvett, de még ki nem számlázott áru a `Qty awaiting invoice` oszlopban látszik. Mindkettő oszlop a `Suppliers` és a `Inventory Items` lapon. Egy `Completed` állapotú megrendelésnél tehát még hátralehet áru vagy számla, és ezt ott kell keresni. Ennek okairól lásd: [Miért működik így](/inventory/quantities/#why-it-works-this-way).

A készletcikk nélküli megrendelés akkor `Completed`, amikor a hozzá kapcsolt számlák összege eléri a `Order Amount` értékét. Ha egy megrendelésen készletcikkek és más sorok is vannak, az `Status` csak a készletcikkeket követi, ezért nézze meg a `Invoice Status` oszlopot is.

A beszerzési megrendelés soraihoz megadható `Project`. A [Projektek](/accountants/divisions-and-projects/) lap a még ki nem számlázott beszerzési megrendeléseket lekötött költségként mutatja.

Ha egy megrendelés nem fog teljesülni, jelölje be rajta a `Cancelled` négyzetet.

## Áruátvételek

Az áruátvétel azt rögzíti, hogy az áru fizikailag megérkezett. Mennyiségek szerepelnek rajta, árak nem.

### Szükségem van áruátvételekre?

| Az Ön helyzete | Használjon áruátvételeket? |
|---|---|
| Nem tart készletet | Nem |
| Az áru és a számla együtt érkezik, vagy majdnem egyszerre | Nem. A beszerzési számlákon jelölje be az `Also acts as goods receipt` négyzetet |
| Az áru a számla előtt vagy után érkezik, és tudnia kell, mi nem érkezett még meg | Igen |
| Több leltárhelye van, és rögzítenie kell, hová került az áru | Igen |

::: warning Ha készletcikkeket vásárol, válasszon a kettő közül
A készletcikkekre szóló beszerzési számla a Managerben az Ön tulajdonává teszi az árut, de nem teszi fel a polcára. Az áru a `Qty to receive` mennyiségben várakozik, amíg nem rögzít áruátvételt, vagy amíg a számlán nincs bejelölve az `Also acts as goods receipt` négyzet.

Ha nem szeretne áruátvételeket használni, a beszerzési számlák `Form Defaults` beállításánál jelölje be az `Also acts as goods receipt` négyzetet.
:::

### Áruátvétel létrehozása

Kapcsolja be a `Goods Receipts` lapot. Másolja át a beszerzési megrendelésből vagy számlából, vagy kattintson a `New Goods Receipt` gombra.

| Mező | Mit kell megadni |
|---|---|
| `Date` | Amikor az áru megérkezett |
| `Reference` | A saját sorszáma vagy a beszállító szállítólevelének száma |
| `From` | A beszállító |
| `To` | Az a leltárhely (raktár), ahová az áru került |
| Megrendelés- és számlahivatkozások | A beszerzési megrendelés és a beszerzési számla |
| Sorok | `Item`, `Qty` |

Az áruátvétel növeli a `Qty on hand` mennyiséget. Ha a beszállító már kiszámlázta az árut, csökkenti a `Qty to receive` mennyiséget. Ha nem, növeli a `Qty awaiting invoice` mennyiséget, amely újra csökken, amikor rögzíti a beszerzési számlát. Lásd: [A Manager által követett mennyiségek](/inventory/quantities/).

## Hiányos szállítások

A beszállító a megrendelt 100 darabból 80-at küld el.

1. Áruátvétel 80 darabról. A `Qty on hand` 80-nal nő, a `Qty awaiting invoice` pedig 80-at mutat, amíg a számlát nem rögzítik.
2. Ha mind a 100 darabot kiszámlázza, a `Qty to receive` 20-at mutat, amíg a maradék meg nem érkezik.
3. Ha csak 80 darabot számláz ki, a megrendelés állapota `Partially Invoiced`, a `Qty on order` pedig 20-at mutat.
