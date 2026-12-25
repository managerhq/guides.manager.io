---
title: "Készletproblémák és megoldásuk"
navTitle: "Készletproblémák"
description: "Negatív mennyiségek, nulla értékesítési költség, egyenleg a Negatív készletkiírás számlán és mennyiségek, amelyek soha nem csökkennek."
sourceHash: "2d39c5898243"
---
A legtöbb készletprobléma három ok valamelyikére vezethető vissza: rossz sorrendben rögzített bizonylatok, a „…ként is működik” jelölőnégyzet, vagy elavult egységköltségek. Ez az oldal felsorolja a tüneteket és mindegyik megoldását.

## A Készleten lévő mennyiség soha nem csökken (vagy soha nem nő)

**Tünet.** Hónapok óta értékesít, és a `Qty on hand` változatlan. A `Qty to deliver` nagy.

**Ok.** Az értékesítési számláin nincs bejelölve a `Also acts as delivery note` négyzet, és szállítóleveleket sem rögzít. Ugyanez a beszerzési oldalon: a `Qty to receive` azért nagy, mert a beszerzési számlákon nincs bejelölve a `Also acts as goods receipt` négyzet.

**Megoldás.**

1. A jövőre nézve jelölje be a négyzetet az `Sales Invoices` és a `Purchase Invoices` lapon az `Form Defaults` beállításban.
2. A meglévő számláknál használja ezeken a lapokon a `Batch Update` funkciót, hogy egyszerre mindegyiken bejelölje a négyzetet. Lásd [Listák és tömeges eszközök](/customize/lists-and-bulk-tools/).

Lásd [A Manager által követett mennyiségek](/inventory/quantities/).

## Az értékesítési költség nulla, vagy a nyereség túl magasnak tűnik

**Tünet.** A `Inventory - cost` nulla vagy túlságosan alacsony. A `Inventory Profit Margin` beszámoló 100% közeli árrést mutat.

**Ok.** A cikkeknek nincs egységköltségük, vagy az egységköltségek elavultak.

**Megoldás.** Futtassa le a `Inventory Cost Correction` műveletet: `Settings` → `Inventory Unit Costs` → `Inventory Cost Correction`, majd `Apply Changes`. Lásd [Készletértékelés](/inventory/costing/).

## A Tulajdonban lévő mennyiség vagy a Készleten lévő mennyiség negatív

**Tünet.** Egy mennyiség nulla alatt van, pirossal jelenik meg.

**Ok.** A nyilvántartása szerint többet adott el vagy szállított ki, mint amennyit valaha vásárolt vagy átvett. A Manager ezt megengedi, mert a valóságban az eladást gyakran a vásárlás előtt rögzítik. Szokásos okok:

| Ok | Megoldás |
|---|---|
| A vásárlást még nem rögzítették | Rögzítse |
| A vásárlás dátuma későbbi, mint az eladásé | Javítsa ki a dátumot |
| A vásárlást másik cikkre rögzítették | Szerkessze a vásárlást, és válassza ki a helyes cikket |
| Egy eladást kétszer rögzítettek | Törölje a másodpéldányt |
| Már volt készlet, mielőtt a Managert használni kezdte | Adjon meg nyitóegyenleget a cikkhez |
| A mértékegységek nem egyeznek: dobozban vásárolták, darabonként adták el | Használjon következetesen egy mértékegységet, vagy váltsa át gyártási megrendeléssel |

Kattintson a mennyiségre, hogy dátum szerinti sorrendben lássa a tranzakciókat, és megtalálja, hol lett először negatív.

::: note Készpénzes eladás olyan áruból, amely még nincs meg
A pénzbevétel mindig azonnal leveszi az árut a polcról. Ha olyasmiért vesz át pénzt, ami nincs készleten, a cikk negatívba megy, és a `Qty to deliver` oszlopban semmi sem emlékezteti arra, hogy az ügyfél még vár. Vezessen saját feljegyzést arról, mivel tartozik. Vagy rögzítse az eladást értékesítési számlaként, a `Also acts as delivery note` bejelölése nélkül, és ehhez a számlához rögzítsen pénzbevételt: az áru ekkor a `Qty to deliver` oszlopban látszik, amíg át nem adja.
:::

## Egyenleg a Negatív készletkiírás számlán

**Tünet.** Egy `Negative inventory clearing` nevű számla egyenleget mutat az `Summary` lapon.

**Mi ez.** Amikor egy cikk tulajdonban lévő mennyisége nulla vagy negatív, nincs a polcon semmi, amit a `Inventory on hand` értékelhetne. A cikkhez még kapcsolódó költségösszeg ehelyett a `Negative inventory clearing` számlán jelenik meg, így a `Inventory on hand` mindig csak annak a készletnek az értékét mutatja, amely ténylegesen az Ön tulajdonában van.

Az itt lévő egyenleg azt jelenti: ezeknek a cikkeknek a mennyisége nulla vagy annál kevesebb, és a költségeik nincsenek rendezve.

**Megoldás.**

1. Kattintson az egyenlegre. A Manager felsorolja az érintett cikkeket.
2. Szüntesse meg az okot: ez rendszerint egy hiányzó vagy késői vásárlás, ahogy a fenti táblázatban.
3. Kattintson az `Recalculate` gombra a `Inventory Cost Correction` futtatásához.

Amint a cikkből ismét van készlet, és a költségeit újraszámították, az egyenleg magától megszűnik.

Ha egy olyan cikknél, amelyet már nem tart készleten, kis összeg marad, ugyanezen a képernyőn van egy `New Journal Entry` gomb. Ez olyan bejegyzést készít elő, amely a kiválasztott egyenlegeket átvezeti a `Inventory - cost` számlára.

## A Készletcikkek lap Költség összesen értéke nem egyezik a mérleggel

**Ellenőrizze.**

- `Negative inventory clearing`: az itt lévő összegek nincsenek benne a `Inventory on hand` számlában.
- Egyéni ellenőrzőszámlák: a másik ellenőrzőszámlához rendelt cikkek a mérleg másik sorában szerepelnek.
- Dátumok: a lap a mai állapotot mutatja; a mérlege más dátumra szólhat.

A `Reports` → `Inventory Value Summary` beszámoló cikkenként egyezteti a nyitóértéket, a mozgásokat és a záróértéket.

## Egy cikk átlagköltsége hibásnak tűnik

Kattintson a cikk `Total cost` vagy `Qty owned` értékére, hogy minden tranzakciót az összegével együtt listázzon.

| Amit lát | Jelentése |
|---|---|
| Vásárlás mennyiséggel, de összeg nélkül, vagy összeggel, de mennyiség nélkül | Hibásan rögzített sor. Szerkessze a bizonylatot |
| Devizás vásárlás furcsa értékkel | A számlán hibás az árfolyam |
| Beszerzési számla adót tartalmazó árakkal és adókód nélkül | Az adó bekerült a költségbe |
| Egymáshoz közeli napokon nagyon eltérő egységköltségen elszámolt eladások | Az egységköltségeket kézzel adták meg, vagy esedékes egy korrekció. Futtassa le a `Inventory Cost Correction` műveletet |

## Módosítottam egy régi vásárlást, és az értékesítési költséggel nem történt semmi

Az egységköltségek csak akkor frissülnek, amikor lefuttatja a `Inventory Cost Correction` műveletet. Futtassa le.

Ha az időszak zárolva van, az abban lévő egységköltségek nem módosulnak. Lásd [Zárolás dátuma](/accountants/lock-date/).

## Nem tudok törölni egy készletcikket

Legalább egy bizonylaton szerepel. A Manager felsorolja ezeket. Törlés helyett jelölje be a cikken az `Inactive` négyzetet: eltűnik a listákból, az előzményei pedig megmaradnak.
