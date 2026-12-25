---
title: "Külföldi pénznemű tranzakciók"
description: "Külföldi pénznemet érintő számlák, pénzbevételek, kifizetések és átutalások, beleértve egy külföldi pénznemű számla kifizetését alappénznemű bankszámláról."
sourceHash: "0b6732fe6993"
---
Egy külföldi pénznemű tranzakciót ugyanúgy kell bevinni, mint bármelyik másikat, csak egy vagy két további mezővel. Hogy mely mezők jelennek meg, az az érintett tételek pénznemétől függ.

## Mindkét oldalon ugyanaz a pénznem

Egy eurós ügyfél az Ön euró-bankszámlájára fizet. Egy eurós beszállítót erről a számláról fizet ki.

A bizonylat euróban van. Felül megjelenik egy `Exchange rate` mező.

- Ha üresen hagyja, a Manager az `Exchange Rates` táblázatból a bizonylat dátumán vagy az előtt érvényes legfrissebb árfolyamot írja be.
- Vagy írja be a tényleges árfolyamot.

Az árfolyam a bizonylattal együtt mentődik el, és vele marad. A táblázat későbbi módosítása nem változtatja meg a már elmentett bizonylatokat.

Ugyanez érvényes a számlákra: az eurós ügyfélnek szóló értékesítési számla euróban van, és van rajta `Exchange rate` mező.

## Eltérő pénznemek: a pénznemösszeg mező

A két oldal gyakran más-más pénznemben van. Egy eurós ügyfél fizet, és a pénz dollárként érkezik meg az Ön dollár-bankszámlájára.

Ha egy sor könyvelési számlája olyan félhez tartozik, akinek a pénzneme eltér a bizonylat pénznemétől, azon a soron megjelenik egy további mező, amelynek a felirata a másik pénznem kódja. Nevezzük **pénznemösszegnek**.

Ilyenkor mindkét összeget megadja, vagyis pontosan azt az információt, amely a bankszámlakivonatán és a számlán szerepel:

| Mező | Mit adjon meg |
|---|---|
| A sor összege | Ami a bankszámlán mozgott, a bankszámla pénznemében |
| A pénznemösszeg | Amit ez kiegyenlít, az ügyfél vagy a beszállító pénznemében |

Az árfolyam a két összegből adódik. Soha nem kell kiszámítania.

Ez a mező azokon a sorokon jelenik meg, amelyek ezekre mennek: `Accounts receivable`, `Accounts payable`, `Employee clearing account`, különleges számlák és bankszámlák.

### Példa: eurós számla kifizetése dollárszámlára

Ön 1,000 EUR-t számlázott egy eurós ügyfélnek. A bankja 1,150 USD-t ír jóvá.

A pénzbevételen:

- `Received in`: az USD-bankszámla.
- Sor: `Accounts receivable` → az ügyfél → a számla.
- Összeg: 1,150.00.
- Pénznemösszeg (EUR): 1,000.00.

A számla teljes egészében ki van fizetve, euróban. A bankszámlája 1,150 dollárral nőtt.

### Példa: eurós beszállító kifizetése dollárszámláról

A beszállító számlája 2,000 EUR. A bankja 2,240 USD-vel terheli meg a számláját.

A kifizetésen:

- `Paid from`: az USD-bankszámla.
- Sor: `Accounts payable` → a beszállító → a számla.
- Összeg: 2,240.00.
- Pénznemösszeg (EUR): 2,000.00.

### Példa: alappénznemű ügyfél külföldi pénznemű számlára fizet

Egy dolláros ügyfél 500 USD-t fizet be a számlájából az Ön euró-bankszámlájára, amelyen 455 EUR-t írnak jóvá.

- `Received in`: az EUR-bankszámla. Összeg: 455.00.
- Pénznemösszeg (USD): 500.00.

### Ha üresen hagyja a pénznemösszeget

A Manager az `Exchange Rates` táblázat alapján, a bizonylat dátumára számítja át. Az eredmény ritkán egyezik pontosan a számlával, így azon egy kis egyenleg marad. Adja meg a pénznemösszeget, valahányszor ismeri.

## Átutalások a saját számlái között

Különböző pénznemű számlák közötti [számlaközi átutalásnál](/banking/transfers/) a `Received in` mező mellett megjelenik egy második `Amount` mező. Adja meg, mennyi távozott az egyik számláról, és mennyi érkezett a másikra.

| Számlák | Amit megad |
|---|---|
| Alappénznem ↔ külföldi pénznem | Mindkét összeg. Az árfolyam ezekből adódik |
| Külföldi pénznem ↔ egy másik külföldi pénznem | Mindkét összeg, továbbá egy `Exchange rate` a kifizető számla pénzneméhez, hogy az átutalást alappénznemben lehessen értékelni |

## Banki díjak és a bank árrése

A bankja árfolyama rendszerint rosszabb a piaci árfolyamnál, és a bank díjat is felszámíthat. Azt rögzítse, ami ténylegesen történt: azt az összeget, amely valóban megérkezett a számlájára, vagy távozott onnan. A bank árrése minden további teendő nélkül az `Foreign exchange gains (losses)` számlára kerül. A kivonaton külön feltüntetett díj külön kifizetés, vagy ugyanannak a kifizetésnek a második sora, egy banki költségek számlára.

## Naplóbejegyzések és költségelszámolások

Ennek a kettőnek saját `Currency` mezője van. Válasszon külföldi pénznemet, és a bizonylat minden összege abban lesz, a bizonylat `Exchange rate` mezőjében megadott árfolyamon átszámítva.

## Külföldi pénznemben vásárolt készlet és befektetett eszközök

A készletet és a befektetett eszközöket mindig alappénznemben tartja nyilván a rendszer. A külföldi pénznemű beszerzési számla a saját árfolyamán számítódik át, és ez az alappénznemű érték lesz a cikk bekerülési értéke. Később nem értékelődik át. Ügyeljen arra, hogy az ilyen számlán helyes legyen az árfolyam, mert ez határozza meg a bekerülési értéket.

## Külföldi pénznemű számla nyomtatása alappénznemű végösszeggel

Külföldi ügyfélnek szóló értékesítési számlán jelölje be a `Total amount in base currency` beállítást, ha a végösszeget a saját pénznemében is ki szeretné nyomtatni. Egyes adóhatóságok ezt megkövetelik.
