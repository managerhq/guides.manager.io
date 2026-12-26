---
title: "Beszerzési számlák"
description: "Rögzítse a beszállítóktól kapott számlákat, hogy a költség a megfelelő dátummal jelenjen meg, és tudja, mennyivel tartozik."
sourceHash: "508da6b0f6c5"
---
A beszerzési számla egy beszállítótól kapott számla, amelyet később fog kifizetni. Nem Ön állítja ki, hanem a beszállító. Azért rögzíti a Managerben, hogy a könyveiben megjelenjen a költség és a tartozás.

::: note Azonnal fizetett? Nincs szükség beszerzési számlára
Ha a vásárláskor fizet, nincs rögzítendő tartozás. Vigyen be helyette kifizetést, és a sorában válassza ki a költségszámlát vagy a cikket: lásd [A könyvelési számla kiválasztása](/banking/receipts-and-payments/#choosing-the-account). Kivétel a forrásadóval járó beszerzés, amelynek akkor is számlának kell lennie, ha azonnal kifizetik.
:::

Kapcsolja be a `Suppliers` és a `Purchase Invoices` lapot a `Customize` segítségével.

## Beszerzési számla rögzítése

Nyissa meg a `Purchase Invoices` lapot, és kattintson a `New Purchase Invoice` gombra.

| Mező | Mit kell megadni |
|---|---|
| `Issue date` | A beszállító számláján szereplő dátum |
| `Due date` | `Immediate`, `Net` és a napok száma, vagy `By` és egy dátum |
| `Reference` | A beszállító számlájának sorszáma |
| `Supplier` | Akitől a számla érkezett |
| `Purchase Quote`, `Purchase Order` | Nem kötelező hivatkozások |
| `Description` | Nem kötelező |

A sorok:

| Oszlop | Mit kell megadni |
|---|---|
| `Item` | Készletcikk vagy nem készletcikk, ha használ ilyeneket. A nem készletcikkek beszerzéseknél is használhatók: ha valamit rendszeresen vásárol, a `Settings` → `Non-inventory Items` alatt adjon meg hozzá beszerzési számlát és árat, és a cikk kiválasztása kitölti a sort |
| `Account` | Hogy mi volt a beszerzés: egy költségszámla vagy egy eszközszámla, például `Fixed assets, at cost` |
| `Description` | Nem kötelező részletek |
| `Qty`, `Unit price` | A mennyiség és az egységár |
| `Discount` | Ha a kedvezmény oszlop be van kapcsolva |
| `Tax Code` | A sorra eső adó, ha visszaigényelheti |
| `Project`, `Division` | Ha használja őket |

A sorok alatti beállítások:

| Beállítás | Mire való |
|---|---|
| `Amounts are tax inclusive` | A beírt árak tartalmazzák az adót |
| `Freight-in` | A szállítási és hasonló költségeket hozzáadja a számlán szereplő készletcikkek bekerülési értékéhez. Lásd: [Készletértékelés](/inventory/costing/). Ha a szállítást nem az áru beszállítója számlázza ki, lásd: [Más által számlázott fuvar](/inventory/costing/#freight-billed-by-someone-else) |
| `Withholding tax` | Ha a beszállítónak fizetve adót kell levonnia |
| `Also acts as goods receipt` | Készletcikkeknél: az áru ezzel a számlával együtt érkezett meg. Lásd: [A Manager által követett mennyiségek](/inventory/quantities/) |
| `Closed invoice` | Elrejti a számlát azokból a listákból, ahol számlát lehet választani |

Kattintson a `Create` gombra.

::: warning Vagy a beszállító sorszámai, vagy a sajátjai, de ne mindkettő
A `Reference` mezőbe beírhatja a beszállító számlájának sorszámát, vagy bejelölheti az `Automatic reference` négyzetet, és a Managerre bízhatja a számlák sorszámozását. Az automatikus sorszámozás a már használt legnagyobb számot veszi, és hozzáad egyet, így egyetlen beszállítói számlaszám, például a 884213 után a következő automatikus szám 884214 lesz. Válassza az egyik módszert, és tartson ki mellette.
:::

Ha a számla hasonlít egy korábban rögzítettre, nyissa meg a korábbi számlát, és kattintson a `Clone` gombra. Ha beszerzési megrendelést adott le, nyissa meg azt, és használja a `Copy to` → `New Purchase Invoice` parancsot. Lásd: [Beszerzési árajánlatok, megrendelések és áruátvételek](/purchases/purchase-orders/).

::: tip Csatolja az eredetit
Mentés után a megtekintő képernyőn csatolja a beszállító számlájának szkennelt képét vagy fényképét. Így mindig megtalálja, és a könyvelője is megnézheti anélkül, hogy kérnie kellene.
:::

## Hogyan hat a számláira

Egy 500 értékű javításról szóló számla 10% adóval:

| Könyvelési számla | Tartozás | Követel |
|---|--:|--:|
| Javítás és karbantartás | 500.00 | |
| Fizetendő adó | 50.00 | |
| Fizetendő számlák (a beszállító) | | 550.00 |

A megfizetett adó csökkenti azt az összeget, amellyel az adóhatóságnak tartozik, ezért kerül a `Tax payable` számla tartozik oldalára.

Ha a sorban készletcikk szerepel, az összeg nem költségszámlára, hanem az `Inventory on hand` számlára kerül. Akkor válik költséggé, amikor az árut eladja.

## Melyik számlát válassza

| Miről szól a számla | Könyvelési számla |
|---|---|
| Folyó költség: bérleti díj, áram, telefon, javítás | A költségszámla |
| Továbbértékesítésre vett áru, amelyet készletként tart nyilván | Válassza ki a készletcikket a sorban |
| Berendezések, járművek, bútorok | `Fixed assets, at cost`, majd az eszköz. Előbb hozza létre az eszközt a `Fixed Assets` lapon |
| Valami, amit továbbszámláz egy ügyfélnek | `Billable expenses`, majd az ügyfél. Lásd: [Számlázható idő és költségek](/sales/billable-time/) |
| Későbbi hónapokra is vonatkozó költség, például éves biztosítás | Egy „Előre fizetett költségek” nevű eszközszámla, amelyet hónapról hónapra [naplóbejegyzéssel](/accountants/journal-entries/) old fel |

## Állapotok

Ugyanazok, mint az értékesítési számláknál, csak az Ön oldaláról nézve:

| Állapot | Jelentése |
|---|---|
| `Coming due` | Kifizetetlen, még nem járt le |
| `Overdue` | Kifizetetlen, a fizetési határidő elmúlt |
| `Paid in full` | Nincs több fizetnivaló |
| `Overpaid` | Többet fizetett, mint a számla végösszege |

A fizetésről a [Beszállítók kifizetése](/purchases/paying-suppliers/) című útmutató szól.

### Ha egy számla állapota „Túlfizetett”

Ha egy számlán az `Overpaid` állapot látszik, akkor több összeget számoltak el vele szemben, mint amennyi a végösszege. Kattintson a számla `Balance due` összegére, hogy lássa az összes hozzá rendelt tranzakciót. Az ok általában a következők egyike:

| Ok | Megoldás |
|---|---|
| A kifizetést rossz összeggel rögzítették | Szerkessze a kifizetést |
| A kifizetést rossz számlához rendelték | Szerkessze a kifizetést, és válassza ki a helyes számlát |
| Valóban túl sokat fizetett | Szerkessze a kifizetést, és bontsa két sorra: az egyik a számla végösszege a kiválasztott számlával, a másik a többlet, ahol az `Invoice` mező az `Automatic` értéken marad. A többlet a beszállító többi kifizetetlen számlájára kerül, a legkorábbi esedékességűvel kezdve, vagy jóváírásként vár a következő számlára |
| A számla kifizetése után terhelési értesítő érkezett | Vagy kérjen visszatérítést, és rögzítse a pénzbevételt a számlához rendelve, vagy szerkessze a terhelési értesítőt, és ürítse ki a `Purchase Invoice` mezőjét, hogy a jóváírás a következő számlára várjon |

Közölje a beszállítóval, melyiket kéri: visszatérítést, vagy azt, hogy a jóváírás a számláján maradjon.

## Ha a végösszege egy centtel eltér a beszállítóétól

A Manager a kedvezményt és az adót soronként számolja ki, és minden sort külön kerekít. Egyes beszállítók előbb összeadják a sorokat, és csak utána alkalmazzák egyszer a kedvezményt vagy az adót. A két módszer eredménye egy-két centtel eltérhet.

::: example
Két sor, 11.55 és 24.59, 3% kedvezménnyel.

- Soronként: 11.20 + 23.85 = **35.05**
- A végösszegre: 36.14 × 0.97 = 35.0558, kerekítve **35.06**
:::

A számlájának egyeznie kell a beszállítóéval, különben a beszállító egyenlegközlője és az Ön `Accounts payable` egyenlege soha nem fog megegyezni. Ilyen esetben ne használjon százalékos kedvezményt. A következők egyikét tegye:

- írja be a kedvezménnyel csökkentett árakat a `Unit price` mezőbe, és a hiányzó centet adja hozzá az egyikhez, vagy
- állítsa a `Discount` oszlopot az `Exact amount` értékre, és olyan kedvezményeket adjon meg, amelyek összege kiadja a beszállító számát.

Nem számít, melyik sor kapja a centet.

Ha az eltérés az adóból ered, jelölje be az `Amounts are tax inclusive` négyzetet, és a beszállító számlájáról az adót tartalmazó árakat írja be.

## Ismétlődő számlák

A bérleti díjak, előfizetések és lízingdíjak ismétlődő beszerzési számlaként is beállíthatók a `Settings` → `Recurring Transactions` alatt. Lásd: [Ismétlődő tranzakciók](/customize/recurring-transactions/).

## Sok számla gyors rögzítése

A `Purchase Invoices` lap `Batch Create` funkciójával táblázatkezelőből illeszthet be sorokat. Lásd: [Listák és tömeges eszközök](/customize/lists-and-bulk-tools/).
