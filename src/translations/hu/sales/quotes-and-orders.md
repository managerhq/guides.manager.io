---
title: "Értékesítési árajánlatok és értékesítési rendelések"
navTitle: "Árajánlatok és rendelések"
description: "Küldjön árajánlatot, alakítsa rendeléssé, majd számlává. Mire való az egyes bizonylat, és mit jelent az állapota."
sourceHash: "543675053929"
---
Az árajánlat és a rendelés megelőzi a számlát. Egyik sem érinti a könyvelést: szándékot rögzítenek, nem eladást.

| Bizonylat | Mit mond | Érinti a könyvelést | Érinti a készletmennyiségeket |
|---|---|---|---|
| Értékesítési árajánlat | „Ennyibe kerülne” | Nem | Nem |
| Értékesítési rendelés | „Az ügyfél vállalta, hogy megveszi” | Nem | Készletet foglal le |
| Értékesítési számla | „Az ügyfél tartozik nekünk” | Igen | Igen |
| Szállítólevél | „Az árut átadtuk” | Nem | Igen |

Csak azokat használja, amelyekre szüksége van. Sok vállalkozás egyenesen a számlával kezd.

## A lánc

Minden bizonylat átalakítható a következővé a megtekintő képernyőjén található `Copy to` gombbal. A Manager átmásolja az ügyfelet és a sorokat, és az új bizonylatot összekapcsolja a régivel.

1. Készítsen árajánlatot. Küldje el.
2. Az ügyfél elfogadja: nyissa meg az árajánlatot, `Copy to` → `New Sales Order`.
3. Készen áll a számlázásra: nyissa meg a rendelést, `Copy to` → `New Sales Invoice`.
4. Szállít: nyissa meg a számlát vagy a rendelést, `Copy to` → `New Delivery Note`.

A dátumokat és a hivatkozási számokat a Manager nem másolja át, így minden bizonylat sajátot kap. Lépéseket ki is hagyhat: az árajánlat közvetlenül számlává másolható.

## Értékesítési árajánlatok

Kapcsolja be az `Sales Quotes` lapot. Kattintson az `New Sales Quote` gombra.

Az űrlap olyan, mint a számláé, a következő eltérésekkel:

| Mező | Jelentése |
|---|---|
| `Valid for` … `Days` | Meddig érvényes az ajánlat. Utána az árajánlat lejártként jelenik meg |
| `Cancelled` | Jelölje be, ha az ügyfél elutasította az árajánlatot, vagy Ön visszavonta |
| `Hide total amount` | Olyan árajánlatokhoz, amelyek egységárakat sorolnak fel végösszeg nélkül |

Felhasználási módok az egyszerű árajánlaton túl:

- **Árajánlat olyasvalakinek, aki még nem ügyfél.** Hagyja üresen az `Customer` mezőt, a nevet és a címet pedig írja a `Billing address` mezőbe. Ezek a szokott helyen jelennek meg nyomtatásban. Ha az árajánlatból üzlet lesz, akkor hozza létre az ügyfelet. Amíg ezt nem teszi meg, a név nem kerül át, amikor az árajánlatot rendeléssé vagy számlává másolja.
- **Választási lehetőségek.** Minden lehetőséget külön sorban tüntessen fel, és jelölje be a `Hide total amount` négyzetet, hogy az árajánlat ne adja össze azokat a változatokat, amelyek közül az ügyfél csak egyet választ.
- **Proforma számla, ajánlattétel vagy árlista.** Jelölje be az `Custom title` négyzetet, és írja be, milyen nevet viseljen a bizonylat.
- **Frissített árak ismételt rendeléshez.** Nyissa meg a korábbi számlát, majd `Copy to` → `New Sales Quote`.

### Az árajánlat állapota

Az állapotot a Manager állapítja meg. Ön nem állítja be.

| Állapot | Mikor |
|---|---|
| `Active` | Az árajánlat nyitott, és még érvényes |
| `Accepted` | Értékesítési rendelés vagy értékesítési számla készült belőle |
| `Expired` | Az érvényességi idő letelt, és nem készült rendelés vagy számla |
| `Cancelled` | Ön bejelölte a `Cancelled` négyzetet |

Az árajánlat állapota csak akkor lesz `Accepted`, ha rendeléshez vagy számlához kapcsolódik. A kapcsolatot a `Copy to` hozza létre. Ha a rendelést vagy a számlát saját kezűleg írja meg, válassza ki rajta az árajánlatot az `Sales Quote` mezőben.

Az `Active` és a `Expired` állapotú árajánlatok várnak döntésre. Tartsa a listát valósághűen: ha az ügyfél nemet mond, az árajánlat törlése helyett jelölje be a `Cancelled` négyzetet, hogy megmaradjon, mit ajánlott.

## Értékesítési rendelések

Kapcsolja be az `Sales Orders` lapot. Kattintson az `New Sales Order` gombra, vagy másoljon egy árajánlatból.

Az értékesítési rendelés azt rögzíti, hogy az ügyfél elkötelezte magát. Akkor a leghasznosabb, ha a rendelés és a számla között idő telik el: az árut le kell gyártani vagy be kell szerezni, vagy a szállítás több részletben történik.

### A rendelések oszlopai

| Oszlop | Jelentése |
|---|---|
| `Order Amount` | A rendelés értéke |
| `Invoice Amount` | A hozzá kapcsolt számlák összege |
| `Invoice Status` | `Uninvoiced`, `Partially Invoiced` vagy `Invoiced` |
| `Qty reserved` | Készletcikkeknél: amit még sem ki nem számláztak, sem le nem szállítottak |
| `Status` | `Pending`, `Completed` vagy `Cancelled` |

Az `Status` megmutatja, hogy a rendeléssel van-e még teendő:

- `Pending`, amíg van rajta olyan készletcikk, amelyet még sem ki nem számláztak, sem le nem szállítottak.
- `Completed`, amint minden rajta lévő készletcikket vagy kiszámláztak, vagy leszállítottak, attól függően, melyik történik előbb.
- `Cancelled`, ha bejelölte a `Cancelled` négyzetet.

Bármelyik elég, mert ettől kezdve a Manager az árut az ügyfélnél követi, nem a rendelésnél. A már kiszámlázott, de még le nem szállított áru a `Qty to deliver` oszlopban látszik. A már leszállított, de még ki nem számlázott áru a `Qty to invoice` oszlopban látszik. Mindkettő oszlop az `Customers` és a `Inventory Items` lapon. Egy `Completed` állapotú rendelésnél tehát még hátralehet szállítás vagy számla, és ezt ott kell keresni. Ennek okairól lásd: [Miért működik így](/inventory/quantities/#why-it-works-this-way).

A készletcikk nélküli rendelés akkor `Completed`, amikor a hozzá kapcsolt számlák összege eléri a `Order Amount` értékét. Ha egy rendelésen készletcikkek és más sorok is vannak, az `Status` csak a készletcikkeket követi, ezért nézze meg a `Invoice Status` oszlopot is.

A rendelés állapotai semmit sem mondanak a fizetésről: azt a számlán lehet követni.

Jelölje be a `Cancelled` négyzetet azon a rendelésen, amely nem valósul meg.

### Rendelések és készlet

A készletcikkekre szóló értékesítési rendelés lefoglalja őket. A cikk `Qty reserved` értéke nő, az `Qty available` értéke csökken, így látható, hogy a polcon lévő készletet már odaígérték. Amikor a rendelés alapján számláz vagy szállít, a foglalás felszabadul, az áru pedig a `Qty to deliver` vagy a `Qty to invoice` mennyiségbe kerül át. Lásd [A Manager által követett mennyiségek](/inventory/quantities/).

### Egy rendelés részleges kiszámlázása

Másolja a rendelést számlává, és törölje vagy csökkentse azokat a sorokat, amelyeket még nem számláz ki. A rendelés állapota `Partially Invoiced` lesz. A többivel később ismételje meg. Minden számlának meg kell őriznie a kapcsolatát a rendeléssel: ez a számlán az `Sales Order` mező.

A `Invoice Status` összegeket hasonlít össze, nem sorokat. A rendelés akkor lesz `Invoiced`, amikor a hozzá kapcsolt számlák összege eléri legalább a `Order Amount` értékét. Ha végül kevesebbet számláz ki, mint ami a rendelésben állt, például árváltozás miatt, a rendelés `Partially Invoiced` marad, amíg hozzá nem igazítja a rendelést. Az elölről megírt, a rendeléshez nem kapcsolt számla egyáltalán nem számít bele.

### Szállítás több részletben

Másolja a rendelést szállítólevéllé arról, amit most szállít. Később másolja számlává az egyes szállítóleveleket, vagy a végén számlázza ki a rendelést egyben. Addig az, amit leszállított, az ügyfél `Qty to invoice` értékében látszik.

## Tippek

- Adjon az árajánlatoknak, a rendeléseknek és a számláknak saját számsorozatot. Kapcsolja be az `Automatic reference` beállítást az `Form Defaults` képernyőn mindegyik lapon.
- Ha módosítani szeretne egy árajánlatot: a `Clone` gombbal készítsen róla másolatot, módosítsa a másolatot, az eredetin pedig jelölje be a `Cancelled` négyzetet.
- Az árajánlatok és a rendelések ismétlődhetnek is. Lásd [Ismétlődő tranzakciók](/customize/recurring-transactions/).
