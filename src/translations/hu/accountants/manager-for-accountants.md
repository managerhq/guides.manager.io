---
title: "Manager könyvelőknek"
description: "Miben más a Manager, ha Ön már ismeri a kettős könyvvitelt. A főkönyv, az ellenőrzőszámlák, az évzárás és mindaz, ami meglepetést okozhat."
sourceHash: "4dc3ee6ed1d7"
---
Ha használt már más könyvelőprogramot, a Manager nagy része ismerős lesz. Néhány tervezési döntés azonban annyira eltér a megszokottól, hogy érdemes megismerni őket, mielőtt munkához lát. Ez az oldal felsorolja ezeket, és a részletekhez vezető hivatkozásokat is megadja.

## A főkönyvet a program levezeti, nem tárolja

A Manager bizonylatokat tárol: pénzbevételeket, kifizetéseket, számlákat, bérelszámolásokat, naplóbejegyzéseket. Főkönyvi könyvelési tételeket nem tárol. A főkönyv mindig a bizonylatokból áll elő, amikor egy számadatra szükség van.

Ennek következményei:

- **Nincs könyvelési lépés, nincsenek kötegek, nincs könyveletlen állapot.** Az elmentett bizonylat benne van a főkönyvben.
- **A módosítás újrakönyveli a múltat.** Ha megváltoztat egy régi számlát, egy készletcikk mögötti könyvelési számlát, egy ügyfél ellenőrzőszámláját vagy egy adókód kulcsát, a főkönyv minden érintett tranzakciónál megváltozik, az eredeti dátumokon.
- **A törlés után nem marad sztornótétel.** Az ellenőrzési nyomvonal az `History` képernyő, amely minden létrehozást, módosítást és törlést rögzít a korábbi és az új értékekkel együtt, nem pedig sztornótételek láncolata.
- **Az időszakok sértetlenségéről Önnek kell gondoskodnia.** Amint egy időszakról elkészült a beszámoló, használja a [zárolás dátumát](/accountants/lock-date/).

## Nincs év végi zárás

Az eredményszámlákat a program soha nem zárja le a saját tőkével szemben. Minden eredményszámlára könyvelt tétel ugyanabban a pillanatban a mérleg `Retained earnings` sorában is megjelenik. A mérleg ezért bármely napon az addig a napig elért eredményt is tartalmazó felhalmozott eredményt mutatja, és mindig egyezik.

Az eredménykimutatás egyszerűen összeadja a bevétel- és költségszámlákat két dátum között. Az új év azért indul nulláról, mert Ön új dátumokat választ. Lásd: [Évzárás](/accountants/year-end/).

## Az analitikus nyilvántartások automatikusan ellenőrzőszámlák

Az ügyfelek, a beszállítók, a bankszámlák, az alkalmazottak, a készletcikkek, a befektetett eszközök, a befektetések, a tőkeszámlák és a különleges számlák analitikus nyilvántartások. Mindegyik egy ellenőrzőszámlában (más néven gyűjtőszámlában) összegződik, amelyet a Manager az első tétel felvételekor hoz létre: `Accounts receivable`, `Accounts payable`, `Cash & cash equivalents`, `Employee clearing account`, `Inventory on hand` és így tovább.

- Ellenőrzőszámlára nem lehet könyvelni az alszámla megnevezése nélkül. A `Accounts receivable` számlára szóló sor megkérdezi az ügyfelet. Ha az alszámla hiányzik, az összeg a `Suspense` számlára kerül.
- Az analitikus nyilvántartás mindig egyezik az ellenőrzőszámlájával, mert a kettő ugyanaz az adat.
- Létrehozhat további ellenőrzőszámlákat, és egyes ügyfeleket, bankszámlákat vagy eszközöket ezekhez rendelhet, például azért, hogy a hitelkártya kötelezettségként jelenjen meg. Lásd: [Ellenőrzőszámlák](/accountants/control-accounts/).

## A számlatükör szinte üresen indul

Nincs mintaszámlatükör, és nincs „számlatípus” mező sem. A számla jellegét az határozza meg, hogy hová teszi: a mérleg oldalán az `Assets`, a `Liabilities` vagy a `Equity` alá, illetve az eredménykimutatás oldalán egy bevételi vagy egy költségcsoportba. Az eredménykimutatás szerkezetét Ön építi fel csoportokból és részösszegekből. Lásd: [Számlatükör](/accountants/chart-of-accounts/).

A számlák azonosítója (számlaszáma) nem kötelező.

## Függő számla az érvényesítési hibák helyett

A Manager inkább elmenti és megjelöli a hiányos bizonylatot, mint hogy megtagadja a mentést. A könyvelési számla nélküli sor, a nem egyező naplóbejegyzés vagy a nem kategorizált bankimport a tisztázatlan összeget a `Suspense` számlára könyveli, amely az `Summary` lapon csak akkor jelenik meg, ha van egyenlege. Lásd: [A Függő számla](/accountants/suspense/).

## Eredményszemléletű könyvek, pénzforgalmi szemlélet igény szerint

A könyvek vezetése mindig eredményszemléletű. A pénzforgalmi szemlélet a pénzügyi kimutatások és az adóbeszámolók egyik beállítása (`Accounting method`): a program menet közben számítja ki úgy, hogy minden számlát a kifizetett összeg arányában vesz figyelembe. Egyetlen könyvelés mindkét nézetet megadja. Lásd: [A nyereség nem pénz](/concepts/profit-vs-cash/).

## A befizetéseket a program automatikusan rendeli a számlákhoz, hacsak Ön másként nem rendelkezik

Az a pénzbevétel, amelyet egy ügyfélre a `Accounts receivable` számlára könyvel, és amelynél nem választ ki számlát, az adott ügyfél számláit egyenlíti ki, a legkorábbi fizetési határidejűvel kezdve. Ugyanez érvényes a beszállítókra. Ha ettől el akar térni, válasszon számlát a sorban. Lásd: [Befizetések fogadása](/sales/getting-paid/).

## A devizát a beszámolók értékelik át, soha nem könyvelési tétel

A devizás egyenlegeket (bankszámlák, ügyfelek, beszállítók, alkalmazottak, különleges számlák) a program minden beszámoló futtatásakor átszámítja a beszámoló napján vagy azt megelőzően érvényes legutolsó árfolyamon. A különbözet az `Foreign exchange gains (losses)` számlára kerül. Átértékelési naplóbejegyzést soha nem kell könyvelnie. Az eredménykimutatás nem választja szét a realizált és a nem realizált összegeket; a realizált részt külön beszámoló mutatja. Lásd: [Árfolyamnyereségek és -veszteségek](/currencies/gains-and-losses/).

## Készlet: folyamatos nyilvántartás, önköltségszámítással, amelyet Ön futtat

A készletnyilvántartás folyamatos. A beszerzések a `Inventory on hand` számla tartozik oldalára kerülnek. Az értékesítések a számla keltének napján könyvelik az eladott áruk beszerzési értékét, dátumhoz kötött egységköltséggel. Ezeket az egységköltségeket a program nem tartja karban automatikusan: Önnek kell futtatnia a `Inventory Cost Correction` funkciót, amely a tranzakciók előzményeiből mozgó súlyozott átlagot számít, és frissíti az egységköltségeket. Amíg ezt nem teszi meg, az egységköltség nélküli cikk értékesítése nulla költséget könyvel. Lásd: [Készletértékelés](/inventory/costing/).

A mennyiségeket a program két dimenzióban követi, tulajdonjog és fizikai hely szerint, így látható az az áru, amelyet már kiszámláztak, de még nem szállítottak ki. Lásd: [A Manager által követett mennyiségek](/inventory/quantities/).

## Az értékcsökkenést Ön rögzíti, nincs ütemezve

Nincs automatikus értékcsökkenési futtatás. Egy munkalap jellegű beszámoló degresszív (csökkenő egyenlegű) módszerrel kiszámítja az összegeket, és a bejegyzést is létre tudja hozni Ön helyett; minden mást összeg szerint kell rögzítenie. Lásd: [Befektetett eszközök és értékcsökkenés](/assets/fixed-assets/).

## A nyitóegyenlegeknek nincs dátumuk

A nyitóegyenlegeket a `Settings` → `Starting Balances` menüpontban kell megadni. Minden dátumozott tranzakció előtt állnak, és mindegyik a `Retained earnings` számlával szemben egyenlítődik ki, ezért nincs nyitó naplóbejegyzés, amelyet egyezésre kellene hozni. A követeléseket és a kötelezettségeket egyenként, kifizetetlen számlákként kell felvinni. Lásd: [Nyitóegyenlegek](/accountants/starting-balances/).

## Munka az ügyfelekkel

- Az asztali kiadást használó ügyfél biztonsági mentést küldhet Önnek. Ön importálja, dolgozik benne, majd visszaküld egy biztonsági mentést. Egyszerre csak egyikük rögzítsen adatot.
- A szerveres vagy a felhős kiadásban az ügyfél felveszi Önt felhasználóként. Lásd: [Felhasználók és jogosultságok](/admin/users-and-permissions/).
- A tömeges módosítás úgy történik, hogy egy listát táblázatkezelőbe másol, ott szerkeszti, majd visszailleszti. Lásd: [Listák és tömeges eszközök](/customize/lists-and-bulk-tools/).

## Gyors áttekintés

| Ezt szeretné | Itt találja |
|---|---|
| Megnézni a főkönyvi kivonatot | `Reports` → `Trial Balance` |
| Megnézni egy számla főkönyvi tételeit | Kattintson az egyenlegére az `Summary` lapon, vagy `Reports` → `General Ledger Transactions` |
| Helyesbítést könyvelni | `Journal Entries` |
| Megnézni, mit könyvel egy bizonylat | [Mit könyvelnek az egyes tranzakciók](/reference/postings/) |
| Lezárni egy időszakot | `Settings` → `Lock Date` |
| Megnézni, ki mit módosított | `History`, a cégen belül jobbra fent |
