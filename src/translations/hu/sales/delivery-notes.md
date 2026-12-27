---
title: "Szállítólevelek"
description: "Rögzítse az áru kiadását a telephelyéről a számlázástól függetlenül."
sourceHash: "e7ca13e9f2eb"
---
A szállítólevél az ügyfélnek átadott árut sorolja fel. Mennyiségek vannak rajta, árak nincsenek. Az áruval együtt megy, és az ügyfél aláírja.

A Managerben a szállítólevél csak a készletmennyiségeket módosítja. A könyvelést soha nem érinti.

## Szükségem van szállítólevelekre?

| Az Ön helyzete | Használjon szállítólevelet? |
|---|---|
| Szolgáltatásokat értékesít | Nem |
| Az áru a számlázáskor vagy nagyjából akkor távozik | Nem. Ehelyett jelölje be a számlákon a `Also acts as delivery note` négyzetet |
| A számlázás előtt vagy után szállít, és tudnia kell, mi vár még kiszállításra | Igen |
| Több raktára van, és rögzítenie kell, melyikből távozott az áru | Igen |

::: warning Ha készletcikkeket értékesít, válasszon a kettő közül
A készletcikkekről szóló számla a Managerben önmagában nem veszi le az árut a polcról. Azt rögzíti, hogy Ön áruval tartozik az ügyfélnek (`Qty to deliver`). Az áru akkor kerül ki a `Qty on hand` mennyiségből, amikor szállítólevelet rögzít, vagy amikor a számlán be van jelölve a `Also acts as delivery note` négyzet.

Ha egyiket sem teszi meg, a `Qty on hand` soha nem csökken. Ha nem szeretne szállítóleveleket használni, jelölje be a `Also acts as delivery note` négyzetet az értékesítési számlák `Form Defaults` beállításánál, hogy minden új számlán be legyen kapcsolva.
:::

## Szállítólevél létrehozása

Kapcsolja be a `Delivery Notes` lapot. A szokásos út a számlából vagy az értékesítési rendelésből indul: nyissa meg, majd `Copy to` → `New Delivery Note`.

| Mező | Mit kell megadni |
|---|---|
| `Delivery date` | Amikor az áru távozott |
| `Reference` | A szállítólevél száma |
| `From` | A leltárhely, ahonnan az áru távozott |
| `To` | Az ügyfél |
| `Order number`, `Invoice number` | Kapcsolat az értékesítési rendeléssel és az értékesítési számlával |
| `Delivery address` | Az ügyfél adatlapjáról |
| Sorok | `Item`, `Description`, `Qty` |

Tudnivalók az űrlapról:

- A `Delivery address` csak akkor töltődik ki, ha az ügyfél adatlapján van `Delivery address`. A Manager nem használja helyette a számlázási címet, ezért ha a mező üres, írja be a címet.
- Egy szállítólevél egy leltárhelyről vesz ki árut. Ha az áru két helyről távozik, két szállítólevél kell.
- A Manager az értékesítési rendeléssel való kapcsolat alapján szabadítja fel a rendelés `Qty reserved` értékét, és állapítja meg az `Status` értékét. A `Copy to` kitölti a kapcsolatokat Ön helyett. Ha a szállítólevelet elölről írja meg, a rendelést és a számlát Önnek kell kiválasztania.
- Az `Custom title` átnevezi a bizonylatot, például „Csomagolási jegyzék” névre.
- Az ügyféltől visszaérkező áru: rögzítsen a [jóváírás](/sales/credit-notes/) mellé negatív `Qty` értékű szállítólevelet, kivéve ha a jóváíráson be van jelölve a `Also acts as delivery note` négyzet.

## Mit eredményez

A szállítólevélen szereplő minden készletcikknél:

- A `Qty on hand` csökken.
- A `Qty to deliver` csökken, ha az árut már kiszámlázták az ügyfélnek.
- A `Qty to invoice` nő, ha még nem. Újra csökken, amikor kiszámlázza.

A `Qty owned` nem változik: a tulajdonjog a számlával száll át az ügyfélre, nem a szállítással. Ezt egy kipróbálható példával magyarázza el [A Manager által követett mennyiségek](/inventory/quantities/) című útmutató.

## Mi vár még kiszállításra

- Az `Customers` lap `Qty to deliver` oszlopa: kattintson egy számra a cikkek megtekintéséhez.
- A `Inventory Items` lap `Qty to deliver` oszlopa: kattintson egy számra az ügyfelek megtekintéséhez.
- Az `Sales Orders` lap `Qty reserved` oszlopa: a rendeléseken szereplő, még sem ki nem számlázott, sem ki nem szállított áru.

## Mi vár még számlázásra

A számlázás előtt kiszállított áruról könnyű megfeledkezni. A Manager szem előtt tartja:

- Az `Customers` lap `Qty to invoice` oszlopa: kattintson egy számra a cikkek megtekintéséhez.
- A `Inventory Items` lap `Qty to invoice` oszlopa: kattintson egy számra az ügyfelek megtekintéséhez.
