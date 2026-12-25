---
title: "Befektetett eszközök és értékcsökkenés"
description: "Rögzítse a berendezéseket, járműveket és épületeket, ossza el a bekerülési értéküket a használat éveire, és kezelje az eladásukat vagy selejtezésüket."
sourceHash: "60f9b8881bfa"
---
A befektetett eszköz olyasmi, amit a vállalkozás több évi használatra vásárol: jármű, gép, számítógép, bútor, épület. A bekerülési értéke nem a vásárlás évének költsége, hanem a hasznos élettartamára oszlik el. Az egyes évekre elszámolt részt **értékcsökkenésnek** nevezzük.

::: owner
Vesz egy furgont 20,000-ért, és arra számít, hogy öt évig fogja használni. Ha a teljes 20,000 az idei eredményt terhelné, az idei év rettenetesen festene, a következő négy pedig túl jól, holott a furgon mindegyik évben ugyanannyit dolgozott. Az értékcsökkenés minden évre elszámol egy részt.
:::

## A három könyvelési számla

| Könyvelési számla | Típus | Mit tartalmaz |
|---|---|---|
| `Fixed assets, at cost` | Eszköz | Amennyit az eszközökért fizetett |
| `Fixed assets, accumulated depreciation` | Eszköz (negatív) | Az eddig elszámolt összes értékcsökkenés |
| `Fixed assets - depreciation` | Költség | Az időszakban elszámolt értékcsökkenés |

**Könyv szerinti érték** = bekerülési érték − halmozott értékcsökkenés. Ezen az értéken szerepel az eszköz a mérlegben.

## 1. Az eszköz létrehozása

Kapcsolja be a `Fixed Assets` lapot a `Customize` segítségével. Kattintson a `New Fixed Asset` gombra.

| Mező | Mit kell megadni |
|---|---|
| `Item code` | Nem kötelező: az eszköz leltári száma |
| `Item name` | Például „Áruszállító furgon, ABC-123” |
| `Description` | Nem kötelező: gyári szám, hely |
| `Depreciation rate` | Százalék évente. Az értékcsökkenési munkalap használja |
| `Division` | Ha használ részlegeket |
| Ellenőrzőszámlák | Ha létrehozott egyéni ellenőrzőszámlákat a bekerülési értékhez és a halmozott értékcsökkenéshez |
| `Custom depreciation expense account` | Ha ennek az eszköznek az értékcsökkenését egy másik költségszámlára szeretné elszámolni |

A bekerülési értéknek nincs mezője. Az érték abból a tranzakcióból származik, amellyel az eszközt megvásárolta.

## 2. A vásárlás rögzítése

Az eszköz kifizetésén vagy beszerzési számláján:

1. A sorban válassza a `Fixed assets, at cost` számlát.
2. A megjelenő `Fixed asset` mezőben válassza ki az eszközt.
3. Adja meg az összeget.

| Könyvelési számla | Tartozás | Követel |
|---|--:|--:|
| Befektetett eszközök, beszerzési ár (Áruszállító furgon) | 20,000.00 | |
| Készpénz és készpénz-helyettesítők | | 20,000.00 |

Az eszköz `Acquisition cost` értéke most már látszik a `Fixed Assets` lapon.

Az eszköz létrehozása semmit sem rögzít a főkönyvi számláin. Amíg nem rögzíti a vásárlást, az eszköz bekerülési érték nélkül áll a `Fixed Assets` lapon. Az, hogy melyik bizonylatot használja, attól függ, hogyan fizetett:

| Hogyan vásárolta | Mit rögzítsen |
|---|---|
| Azonnal kifizette egy bank- vagy készpénzszámláról | Kifizetés |
| Halasztott fizetéssel egy beszállítótól | [Beszerzési számla](/purchases/purchase-invoices/) |
| Valaki a saját zsebéből fizette | [Költségelszámolás](/purchases/expense-claims/) |
| Hitelből, amelyet közvetlenül az eladónak folyósítottak | [Naplóbejegyzés](/accountants/journal-entries/): tartozik `Fixed assets, at cost` → az eszköz, követel a hitelszámla |

::: note A hiteltörlesztés nem része az eszköznek
Ha egy eszközt hitelből fizet ki, előbb hozzon létre egy kötelezettségszámlát a hitelhez. A törlesztések erre a hitelszámlára kerülnek, a kamat pedig egy költségszámlára. Nem változtatják meg az eszköz bekerülési értékét, értékcsökkenését vagy könyv szerinti értékét.
:::

Az eszközt javító későbbi ráfordításokat, például egy új motort, ugyanígy kell hozzáadni. A javítás és a szervizelés szokásos költség.

Ha az eszköz már a Manager használatának megkezdése előtt is az Öné volt, a bekerülési értékét és az addig elszámolt értékcsökkenését a `Settings` → `Starting Balances` → `Fixed Assets` alatt adja meg.

## 3. Az értékcsökkenés rögzítése

A Manager nem számol el értékcsökkenést automatikusan. Az értékcsökkenést Ön rögzíti, jellemzően évente vagy havonta egyszer.

Kapcsolja be a `Depreciation Entries` lapot. Kattintson a `New Depreciation Entry` gombra.

| Mező | Mit kell megadni |
|---|---|
| `Date` | Az időszak utolsó napja |
| `Reference`, `Description` | Nem kötelező |
| Sorok | `Fixed asset` és `Amount` minden eszközhöz |

| Könyvelési számla | Tartozás | Követel |
|---|--:|--:|
| Befektetett eszközök - értékcsökkenés | 4,000.00 | |
| Befektetett eszközök, halmozott értékcsökkenés (Áruszállító furgon) | | 4,000.00 |

A Manager összeadja, amit Ön rögzít. A `Fixed Assets` lapon kattintson egy eszköz `Depreciation` oszlopában álló értékcsökkenési összegre, hogy lássa az összes hozzá rögzített bejegyzést.

::: example Lineáris leírás, havonta
Egy csomagológép 10,500-ba kerül, és várhatóan 10 évig, azaz 120 hónapig használható. Minden hónapban 10,500 ÷ 120 = 87.50 összeget rögzít.
:::

### Bízza a számítást a Managerre

A `Reports` → `Depreciation Calculation Worksheet` munkalap kiszámolja Ön helyett az összegeket.

1. Kattintson a `New Report` gombra, és adja meg az időszakot.
2. A munkalap minden eszközhöz megmutatja az általa számított értékcsökkenést, az időszakra már rögzített értékcsökkenést és a kettő különbségét.
3. Kattintson a beszámolón a `New Depreciation Entry` gombra. A Manager kitölt egy értékcsökkenési bejegyzést a különbségekkel, az időszak utolsó napjára keltezve. Ellenőrizze a számokat, módosítsa, amelyiket kell, és kattintson a `Create` gombra.

A munkalap a **degresszív** (csökkenő egyenlegű) módszert használja: minden időszakban az eszköz `Depreciation rate` értékét az időszak eleji könyv szerinti értékre alkalmazza, a napok számával arányosan. Az időszak közben vásárolt eszközök értékcsökkenése a vásárlás napjától számít.

Két dolgot érdemes tudni:

- **Dátum szerinti sorrendben dolgozzon.** A munkalap az egyes eszközök időszak első napján érvényes könyv szerinti értékéből indul ki. Ha egy korábbi időszak értékcsökkenését még nem rögzítette, ez a könyv szerinti érték túl magas, és az eredmény is az lesz. Előbb a korábbi időszakokat rögzítse.
- **A ráta 365 napra vonatkozik.** Egy nap értékcsökkenése az éves ráta ÷ 365, így a szökőév eredménye egészen kicsivel magasabb, mint egy rendes évé.

### A két módszer összehasonlítása

| Módszer | Az egyes évek leírása | Lefutás |
|---|---|---|
| Lineáris | Bekerülési érték × ráta | Minden évben ugyanannyi, egészen nulláig |
| Degresszív | Könyv szerinti érték × ráta | Eleinte nagyobb, később kisebb, és soha nem éri el egészen a nullát |

<div data-widget="depreciation"></div>

Ha a lineáris módszert vagy bármely más, az adószabályok által előírt módszert használja, számolja ki az összegeket saját maga, és írja be őket az értékcsökkenési bejegyzésbe. A munkalap kényelmi eszköz, nem követelmény.

## A Befektetett eszközök lap olvasása

| Oszlop | Jelentése |
|---|---|
| `Acquisition cost` | Az összes kifizetett összeg |
| `Depreciation` | A halmozott értékcsökkenés |
| `Book value` | A bekerülési érték és az értékcsökkenés különbsége |
| `Status` | `Active` vagy `Disposed` |

A `Reports` → `Fixed Asset Summary` beszámoló egy időszakra mutatja a bekerülési értéket, az értékcsökkenést és a könyv szerinti értéket: ez az eszköznyilvántartás.

## 4. Eszköz eladása vagy selejtezése

Ha egy eszközt eladnak, leselejteznek, elveszítenek vagy elajándékoznak, vezesse ki a mérlegből. Különben a bekerülési érték és a halmozott értékcsökkenés olyan eszközökkel nő tovább, amelyek már nincsenek meg. A Manager magyar felülete a kivezetést minden esetben „selejtezésnek” nevezi, akkor is, ha az eszközt eladta.

Ebben a sorrendben végezze el:

1. **Számolja el az értékcsökkenést** a kivezetés napjáig, ha a számviteli politikája ezt írja elő.
2. **Ha eladta, előbb az eladást rögzítse.** Rögzítsen pénzbevételt (vagy értékesítési számlát, ha a vevő később fizet) a kivezetés napjára vagy korábbra keltezve. A sorban válassza a `Fixed assets, at cost` számlát, majd az eszközt, és adja meg az eladási árat. Ez csökkenti azt az értéket, amelyen az eszköz a könyveiben áll.
3. **Jelölje kivezetettnek.** Szerkessze az eszközt, jelölje be a `Disposed fixed asset` négyzetet, adja meg a `Date of disposal` mezőt, és kattintson az `Update` gombra.

A kivezetés napján a Manager eltávolítja mindazt, ami az eszközből a `Fixed assets, at cost` és a `Fixed assets, accumulated depreciation` számlán maradt, a különbözetet pedig a `Fixed assets - loss on disposal` költségszámlára könyveli. Ha másik számlát szeretne használni, válassza ki a dátum mellett megjelenő `Account` mezőben.

Mivel az eladási ár már levonásra került az eszközből, a `Fixed assets - loss on disposal` számlára kerülő összeg a könyv szerinti érték és az eladási ár különbsége: az eladáson elszenvedett vesztesége. Ha a könyv szerinti értéknél drágábban adta el, az összeg negatív költség, vagyis nyereség. Ha az eszközt leselejtezte, és semmit sem kapott érte, az összeg a teljes könyv szerinti érték.

::: example
A furgon 20,000-be került, és 12,000 halmozott értékcsökkenése van, így a könyv szerinti értéke 8,000. Ön 9,500-ért adja el.

A pénzbevétel:

| Könyvelési számla | Tartozás | Követel |
|---|--:|--:|
| Készpénz és készpénz-helyettesítők | 9,500.00 | |
| Befektetett eszközök, beszerzési ár (Áruszállító furgon) | | 9,500.00 |

A kivezetés, amelyet a Manager készít:

| Könyvelési számla | Tartozás | Követel |
|---|--:|--:|
| Befektetett eszközök, halmozott értékcsökkenés (Áruszállító furgon) | 12,000.00 | |
| Befektetett eszközök, beszerzési ár (Áruszállító furgon) | | 10,500.00 |
| Befektetett eszközök – selejtezési vesztesége | | 1,500.00 |

Egy költségszámla követel oldalán 1,500 áll: ez 1,500 nyereség az eladáson.
:::

::: warning Előbb rögzítse az eladást, csak utána jelölje be a négyzetet
A kivezetett eszköz új tranzakciókon már nem választható ki, és a kivezetésbe csak a kivezetés napjára vagy korábbra keltezett összegek számítanak bele. Ha már kivezette az eszközt, vagy törölje a jelölést, rögzítse az eladást, és jelölje be újra a négyzetet, vagy rögzítse a pénzbevételt közvetlenül a `Fixed assets - loss on disposal` számlára. Az eredmény mindkét esetben ugyanannyi.
:::

A `Reports` → `Fixed Asset Summary` beszámoló egy időszak teljes történetét megmutatja. Minden eszköznél a vásárlások az `Acquisition cost` alatt jelennek meg, a fentiek szerint rögzített eladás a `Consideration received` alatt, a kivezetéskor eltávolított összegek pedig a `Profit (loss)` alatt. A közvetlenül a `Fixed assets - loss on disposal` számlára rögzített eladás nem jelenik meg ebben a beszámolóban, mert nem az eszközre könyvelték.

A kivezetett eszköz `Disposed` állapottal a `Fixed Assets` lapon marad, és az előzményei megőrződnek.

## A teljes bekerülési érték leírása az első évben

Egyes adószabályok megengedik, hogy az eszköz teljes bekerülési értékét a vásárlás évében vonja le. Ilyenkor is hozza létre az eszközt, és rögzítse a vásárlást a fentiek szerint. Ezután rögzítsen egy értékcsökkenési bejegyzést a teljes bekerülési értékről. Az eszköz nulla könyv szerinti értékkel marad a nyilvántartásában, és éppen ez a cél: az eszköz továbbra is az Öné, és ha később eladja, az eladási ár nyereség.

Ha az ilyen szabályok megkövetelik, hogy az eszköz meghatározott számú évig használatban maradjon, kövesse ezt nyomon a befektetett eszközökhöz felvett [egyéni mezőkkel](/customize/custom-fields/), például az üzembe helyezés dátumával, az alkalmazott módszerrel és az időszak végének dátumával. Oszlopként megjelenítve ezek olyan nyilvántartássá teszik a `Fixed Assets` lapot, amelyet bármilyen kivezetés előtt ellenőrizhet.

## Kis értékű tételek

A legtöbb vállalkozás meghatároz egy értékhatárt, amely alatt a vásárlás egyszerűen költség, még ha évekig használható is: egy tűzőgép, egy szék. Előfordulhat, hogy ezt az értékhatárt az Önre vonatkozó adószabályok határozzák meg.
