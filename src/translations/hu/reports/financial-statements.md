---
title: "Pénzügyi kimutatások"
description: "Eredménykimutatás, mérleg, pénzforgalmi kimutatás és a saját tőke változásának kimutatása, összehasonlító oszlopokkal."
sourceHash: "3a6493047119"
---
A pénzügyi kimutatások azok a beszámolók, amelyeket a tulajdonosoknak, a bankoknak és az adóhatóságnak ad át. A `Reports` lapon találhatók, az `Financial Statements` alatt.

## Hogyan működnek a beszámolók a Managerben

A beszámolókat a program elmenti, ugyanúgy, mint a bizonylatokat.

1. Kattintson egy beszámoló nevére. Megjelennek az adott fajtából korábban létrehozott beszámolói.
2. Kattintson az `New Report` gombra.
3. Töltse ki az űrlapot, és kattintson a `Create` gombra.

A program a beszámolót minden megnyitáskor újra kiszámítja, így az mindig az aktuális adatokat tükrözi. Az idei változat elkészítéséhez nyissa meg a tavalyit, kattintson a `Clone` gombra, és módosítsa a dátumokat.

A Manager a beszámoló meghatározását menti el: a dátumait, a címét, az oszlopait és a beállításait. A számokat nem menti el. Ebből két dolog következik:

- Egy mentett beszámoló törlésével semmi sem vész el. Újra létrehozhatja, és ugyanazokat a számokat kapja, mert a tranzakciók érintetlenek maradnak.
- Az év első napján beállíthat egy beszámolót az egész évre. Valahányszor megnyitja, az addig eltelt évet mutatja.

A beszámoló bármelyik számára rákattinthat, hogy lássa a mögötte lévő tranzakciókat. A beszámolót kinyomtathatja (`Print`), PDF-et készíthet belőle (`PDF`), elküldheti e-mailben (`Email`), vagy a `Copy to clipboard` gombbal táblázatba illesztheti.

## A legtöbb beszámoló közös beállításai

| Beállítás | Mire való |
|---|---|
| `Title`, `Description` | A beszámoló fejléce |
| Oszlopok | Egy vagy több időszak. Lásd alább |
| `Accounting method` | `Accrual basis` (eredményszemlélet) vagy `Cash basis` (pénzforgalmi szemlélet). Lásd: [A nyereség nem pénz](/concepts/profit-vs-cash/) |
| `Rounding` | Kerekíti a számokat, például egész egységekre vagy ezresekre |
| `Groups to collapse` | Egy számlacsoportot egyetlen sorként mutat |
| `Show account codes` | A számlák neve mellett megjeleníti a számlaszámokat |
| `Exclude zero balances` | Kihagyja az üres számlákat |
| `Footer` | Szöveg a beszámoló alján |

## Összehasonlító oszlopok

Egy beszámolónak több oszlopa is lehet. Minden oszlopnak saját dátumai vannak, és egyes beszámolókban saját részlege is.

Új oszlopot az `Add comparative column` gombbal vehet fel. Mire jó:

| Amit szeretne | Oszlopok |
|---|---|
| Az idei év a tavalyival szemben | Két oszlop, az egyes évek dátumaival |
| Hónapról hónapra | Tizenkét oszlop, hónaponként egy |
| Fióktelepenként | [Részlegenként](/accountants/divisions-and-projects/) egy oszlop, azonos dátumokkal |
| Tárgyidőszaki és halmozott | Egy oszlop a hónapra, egy az év elejétől a mai napig |

## Eredménykimutatás

Egy időszak bevételei a költségekkel csökkentve. Minden oszlopnak van kezdő (`From`) és záró (`To`) dátuma, emellett nevet és részleget is megadhat neki.

Az elrendezése, a részösszegekkel, például a bruttó nyereséggel együtt, a [számlatükör](/accountants/chart-of-accounts/) eredménykimutatási oldalából adódik.

Hogyan olvassa:

| Sor | Milyen kérdésre válaszol |
|---|---|
| Értékesítés mínusz az értékesítés költsége = bruttó nyereség | Többért adja el az árut, mint amennyibe Önnek került? |
| Bruttó nyereség mínusz működési költségek | Fedezi ez az árrés a vállalkozás működtetésének költségeit? |
| `Net profit (loss)` | Ami megmarad |

A `Profit and Loss Statement by Group` egyetlen csoport részleteit mutatja; akkor hasznos, ha a fő beszámolóban az a csoport össze van csukva.

## Mérleg

Eszközök, kötelezettségek és saját tőke egy adott napon. Minden oszlopnak egyetlen dátuma van: `Date`.

Az elrendezést az `Layout` beállítás szabályozza:

- `Assets - Liabilities = Equity`
- `Assets = Liabilities + Equity`
- `Assets = Equity + Liabilities`

A `Retained earnings` a beszámoló napjáig keletkezett teljes nyereséget tartalmazza. Nincs külön „tárgyévi eredmény” sor: ehhez a bontáshoz a Saját tőke változás kimutatása beszámolót használja.

A `Balance Sheet by Group` egyetlen csoport részleteit mutatja.

## Pénzforgalmi kimutatás

Megmagyarázza, miért változott a bankszámlák egyenlege egy időszak alatt, három részben:

| Rész | Jellemző tartalom |
|---|---|
| Működési tevékenység | Az ügyfelektől befolyt pénz, a beszállítóknak és az alkalmazottaknak kifizetett pénz, adó |
| Befektetési tevékenység | Berendezések és befektetések vétele és eladása |
| Finanszírozási tevékenység | Felvett és visszafizetett hitelek, a tulajdonosok befizetései és kivétei |

Két formában készülhet: `Direct method`, amely a befolyt és a kifizetett pénzt sorolja fel, és `Indirect method`, amely a nyereségből indul ki, és korrigálja a pénzmozgással nem járó tételekkel.

Azt, hogy egy számla mozgásai melyik részbe kerülnek, magán a számlán kell beállítani, a `Cash Flow Statement` mezőben. A kimutatás csoportjait itt lehet létrehozni: `Settings` → `Cash Flow Statement Groups`.

## Saját tőke változás kimutatása

Minden sajáttőke-számlára egy időszak alatt: nyitóegyenleg, mozgások, záróegyenleg. A `Retained earnings` számlánál az időszak nyereségét vagy veszteségét külön sorban mutatja. Itt láthatja az adott év nyereségét a korábbi évekétől elkülönítve.

## A Főkönyvi kivonat és a főkönyv

A `General Ledger` alatt:

| Beszámoló | Mit mutat |
|---|---|
| `Trial Balance` | Minden számlát a tartozik vagy követel egyenlegével. A tartozik egyenlegek összege megegyezik a követel egyenlegek összegével |
| `General Ledger Summary` | Minden számlára: nyitóegyenleg, tartozik forgalom, követel forgalom, záróegyenleg |
| `General Ledger Transactions` | Minden könyvelési tételt, az összes számlára vagy egyetlen számlára |

Ezeket fogja kérni a könyvelő vagy a könyvvizsgáló.

## Kimutatások már meglévő számokból

Néha olyan időszakról kell kimutatás, amelyet soha nem rögzítettek a Managerben: egy bank kéri a tavalyi eredménykimutatást, vagy a korábbi éveket szeretné összehasonlító oszlopként látni. Ha ismeri az összesített számokat, például egy táblázatból, nem kell minden tranzakciót rögzítenie.

1. Hozzon létre egy naplóbejegyzést az időszak utolsó napjára dátumozva.
2. Minden bevételszámla követel oldalára könyvelje az időszaki összegét, minden költségszámla tartozik oldalára pedig az övét.
3. Egyenlítse ki a bejegyzést a `Retained earnings` számlával szemben: tartozik tétellel, ha az időszak nyereséges volt.
4. Hozza létre az `Profit and Loss Statement` beszámolót arra az időszakra. Ismételje meg minden korábbi időszakra, és vegye fel őket összehasonlító oszlopként.

A mérleget ez nem érinti, mert a nyereség amúgy is a `Retained earnings` része. Lásd: [Naplóbejegyzések](/accountants/journal-entries/).

## Költségvetések és előrejelzések

A `Reports` lapon, az `Forecasts` alatt két beszámoló található. Eltérően működnek.

### Költségvetés

A költségvetés egy időszakra szóló terv, amelyet összevet azzal, ami valóban történt. Magába a beszámolóba kell beírni.

1. Kattintson az `Profit and Loss Statement (Actual vs Budget)` beszámolóra, majd az `New Report` gombra.
2. Adja meg a kezdő (`From`) és a záró (`To`) dátumot, válassza ki a `Accounting method` értékét, valamint a `Division` mezőben a részleget, ha a költségvetés egyetlen részlegre szól.
3. Vegyen fel egy sort minden olyan bevétel- és költségszámlához, amelyre költségvetést készít, az időszakra szóló összeggel az `Amount` mezőben. A bevételt pozitív, a költségeket negatív számként adja meg.
4. Ha szeretné, jelölje be a `Exclude zero balances` és a `Round decimals` négyzetet. Kattintson a `Create` gombra.

A beszámoló egymás mellett mutatja az adott időszak tényleges és tervezett számait. Egy beszámoló egy költségvetést tartalmaz. Ha havonta szeretne költségvetést, hozza létre az elsőt, majd a `Clone` gombbal másolja le minden további hónapra, és módosítsa a dátumokat és az összegeket.

Először építse fel a [számlatükröt](/accountants/chart-of-accounts/): csak létező számlákra készíthet költségvetést.

### Előrejelzés

Az előrejelzés egy kiinduló összegből és egy növekedési ütemből vetíti előre a jövőbeli bevételeket és költségeket.

1. Lépjen a `Settings` → `Forecasts` oldalra, és kattintson az `New Forecast` gombra.
2. Adja meg az első előre jelzett összeg dátumát a `Date` mezőben, és válassza ki a `Repeat` mezőben, milyen gyakran ismétlődik: a `Every day` és a `Every year` közötti lehetőségek egyikét, vagy egyszeri összegnél a `Never` értéket.
3. Ha ismétlődik, adja meg a `Growth` értékét: azt a százalékot, amennyivel minden összeg nagyobb az előzőnél. Csökkenéshez negatív számot adjon meg.
4. Vegyen fel egy sort minden számlához a kiinduló összeggel az `Amount` mezőben. A bevétel pozitív, a költségek negatívak.
5. Lépjen a `Reports` → `Forecast Profit & Loss Statement` → `New Report` oldalra, és vegyen fel egy oszlopot minden időszakhoz, amelyet látni szeretne. Ez a beszámoló akkor jelenik meg, ha már van előrejelzése.

::: example
Egy április 1-jei dátumú előrejelzés, amelynél a gyakoriság `Every month`, a `Growth` 5%, az értékesítés pedig 10,000, áprilisra 10,000, májusra 10,500, júniusra 11,025 összeget ad.
:::

Amit tudni érdemes:

- **Minden előrejelzés minden előrejelzési beszámolóban számít.** Nem választhatja ki, hogy egy beszámoló melyeket használja. Ha ki szeretne hagyni egy előrejelzést, jelölje be rajta az `Inactive` négyzetet.
- Ezt a javára is fordíthatja. Készítsen egy előrejelzést az 5%-kal növekvő bevételre, egy másikat a 2%-kal növekvő költségekre, és a beszámoló egyesíti őket.
- A `Repeat` értékét igazítsa azokhoz az oszlopokhoz, amelyeket a beszámolóban látni szeretne. Havi oszlopokhoz havi összegeket adjon meg, `Every month` ismétlődéssel.

Ha elégedett egy előrejelzéssel, írja be a számait egy költségvetési beszámolóba, hogy a tényleges eredményeket ahhoz mérhesse.

## A kimutatások megosztása

Adjon a beszámolóknak egyértelmű címet, és tüntesse fel benne az időszakot. Ha minden hónapban ugyanazt a csomagot küldi el, tartson meg minden fajtából egy mentett beszámolót, és havonta készítsen róla másolatot.
