---
title: "Gyakori kérdések és problémák"
navTitle: "Gyakori kérdések"
description: "Rövid válaszok a leggyakrabban feltett kérdésekre, mindegyiknél hivatkozással a részletes útmutatóra."
sourceHash: "2faf14128f93"
---
## Első lépések

**Tényleg ingyenes az asztali kiadás?** Igen. Minden funkció megvan benne, időkorlát és regisztráció nélkül. Lásd: [Mi a Manager?](/start/what-is-manager/).

**Hol vannak az adataim?** Cégenként egy fájlban, a Dokumentumok mappán belüli `Manager.io` mappában. Lásd: [Cég áthelyezése](/admin/moving-data/).

**Hol van a Mentés gomb?** A céghez nincs ilyen. Minden űrlap akkor menti az adatokat, amikor a `Create` vagy a `Update` gombra kattint.

**Csak négy lapot látok.** Kattintson a lapok alatt a `Customize` gombra, és jelölje be azokat, amelyekre szüksége van. Lásd: [A lapok kiválasztása](/start/tabs/).

**Nem találok egy mezőt, amelyet az útmutató említ.** A mezők akkor jelennek meg, amikor használni lehet őket. Az `Tax Code` mezőhöz léteznie kell egy adókódnak, a `Currency` mezőhöz egy külföldi pénznemnek, a `Division` mezőhöz egy részlegnek, az `Control account` mezőhöz egy egyéni ellenőrzőszámlának. Más mezők az űrlap egy-egy jelölőnégyzete mögött vannak.

**Használhatja ketten egyszerre az asztali kiadást?** Nem. Ehhez a szerveres vagy a felhős kiadás kell. Lásd: [Felhasználók és jogosultságok](/admin/users-and-permissions/).

## Az Összesítés lap

**Van egy Függő számla nevű számla.** Valami hiányos. Kattintson az egyenlegre, és javítsa ki egyenként a tranzakciókat. Lásd: [A Függő számla](/accountants/suspense/).

**A nyereség túlságosan magasnak tűnik.** Ellenőrizze sorban a következőket: az Összesítés időszaka egy évnél hosszabb ([Az Összesítés lap](/reports/summary/)); hitelt vagy a tulajdonos pénzét bevételként rögzítették ([Sem bevétel, sem költség](/concepts/not-income-not-expense/)); az ügyfél befizetését a számla mellett értékesítésként is rögzítették ([Befizetések fogadása](/sales/getting-paid/)); vannak készletcikkek egységköltség nélkül ([Készletértékelés](/inventory/costing/)).

**A nyereség túlságosan alacsonynak tűnik.** Berendezést vagy árukészletet költségként rögzítettek; a beszállítónak teljesített kifizetést a beszerzési számla mellett költségként is rögzítették; a bérkifizetést a bérelszámolás mellett költségként is rögzítették.

**A bankszámlám egyenlege helyes, de a nyereség nem annyi, mint amennyi pénzem a bankban van.** Ez két különböző dolog. Lásd: [A nyereség nem pénz](/concepts/profit-vs-cash/).

**Hogyan kezdek új üzleti évet?** Módosítsa a `From` dátumot az `Summary` lapon. Másra nincs szükség. Lásd: [Évzárás](/accountants/year-end/).

**A Felhalmozott eredmény naponta változik.** Az eddigi nyereséget is tartalmazza. A Manager így működik. Lásd: [Évzárás](/accountants/year-end/).

**A Számlaközi átutalások számlának egyenlege van.** Egy átutalás egyik oldala hiányzik. Lásd: [Számlák közötti átutalások](/banking/transfers/).

## Bank

**A Managerben látható egyenleg nem egyezik a bankéval.** A kivonattal a `Cleared balance` értékét vesse össze, ne a `Actual balance` értékét, majd végezze el az egyeztetést. Lásd: [Banki egyeztetés](/banking/reconciliation/).

**Kétszer importáltam ugyanazt a kivonatot.** A program kihagyja azokat a sorokat, amelyeknek a dátuma és az összege megegyezik egy már meglévő, rendezett tranzakcióéval, így rendszerint semmi sem kettőződik meg. Lásd: [Bankszámlakivonatok importálása](/banking/import-bank-statements/).

**Hogyan rögzítek egy hitelkártyát?** Bankszámlaként, amely egy kötelezettség jellegű ellenőrzőszámlához tartozik. Lásd: [Bankszámlák és készpénzszámlák](/banking/bank-accounts/).

**Hogyan rögzítek egy hitelt?** A kapott pénz egy kötelezettségszámlára kerül, nem a bevételek közé. Lásd: [Különleges számlák](/assets/special-accounts/).

## Értékesítés és beszerzés

**Egy számla azután is kifizetetlenként jelenik meg, hogy rögzítettem a befizetést.** A pénzbevételt valószínűleg egy bevételszámlára rögzítették. Ide kell kerülnie: `Accounts receivable` → az ügyfél. Lásd: [Befizetések fogadása](/sales/getting-paid/).

**Egy ügyfél előre fizetett.** Rögzítse a pénzbevételt ide: `Accounts receivable` → az ügyfél. A program a következő számlájába számítja be. Lásd: [Befizetések fogadása](/sales/getting-paid/).

**Hogyan térítek vissza pénzt egy ügyfélnek?** Kiszámlázott értékesítésnél: jóváírás, majd kifizetés a `Accounts receivable` számlára. Pénzbevételként rögzített készpénzes eladásnál: negatív összegű pénzbevétel. Lásd: [Jóváírások és visszatérítések](/sales/credit-notes/).

**Hogyan kapok automatikus számlaszámokat?** Jelölje be az `Automatic reference` négyzetet, és állítsa be az `Form Defaults` alatt is, hogy mindig be legyen kapcsolva. Lásd: [Értékesítési számlák](/sales/sales-invoices/).

**Az automatikus számlaszám hatalmas számra ugrott.** Egy korábbi számla hivatkozási számában betűk vagy írásjelek vannak, például „INV2018-45”. A Manager csak a számjegyeket olvassa ki, így ez 201845-nek számít. Írja át azt a hivatkozási számot egyszerű számra. Lásd: [Listák és tömeges eszközök](/customize/lists-and-bulk-tools/).

**Hogyan tüntetem fel a banki adataimat a számlákon?** Lábléccel. Lásd: [Témák és láblécek](/customize/themes-and-footers/).

**Küldhetek más fájlokat is az e-mailben elküldött számlával?** Igen. Először csatolja őket a számlához, majd jelölje be őket az e-mail képernyőjén. Lásd: [E-mail](/customize/email/).

**Láthatom, hogy az ügyfél megnyitotta-e az e-mailemet?** Nem. Az `Emails` azt mutatja, hogy mit, kinek és mikor küldtek el.

**Beilleszthetem az ügyfél nevét egy e-mail-sablonba?** Nem. Az egyetlen helyőrző a `{{reference}}`, vagyis a bizonylat száma. Lásd: [E-mail](/customize/email/).

**Hogyan írok le egy behajthatatlan követelést?** Lásd: [Naplóbejegyzések](/accountants/journal-entries/).

**Hogyan rögzítek egy kedvezményt?** A számlán kapcsolja be a kedvezmény oszlopot. A számlázás után állítson ki jóváírást.

## Készlet

**A Készleten lévő mennyiség sosem változik.** Jelölje be az értékesítési számlákon a `Also acts as delivery note`, a beszerzési számlákon pedig a `Also acts as goods receipt` négyzetet, vagy használjon szállítóleveleket és áruátvételeket. Lásd: [A Manager által követett mennyiségek](/inventory/quantities/).

**Az értékesítés költsége nulla.** Futtassa le a `Inventory Cost Correction` műveletet. Lásd: [Készletértékelés](/inventory/costing/).

**A Negatív készletkiírás számlának egyenlege van.** Lásd: [Készletproblémák](/inventory/troubleshooting/).

**Mi a különbség a Készleten lévő mennyiség és a Tulajdonban lévő mennyiség között?** A készleten lévő az, ami fizikailag Önnél van. A tulajdonban lévő az, ami az Öné. Lásd: [A Manager által követett mennyiségek](/inventory/quantities/).

## Adó

**A program adót számít fel, pedig az áraim már tartalmazzák.** Jelölje be a számlán az `Amounts are tax inclusive` négyzetet. Lásd: [Adó a tranzakciókon](/tax/tax-on-transactions/).

**Hogyan rögzítem az adótartozásom befizetését?** Kifizetésként a `Tax payable` számlára, adókód nélkül. Lásd: [Adóbeszámolók](/tax/tax-reports/).

**Megváltozott az adókulcs.** Hozzon létre új adókódot. A régit ne szerkessze. Lásd: [Adókódok](/tax/tax-codes/).

**Egy költség egy része magáncélú.** Bontsa két sorra: az üzleti rész adókóddal, a magáncélú rész adókód nélkül, a tulajdonosra könyvelve. Lásd: [Adó a tranzakciókon](/tax/tax-on-transactions/).

**Külföldről vásárolok, és az adót nekem kell elszámolnom.** Használjon olyan adókódot, amelynél be van jelölve a `Reverse charged` négyzet. Lásd: [Adókódok](/tax/tax-codes/).

**Egy ügyfél kevesebbet fizetett, mert adót tartott vissza.** A visszatartást az értékesítési számlán rögzítse, ne a pénzbevételen. Lásd: [Forrásadó](/tax/withholding-tax/).

## Bérszámfejtés

**A Munkavállalói elszámolószámla egyenlege folyamatosan nő.** A bérkifizetések valószínűleg egy költségszámlára kerülnek. Ide kell kerülniük: `Employee clearing account` → az alkalmazott. Lásd: [Bérelszámolások](/payroll/payslips/).

**Kiszámítja a Manager a béreket terhelő adót?** Nem. Az összegeket Ön adja meg. Lásd: [Bérelszámolások](/payroll/payslips/).

## Pénznem

**Egy devizás egyenleg hatalmas nyereséget vagy veszteséget mutat.** Hiányzik egy árfolyam, vagy fordítva adták meg. Lásd: [Árfolyamnyereségek és -veszteségek](/currencies/gains-and-losses/).

**Hogyan számlázok más pénznemben?** Állítsa be az ügyfélnél a `Currency` mezőt. Lásd: [Pénznemek beállítása](/currencies/setup/).

## Adatok

**Hogyan készítek biztonsági mentést?** A `Backup` gombbal, a cég jobb felső sarkában. Lásd: [Biztonsági mentés és visszaállítás](/admin/backup/).

**Véletlenül töröltem valamit.** Nézze meg az `History` képernyőt. Lásd: [Előzmények és frissítések](/admin/history-and-updates/).

**Hogyan küldöm el a könyvelésemet a könyvelőmnek?** Biztonsági mentésként, vagy vegye fel őt felhasználóként. Lásd: [Cég áthelyezése](/admin/moving-data/).

**Importálhatok adatokat táblázatból?** Igen, a `Batch Create` funkcióval. Lásd: [Listák és tömeges eszközök](/customize/lists-and-bulk-tools/).

**Exportálhatok táblázatba?** Igen: a `Copy to clipboard` gombbal bármelyik listáról vagy beszámolóról.

**Beírhatok egy számítást az összegmezőbe?** Igen. Írja be például, hogy `1200/12` vagy `(40+25)*2`, és a Manager az eredményt használja. Lásd: [Listák és tömeges eszközök](/customize/lists-and-bulk-tools/).

**A keresés semmit sem talál, pedig tudom, hogy a tétel megvan.** A keresés csak a megjelenített oszlopokban keres. Vegye fel az oszlopot az `Edit columns` gombbal. Lásd: [Listák és tömeges eszközök](/customize/lists-and-bulk-tools/).


**A Manager azt írja, hogy újabb verzió szükséges.** A fájlt egy újabb verzió mentette. Frissítse a programot. Lásd: [Előzmények és frissítések](/admin/history-and-updates/).

## Még mindig elakadt?

Keressen ezekben az útmutatókban az oldal tetején lévő mezővel, vagy kérdezzen a [fórumon](https://forum.manager.io).
