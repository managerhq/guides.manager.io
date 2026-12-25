---
title: "Különleges számlák"
description: "Rugalmas hely a hitelek, kauciók, visszatartások és minden más számára, amihez sok külön egyenlegre van szüksége."
sourceHash: "d98f10bb54f2"
---
Néha sok azonos jellegű számlára van szükség, mindegyikre saját egyenleggel, amelyek sem nem ügyfelek, sem nem beszállítók, sem nem alkalmazottak, sem nem bankszámlák. Ha mindegyikhez külön számlát hozna létre a számlatükörben, az telezsúfolná a mérlegét. Ezt oldják meg a különleges számlák.

A különleges számla úgy működik, mint egy ügyfél vagy beszállító: saját egyenlege van, és az azonos jellegű különleges számlák együtt egyetlen sort adnak a mérlegben.

## Mire jók

| Felhasználás | Egy különleges számla | Az ellenőrzőszámla helye |
|---|---|---|
| Felvett hitelek | Egy hitel | Kötelezettségek |
| Nyújtott kölcsönök | Egy adós | Eszközök |
| Ügyfelektől vagy bérlőktől kapott kauciók | Egy ügyfél vagy bérlő | Kötelezettségek |
| Kifizetett kauciók és letétek | Egy bérbeadó vagy beszállító | Eszközök |
| Szerződések alapján visszatartott összegek | Egy szerződés | Eszközök vagy kötelezettségek |
| Megbízók nevében kezelt pénz | Egy megbízó | Kötelezettségek |
| Ügyvezetők vagy részvényesek kölcsönszámlái | Egy személy | Kötelezettségek vagy eszközök |
| Ajándékkártyák és levásárolható egyenlegek | Egy kártya vagy ügyfél | Kötelezettségek |

A különleges számlák kizárólag mérlegszámlák. Bevételekhez és költségekhez nem használhatók.

## Beállítás

1. Kapcsolja be a `Special Accounts` lapot a `Customize` segítségével.
2. Döntse el, hová tartoznak a mérlegben. Alapértelmezés szerint minden különleges számla egyetlen, `Special Accounts` nevű sorban összesítődik az eszközök között. Ha kötelezettségekről van szó, vagy külön szeretné választani a különböző fajtákat, hozzon létre egyéni ellenőrzőszámlákat: `Settings` → `Control Accounts`, a különleges számlákhoz, `New Control Account`, egy olyan névvel, mint a „Hiteltartozások”, és a megfelelő mérlegcsoporttal. Lásd: [Ellenőrzőszámlák](/accountants/control-accounts/).
3. Kattintson a `New Special Account` gombra.

| Mező | Mit kell megadni |
|---|---|
| `Name` | Például „Gépvásárlási hitel, First Bank” |
| `Code` | Nem kötelező |
| `Currency` | Ha az egyenleget külföldi pénznemben vezeti |
| `Tax Code` | A számla tranzakcióinak alapértelmezett adókódja, ha van ilyen |
| `Division` | Ha használ részlegeket |
| `Control account` | Az az ellenőrzőszámla, amelyben a számla összesítődik |

## Használat

Bármely pénzbevétel, kifizetés, számla vagy naplóbejegyzés sorában válassza ki az ellenőrzőszámlát (például „Hiteltartozások”), majd a különleges számlát.

::: example Egy hitel
1. „Hiteltartozások” ellenőrzőszámla a kötelezettségek között. Benne a „Gépvásárlási hitel, First Bank” különleges számla.
2. A hitel megérkezik: 30,000 pénzbevétel a „Hiteltartozások” → „Gépvásárlási hitel, First Bank” számlára.
3. Minden hónapban 900-at törleszt, amelyből 200 a kamat: kifizetés két sorral, 700 a különleges számlára és 200 egy „Kamatköltség” számlára.

A `Special Accounts` lap mutatja a még fennálló tartozást.
:::

::: example Egy ügyfél kauciója
1. „Ügyfelektől kapott kauciók” ellenőrzőszámla a kötelezettségek között. Ügyfelenként egy különleges számla.
2. A kaució beérkezik: pénzbevétel a különleges számlára.
3. A kauciót visszaadja: kifizetés a különleges számlára.
:::

::: example Megbízók nevében kezelt pénz
Egy ingatlankezelő beszedi a bérleti díjat az általa gondozott épületek tulajdonosai számára. Létrehoz egy „Kezelt pénzeszközök miatti kötelezettségek” ellenőrzőszámlát a kötelezettségek között, és minden ingatlanhoz egy különleges számlát. A beérkező bérleti díj az ingatlan különleges számlájára kerül. A tulajdonosnak továbbutalt vagy az ingatlanra költött pénz erről a számláról megy ki. A mérleg egyetlen sort mutat, akárhány ingatlant kezel is, a `Special Accounts` lapon pedig látszik, mennyit tart az egyes ingatlanok javára.
:::

::: example Levásárolható egyenleg
1. „Levásárolható egyenlegek” ellenőrzőszámla a kötelezettségek között. Minden ajándékkártyához vagy ügyfélhez egy különleges számla.
2. Elad egy ajándékkártyát 400-ért: pénzbevétel a különleges számlára.
3. Az ügyfél 500-ért vásárol valamit, és felhasználja a kártyát: pénzbevétel két sorral, 500 az értékesítési számlájára és −400 a különleges számlára. A fennmaradó 100-at az ügyfél fizeti ki.

A különleges számla egyenlege ismét nulla, így ugyanazt az egyenleget nem lehet kétszer felhasználni. Az ügyfél egyenlegét a `Special Accounts` lapon akkor is megkeresheti, ha az ügyfél otthon felejti a kártyát.
:::

Ha egy különleges számlára már nincs szükség, például mert a hitelt visszafizették, szerkessze, és jelölje be az `Inactive` négyzetet. Amíg tranzakciók hivatkoznak rá, nem törölhető.

## Különleges számla vagy valami más?

| Mire van szüksége | Mit használjon |
|---|---|
| Egy-két hitel | Elég egy egyszerű kötelezettségszámla a számlatükörben |
| Sok azonos jellegű egyenleg | Különleges számlák |
| Tulajdonosonként egy egyenleg | [Tőkeszámlák](/assets/capital-accounts/) |
| Ügyfelenként egy egyenleg árukra és szolgáltatásokra | [Ügyfelek](/sales/customers/) |
| Egy ügyfél előlege egy számlára | Az ügyfél saját számlája: lásd [Befizetések fogadása](/sales/getting-paid/) |
