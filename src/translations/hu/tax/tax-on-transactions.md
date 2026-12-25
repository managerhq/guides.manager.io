---
title: "Adó a tranzakciókon"
description: "Adókód megadása egy sorban, adót tartalmazó és adó nélküli összegek, és miben tér el a jelölőnégyzet az egyes bizonylatokon."
sourceHash: "faf4d62d41a2"
---
Amint van legalább egy [adókódja](/tax/tax-codes/) (a Manager képernyőin a neve „Adó azonosító”), a tranzakciók soraiban megjelenik az `Tax Code` oszlop. Válasszon egy sorban kódot, és a Manager kiszámítja a sor adóját.

## Adóval vagy adó nélkül

Egy ár megadható adó **nélkül** („100 plusz adó”) vagy adóval **együtt** („110 adóval együtt”). Önnek kell megmondania a Managernek, hogy melyik fajta számot írja be.

<div data-widget="tax"></div>

A számítás 110-es összegre, 10%-os kulccsal:

| Amit beír | Jelentése | Adó | Nettó | Összesen |
|---|---|--:|--:|--:|
| 110, adó nélkül | 110 adó nélkül | 110 × 10% = 11.00 | 110.00 | 121.00 |
| 110, adóval együtt | 110 adóval együtt | 110 ÷ 110 × 10 = 10.00 | 100.00 | 110.00 |

Az adót a Manager soronként számítja ki és kerekíti.

## A jelölőnégyzet bizonylatonként más

Ezen sokan elcsúsznak.

| Bizonylat | Az összegek értelmezése | A módosításhoz jelölje be |
|---|---|---|
| Értékesítési árajánlatok, rendelések és számlák; jóváírások | Adó **nélkül** | `Amounts are tax inclusive` |
| Beszerzési árajánlatok, megrendelések és számlák; terhelési értesítők | Adó **nélkül** | `Amounts are tax inclusive` |
| Költségelszámolások | Adó **nélkül** | `Amounts are tax inclusive` |
| Pénzbevételek és kifizetések | Adóval **együtt** | `Amounts are tax exclusive` |
| Naplóbejegyzések | Adóval **együtt**, mindig | – |

Ennek az az oka, hogy a számla általában adó nélküli árakból épül fel. A pénzbevétel vagy a kifizetés viszont abból az összegből indul ki, amely ténylegesen megmozdult a bankszámlán, és ez tartalmazza az adót.

Ha mindig ugyanúgy dolgozik, állítsa be a jelölőnégyzetet az adott lapon az `Form Defaults` gombbal.

::: warning A cikkek árait a Manager nem számítja át
A készletcikken vagy nem készletcikken mentett eladási ár vagy beszerzési ár úgy töltődik ki, ahogyan van. A jelölőnégyzet bejelölése vagy törlése nem számítja újra. Döntse el, hogy a cikkárai tartalmazzák-e az adót, és ennek megfelelően állítsa be a jelölőnégyzetet.
:::

## Mi kerül könyvelésre

A nettó összeg a sorban megadott könyvelési számlára kerül. Az adó az adókód számlájára kerül, amely rendszerint a `Tax payable`.

100 összegű értékesítés plusz 10% adó:

| Könyvelési számla | Tartozás | Követel |
|---|--:|--:|
| Követelések/kinnlevőségek | 110.00 | |
| Értékesítés | | 100.00 |
| Fizetendő adó | | 10.00 |

100 összegű beszerzés plusz 10% adó:

| Könyvelési számla | Tartozás | Követel |
|---|--:|--:|
| Javítás | 100.00 | |
| Fizetendő adó | 10.00 | |
| Fizetendő számlák | | 110.00 |

A kettő után a `Tax payable` egyenlege nulla: 10-et beszedett, és 10-et kifizetett.

## Sorok, amelyeken ne használjon adókódot

- **Számla kiegyenlítése.** A `Accounts receivable` vagy a `Accounts payable` számlára könyvelt pénzbevételi vagy kifizetési sornak nincs adókódja. Az adót már a számlán elszámolta.
- **Pénz, amely nem értékesítés és nem beszerzés:** átutalások, kölcsönök, a tulajdonos pénze, bérek.
- **Befizetés az adóhatóságnak.** Ez a `Tax payable` számlára könyvelt, adókód nélküli kifizetés.
- **Beszerzések, amelyeknek az adóját nem igényelheti vissza.** A teljes összeget rögzítse adókód nélkül, így az adó a költség részévé válik.

## Részben magáncélú kiadások

Ha egy beszerzés egy része a tulajdonos magáncélját szolgálja, az erre a részre jutó adó általában nem igényelhető vissza. Bontsa a beszerzést két sorra: az üzleti rész adókóddal, a magáncélú rész pedig az adójával együtt, adókód nélkül, a tulajdonosra könyvelve.

::: example Üzemanyag 110-ért, 10% adóval együtt, a fele magáncélú
Kifizetésen rögzítve, ahol az összegek tartalmazzák az adót:

| Sor | Könyvelési számla | Összeg | Adó azonosító |
|---|---|--:|---|
| Üzleti rész | Jármű költségei | 55.00 | GST 10% |
| Magáncélú rész | A tulajdonos tőkeszámlája, kivétként | 55.00 | Nincs |

| Könyvelési számla | Tartozás | Követel |
|---|--:|--:|
| Jármű költségei | 50.00 | |
| Fizetendő adó | 5.00 | |
| Tőkeszámlák (tulajdonos) | 55.00 | |
| Készpénz és készpénz-helyettesítők | | 110.00 |

A 10 adóból csak 5-öt igényel vissza, és az adóbeszámolók 50 összegű beszerzést mutatnak.
:::

Ugyanez a megbontás beszerzési számlán vagy költségelszámoláson is működik. Kérdezze meg a könyvelőjét, mekkora arány megengedett.

## Adó a naplóbejegyzéseken

Ha egy naplóbejegyzés sorának meg kell jelennie az adóbeszámolókban, adjon neki adókódot. Az összeget a Manager adót tartalmazónak tekinti, és leválasztja belőle az adót. Az `For tax purposes, this is` mezőben adja meg, hogy értékesítésnek vagy beszerzésnek számít-e.

## Vegyes kulcsok egy bizonylaton

Minden sornak saját adókódja van, így egy számlán keveredhetnek az általános kulcsú, a kedvezményes kulcsú és a nulla kulcsú sorok.

## Az adóoszlop a nyomtatott bizonylatokon

Jelölje be a bizonylaton a `Show tax amount column` négyzetet, ha minden sor adóját ki szeretné nyomtatni. Az egyes adókódok összegei alul jelennek meg.

## Pénzforgalmi szemléletű adózás

Ha az adót akkor vallja be, amikor megkapja a pénzt, nem pedig akkor, amikor számláz, akkor is mindent ugyanúgy rögzít. Az adóbeszámolókon a `Accounting method` mezőben válassza a `Cash basis` lehetőséget. Lásd [Adóbeszámolók](/tax/tax-reports/).
