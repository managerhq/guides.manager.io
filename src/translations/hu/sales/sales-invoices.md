---
title: "Értékesítési számlák"
description: "Hozzon létre számlát, ismerje meg az űrlap minden beállítását, és olvassa le a számlák állapotát."
sourceHash: "dc61139d94e2"
---
Az értékesítési számla közli az ügyféllel, mennyivel tartozik Önnek, és meddig kell fizetnie. A könyvelésben a kiállítás dátumával két dolgot tesz: rögzíti az árbevételt, és rögzíti, hogy az ügyfél tartozik Önnek.

::: note Azonnal fizettek? Nincs szükség számlára
A számla olyan ügyfélnek szól, aki később fizet. Ha az ügyfél az értékesítéskor fizet, rögzítsen helyette pénzbevételt, és a sorában válassza ki az értékesítés könyvelési számláját vagy a cikket: lásd [Készpénzes értékesítés](/banking/receipts-and-payments/#a-cash-sale). Kivétel a forrásadóval járó értékesítés, amelynek akkor is számlának kell lennie, ha azonnal kifizetik.
:::

Kapcsolja be az `Customers` és az `Sales Invoices` lapot a `Customize` gombbal.

## Számla létrehozása

Nyissa meg az `Sales Invoices` lapot, és kattintson az `New Sales Invoice` gombra.

### Az űrlap felső része

| Mező | Mit kell megadni |
|---|---|
| `Issue date` | A számla kelte. Az árbevétel ettől a dátumtól számít |
| `Due date` | `Immediate`, `Net` és a kiállítás dátumát követő napok száma, vagy `By` és egy rögzített dátum |
| `Reference` | A számla száma. Jelölje be az `Automatic reference` négyzetet, és a Manager a már használt legnagyobb szám utáni következőt adja. A meglévő hivatkozási számokból csak a számjegyeket olvassa ki, ezért automatikus számozásnál kerülje az olyan előtagokat, mint az INV-: lásd [Listák és tömeges eszközök](/customize/lists-and-bulk-tools/#reference-numbers) |
| `Customer` | Akinek számláz. A fizetési feltételei és a számlázási címe kitöltődnek |
| `Sales Quote`, `Sales Order` | Nem kötelező kapcsolat azzal az árajánlattal vagy rendeléssel, amelyből a számla származik. Az ügyfél kiválasztása után jelenik meg |
| `Billing address` | Az ügyfél adataiból. Ezen a számlán módosíthatja |
| `Exchange rate` | Csak külföldi pénznemű ügyfeleknél |
| `Description` | Nem kötelező címsor az egész számlához |

### A sorok

| Oszlop | Mit kell megadni |
|---|---|
| `Item` | Készletcikk, nem készletcikk vagy készletcsomag. A kiválasztása kitölti a leírást, az árat, a könyvelési számlát és az adókódot (a Managerben: „Adó azonosító”) |
| `Account` | A sor bevételi számlája. Ki van töltve, ha cikket választott |
| `Description` | Amit felszámít |
| `Qty` | Mennyiség |
| `Unit price` | Egy darab ára |
| `Discount` | Akkor jelenik meg, ha bekapcsolja a kedvezmény oszlopot. Százalék vagy összeg |
| `Tax Code` | Akkor jelenik meg, ha már vannak adókódjai |
| `Project`, `Division` | Akkor jelennek meg, ha használja őket |

Sor összege = `Qty` × `Unit price` − `Discount`. További sorokhoz kattintson a `Add line` gombra.

A `Discount` oszlopba írt kedvezmény nem kerül külön könyvelési számlára. Kisebbé teszi a sort, így kevesebb árbevétel kerül rögzítésre, pontosan úgy, mintha alacsonyabb árat írt volna be. Ha az adott kedvezményeket külön összegként szeretné látni a könyvelésben, vegyen fel inkább külön sort: válasszon egy könyvelési számlát, például „Adott engedmények”, írja le a kedvezményt, és negatív összegként adja meg az `Unit price` mezőben.

Cikkekre nincs feltétlenül szükség. Egyszerű vállalkozásnál írjon be egy leírást, válassza ki az értékesítés könyvelési számláját, és adjon meg egy árat. A cikkek akkor kímélik meg a gépeléstől, ha ugyanazokat a dolgokat adja el újra meg újra: lásd lentebb a [Nem készletcikkek](#non-inventory-items) részt.

### A beállítások

A sorok alatt jelölőnégyzetek listája található. Mindegyik bekapcsol egy funkciót ezen a számlán.

| Beállítás | Mire szolgál |
|---|---|
| `Column` → `Line number`, `Description`, `Discount` | Megjeleníti ezeket az oszlopokat |
| `Amounts are tax inclusive` | A beírt árak már tartalmazzák az adót. Ha nincs bejelölve, az adó rájuk adódik |
| `Rounding` | Kerekíti a számla végösszegét. A különbözet a `Rounding expense` számlára kerül |
| `Withholding tax` | Olyan ügyfelekhez, akiknek adót kell levonniuk, amikor fizetnek Önnek. Lásd [Forrásadó](/tax/withholding-tax/) |
| `Early payment discount` | Kedvezményt kínál, ha a számlát adott számú napon belül kifizetik |
| `Late payment fees` | Havi százalékot számít fel késedelmes fizetés esetén. Lásd [Késedelmi díjak és korai fizetési kedvezmények](/sales/late-fees-and-discounts/) |
| `Total amount in base currency` | Külföldi pénznemű számlákon a végösszeget az Ön saját pénznemében is kinyomtatja |
| `Custom title` | Lecseréli a „Számla” szót a bizonylat tetején, például „Adószámla” szövegre |
| `Custom theme` | Más elrendezést használ. Lásd [Témák és láblécek](/customize/themes-and-footers/) |
| `Hide` → `Due date`, `Balance due` | Lehagyja ezeket a kinyomtatott számláról |
| `Show item images`, `Show tax amount column` | Hozzáadja ezeket a kinyomtatott számlához |
| `Also acts as delivery note` | Készletcikkeket tartalmazó számlákhoz: az áru ezzel a számlával hagyja el a készletet. Lásd [A Manager által követett mennyiségek](/inventory/quantities/) |
| `Footers` | Szöveg a bizonylat alján, például a banki adatok |
| `Closed invoice` | Meglévő számlákon. Elrejti a számlát azokból a listákból, amelyekből számlát lehet választani |

Kattintson a `Create` gombra. Megjelenik a kész számla.

::: tip Állítsa be egyszer
Ha minden számlán ugyanazokat a beállításokat jelöli be, állítsa be őket alapértékként. Az `Sales Invoices` listán kattintson az `Form Defaults` gombra, töltse ki az űrlapot úgy, ahogyan egy új számlának indulnia kell, és kattintson a `Update` gombra. Az automatikus számozás, a fizetési feltételek és a láblécek a leggyakoribbak. Lásd [Listák és tömeges eszközök](/customize/lists-and-bulk-tools/).
:::

## Indulás meglévő bizonylatból

Ritkán kell egy számlát elölről megírni.

| Kiindulópont | Hogyan |
|---|---|
| Egy korábbi számla ugyanarról | Nyissa meg, és kattintson a `Clone` gombra |
| Árajánlat, rendelés vagy szállítólevél | Nyissa meg, majd `Copy to` → `New Sales Invoice`. Lásd [Árajánlatok és rendelések](/sales/quotes-and-orders/) |
| Beszerzési számla olyan áruról, amelyet továbbértékesít | Nyissa meg, majd `Copy to` → `New Sales Invoice`. A sorok az Ön eladási áraival kerülnek át. Válassza ki az ügyfelet |
| Számlázható idő és költségek | Az `Customers` lap `Uninvoiced` oszlopából. Lásd [Számlázható idő és költségek](/sales/billable-time/) |

::: tip Régi ár frissítése
A klónozott vagy másolt számla annak a bizonylatnak az árait viszi tovább, amelyből készült. Ha azóta módosította egy cikk árát, törölje a sorban a `Item` mező tartalmát, és válassza ki újra ugyanazt a cikket. A Manager kitölti a cikk aktuális árát, a szokásos leírásával, mennyiségével és adókódjával együtt, ezért ezeket utána ellenőrizze. Ez minden olyan űrlapon működik, amelyen cikkek vannak.
:::

## A számla elküldése

A számla megtekintő képernyőjén:

- A `Print` kinyomtatja.
- A `PDF` letölti.
- Az `Email` PDF-mellékletként elküldi, ha az [e-mail](/customize/email/) már be van állítva.

## Hogyan hat a számla a könyvelésre

Egy 1,000 értékű számla 10% adóval:

| Könyvelési számla | Tartozás | Követel |
|---|--:|--:|
| Követelések/kinnlevőségek (az ügyfél) | 1,100.00 | |
| Értékesítés | | 1,000.00 |
| Fizetendő adó | | 100.00 |

Ha a sorok készletcikkeket tartalmaznak, ezeknek az áruknak a bekerülési értéke ugyanazzal a dátummal átkerül a `Inventory on hand` számláról a `Inventory - cost` számlára. Lásd [Készletértékelés](/inventory/costing/).

## Állapotok

Az `Status` oszlop megmutatja, hol tart az egyes számla.

| Állapot | Jelentése |
|---|---|
| `Coming due` | Kifizetetlen, és az esedékesség még nem múlt el |
| `Overdue` | Kifizetetlen, és az esedékesség már elmúlt |
| `Paid in full` | Nincs több fizetnivaló |
| `Overpaid` | A számlára a végösszegénél több érkezett be |

Az `Balance due` azt mutatja, mennyi még a kifizetetlen összeg. Kattintson rá a számlára elszámolt befizetések és jóváírások megtekintéséhez. Az `Days to Due Date` és a `Days overdue` segít sürgősség szerint rendezni.

A befizetés rögzítéséről a [Befizetések fogadása](/sales/getting-paid/) útmutató szól.

## Számla módosítása vagy érvénytelenítése

- **Hiba, mielőtt az ügyfél bármit tett volna a számlával:** a `Edit` gombbal nyissa meg a számlát, és javítsa ki.
- **Az ügyfél már megkapta:** hagyja meg a számlát, és állítson ki [jóváírást](/sales/credit-notes/), hogy az Ön nyilvántartása és az ügyfélé ugyanazokat a bizonylatokat mutassa.
- **Tévedésből jött létre:** `Edit`, majd `Delete`. Az a számla, amelyre befizetést rögzítettek, nem törölhető, amíg a befizetést nem módosítják.

Ha a számla kelte zárolt időszakra esik, lásd [Zárolás dátuma](/accountants/lock-date/).

## Nem készletcikkek

Ha ugyanazokat a szolgáltatásokat számlázza újra meg újra, hozza létre őket egyszer itt: `Settings` → `Non-inventory Items`. Mindegyiknek van neve, alapértelmezett leírása, eladási ára, bevételi számlája és adókódja. Ha a cikket kiválasztja egy sorban, mindegyik kitöltődik.

A nem készletcikknek nincs készletmennyisége és bekerülési értéke. A készleten tartott árukhoz használjon [készletcikkeket](/inventory/basics/).

## Ismétlődő számlák

Ha egy ügyfélnek minden hónapban ugyanazt az összeget számlázza, állítson be ismétlődő értékesítési számlát itt: `Settings` → `Recurring Transactions`, vagy nyisson meg egy meglévő számlát, és használja a `Copy to` → `New Recurring Sales Invoice` lehetőséget. Lásd [Ismétlődő tranzakciók](/customize/recurring-transactions/).

## Hasznos beszámolók

| Beszámoló | Mit mutat |
|---|---|
| `Aged Receivables` | A kifizetetlen számlákat koruk szerint |
| `Sales Invoice Totals by Customer` | Kinek adott el a legtöbbet egy időszakban |
| `Sales Invoice Totals by Item` | Miből adott el a legtöbbet |
| `Sales Invoice Totals by Custom Field` | Az értékesítést egy saját mező szerint csoportosítva, például értékesítő szerint |

A három végösszeg-beszámoló csak az értékesítési számlákat számolja. A számla nélkül, pénzbevételként rögzített eladás nincs bennük, ezért az összegük kisebb lehet, mint az értékesítés könyvelési számláinak összege.

Az `Sales Invoice Totals by Custom Field` beszámoló a számlán, a számlasoron, az ügyfélen, a készletcikken vagy a nem készletcikken lévő egyéni mező szerint tud csoportosítani. Ez a legtöbb kérdést lefedi: értékesítés értékesítőnként (mező a számlán), országonként (mező az ügyfélen), márkánként (mező a cikken). Azok az eladások, amelyeknél a mező üres, kimaradnak a beszámolóból. Lásd [Egyéni mezők](/customize/custom-fields/).
