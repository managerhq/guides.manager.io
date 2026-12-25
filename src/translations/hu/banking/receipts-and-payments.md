---
title: "Pénzbevételek és kifizetések"
description: "Rögzítse a beérkező és a kimenő pénzt. Az űrlapok minden mezője, a gyakori esetek kidolgozott példáival."
sourceHash: "1afc8d0c0824"
---
A **pénzbevétel** (a Manager űrlapján: „Nyugta”) azt rögzíti, hogy pénz érkezik egy bank- vagy készpénzszámlára. A **kifizetés** azt, hogy pénz távozik onnan. Ez a kettő lefedi annak a nagy részét, amit egy kisvállalkozás rögzít.

A két űrlap egymás tükörképe, ezért ez az útmutató a pénzbevételt írja le, és jelzi, miben tér el a kifizetés.

## Pénzbevétel rögzítése

Nyissa meg a `Receipts` lapot, és kattintson az `New Receipt` gombra.

| Mező | Mit kell megadni |
|---|---|
| `Date` | Az a nap, amikor a pénz beérkezett |
| `Reference` | Nem kötelező: a bizonylat száma vagy a bankszámlakivonaton szereplő hivatkozás |
| `Paid by` | Ki fizetett: `Customer`, `Supplier` vagy `Other`. Az `Other` választásakor bármilyen nevet beírhat |
| `Received in` | Az a bank- vagy készpénzszámla, amelyre a pénz érkezett |
| `Cleared` | Csak azoknál a számláknál, amelyeknek lehetnek függőben lévő tranzakcióik. Lásd [Bankszámlák és készpénzszámlák](/banking/bank-accounts/) |
| `Description` | Nem kötelező összefoglaló az egész pénzbevételről |

Ezután jönnek a sorok. Minden sor azt mondja meg, hogy a pénz egy része mire vonatkozott.

| Oszlop | Mit kell megadni |
|---|---|
| `Item` | Nem kötelező. Készletcikk vagy nem készletcikk. Kitölti a sor többi részét |
| `Account` | Mire vonatkozott a pénz |
| `Description` | Nem kötelező részletezés |
| `Qty`, `Unit price` | Akkor jelennek meg, ha bekapcsolja ezeket az oszlopokat. Egyébként egyetlen `Amount` mező van |
| `Tax Code` | Akkor jelenik meg, ha már vannak adókódjai |
| `Project`, `Division` | Akkor jelennek meg, ha használja őket, és a könyvelési számla megengedi |

Ha egy pénzbevételt több könyvelési számla között szeretne megosztani, kattintson a `Add line` gombra. Ha elkészült, kattintson a `Create` gombra.

**Kifizetésnél** a `Paid by` helyett `Payee`, a `Received in` helyett pedig `Paid from` szerepel. Minden más ugyanaz.

## A könyvelési számla kiválasztása

A könyvelési számla arra a kérdésre felel: „mire vonatkozott ez a pénz?”.

| Helyzet | A választandó könyvelési számla |
|---|---|
| Készpénzes értékesítés | Az értékesítési bevételi számlája, vagy válassza ki a készletcikket |
| Egy ügyfél kifizet egy számlát | `Accounts receivable`, majd az ügyfél, majd a számla |
| Egy beszállító számlájának kifizetése | `Accounts payable`, majd a beszállító, majd a számla |
| Olyan tartozás kifizetése, amelyet soha nem vitt be számlaként | A költségszámla: bérleti díj, áram, üzemanyag |
| A tulajdonos pénzt tesz be vagy vesz ki | `Capital Accounts`, majd a tulajdonos |
| Egy alkalmazott bérének kifizetése | `Employee clearing account`, majd az alkalmazott |
| Berendezés vásárlása | `Fixed assets, at cost`, majd az eszköz |
| Adó befizetése az államnak | `Tax payable` |
| Felvett vagy visszafizetett hitel | A hitel számlája |
| Kapott banki kamat, fizetett banki díjak | Egy bevételi számla, illetve egy költségszámla |

Ha abban sem biztos, hogy valami egyáltalán bevétel vagy költség-e, olvassa el a [Ami sem bevétel, sem költség](/concepts/not-income-not-expense/) című útmutatót.

Ha a `Account` mezőt üresen hagyja, az összeg a `Suspense` nevű számlára kerül, amíg vissza nem tér, és ki nem választ egyet.

## Adó a pénzbevételeken és a kifizetéseken

A pénzbevételeken és a kifizetéseken szereplő összegek az adót **tartalmazó** összegnek számítanak, hacsak másként nem rendelkezik. Ha 110-et kapott, és az adókód 10%, írja be a 110-et, a Manager pedig kiszámítja, hogy ebből 100 a bevétel és 10 az adó.

Jelölje be az `Amounts are tax exclusive` beállítást, ha a beírt összegek adó nélküliek.

A számláknál ez éppen fordítva van: ott az összegek nem tartalmazzák az adót, hacsak be nem jelöli az `Amounts are tax inclusive` beállítást. Lásd [Adó a tranzakciókon](/tax/tax-on-transactions/).

## Beállítások a sorok alatt

| Beállítás | Mit csinál |
|---|---|
| `Column` → `Line number`, `Description`, `Qty`, `Unit price`, `Discount` | Hozzáadja ezeket az oszlopokat a sorokhoz |
| `Amounts are tax exclusive` | Az adó hozzáadódik az összegekhez |
| `Fixed total` | Azt a végösszeget adja meg, amely a bankban ténylegesen mozgott. Ha a sorok összege ettől eltér, a különbözet a `Suspense` nevű számlára kerül. Akkor hasznos, ha a végösszeget ismeri, de a megosztást még nem dolgozta ki |
| `Custom title` | Megváltoztatja a nyomtatott bizonylat címét |
| `Footers` | Szöveget ad a nyomtatott bizonylat aljára |

## Kidolgozott példák

### Készpénzes értékesítés

Egy ügyfél 55.00 értékben vásárol árut, amely 10% adót tartalmaz, és készpénzzel fizet.

- `Received in`: Bolti kassza. `Paid by`: `Other`.
- Sor: `Account` Értékesítés, `Tax Code` 10%, összeg 55.00.

A Manager 50.00 értékesítést és 5.00 fizetendő adót rögzít.

A készpénzes értékesítést nem feltétlenül bankjegyekkel és érmékkel fizetik ki. Minden olyan értékesítés ide tartozik, amelynél az ügyfél a helyszínen fizet, így nincs szükség számlára. Az a bolt, amelynek sok apró eladása van, eladásonként egy-egy pénzbevétel helyett egyetlen pénzbevételt is rögzíthet az egész napi forgalomról.

::: note Mi marad ki a készpénzes értékesítésből
Az a pénzbevétel, amely közvetlenül egy bevételi számlára vagy egy cikkre megy, soha nem érinti a `Accounts receivable` számlát. Ezért nem használja fel az ügyfél Önnél fennálló jóváírását, és nem jelenik meg az ügyfél számlakivonatán, még akkor sem, ha a `Paid by` mezőben kiválasztja az ügyfelet. Ha bármelyikre szüksége van, állítson ki értékesítési számlát, és a pénzbevételt arra rögzítse. Ugyanez igaz arra az esetre, amikor egy beszállítótól egyszerű kifizetéssel vásárol.
:::

### Egy ügyfél kifizet egy számlát

A gyors módszer: nyissa meg a számlát, kattintson a `Copy to` → `New Receipt` lehetőségre, válassza ki a bankszámlát, majd kattintson a `Create` gombra. Lásd [Befizetések fogadása](/sales/getting-paid/).

### Egy kifizetés, amely több dolgot fedez

Ön 1,340-et fizet egy barkácsáruháznak: 900-at egy munkához szükséges anyagokért, 240-et szerszámokért és 200-at tisztítószerekért.

- Három sor, mindegyik saját könyvelési számlával és összeggel.

A bankszámlakivonaton egyetlen 1,340 összegű terhelés látszik, és a Managerben is, a költségei mégis helyesen vannak megosztva.

### Visszatérítés egy beszállítótól

- `Paid by`: `Supplier`, majd válassza ki a beszállítót.
- Sor: ugyanaz a költségszámla, amelyre az eredeti vásárlás került. A visszatérítés ezt a költséget csökkenti.

Ha az eredeti vásárlás beszerzési számla volt, amelyhez terhelési értesítő tartozik, használja inkább a `Accounts payable` számlát és a beszállítót. Lásd [Terhelési értesítők](/purchases/debit-notes/).

### Visszautasított befizetés

Egy ügyfél csekkjét kifizetetlenül visszaküldik, vagy a bank visszavon egy jóváírást. Lásd [Visszautasított és visszavont befizetések](/banking/bounced-payments/).

## A listák

A `Receipts` és a `Payments` lista a dátumot, a tranzakció rendezésének időpontját, a hivatkozást, a fizető felet vagy a kedvezményezettet, a bankszámlát, a leírást, a felhasznált könyvelési számlákat és az összeget mutatja. A `Search` mezővel összeg, név vagy hivatkozás alapján kereshet meg egy tranzakciót.

A számlaközi átutalások nincsenek benne ezekben a listákban. Saját lapjuk van. Mindhárom fajta együtt jelenik meg, ha a `Bank and Cash Accounts` lapon egy számla egyenlegére kattint.

## Sok sor áthelyezése másik könyvelési számlára

A `Receipts` és a `Payments` lap alján található `Find & recode` funkció egyszerre sok soron módosítja a könyvelési számlát vagy az adókódot.

1. Kattintson a `Find & recode` gombra. A Manager felsorolja a pénzbevételek sorait (vagy a kifizetések sorait), soronként egyet, így egy megosztott tranzakció egyik sorát a többi nélkül is módosíthatja.
2. A lista szűkítéséhez írjon a keresőmezőbe. A keresés a dátumra, a bankszámlára, a leírásra, a könyvelési számlára és az adókódra terjed ki.
3. Jelölje be a módosítandó sorokat.
4. Alul válassza ki az új `Account` értékét, az új adókódot vagy mindkettőt. Amit üresen hagy, az változatlan marad.
5. Kattintson a `Bulk Update` gombra.

A cikket tartalmazó sorok nem szerepelnek a listában, mert azok könyvelési számláját a cikk határozza meg.

::: example Egy bevételi számla szétbontása háromra
Egy cateringvállalkozó minden eladását egyetlen „Értékesítés” számlára rögzítette. Most külön szeretné látni az esküvőket és a magánrendezvényeket. Az „Értékesítés” számlát átnevezi „Céges catering” névre, felvesz két bevételi számlát, a `Find & recode` funkcióban megkeresi az esküvői bevételeket, bejelöli őket, és áthelyezi az „Esküvők” számlára. Ezután ugyanezt megteszi a magánrendezvényekkel is.
:::

Ez a gyors megoldás akkor is, ha egy [banki szabály](/banking/bank-rules/) rossz könyvelési számlára küldte az importált sorokat, vagy ha a könyvelője év végén úgy dönt, hogy a kifizetések egy egész csoportja másik költségszámlára tartozik.

## Pénzbevételek és kifizetések, amelyeket nem Ön gépel be

- **Az importált bankszámlakivonatok** létrehozzák Ön helyett a pénzbevételeket és a kifizetéseket. Lásd [Bankszámlakivonatok importálása](/banking/import-bank-statements/).
- **Az ismétlődő** pénzbevételeket és kifizetéseket, például a bérleti díjat, elég egyszer beállítani. Lásd [Ismétlődő tranzakciók](/customize/recurring-transactions/).
- **A Másolás célhelye** funkció egy számlából kitölti a hozzá tartozó pénzbevételt vagy kifizetést.
