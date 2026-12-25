---
title: "Tőkeszámlák"
description: "Kövesse nyomon, mennyit tett be az egyes tulajdonos a vállalkozásba, mennyit vett ki belőle, és mennyit keresett."
sourceHash: "7187821dab87"
---
A tőkeszámla egy tulajdonos részesedését tartja nyilván a vállalkozásban. Egyéni vállalkozóknál, társas vállalkozások tagjainál és más, hasonlóan a tulajdonosok által vezetett vállalkozások tagjainál használja.

::: owner
A vállalkozás és a tulajdonosa a könyvekben elkülönül egymástól, még akkor is, ha a jog egynek tekinti őket. Amikor a saját pénzét a vállalkozás bankszámlájára teszi, azt a vállalkozás nem megkereste: tartozik vele Önnek. Amikor pénzt vesz ki saját magának, azt a vállalkozás nem elköltötte: visszaadott valamennyit az Ön részesedéséből. A tőkeszámla az a hely, ahol mindkettőt rögzítik.
:::

## Beállítás

1. Kapcsolja be a `Capital Accounts` lapot a `Customize` segítségével.
2. Kattintson a `New Capital Account` gombra, és adja meg a tulajdonos nevét. Minden tulajdonoshoz vegyen fel egyet.

Az összes tőkeszámla együtt adja ki a mérlegben a saját tőke alatt álló `Capital Accounts` sort. Az egyes tőkeszámlák egyenlege a `Capital Accounts` lapon látható.

Hogy hányra van szüksége, az a vállalkozástól függ: egy kell az egyéni vállalkozónak, egy-egy a társas vállalkozás minden tagjának, egy-egy a bizalmi vagyonkezelés minden kedvezményezettjének, egy-egy az alap minden tagjának.

A mérlegsort átnevezheti, egyéni vállalkozónál például „Tulajdonosi tőke” névre. Szerkessze a számlát a `Settings` → `Chart of Accounts` alatt.

Ha egy tulajdonos kilép, a tőkeszámlája nem törölhető, mert tranzakciók hivatkoznak rá. Szerkessze, és jelölje be az `Inactive` négyzetet.

## A tulajdonosi tranzakciók rögzítése

| Mi történt | Mit rögzítsen | Sor |
|---|---|---|
| A tulajdonos pénzt tesz a vállalkozásba | Pénzbevétel | `Capital Accounts` → a tulajdonos |
| A tulajdonos pénzt vesz ki | Kifizetés | `Capital Accounts` → a tulajdonos |
| A vállalkozás kifizeti a tulajdonos egy magáncélú számláját | Kifizetés | `Capital Accounts` → a tulajdonos |
| A tulajdonos a saját zsebéből fizet ki egy üzleti költséget | [Költségelszámolás](/purchases/expense-claims/), ahol a `Paid by` mezőben a tulajdonos áll | A költségszámla |
| A tulajdonos készletet vesz ki saját magának | [Készletleírás](/inventory/locations-and-write-offs/) | Könyvelési számla: `Capital Accounts` → a tulajdonos |
| Egy kifizetés részben magáncélú, például egy telefonszámla | Kifizetés két sorral | Az üzleti részre a költségszámla, a többire `Capital Accounts` → a tulajdonos |

Ezek egyike sem bevétel vagy költség, így egyik sem változtatja meg az eredményt.

## Alszámlák: miből áll össze az egyenleg

A tőkeszámla egyenlege egyetlen szám. Ha látni szeretné, miből tevődik össze, használjon alszámlákat. Nyissa meg a `Settings` → `Capital subaccounts` pontot, és hozza létre például a következőket:

- Bevett alapok
- Kivonások
- Nyereség részesedése

Ugyanazok az alszámlák minden tőkeszámlára érvényesek. Amikor a `Capital Accounts` számlára könyvel, ezután kiválasztja a tulajdonost és az alszámlát.

A `Reports` → `Capital Accounts Summary` beszámoló megmutatja minden tulajdonos nyitóegyenlegét, az alszámlánkénti mozgásokat és a záróegyenleget.

## Nyereség

A nyereség nem adódik hozzá automatikusan a tőkeszámlákhoz. A `Retained earnings` számlán halmozódik fel.

- **Egyéni vállalkozó:** ott hagyhatja. A saját tőke a `Capital Accounts` és a `Retained earnings` összege, és mindkettő az Öné.
- **Társas vállalkozás:** az év végén ossza fel a nyereséget a tagok között egy naplóbejegyzéssel. Így a nyereség nem halmozódik évről évre a `Retained earnings` számlán, és látszik, hogy mennyi illeti meg belőle az egyes tagokat.

| Könyvelési számla | Tartozás | Követel |
|---|--:|--:|
| Felhalmozott eredmény | 60,000.00 | |
| Tőkeszámlák → „A” tag → Nyereség részesedése | | 36,000.00 |
| Tőkeszámlák → „B” tag → Nyereség részesedése | | 24,000.00 |

Lásd: [Évzárás](/accountants/year-end/).

## A tulajdonos bére

Sok országban az egyéni vállalkozó vagy a társas vállalkozás tagja nem lehet a saját vállalkozásának alkalmazottja, és a pénz, amelyet kivesz, tulajdonosi kivét, nem bér. Ezt a tőkeszámlájára rögzítse. Az a cégvezető, aki szerepel a bérszámfejtésben, [alkalmazott](/payroll/employees/). Kérdezze meg a könyvelőjét, melyik eset érvényes Önre.

## Társaságok

Egy társaság saját tőkéje általában jegyzett tőkéből és felhalmozott eredményből áll, nem tőkeszámlákból. Hozzon létre egy „Jegyzett tőke” számlát a számlatükörben az `Equity` csoport alatt. Egy ügyvezető vagy részvényes kölcsönszámlájához használjon [különleges számlát](/assets/special-accounts/) vagy kötelezettségszámlát.
