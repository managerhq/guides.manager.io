---
title: "Adókódok"
description: "Állítsa be a forgalmi adót, az áfát vagy a GST-t. Adókulcsok, összetett adók, fordított adózás, és a könyvelési számla, amelyen az adó gyűlik."
sourceHash: "c373a0837853"
---
Ha forgalmi adót, áfát vagy GST-t számít fel, vagy visszaigényelheti a beszerzései adóját, ezt adókódokkal közli a Managerrel (a Manager képernyőin a nevük „Adó azonosító”). Az adókód névvel ellátott adókulcs, amelyet a tranzakció egy sorához rendel. A Manager ezután kiszámítja az adót, és folyamatosan nyilvántartja, mennyivel tartozik az adóhatóságnak.

Ha semmilyen ilyen adó alanyaként nincs nyilvántartásba véve, hagyja ki ezt a részt. Adókódok nélkül az adómezők meg sem jelennek.

::: tip Előbb nézze meg, van-e kész beállítás
Nyissa meg a felső sávon a `Extensions` pontot. Sok országhoz van csomag, amely létrehozza a megfelelő adókódokat, olykor az adóbevallási beszámolókat is. Lásd [Bővítmények](/customize/extensions/).
:::

## Hogyan működik az adó a könyveiben

Az ügyfeleknek felszámított adó nem az Ön bevétele. Az állam számára szedi be. A beszállítóknak fizetett adó, ha visszaigényelheti, nem az Ön költsége. Mindkettő egyetlen mérlegszámlára kerül, ez a `Tax payable`:

- Az értékesítés adója növeli a tartozását.
- A beszerzés adója csökkenti.
- Az egyenleg az, amit be kell fizetnie az adóhatóságnak, vagy amit az adóhatóságnak vissza kell térítenie Önnek.

## Adókód létrehozása

Nyissa meg a `Settings` → `Tax Codes` menüpontot, és kattintson az `New Tax Code` gombra.

| Mező | Mit írjon be |
|---|---|
| `Name` | Amit a kiválasztásakor látni fog, például „GST 10%” vagy „Áfa 20%, általános” |
| `Label` | Nem kötelező. Ez kerül a név helyett a nyomtatott bizonylatokra |
| Adókulcs | `Zero (0%)`, `Pass-through (100%)` vagy `Custom %` |
| `Rate` | A `Custom %` esetén: a százalék |
| `Account` | Ahová az adó kerül. Hagyja a `Tax payable` számlán, hacsak nincs szüksége külön számlákra |
| `Reverse charged` | Lásd lejjebb |
| `Custom sales invoice title`, `Custom credit note title` | Ha például az ezt a kódot használó számlák címének „Adószámla” kell lennie |
| `Inactive` | Elrejti a már nem használt kódot |

### Mely kódokra van szükségem?

Hozzon létre egyet minden olyan adózási esethez, amelyet az adóbevallásában külön kell kimutatnia. Egy jellemző készlet:

| Kód | Adókulcs | Mire |
|---|---|---|
| Általános kulcs | Az országa adókulcsa | A legtöbb értékesítés és beszerzés |
| Kedvezményes kulcs | Alacsonyabb kulcs | Kedvezményes kulccsal adózó termékek és szolgáltatások |
| Nulla kulcsos | `Zero (0%)` | 0%-kal adóköteles, például az export. Ettől még be kell vallani |
| Adómentes | `Zero (0%)` | Adómentes ügyletek, ha a bevallás kéri az összegüket |

A nulla kulcsú kód nem számít adót, de a tranzakció megjelenik az adóbeszámolókban. Az a sor, amelyen egyáltalán nincs adókód, kimarad az adóbeszámolókból. Ez a különbség a „0%-kal adóköteles” és az „adóval semmilyen kapcsolatban nem álló” között.

## Több kulcs egy kódban

Egyes helyeken ugyanarra az értékesítésre két adót vetnek ki, például egy szövetségit és egy államit. Válassza az `Custom %`, majd a `Multiple rates` lehetőséget, és vegyen fel egy sort minden összetevőhöz, megadva a `Name`, a `Rate` és a `Account` mezőt. A kulcsok összeadódnak, a beszámolók pedig minden összetevőt külön mutatnak.

Minden összetevő önállóan, a sor összegére számítódik. Ha az egyik adót a másikkal növelt összegre vetik ki, ennél az összetevőnél a tényleges kulcsot adja meg.

Ha az összetevőket különböző hatóságoknak vagy különböző időpontokban kell befizetni, adjon minden összetevőnek saját kötelezettségszámlát. Az `Summary` lap ekkor megmutatja, mennyivel tartozik az egyes hatóságoknak, és mindegyiket a saját számlájára könyvelt kifizetéssel egyenlítheti ki.

::: example Állami, megyei és közlekedési adó
Egy értékesítést az állam 4%-kal, a megye 1.5%-kal, egy közlekedési körzet pedig 0.75%-kal adóztat. Egyetlen kódnak, a „Forgalmi adó 6.25%” kódnak három összetevője van, amelyek az „Állami forgalmi adó kötelezettség”, a „Megyei forgalmi adó kötelezettség” és a „Közlekedési adó kötelezettség” számlára könyvelnek.

A megyén kívülre szállított értékesítéseket nem terheli megyei adó. Ezekhez hozzon létre egy második kódot, „Forgalmi adó 4.75%” néven, csak az állami és a közlekedési összetevővel, amelyek ugyanarra a két számlára könyvelnek.
:::

Hozzon létre egy kódot az összetevők minden előforduló kombinációjához. Ha az egyik összetevő kulcsa megváltozik, hozzon létre új kódokat az új kulccsal, és tartsa meg ugyanazokat a számlákat.

## Továbbadás (100%)

A `Pass-through (100%)` esetén a sor teljes összege adó. Akkor használja, amikor az adót önmagában, nettó összeg nélkül fizeti meg, például a vámhatóságnak vagy a szállítmányozónak fizetett importáfánál.

## Fordított adózás

Fordított adózás esetén úgy vásárol valamit, hogy nem számítanak fel Önnek adót, és az adót magának kell elszámolnia, mintha egyszerre lenne eladó és vevő. Ez a külföldről vásárolt szolgáltatásoknál gyakori.

Jelölje be a `Reverse charged` négyzetet egy `Custom %` típusú kódon. A Manager ekkor kiszámítja az adót, és kétszer könyveli: egyszer fizetendő, egyszer pedig levonható adóként. A kettő kioltja egymást a `Tax payable` számlán, a beszállítónak fizetendő összeg nem változik, és mindkét szám megjelenik az adóbeszámolókban.

::: example Külföldről 1,000-ért vásárolt szoftver, 5% fordított adóval
| Könyvelési számla | Tartozás | Követel |
|---|--:|--:|
| Számítástechnikai költségek | 1,000.00 | |
| Fizetendő adó | 50.00 | |
| Fizetendő adó | | 50.00 |
| Fizetendő számlák | | 1,000.00 |

A beszállítónak 1,000-et fizet. Az 50 ennél a kódnál az értékesítés adójaként és a beszerzés adójaként is megjelenik a bevallásban.
:::

Egy nulla kulcsú kód ugyanezt az egyenleget hagyná, de az adóbevallások általában mindkét számot kérik. Erre való a fordított adózású kód.

## Átalányadózási rendszerek

Átalányadózás esetén az ügyfeleknek az általános kulcsot számítja fel, az adóhatóságnak azonban alacsonyabb százalékot fizet, és a beszerzések adóját nem igényli vissza. A különbözet bevételként Önnél marad.

Ezt egy `Multiple rates` típusú, kétösszetevős kódként állítsa be:

| Összetevő | `Name` | `Rate` | `Account` |
|---|---|--:|---|
| Az adó, amelyet az ügyfél lát | Például „GST” | 10 | Az Ön adószámlája |
| Az a rész, amelyet megtart | Hagyja üresen | -3 | Ugyanaz az adószámla |

Az ügyfélnek 10%-ot számít fel. Az adószámlán csak 7% marad. A másik 3% a sor bevételi számlájához adódik hozzá.

::: example 100 összegű értékesítés ezzel a kóddal
| Könyvelési számla | Tartozás | Követel |
|---|--:|--:|
| Követelések/kinnlevőségek | 110.00 | |
| Értékesítés | | 103.00 |
| Fizetendő adó | | 7.00 |
:::

Mindkét összetevő az adó nélküli összegre számítódik. Ha az Önre vonatkozó rendszer a százalékot az adót is tartalmazó végösszeg arányában adja meg, előbb számítsa át. Ilyen rendszerben a beszerzéseknél ne használjon adókódot: az adót a költségbe beleszámítva rögzítse őket.

## Külön adószámlák

Alapértelmezés szerint minden kód a `Tax payable` számlára könyvel. Ha külön egyenlegekre van szüksége, például két különböző, két hatóságnak fizetett adóhoz, hozzon létre kötelezettségszámlákat a [számlatükrében](/accountants/chart-of-accounts/), és válassza ki őket az adókód `Account` mezőjében.

## Az adókódok automatikus kitöltése

Ritkán szeretné minden sorban kézzel kiválasztani az adókódot.

| Hol adja meg az alapértéket | Hol található | Hatása |
|---|---|---|
| Könyvelési számlán | `Settings` → `Chart of Accounts` → a számla → `Autofill` → `Tax Code` | Ha egy sorban kiválasztja a számlát, a kód kitöltődik |
| Készletcikken vagy nem készletcikken | A cikk → `Autofill` → `Tax Code` | Ha kiválasztja a cikket, a kód kitöltődik |

## Adókulcs módosítása

Ha az állam megváltoztat egy adókulcsot, **hozzon létre új adókódot** az új kulccsal, a régit pedig jelölje meg az `Inactive` négyzettel. Ne írja át a kulcsot a meglévő kódon: az minden korábbi, ezt a kódot használó tranzakción újraszámítaná az adót.

Az inaktív kódot a Manager már nem kínálja fel, amikor egy sorban adókódot választ. A korábbi tranzakciók megtartják, és ha a kód ismét használatba kerül, törölheti a jelölést az `Inactive` négyzetből. A már használt kód nem törölhető. Ha a régi kódot átnevezi, például „GST 10% (2025-ig)” névre, a régi beszámolók könnyebben olvashatók lesznek.

## Következő lépések

- [Adó a tranzakciókon](/tax/tax-on-transactions/): adót tartalmazó és adó nélküli összegek.
- [Adóbeszámolók](/tax/tax-reports/): a bevallás számai és az adó befizetése.
