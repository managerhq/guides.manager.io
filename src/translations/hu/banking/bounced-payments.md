---
title: "Visszautasított és visszavont befizetések"
navTitle: "Visszautasított befizetések"
description: "Mi a teendő, ha egy ügyfél csekkjét fedezet hiányában visszaküldik, vagy a bank visszavon egy jóváírást, amelyet Ön már rögzített."
sourceHash: "15e4fd83a520"
---
Rögzített egy pénzbevételt egy ügyféltől. Ezután a csekket kifizetetlenül visszaküldik, vagy a bank visszavonja a jóváírást. Az ügyfél továbbra is tartozik Önnek, és ennek a könyvekben is látszania kell.

Hogy a három megoldás közül melyiket válassza, az egyetlen kérdésen múlik: **megjelent-e a pénz valaha a bankszámlakivonatán?**

| Mi történt a banknál | Mi a teendő a Managerben |
|---|---|
| Még semmi. A csekket újra benyújtják | Hagyja a pénzbevételt függőben |
| Semmi. A csekk értéktelen, és soha nem került a kivonatra | Törölje a pénzbevételt |
| A jóváírás megjelent a kivonaton, majd visszavonták | Rögzítse a visszavonást kifizetésként |

## Hagyja függőben

Akkor használja, ha a probléma átmeneti, és a bank újra be fogja fogadni a csekket.

Szerkessze a pénzbevételt, a `Cleared` mezőt állítsa `On a later date` értékre, a dátumot pedig hagyja üresen. A pénzbevétel így `Pending` állapotú. Amikor a csekk végül teljesül, adja meg a dátumot.

Ez csak olyan bankszámlánál működik, amelyen be van jelölve a `Can have pending transactions` beállítás. Lásd [Bankszámlák és készpénzszámlák](/banking/bank-accounts/).

## Törölje a pénzbevételt

Az a csekk, amelyet soha nem váltottak be, ugyanannyit ér, mintha nem is fizettek volna. Ha soha nem jelent meg a bankszámlakivonatán, törölje a pénzbevételt. A számla ismét kifizetetlen lesz.

::: warning Készpénzes értékesítésnél ne
Ha a pénzbevétel készpénzes értékesítés volt, amely mögött nincs értékesítési számla, akkor a pénzbevétel az egyetlen nyoma az értékesítésnek és a kiadott készletnek. A törlésével az értékesítést is törli. Ehelyett vonja vissza az alább leírt módon.
:::

## Rögzítse a visszavonást

Ha a bank lekönyvelte a jóváírást, majd visszavonta, a kivonatán két sor látható: egy bejövő és egy kimenő összeg. A könyveiben mindkettőnek szerepelnie kell, különben a számla [egyeztetése](/banking/reconciliation/) nem fog sikerülni.

Az eredeti pénzbevételt tartsa meg. A távozó pénzről rögzítsen kifizetést:

| Mező | Mit kell megadni |
|---|---|
| `Date` | Az a nap, amikor a bank visszavonta a jóváírást |
| `Paid from` | A bankszámla |
| `Payee` | `Customer`, majd válassza ki az ügyfelet |
| `Account` | `Accounts receivable`, majd az ügyfél, majd ugyanaz a számla, amelyre a pénzbevételt elszámolta |
| Összeg | A csekk összege |
| `Description` | Például „Az 1234. számú csekket kifizetetlenül visszaküldték” |

| Könyvelési számla | Tartozás | Követel |
|---|--:|--:|
| Követelések/kinnlevőségek (az ügyfél) | 550.00 | |
| Készpénz és készpénz-helyettesítők (a bankszámla) | | 550.00 |

A számla ismét kifizetetlen, és lejártként jelenik meg, ha a fizetési határideje már elmúlt.

Ha importálja a bankszámlakivonatokat, a visszavonás magától megérkezik nem kategorizált kifizetésként. Ugyanígy kategorizálja.

### Ha nem volt számla

Készpénzes értékesítésnél nincs számla, amelyet újra meg lehetne nyitni, és talán ügyféladat sincs. Hozza létre az ügyfelet, majd rögzítse a kifizetést a `Accounts receivable` számlára és az ügyfélre, számla nélkül. Az értékesítés és a készletmozgás változatlan marad, az ügyfél pedig mostantól tartozik Önnek a pénzzel.

Amikor rendesen fizet, rögzítsen pénzbevételt a `Accounts receivable` számlára és az ügyfélre. Ha soha nem fizet, írja le az egyenleget behajthatatlan követelésként: lásd [Naplóbejegyzések](/accountants/journal-entries/#write-off-a-bad-debt).

## A bank díja

Az a díj, amelyet a bank a visszaküldött csekk miatt felszámít Önnek, külön kifizetés: a `Payee` a bank, a könyvelési számla pedig a banki költségek ráfordításszámlája.

Ha a díjat továbbhárítja az ügyfélre, állítson ki róla külön értékesítési számlát. Ne adja hozzá a visszavonáshoz.
