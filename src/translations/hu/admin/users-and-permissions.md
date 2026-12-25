---
title: "Felhasználók és jogosultságok"
description: "A szerveres és a felhős kiadásban adjon mindenkinek saját bejelentkezést, és döntse el, ki mit láthat és mit tehet."
sourceHash: "51271923cc98"
---
Az asztali kiadásban egyetlen felhasználó van, aki mindent megtehet, és nincs bejelentkezés. A `Users` lap ott csak arról tájékoztat, hogy a többfelhasználós hozzáféréshez a szerveres vagy a felhős kiadás szükséges.

A **szerveres és a felhős kiadásban** mindenkinek saját felhasználóneve és jelszava van, és Ön dönti el, ki mit láthat.

## Két szerep

| Szerep | Mit tehet |
|---|---|
| `Administrator` | Minden céget lát. Cégeket adhat hozzá és távolíthat el. Felhasználókat vehet fel, módosíthat és törölhet |
| `Restricted user` | Csak az Ön által hozzárendelt cégeket látja, és azokon belül is csak azt, amit Ön engedélyez |

Legyen kevés adminisztrátor.

Az „administrator” felhasználónevű felhasználó beépített. Mindig létezik, és mindig adminisztrátor. A többi adminisztrátornak, akiket Ön vesz fel, ugyanilyen jogai vannak.

::: warning Az adminisztrátorok minden céget látnak
Ha egy szerveren vagy felhős fiókban több, egymástól független ügyfél könyveit vezeti, ne tegye adminisztrátorrá az ügyfél munkatársait: látnák a többi ügyfelét is. A cégért felelős személy szerepe legyen `Restricted user`, csak azt az egy céget rendelje hozzá, és ahhoz adjon `Full access` jogot.
:::

## Felhasználó felvétele

1. Kattintson a felső sávon a `Users` gombra.
2. Kattintson a `New User` gombra.

| Mező | Mit írjon be |
|---|---|
| `Name` | A személy neve |
| `Email address` | Az e-mailes jelszó-visszaállításhoz szükséges |
| `Username` | Amit a felhasználó a bejelentkezéskor beír. A program kisbetűkkel tárolja |
| `Password` | A felhasználó első jelszava. Később megváltoztathatja |
| `Role` | `Administrator` vagy `Restricted user` |
| `Businesses` | Korlátozott felhasználónál: mely cégeket nyithatja meg |
| `Enforce multi-factor authentication` | Bejelentkezéskor egy hitelesítő alkalmazás kódját is kéri |

3. Kattintson a `Create` gombra.

Az a korlátozott felhasználó, akihez céget rendelt, meg tudja nyitni a céget, de semmit sem lát benne, amíg Ön be nem állítja a jogosultságait.

Egy felhasználó nem feltétlenül egy személy. Egy csapat, amely megosztja a feladatokat, közös bejelentkezést is használhat, de a `History` ilyenkor nem tudja megmondani, melyikük hajtott végre egy változtatást.

## Jogosultságok beállítása

A `Users` képernyőn kattintson a felhasználó neve alatt egy cégre. Vagy a cégen belül lépjen a `Settings` → `User Permissions` pontra.

Válassza ki a `Access type` értékét:

| Hozzáférés típusa | Mit ad |
|---|---|
| `Full access` | Mindent az adott cégben, beleértve a következőket is: `Backup`, `History`, `Rename` és `Customize` |
| `Custom access` | Csak azt, amit Ön bejelöl |

A `Custom access` választásakor egyes **lapokat**, egyes **beszámolókat** és egyes **beállításokat** jelölhet be. Minden lapnál szintet választ:

| Szint | Mit tehet a felhasználó |
|---|---|
| `View` | Megtekintés |
| `View, Create` | Megtekintés és létrehozás |
| `View, Create, Update` | Megtekintés, létrehozás és módosítás |
| `View, Create, Update, Delete` | Minden az adott lapon |

Ha hozzáférést ad a `Bank and Cash Accounts` laphoz, a felhasználót egyes számlákra is korlátozhatja.

### Ki állíthat be jogosultságokat

Az adminisztrátorok, valamint minden olyan korlátozott felhasználó, akinek `Full access` joga van a céghez. Az ilyen felhasználó teljes körűen kezeli a céget, a többi felhasználó jogosultságait is beleértve, a `Settings` → `User Permissions` alatt: kattintson a `New User Permissions` gombra, és írja be pontosan a személy felhasználónevét a `Username` mezőbe. Felhasználókat létrehozni és hozzájuk cégeket rendelni viszont nem tud. Erre csak adminisztrátor képes.

A jogosultságokat a cég tárolja, a felhasználónévhez kötve. Már azelőtt előkészítheti őket, hogy a felhasználó megkapná a céget. Akkor lépnek érvénybe, amikor egy adminisztrátor hozzárendeli.

A `Custom access` típusú felhasználó nem tudja megnyitni a `User Permissions` pontot. Ha egy teljes hozzáférésű felhasználó a saját hozzáférését `Custom access` típusra változtatja, nem tudja visszaállítani. Ezt egy adminisztrátornak kell megtennie.

### Példák

| Személy | Jogosultságok |
|---|---|
| Értékesítési asszisztens, aki számlákat állít ki | `Customers`: Nézet, Létrehozás, Frissítés. `Sales Invoices` és `Sales Quotes`: Nézet, Létrehozás, Frissítés. Semmi más |
| Raktári dolgozó | `Inventory Items`: Nézet. `Delivery Notes`, `Goods Receipts`, `Inventory Transfers`: Nézet, Létrehozás |
| Termelésvezető | `Inventory Items`: Nézet. `Production Orders`: Nézet, Létrehozás |
| Kintlévőség-kezelő, aki a befizetéseket szorgalmazza | `Customers` és `Sales Invoices`: Nézet. `Receipts`: Nézet, Létrehozás. `Credit Notes` és `Late Payment Fees`: Nézet, Létrehozás, Frissítés. A „Lejárt követelések” beszámoló. `Summary` nem |
| Aki a személyzeti nyilvántartást vezeti | Csak `Employees` |
| Könyvelő asszisztens | A legtöbb lap, Nézet, Létrehozás, Frissítés, Törlés szinten. Beszámolók. `Settings` → `Lock Date` nem |
| Az Ön könyvelője | `Full access` |
| Tulajdonos, aki csak nézelődni szeretne | `Summary` és beszámolók: Nézet |

A `View, Create` szint `Update` nélkül olyan rekordokhoz illik, amelyeket rögzítés után nem szabad megváltoztatni, ilyenek például a pénzbevételek: a személy felvehet egyet, de a javítására valaki mást kell megkérnie. Az érzékeny lapokat, mint a `Capital Accounts` és a `Payslips`, meghagyhatja a tulajdonosoknak.

Akinek nincs hozzáférése egy laphoz, az nem is látja a lapot. Aki nem fér hozzá a `Summary` laphoz és a beszámolókhoz, az nem láthatja az Ön nyereségét.

## Annak ellenőrzése, mit lát egy felhasználó

A `Users` képernyőn a `Impersonate` gomb az adott felhasználóként lépteti be Önt, így pontosan azt látja, amit ő. A saját fiókjához kijelentkezéssel térhet vissza.

## Bejelentkezés

A felhasználók megnyitják az Ön szerverének vagy felhős fiókjának címét, beírják a felhasználónevüket, a `Next` gombra kattintanak, majd beírják a jelszavukat, és a `Login` gombra kattintanak.

### Többtényezős hitelesítés

Ha a `Enforce multi-factor authentication` négyzet be van jelölve, a felhasználó a következő bejelentkezéskor egy QR-kódot kap. Ezt a telefonján lévő hitelesítő alkalmazással olvassa be. Ettől kezdve a bejelentkezéshez az alkalmazás hatjegyű kódja is szükséges.

Legalább az adminisztrátoroknál kapcsolja be.

### Jelszavak

- A felhasználók a saját jelszavukat a felső sávon a nevükre kattintva változtathatják meg.
- Az adminisztrátor a `Users` képernyőn bárkinek új jelszót állíthat be.
- A szerveres kiadásban a bejelentkezési képernyőn megjelenik a `Forgot password?` hivatkozás, ha a szervert beállították e-mail küldésére. Lásd: [Szerveres kiadás](/admin/server-edition/).

## Amikor valaki távozik

Törölje a felhasználóját a `Users` képernyőn, vagy változtassa meg a jelszavát. Amit rögzített, az megmarad, és a `History` továbbra is az ő nevét mutatja mellette.

## Ki mit csinált

A `History`, minden cég jobb felső sarkában, minden létrehozást, módosítást és törlést rögzít a felhasználó nevével és az időponttal együtt. Lásd: [Előzmények, frissítések és karbantartás](/admin/history-and-updates/).

## Saját logó a bejelentkezési képernyőn

A `Users` képernyőn a `New User` melletti kép gombbal tölthet fel logót, amely a bejelentkezési oldalon jelenik meg. A fájlnak 1 MB-nál kisebb PNG-nek kell lennie.

Az egész telepítéshez egyetlen bejelentkezési logó tartozik. Minden cég minden felhasználója ezt látja, így az a könyvelőiroda, amely az ügyfelei cégeit üzemelteti, a saját logóját jelenítheti meg ott. Ennek semmi köze a cég bizonylataira nyomtatott logóhoz, amelyet a `Settings` → `Business Details` alatt lehet beállítani.

## Ügyfelek, akik a saját számláikat nézik meg

Ez egy másik funkció: az ügyfélportál. Lásd: [Ügyfelek](/sales/customers/).
