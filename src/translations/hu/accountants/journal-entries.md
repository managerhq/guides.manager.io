---
title: "Naplóbejegyzések"
description: "Mikor használjon naplóbejegyzést, mikor ne, hogyan töltse ki az űrlapot, valamint gyakori helyesbítések kidolgozott példákkal."
sourceHash: "f523927e0799"
---
A naplóbejegyzés az egyetlen hely a Managerben, ahol Ön maga írja be a tartozik és a követel összegeket. Olyan helyesbítésekre való, amelyeket semmilyen más bizonylat nem fed le.

## Mikor használja, és mikor ne

Ha van erre a célra készült lap, mindig azt használja. Az sorszámozást, állapotokat, egyenlegközlőket és beszámolókat ad, amit a naplóbejegyzés nem.

| Ne használjon naplóbejegyzést erre | Használja helyette |
|---|---|
| Beérkezett vagy kifizetett pénz | `Receipts`, `Payments` |
| Pénz mozgatása a saját számlái között | `Inter Account Transfers` |
| Halasztott fizetésű értékesítések és beszerzések | `Sales Invoices`, `Purchase Invoices` |
| Bérek | `Payslips` |
| Értékcsökkenés | `Depreciation Entries` |
| Készletveszteségek | `Inventory Write-offs` |
| Nyitóegyenlegek | `Settings` → `Starting Balances` |

Naplóbejegyzést a következőkre használjon:

- Időbeli elhatárolások az időszak végén
- Rossz számlára került összeg helyesbítése, ha az eredeti bizonylatot nem tudja szerkeszteni
- A nyereség felosztása a tagok tőkeszámláira
- Osztalék jóváhagyása
- Kölcsönhöz hozzáírt kamat rögzítése
- Behajthatatlan követelés leírása
- Átsorolás mérlegszámlák között

## Az űrlap kitöltése

Nyissa meg a `Journal Entries` lapot, és kattintson az `New Journal Entry` gombra.

| Mező | Mit kell megadni |
|---|---|
| `Date` | Az a nap, amelyre a helyesbítés vonatkozik |
| `Reference` | Egy szám. Jelölje be az `Automatic reference` négyzetet, ha azt szeretné, hogy a Manager számozza a bejegyzéseket |
| `Narration` | Miért készül a bejegyzés. Annak írja, aki két év múlva olvassa |
| `Currency` | Csak akkor, ha a bejegyzés külföldi pénznemben készül |

Minden sorban a következők szerepelnek:

| Oszlop | Mit kell megadni |
|---|---|
| `Account` | A számla. Az ellenőrzőszámlák megkérdezik az ügyfelet, a beszállítót, az alkalmazottat, az eszközt és így tovább |
| `Description` | Nem kötelező részletezés a sorhoz |
| `Debit` vagy `Credit` | Az összeg, csak az egyik oldalon |
| `Tax Code` | Csak akkor, ha a sornak meg kell jelennie az adóbeszámolókban. Lásd: [Adókódos sorok](#lines-with-a-tax-code) |
| `Project`, `Division` | Ha használja őket, és a számla megengedi |

További sorokhoz kattintson a `Add line` gombra. Egy bejegyzéshez legalább két sor kell.

**A tartozik összegeknek meg kell egyezniük a követel összegekkel.** A Manager munka közben `Out of balance` felirattal mutatja az eltérést. A listában az `Status` oszlopban `Balanced` vagy `Unbalanced` látható. A nem egyező bejegyzés eltérését a program a `Suspense` számlára könyveli, hogy a könyvek egésze továbbra is egyezzen.

Beállítások a sorok alatt:

- `Column` → `Item`, `Description`, `Qty`: további oszlopok olyan bejegyzésekhez, amelyek készletcikkeket mozgatnak, például [a megtalált készlet bevételezéséhez](/inventory/locations-and-write-offs/#stock-you-find-writing-on).
- `For tax purposes, this is`: azt adja meg, hogy az adókódos sorok az adóbeszámolókban értékesítésnek vagy beszerzésnek számítanak-e.
- `Cash transaction for cash flow statement purposes`: jelölje be, ha a bejegyzés pénzmozgást képvisel.

### Adókódos sorok

Naplóbejegyzésben az adókóddal (a képernyőn: „Adó azonosító”) ellátott összeg mindig az adót **tartalmazó** összeg. A Manager megbontja: a nettó rész a sorban megadott számlára, az adórész pedig az adószámlára kerül, ugyanarra az oldalra. Az adókód nélküli sorok teljes összegükkel könyvelődnek.

Ha bármelyik sorban van adókód, megjelenik a `For tax purposes, this is` beállítás. Válassza az `sale or sale adjustment` vagy a `purchase or purchase adjustment` lehetőséget, hogy az adó az adóbeszámolók megfelelő oldalára kerüljön.

::: example Adózott költség átvezetése befektetett eszközre
Egy új teherautóra szerelt rakodókeret 100.00-ba került 10% adóval együtt, és járműköltségként rögzítették, az adót pedig levonásba helyezték. A könyvelője úgy dönt, hogy a teljes 100.00, adóval együtt, a teherautó bekerülési értékébe tartozik, és az adó nem vonható le.

| Könyvelési számla | Adó azonosító | Tartozás | Követel |
|---|---|--:|--:|
| Befektetett eszközök, beszerzési ár → a teherautó | | 100.00 | |
| Jármű költségei | 10% | | 100.00 |

`For tax purposes, this is` → `purchase or purchase adjustment`. A teherautó bekerülési értéke 100.00-val nő. A költség 90.91-gyel csökken, vagyis annyival, amennyit eredetileg rákönyveltek, a levonásba helyezett 9.09 adó pedig visszafordul.
:::

## Kidolgozott példák

Az összegek csak példák. A Manager beépített számláin kívüli számlanevek olyan számlák, amelyeket Ön hozna létre.

### Költség elhatárolása

A decemberben felhasznált 400 összegű villamos energiát januárban számlázzák ki.

| Könyvelési számla | Tartozás | Követel |
|---|--:|--:|
| Villamos közmű | 400.00 | |
| Elhatárolt költségek | | 400.00 |

A kelte december 31. Amikor januárban megérkezik a számla, a beszerzési számlát a `Electricity` helyett az „Elhatárolt költségek” számlára rögzítse.

### Előre fizetett költség rögzítése

Október 1-jén 1,200 összeget fizetett egyéves biztosításért, és a kifizetést az „Előre fizetett költségek” számlára rögzítette. December 31-én ebből három hónap már eltelt.

| Könyvelési számla | Tartozás | Követel |
|---|--:|--:|
| Biztosítás | 300.00 | |
| Előre fizetett költségek | | 300.00 |

### Behajthatatlan követelés leírása

Egy ügyfél soha nem fogja kifizetni a 950 összegű, 1042. számú számlát.

| Könyvelési számla | Tartozás | Követel |
|---|--:|--:|
| Behajthatatlan követelések | 950.00 | |
| Követelések/kinnlevőségek → az ügyfél → 1042. számú számla | | 950.00 |

A számla ezután kifizetettként jelenik meg. A bevétel ott marad, ahol eredetileg rögzítették, így az értékesítési adatok továbbra is mutatják az eladást, a „Behajthatatlan követelések” számlán lévő költség pedig ellensúlyozza.

A leírás arra a pénzre való, amelyet nem tud behajtani. A visszaküldött áru, az árengedmény és a garanciális visszatérítés [jóváírás](/sales/credit-notes/), nem behajthatatlan követelés.

**Ha a számla adót is tartalmazott**, a bejegyzés az Önre érvényes adószabályoktól függ. Kérdezze meg a könyvelőjét, melyik eset érvényes. Vegyünk egy 350.00 összegű számlát 10% adóval, összesen 385.00.

*Az adót akkor is meg kell fizetni, ha Önnek soha nem fizettek.* Írja le a teljes 385.00 összeget adókód nélkül. A 35.00 adó a veszteség részévé válik.

| Könyvelési számla | Tartozás | Követel |
|---|--:|--:|
| Behajthatatlan követelések | 385.00 | |
| Követelések/kinnlevőségek → az ügyfél → a számla | | 385.00 |

*Az adó visszaigényelhető.* Adja meg ugyanezeket az összegeket, a „Behajthatatlan követelések” sorba írja be a számla adókódját, és a `For tax purposes, this is` beállításnál válassza az `sale or sale adjustment` lehetőséget. A Manager 350.00-t könyvel a „Behajthatatlan követelések” számlára, és 35.00-val csökkenti a `Tax payable` számlát.

| Könyvelési számla | Adó azonosító | Tartozás | Követel |
|---|---|--:|--:|
| Behajthatatlan követelések | 10% | 385.00 | |
| Követelések/kinnlevőségek → az ügyfél → a számla | | | 385.00 |

**Ha az ügyfél végül mégis fizet**, ne törölje a leírást. Azon a napon, amikor erről tudomást szerez, készítse el az ellentétes bejegyzést: tartozik `Accounts receivable` az ügyfélre és a számlára, követel „Behajthatatlan követelések”, ugyanazzal az adókóddal, ha korábban használt ilyet. A számla ismét kifizetetlen, és a pénzbevételt a szokásos módon rögzítheti rá.

### Az ügyfél tartozásának beszámítása abba, amivel Ön tartozik neki

Egy cég egyszerre az Ön ügyfele és beszállítója. Ők 1,000 összeggel tartoznak Önnek egy értékesítési számla alapján, Ön pedig 200 összeggel tartozik nekik egy beszerzési számla alapján. Megállapodnak, hogy az egyiket beszámítják a másikba.

| Könyvelési számla | Tartozás | Követel |
|---|--:|--:|
| Fizetendő számlák → a beszállító → a beszerzési számla | 200.00 | |
| Követelések/kinnlevőségek → az ügyfél → az értékesítési számla | | 200.00 |

Az összeg a két egyenleg közül a kisebbik. A beszerzési számla kifizetettként jelenik meg, az értékesítési számlából pedig 800 marad beszedendő.

Ha több számla is érintett, mindkét sorban hagyja a `Invoice` mezőt `Automatic` értéken. A Manager az összeget először a legkorábbi fizetési határidejű számlákra számolja el.

A naplóbejegyzés belső feljegyzés, amelyből semmit sem kell elküldeni a másik félnek, ezért a beszámításról írásban állapodjon meg vele. Ha inkább bizonylatokat cserélnének, állítson ki neki mint ügyfélnek [jóváírást](/sales/credit-notes/), és rögzítsen rá mint beszállítóra [terhelési értesítőt](/purchases/debit-notes/), mindkettőt a beszámított összegről.

### Kamat hozzáírása kölcsönhöz

A bank 85 összegű kamatot írt hozzá a hitele egyenlegéhez.

| Könyvelési számla | Tartozás | Követel |
|---|--:|--:|
| Kamatráfordítás | 85.00 | |
| Bankhitel | | 85.00 |

### A nyereség felosztása a tagok között

Az év 60,000 összegű nyereségét két tag egyenlő arányban osztja fel.

| Könyvelési számla | Tartozás | Követel |
|---|--:|--:|
| Felhalmozott eredmény | 60,000.00 | |
| Tőkeszámlák → „A” tag → Nyereség részesedése | | 30,000.00 |
| Tőkeszámlák → „B” tag → Nyereség részesedése | | 30,000.00 |

Lásd: [Tőkeszámlák](/assets/capital-accounts/).

### Osztalék jóváhagyása

| Könyvelési számla | Tartozás | Követel |
|---|--:|--:|
| Felhalmozott eredmény | 10,000.00 | |
| Fizetendő osztalék | | 10,000.00 |

A későbbi kifizetése a „Fizetendő osztalék” számlával szemben rögzített kifizetés.

## Ismétlődő naplóbejegyzések

Olyan bejegyzéshez, amelyet minden hónapban elkészít, például egy előre fizetett költség feloldásához, állítson be ismétlődő naplóbejegyzést a `Settings` → `Recurring Transactions` menüpontban. Lásd: [Ismétlődő tranzakciók](/customize/recurring-transactions/).

## Bejegyzés visszafordítása

A Managerben nincs „visszafordítás” gomb. Ha egy elhatárolást a következő időszakban vissza szeretne fordítani, nyissa meg a bejegyzést a `View` gombbal, kattintson a `Clone` gombra, módosítsa a dátumot, és cserélje fel a tartozik és a követel összegeket.
