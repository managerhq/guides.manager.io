---
title: "A nyereség nem pénz"
description: "Miért fogyhat ki a pénzből egy nyereséges vállalkozás, mit jelent az eredményszemlélet és a pénzforgalmi szemlélet, és hogyan mutatja meg a Manager mindkettőt."
sourceHash: "eaab2c916b02"
---
A kezdő vállalkozók gyakran a bankszámla egyenlegéből ítélik meg, hogyan megy a vállalkozás. Erre az a szám nem alkalmas. Egy vállalkozás lehet nyereséges, és közben pénzszűkében lehet, vagy lehet veszteséges úgy, hogy a bankszámlája szépen áll.

## Miért tér el a kettő

Négy dolog mozgatja a pénzt úgy, hogy a nyereséget nem érinti, vagy a nyereséget úgy, hogy a pénzt nem érinti:

| Esemény | Pénz | Nyereség |
|---|---|---|
| Számlát állít ki egy ügyfélnek, aki a következő hónapban fizet | Egyelőre nem változik | Most nő |
| Egy beszállító számlát állít ki Önnek, és Ön a következő hónapban fizet | Egyelőre nem változik | Most csökken |
| Berendezést vagy készletet vásárol | Most csökken | Egyelőre nem változik (később lesz belőle költség, értékcsökkenésként vagy a készlet eladásakor) |
| Kölcsönt vesz fel, kölcsönt törleszt, vagy a tulajdonos pénzt tesz be vagy vesz ki | Változik | Soha nem változik |

## Kétféle számbavétel

Az **eredményszemlélet** a bevételt akkor veszi számba, amikor Ön megszerzi (a számla keltekor), a költséget pedig akkor, amikor felmerül (a beszállítói számla keltekor). A könyvelők így mérik a teljesítményt, és a Manager így vezeti az Ön könyveit.

A **pénzforgalmi szemlélet** a bevételt akkor veszi számba, amikor a pénz megérkezik, a költséget pedig akkor, amikor a pénz távozik. Egyes adóhatóságok megengedik a kisvállalkozásoknak, hogy így készítsék a bevallásukat.

Az alábbi példa ugyanazt a vállalkozást mutatja mindkét módon számba véve. Egyetlen számlával indul: változtassa meg a kiállítás és a kifizetés hónapját. Ezután a tetején lévő „+ Hozzáadás” gombbal vegyen fel részfizetéseket, majd egy beszállítói számlát és bérleti díjat.

<div data-widget="cash-accrual"></div>

## Ugyanez a példa táblázatban

Egy ügyfél januárban 4,000-ről kap számlát, a felét februárban, a többit márciusban fizeti ki. Egy 1,500-as beszállítói számla januári keltű, és februárban kerül kifizetésre. A bérleti díj havi 500.

| Hónap | Eredményszemlélet: bevétel | Eredményszemlélet: költség | Eredményszemlélet: nyereség | Pénzforgalmi: bevétel | Pénzforgalmi: költség | Pénzforgalmi: nyereség |
|---|--:|--:|--:|--:|--:|--:|
| Január | 4,000 | 2,000 | 2,000 | 0 | 500 | (500) |
| Február | 0 | 500 | (500) | 2,000 | 2,000 | 0 |
| Március | 0 | 500 | (500) | 2,000 | 500 | 1,500 |
| Április | 0 | 500 | (500) | 0 | 500 | (500) |
| **Összesen** | **4,000** | **3,500** | **500** | **4,000** | **3,500** | **500** |

A végösszegek megegyeznek. Csak az időzítés tér el.

## A Managerben beszámolónként választ

A Managernek sosem kell megmondania, hogy „ez a cég pénzforgalmi szemléletű”. A számlákat mindig a kiállításuk napjával, a pénzbevételeket pedig a pénz beérkezésének napjával rögzíti. Ezután minden beszámolóban kiválasztja a `Accounting method` értékét: `Accrual basis` vagy `Cash basis`.

- Az `Profit and Loss Statement`, a `Balance Sheet`, a `Trial Balance` és az adóbeszámolók mind kínálják ezt a lehetőséget.
- Az `Summary` lapnak a `Edit` űrlapján van egy jelölőnégyzet: `Show balances on cash basis`.

Pénzforgalmi szemléletben a Manager minden számlát olyan arányban vesz számba, amilyen arányban kifizették. A félig kifizetett számla a bevételének a felét és az adójának a felét mutatja. A kifizetetlen számlák kikerülnek a `Accounts receivable` és a `Accounts payable` számláról.

::: tip Melyiket használjam?
A vállalkozás irányításához használja az eredményszemléletet: ez mutatja meg, hogy valóban keres-e pénzt. A pénzforgalmi szemléletet csak ott használja, ahol az adószabályok megkívánják. Ha nem biztos benne, melyik vonatkozik Önre, kérdezze meg a könyvelőjét vagy az adóhatóságot.
:::

## A pénz figyelése

Ha látni szeretné, hová lett a pénz, ezeket használja:

- A `Bank and Cash Accounts` lap az egyes számlák egyenlegét mutatja.
- A `Cash Flow Statement` beszámoló megmagyarázza a pénzeszközök változását egy időszakban, működési, befektetési és finanszírozási tevékenységre bontva.
- A `Aged Receivables` beszámoló megmutatja, ki tartozik Önnek és mióta. A kifizetetlen számlák olyan nyereséget jelentenek, amelyet még nem költhet el.

Bővebben: [Pénzügyi kimutatások](/reports/financial-statements/).
