---
title: "Tájékozódás a programban"
description: "A képernyő részei és azok a gombok, amelyek minden lapon ugyanúgy működnek."
sourceHash: "026399421cb0"
---
A Manager minden képernyőn ugyanúgy néz ki. Ha egy lap működését megismerte, mindegyiket ismeri.

## A Cégek képernyő

Ez az első képernyő. A cégeit sorolja fel. Egy cég megnyitásához kattintson a nevére.

Felül, egy sorban:

| Elem | Mire való |
|---|---|
| `Businesses` | Vissza a cégek listájához |
| `Users` | Akik bejelentkezhetnek (szerver- és felhőkiadás) |
| `Extensions` | Bővítmények, köztük az egyes országok adóbeállításai |
| `Support` | Itt kaphat segítséget |

A felső sávban van egy nyelvválasztó és egy sötét mód kapcsoló is. A szerver- és a felhőkiadásban itt látszik az Ön neve és a `Logout` gomb.

## Egy cégen belül

| A képernyő része | Mi található ott |
|---|---|
| Bal felső sarok | A cég neve és az `Rename` gomb |
| Jobb felső sarok | `Backup`, `History`, `Emails`, valamint `Attachments`, ha már vannak mellékletei |
| Bal oldal | A lapok. A lap melletti szám azt mutatja, hány tétel van rajta |
| A lapok alatt | `Customize`: ezzel kapcsolhatja be és ki a lapokat |
| Jobb oldal | Az a lap, amelyen éppen dolgozik |
| Minden képernyő alja | A Manager éppen futó verziója, szürkével |

Annak a lapnak a tartalma fölötti sorban, amelyen éppen dolgozik, két kis ikon áll:

| Ikon | Mit csinál |
|---|---|
| Három vonal | Ikonokká zsugorítja a bal oldali lapokat, hogy kis képernyőn több hely maradjon. A lap nevét akkor látja, ha az egérmutatót az ikon fölé viszi. A nevek visszahozásához kattintson újra a vonalakra |
| Álarc | Elhomályosítja a számokat az `Summary` lapon és a listákban, arra az esetre, ha valaki rálát a képernyőjére: egy ügyfél a pultnál, egy látogató az íróasztalánál. Egy sáv jelzi: `Obscure mode is on. Financial figures are concealed.` Ha az egérmutatót egy szám fölé viszi, csak azt az egyet olvashatja el. Az űrlapok, a nézetek és a beszámolók nem homályosulnak el |

Mindkét beállítást a böngészője jegyzi meg, nem a cégben tárolódik.

## A lap egy lista

Kattintson egy lapra, például az `Customers` lapra, és egy listát kap. Minden lista ugyanúgy működik.

| Vezérlőelem | Hol | Mit csinál |
|---|---|---|
| `New Customer`, `New Receipt`, … | Jobbra fent, kék | Üres űrlapot nyit egy új tétel felvételéhez |
| `Search` | Jobbra fent | Elrejti azokat a sorokat, amelyekben nem szerepel a beírt szöveg |
| `Edit` | Minden sor elején | Megnyitja az űrlapot a tétel módosításához |
| `View` | Minden sor elején | A kész bizonylatot mutatja, nyomtatásra vagy e-mailben küldésre készen |
| Oszlopfejlécek | A lista tetején | Kattintson rájuk a rendezéshez |
| Kék színű számok | A listában | Kattintson rájuk, hogy lássa, miből állnak össze |
| `Edit columns` | Jobbra lent | Kiválaszthatja, mely oszlopok és milyen sorrendben jelenjenek meg a listában |
| `Form Defaults` | Jobbra lent | Megadhatja azokat az értékeket, amelyekkel az új tételek indulnak |
| `Batch Operations` | Jobbra lent | Sok tétel létrehozása, módosítása vagy törlése egyszerre |
| `Copy to clipboard` | Jobbra lent | Kimásolja a listát, hogy beilleszthesse egy táblázatkezelőbe |

Az utolsó négyről a [Listák és tömeges eszközök](/customize/lists-and-bulk-tools/) című útmutató szól.

## Az űrlap létrehoz vagy módosít egy tételt

Az űrlapokon a mezők fentről lefelé következnek, a gombok pedig alul vannak.

| Gomb | Mit csinál |
|---|---|
| `Create` | Elmenti az új tételt |
| `Create & add another` | Elmenti, és üres űrlapot nyit a következőhöz |
| `Update` | Elmenti egy meglévő tétel módosításait |
| `Delete` | Törli a tételt. A Manager előbb megkérdezi: `Are you sure?` |

Amit az űrlapokról tudni érdemes:

- **A jelölőnégyzetek további mezőket jelenítenek meg.** Sok választható funkció egy jelölőnégyzet. Jelölje be, és megjelennek a funkcióhoz tartozó mezők. Ha nem talál egy mezőt, amelyről egy útmutató ír, keressen egy ilyen nevű jelölőnégyzetet.
- **A mezők csak akkor jelennek meg, amikor használhatók.** Az `Tax Code` csak azután látszik, hogy létrehozott egy adókódot. A `Currency` csak azután látszik, hogy felvett egy külföldi pénznemet. A `Division` csak azután látszik, hogy létrehozott egy részleget.
- **Sorok.** Az olyan bizonylatokon, mint a számla, sorok vannak. Újabb sorhoz kattintson a `Add line` gombra.
- **Nem törölhet olyasmit, ami használatban van.** Ha olyan ügyfelet próbál törölni, akinek vannak számlái, a Manager ezt megtagadja, és felsorolja a számlákat.

## A nézet a kész bizonylatot mutatja

Kattintson egy sorban a `View` gombra, hogy a bizonylatot úgy lássa, ahogyan az ügyfele látná. A felül sorakozó gombok:

| Gomb | Mit csinál |
|---|---|
| `Edit` | Vissza az űrlaphoz |
| `Clone` | Új, ugyanilyen fajtájú bizonylatot kezd ugyanazzal a tartalommal |
| `Copy to` | Ebből a bizonylatból másik fajtájú bizonylatot kezd. Egy értékesítési árajánlatból például értékesítési rendelés, majd értékesítési számla lesz |
| `Print` | Kinyomtatja |
| `PDF` | Letölti PDF-fájlként |
| `Email` | Elküldi e-mailben, PDF-ként. Azután látszik, hogy beállította az [e-mailt](/customize/email/) |

A Manager a bizonylatot olyan egyszerűen hagyja, amilyen egyszerű az, amit Ön beírt. Az az oszlop, amelyet egyetlen sor sem használ, kimarad: az a számla, amelynek a soraiban nincs `Qty`, mennyiség- és egységároszlop nélkül kerül nyomtatásra.

Bármelyik tételhez csatolhat fájlokat a nézet képernyőjén, például egy beszállítói számla beszkennelt képét. A nézet alján lévő kis `History` gomb felsorolja az adott tételen végzett összes módosítást. Lásd: [Előzmények](/admin/history-and-updates/).

## A kék számok hivatkozások

A Managerben szinte minden összegre rá lehet kattintani. Az `Summary` lapon kattintson egy egyenlegre, hogy lássa a benne lévő tranzakciókat. Az `Customers` lapon kattintson egy ügyfél `Accounts receivable` oszlopában álló összegre, hogy lássa a számláit és a befizetéseit. Ezt hívják lefúrásnak, és ez a leggyorsabb módja annak, hogy választ kapjon a kérdésre: „honnan jön ez a szám?”.

## Beállítások

A `Settings` lap ábécésorrendbe rendezett csempékből áll. Amelyeket már használ, azok felül vannak. Amelyeket még nem használt, azok halványabbak, és egy vonal alatt állnak. Egyes csempék csak azután jelennek meg, hogy bekapcsolta azt a lapot, amelyhez tartoznak: a `Inventory Kits` csempéhez például a `Inventory Items` lap kell. A teljes lista itt található: [Minden beállítás](/reference/settings/).

## Segítség

- Keressen ezekben az útmutatókban az oldal tetején lévő mezővel.
- Kérdezzen a [fórumon](https://forum.manager.io).
