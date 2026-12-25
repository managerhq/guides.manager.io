---
title: "Költségelszámolások"
description: "Rögzítse azokat az üzleti költségeket, amelyeket valaki a saját pénzéből fizetett ki, és térítse meg neki."
sourceHash: "c3de8b983313"
---
Egy alkalmazott a saját kártyájával vesz nyomtatópapírt. A tulajdonos a saját pénztárcájából, készpénzben fizet ki egy üzleti ebédet. Nem a vállalkozás fizetett, ezért nincs rögzítendő kifizetés, költség viszont van, és a vállalkozás mostantól tartozik ennek a személynek.

A költségelszámolás mindkettőt rögzíti.

Akkor is ezt használja, ha egy üzleti költséget személyes hitelkártyára terheltek. A személyes kártyát ne vegye fel bankszámlaként.

A költségelszámolás költségtérítésekre is használható: kilométerenkénti díj a magánautó használatáért, vagy étkezési napidíj. Boltnak senki sem fizetett, de a vállalkozásnak költsége keletkezett, és tartozik az illetőnek. Írja le a költségtérítést a `Payee` vagy a `Description` mezőben, például „Kilométer-költségtérítés”, a sorban pedig adja meg a mennyiséget és a díjtételt.

Kapcsolja be az `Expense Claims` lapot a `Customize` segítségével.

## Ki lehet a kifizető

| Kifizető | Hol kell felvenni | A vállalkozás ezen keresztül tartozik neki |
|---|---|---|
| Alkalmazott | `Employees` lap | `Employee clearing account` |
| Tulajdonos | `Capital Accounts` lap | A saját tőkeszámlája |
| Bárki más | `Settings` → `Expense Claim Payers` | `Expense claims` |

Egy személy ezek közül többféleképpen is felvehető. Egy társtulajdonost például költségelszámolási kifizetőként is fel lehet venni, hogy a mindennapi elszámolások ne a tőkeszámláján jelenjenek meg. Ekkor kétszer szerepel a `Paid by` listában, ezért adjon a két rekordnak megkülönböztethető nevet.

## Költségelszámolás rögzítése

Nyissa meg az `Expense Claims` lapot, és kattintson a `New Expense Claim` gombra.

| Mező | Mit kell megadni |
|---|---|
| `Date` | A bizonylaton szereplő dátum |
| `Reference` | Nem kötelező |
| `Paid by` | Az a személy, aki fizetett |
| `Payee` | A bolt vagy beszállító, amelyhez a pénz került |
| `Description` | Nem kötelező |
| Sorok | `Account` (a költség), `Description`, `Qty`, `Unit price`, `Tax Code` |
| `Amounts are tax inclusive` | Jelölje be, ha a bizonylaton szereplő összegek tartalmazzák az adót, ahogy általában szokták |

Mentés után csatolja a bizonylat fényképét.

Ha a költséget továbbszámlázza egy ügyfélnek, válassza könyvelési számlának a `Billable expenses` számlát, majd az ügyfelet. Lásd: [Számlázható idő és költségek](/sales/billable-time/).

## Mit eredményez

Egy alkalmazott költségelszámolása 66.00 értékű irodaszerről, amely 10% adót tartalmaz:

| Könyvelési számla | Tartozás | Követel |
|---|--:|--:|
| Irodaszerek | 60.00 | |
| Fizetendő adó | 6.00 | |
| Munkavállalói elszámolószámla (az alkalmazott) | | 66.00 |

## A költség megtérítése

Rögzítsen kifizetést ugyanarra a számlára, amelynek a követel oldalára a költségelszámolás került:

| A kifizető | A kifizetés sora |
|---|---|
| Alkalmazott | `Employee clearing account` → az alkalmazott. Vagy adja hozzá az összeget a következő bérkifizetéséhez: a költségelszámolás már benne van az egyenlegében |
| Tulajdonos | Gyakran semmi. A költségelszámolás megnövelte azt az összeget, amellyel a vállalkozás a tulajdonosnak tartozik, akárcsak egy tőkebefizetés. Ha mégis kifizeti: `Capital Accounts` → a tulajdonos |
| Költségelszámolási kifizető | `Expense claims` → a kifizető |

Előfordulhat, hogy a költségelszámolási kifizetőként felvett ügyvezető vagy egyéni vállalkozó nem kéri vissza a pénzt. Ilyenkor a költségelszámolást [naplóbejegyzéssel](/accountants/journal-entries/) rendezze: tartozik `Expense claims` → a kifizető, követel az ügyvezető kölcsönszámlája vagy a tulajdonos sajáttőke-számlája.

## Költségelszámolás vagy kifizetés?

| Ki fizetett | Mit használjon |
|---|---|
| A vállalkozás, a bankszámlájáról, a kártyájával vagy a kasszából | Kifizetés |
| Egy személy, a saját pénzéből | Költségelszámolás |
| Egy beszállító, halasztott fizetéssel | Beszerzési számla |

A `Reports` → `Expense Claims Summary` beszámoló költségelszámolási kifizetőnként mutatja a költségelszámolásokat, a megtérítéseket és a még fennálló tartozást. Nem tartalmazza az alkalmazottak költségelszámolásait, amelyek az egyes alkalmazottak egyenlegében szerepelnek az `Employees` lapon, sem a tulajdonosokéit, amelyek a tőkeszámlájukon vannak. Ha mindenki költségelszámolását egyetlen beszámolóban szeretné látni, mindenkit költségelszámolási kifizetőként vegyen fel.
