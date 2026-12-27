---
title: "Manager könyvelőknek"
description: "Miben más a Manager, ha Ön már ismeri a kettős könyvvitelt, és miért épül fel így. A főkönyv, az ellenőrzőszámlák, az évzárás és egyebek."
sourceHash: "aa8c8382c328"
---
Ha használt már más könyvelőprogramot, a Manager nagy része ismerős lesz. Néhány dolog másképp működik, és mindegyiknek megvan az oka. Ez az oldal elmagyarázza, melyek ezek, és mit nyer velük, nyíltan megmondja, hol hagy a felépítés munkát Önre, és a részletekhez vezető hivatkozásokat is megadja.

## A főkönyvet a program levezeti, nem tárolja

A Manager bizonylatokat tárol: pénzbevételeket, kifizetéseket, számlákat, bérelszámolásokat, naplóbejegyzéseket. Főkönyvi könyvelési tételeket nem tárol. A főkönyv mindig a bizonylatokból áll elő, amikor egy számadatra szükség van, így a főkönyv és a bizonylatok soha nem térhetnek el egymástól.

Amit ezzel nyer:

- **Az elmentett bizonylat benne van a főkönyvben.** Nincs könyvelési lépés, nincsenek kötegek, és nincs könyveletlen állapot, amelynek utána kellene járni.
- **A hibát ott javítja ki, ahol keletkezett.** Javítson ki egy régi számlát, egy készletcikk mögötti könyvelési számlát, egy ügyfél ellenőrzőszámláját vagy egy adókód kulcsát, és minden érintett tranzakció helyes lesz az eredeti dátumán. Nincsenek sztornók és újrarögzítések, amelyeket később meg kellene magyarázni.
- **Az ellenőrzési nyomvonal sztornótételek nélkül is teljes.** Az `History` képernyő minden létrehozást, módosítást és törlést rögzít a korábbi és az új értékekkel együtt.
- **Ön dönti el, mikor végleges egy időszak.** Amint egy időszakról elkészült a beszámoló, állítsa be a [zárolás dátumát](/accountants/lock-date/), és azon a napon vagy azelőtt semmi sem változhat.

## Az évzáráshoz nem kell zárótétel

Az eredményszámlákat a program soha nem zárja le a saját tőkével szemben, mert erre nincs szükség. Minden eredményszámlára könyvelt tétel ugyanabban a pillanatban a mérleg `Retained earnings` sorában is megjelenik. A mérleg ezért bármely napon az addig a napig elért eredményt is tartalmazó felhalmozott eredményt mutatja, és mindig egyezik.

Az eredménykimutatás bármely két dátum között összeadja a bevétel- és költségszámlákat, így az új év azért indul nulláról, mert Ön új dátumokat választ. Nincs futtatandó zárási folyamat, és semmit sem kell újra megnyitni, ha egy előző évi adatot javítani kell. Bármely időszakról ugyanígy készíthető kimutatás: üzleti évről, naptári évről vagy az utolsó tizenkét hónapról. Lásd: [Évzárás](/accountants/year-end/).

## Az analitikus nyilvántartások automatikusan ellenőrzőszámlák

Az ügyfelek, a beszállítók, a bankszámlák, az alkalmazottak, a készletcikkek, a befektetett eszközök, a befektetések, a tőkeszámlák és a különleges számlák analitikus nyilvántartások. Mindegyik egy ellenőrzőszámlában (más néven gyűjtőszámlában) összegződik, amelyet a Manager az első tétel felvételekor hoz létre: `Accounts receivable`, `Accounts payable`, `Cash & cash equivalents`, `Employee clearing account`, `Inventory on hand` és így tovább.

- Ellenőrzőszámlára nem lehet könyvelni az alszámla megnevezése nélkül. A `Accounts receivable` számlára szóló sor megkérdezi az ügyfelet. Ha az alszámla hiányzik, az összeg a `Suspense` számlára kerül.
- Az analitikus nyilvántartás mindig egyezik az ellenőrzőszámlájával, mert a kettő ugyanaz az adat.
- Létrehozhat további ellenőrzőszámlákat, és egyes ügyfeleket, bankszámlákat vagy eszközöket ezekhez rendelhet, például azért, hogy a hitelkártya kötelezettségként jelenjen meg. Lásd: [Ellenőrzőszámlák](/accountants/control-accounts/).

## A számlatükröt Ön tervezi meg

A számlatükörnek szinte nincs kötött szerkezete. Az eredménykimutatás szerkezetét Ön építi fel csoportokból, egymásba ágyazott csoportokból és részösszegekből, így a többlépcsős kimutatás a bruttó nyereséggel, az üzemi eredménnyel és bármely más részösszeggel, amelyet Ön kimutat, csupán elrendezés kérdése. Nincs „számlatípus” mező: a számla jellegét az határozza meg, hogy hová teszi, a mérleg oldalán az `Assets`, a `Liabilities` vagy a `Equity` alá, illetve az eredménykimutatás oldalán egy bevételi vagy egy költségcsoportba. A számla típusa és a kimutatásokban elfoglalt helye ezért nem mondhat ellent egymásnak.

Ugyanezért nincs mintaszámlatükör sem. Egy új vállalkozás csak néhány számlával indul, az ellenőrzőszámlák pedig a funkciók használatbavételével jelennek meg, így a számlatükör azt tartalmazza, amire a vállalkozásnak szüksége van, nem pedig egy alapértelmezett listát, amelyet meg kell ritkítani. Ennek az az ára, hogy az első beállítás kézzel végzendő munka. Lásd: [Számlatükör](/accountants/chart-of-accounts/).

A számlák azonosítója (számlaszáma) nem kötelező.

## A hiányos tételeket a program elmenti és megjelöli, nem utasítja el

A Manager elmenti és megjelöli a hiányos bizonylatot, ahelyett hogy megtagadná a mentést. A könyvelési számla nélküli sor, a nem egyező naplóbejegyzés vagy a nem kategorizált bankimport a tisztázatlan összeget a `Suspense` számlára könyveli. Egyetlen hiányzó adat miatt soha nem vész el munka, a könyvek továbbra is egyeznek, és minden, ami figyelmet igényel, egy helyen van. A `Suspense` az `Summary` lapon csak akkor jelenik meg, ha van egyenlege, így a rendben lévő könyvelésben nem látszik. Lásd: [A Függő számla](/accountants/suspense/).

## Eredményszemléletű könyvek, pénzforgalmi szemlélet igény szerint

A könyvek vezetése mindig eredményszemléletű. A pénzforgalmi szemlélet a pénzügyi kimutatások és az adóbeszámolók egyik beállítása (`Accounting method`): a program menet közben számítja ki úgy, hogy minden számlát a kifizetett összeg arányában vesz figyelembe. Egyetlen könyvelés mindkét nézetet megadja. Lásd: [A nyereség nem pénz](/concepts/profit-vs-cash/).

## A befizetéseket a program automatikusan rendeli a számlákhoz, hacsak Ön másként nem rendelkezik

Az a pénzbevétel, amelyet egy ügyfélre a `Accounts receivable` számlára könyvel, és amelynél nem választ ki számlát, az adott ügyfél számláit egyenlíti ki, a legkorábbi fizetési határidejűvel kezdve. Ugyanez érvényes a beszállítókra. Ha ettől el akar térni, válasszon számlát a sorban. Lásd: [Befizetések fogadása](/sales/getting-paid/).

## A devizát a beszámolók értékelik át, soha nem könyvelési tétel

A devizás egyenlegeket (bankszámlák, ügyfelek, beszállítók, alkalmazottak, különleges számlák) a program minden beszámoló futtatásakor átszámítja a beszámoló napján vagy azt megelőzően érvényes legutolsó árfolyamon. A különbözet az `Foreign exchange gains (losses)` számlára kerül. A mérleg ezért bármely napon már átértékelt: nincs hó végi átértékelési naplóbejegyzés, amelyet könyvelni kellene, és nincs olyan sem, amelyet a következő hónapban vissza kellene vezetni.

Az eredménykimutatás egyetlen számadatot mutat az árfolyam-különbözetekre, a realizáltat és a nem realizáltat együtt. A végösszeg gyorsan kiszámítható. A megbontás nem, mert ahhoz az időszak minden devizás tranzakcióján végig kell menni, ezért a program csak akkor számítja ki, amikor Ön kéri, külön beszámolóban. Így a pénzügyi kimutatások gyorsak maradnak, a megbontás pedig a végösszeg elemzése marad, nem könyvelési tétel az Ön könyveiben. Lásd: [Árfolyamnyereségek és -veszteségek](/currencies/gains-and-losses/).

## Készlet: folyamatos nyilvántartás, és a költségek csak akkor változnak, amikor Ön úgy dönt

A készletnyilvántartás folyamatos. A beszerzések a `Inventory on hand` számla tartozik oldalára kerülnek. Az értékesítések a számla keltének napján könyvelik az eladott áruk beszerzési értékét, dátumhoz kötött egységköltséggel. Az egységköltségek akkor frissülnek, amikor Ön futtatja a `Inventory Cost Correction` funkciót, amely a tranzakciók előzményeiből mozgó súlyozott átlagot számít, és mielőtt bármit elmentene, megmutatja, mit javasol megváltoztatni.

Ez szándékos lépés. Ha a költségeket a program automatikusan újraszámítaná, egy visszadátumozott beszerzés észrevétlenül megváltoztatná a későbbi hónapok eladott áruinak beszerzési értékét, akár olyan időszakokban is, amelyekről Ön már beszámolót készített. Sok rendszer ezt úgy kerüli el, hogy visszadátumozott tétel után soha nem számítja újra a költségeket, így viszont Önnek nem marad módja egy valódi hiba helyrehozására. A Manager lehetővé teszi a visszamenőleges javítást, de csak akkor, amikor Ön úgy dönt, és miután látta a változásokat. Mivel az egységköltségek tárolt számadatok, az Ön könyvei pusztán attól sem változnak meg, hogy a Manager egy új verziója másképp számítja a költséget.

Amit ez Öntől kíván: futtassa rendszeresen, és a beszámolók elkészítése előtt is. Amíg ezt nem teszi meg, az egységköltség nélküli cikk értékesítése nulla költséget könyvel. Lásd: [Készletértékelés](/inventory/costing/).

A mennyiségeket a program két dimenzióban követi, tulajdonjog és fizikai hely szerint, így látható az az áru, amelyet már kiszámláztak, de még nem szállítottak ki, és az is, amelyet már kiszállítottak, de még nem számláztak ki.

A tulajdonjog a számlát követi, nem az áru mozgását. Az értékesítési számla könyveli az értékesítést és az eladott áruk beszerzési értékét. A szállítólevél semmit sem könyvel. Az az áru, amelyet már kiszállított, de még nem számlázott ki, ezért a `Inventory on hand` számlán marad, és egyelőre bevétel sem kerül elszámolásra utána. A beszerzési oldalon az az áru, amelyet már átvett, de még nem számláztak ki Önnek, nem szerepel a `Inventory on hand` számlán, és kötelezettség sem kerül elszámolásra.

Ez szándékos egyszerűsítés. Minden könyvelési tételről egyetlen bizonylat dönt, így a szállítólevél vagy az áruátvétel rögzíthető, módosítható vagy elhagyható anélkül, hogy egyetlen számla egyenlege elmozdulna, és annak a vállalkozásnak a könyvei is helyesek, amely soha nem használja őket.

Amit ez Öntől kíván: ha egy értékesítést akkor kell elszámolni, amikor az áru távozik, a számlát keltezze arra a napra. A `Qty to invoice` és a `Qty awaiting invoice` megmutatja, mi mozgott számla nélkül, így a beszámolók elkészítése előtt ellenőrizheti. Lásd: [A Manager által követett mennyiségek](/inventory/quantities/).

## Az értékcsökkenést Ön rögzíti, nincs ütemezve

A Manager nem tart nyilván értékcsökkenési ütemtervet az egyes eszközökhöz, és magától nem könyvel értékcsökkenést. Minden időszak értékcsökkenését Ön rögzíti, így semmi sem kerül a könyvekbe, amit Ön nem látott. Egy munkalap jellegű beszámoló degresszív (csökkenő egyenlegű) módszerrel kiszámítja az összegeket, és a bejegyzést is létre tudja hozni Ön helyett; bármely más módszernél Ön számítja ki az összeget, és Ön rögzíti. Sok eszköz esetén ez több munka, mint egy ütemezett futtatás. Lásd: [Befektetett eszközök és értékcsökkenés](/assets/fixed-assets/).

## A nyitóegyenlegeknek nincs dátumuk

A nyitóegyenlegeket a `Settings` → `Starting Balances` menüpontban kell megadni. Minden dátumozott tranzakció előtt állnak, és mindegyik a `Retained earnings` számlával szemben egyenlítődik ki, ezért nincs nyitó naplóbejegyzés, amelyet egyezésre kellene hozni, és szakaszonként, tetszőleges sorrendben viheti fel őket. A követeléseket és a kötelezettségeket egyenként, kifizetetlen számlákként kell felvinni. Lásd: [Nyitóegyenlegek](/accountants/starting-balances/).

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
