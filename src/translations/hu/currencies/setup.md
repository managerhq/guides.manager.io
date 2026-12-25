---
title: "Pénznemek beállítása"
description: "Állítsa be az alappénznemet, vegye fel a külföldi pénznemeket, és rögzítse az árfolyamokat."
sourceHash: "679d68fe80f9"
---
A pénznemek beállításai a `Settings` → `Currencies` menüpontban találhatók. Három részből állnak: `Base Currency`, `Foreign Currencies` és `Exchange Rates`.

## Alappénznem

Az a pénznem, amelyben a könyvei és a beszámolói készülnek. Rendszerint annak az országnak a pénzneme, ahol működik és adózik.

Nyissa meg a `Base Currency` részt, és töltse ki:

| Mező | Példa |
|---|---|
| `Code` | USD |
| `Name` | Amerikai dollár |
| Jel az összeg előtt | $ |
| Jel az összeg után | (üres) |
| Tizedesjegyek | 2 |

::: warning Egyszer állítsa be
Az alappénznemet még a tranzakciók bevitele előtt válassza ki, és utána ne változtassa meg. A kód vagy a tizedesjegyek későbbi módosítása semmilyen összeget nem számít át.
:::

## Külföldi pénznemek

Nyissa meg a `Foreign Currencies` részt, és kattintson az `New Foreign Currency` gombra minden olyan pénznemnél, amellyel dolgozik. A mezők ugyanazok, mint az alappénznemnél.

Ha egy pénznemet már nem használ, jelölje meg `Inactive` állapotúként.

Az első külföldi pénznem felvételekor létrejön az `Foreign exchange gains (losses)` számla, és pénznemmezők jelennek meg a bankszámlákon, az ügyfeleken, a beszállítókon, az alkalmazottakon és a különleges számlákon.

## Árfolyamok

Nyissa meg az `Exchange Rates` részt, és kattintson az `New Exchange Rate` gombra.

| Mező | Mit kell megadni |
|---|---|
| `Date` | Az a nap, amelytől az árfolyam érvényes |
| `Currency` | A külföldi pénznem |
| `Exchange rate` | A külföldi pénznem egy egysége hány egységet ér az alappénznemből |

Az űrlapon például ez olvasható: `1 EUR = [ ] USD`. Ha az árfolyamot fordítva ismeri, a mező melletti gombbal megfordíthatja, hogy ez álljon ott: `1 USD = [ ] EUR`.

### Hogyan használja a Manager az árfolyamokat

- Egy árfolyam **a saját dátumától az adott pénznemhez megadott következő árfolyamig** érvényes. Nem kell minden napra árfolyam.
- Ha egy bizonylathoz árfolyam kell, a Manager a bizonylat dátumán vagy az előtt érvényes legfrissebbet veszi.
- Ha egy beszámoló egy külföldi pénznemű egyenleget értékel, a beszámoló napján vagy az előtt érvényes legfrissebbet veszi.

### Milyen gyakran rögzítsen árfolyamot

| Az Ön helyzete | Mikor rögzítsen árfolyamot |
|---|---|
| Évente néhány külföldi pénznemű tranzakció | Minden tranzakció napjára, valamint év végére |
| Rendszeres külkereskedelem | Legalább havonta, hó végére |
| Olyan külföldi pénznemű bankegyenlegek, amelyek számítanak az eredményében | Valahányszor beszámolót készít |

Az **év végi dátumra** mindig rögzítsen árfolyamot, hogy a mérleg záróárfolyamon értékelje a külföldi pénznemű egyenlegeket.

::: warning A hiányzó árfolyam 1-et jelent
Ha a Manager egy pénznemhez egyáltalán nem talál árfolyamot, 1-gyel számol: egy euró egy dollárnak számít. Erre semmi nem figyelmeztet. Ha egy külföldi pénznemű egyenleg feltűnően hibásnak látszik, ellenőrizze, hogy a pénznemhez vannak-e árfolyamok.
:::

### Árfolyamok letöltése

Nyissa meg a `Settings` → `Web Services` menüpontot, és engedélyezze az árfolyam-szolgáltatást. Ezután az árfolyammezők mellett megjelenik egy frissítés gomb, amely letölti az adott napi árfolyamot.

### A bizonylatokon szereplő árfolyamok ellenőrzése

Minden bizonylat megőrzi azt az árfolyamot, amellyel elmentették. Az `Exchange Rates` listában a `Transactions` oszlop azt mutatja, hány tranzakció esik az egyes árfolyamok időszakába. Kattintson rá, hogy összevesse az egyes tranzakciók saját árfolyamát a táblázatban szereplővel, és ha későn rögzítette az árfolyamokat, tömegesen frissítse őket.

## Jelölje meg, ki és mi van külföldi pénznemben

Az alábbiak mindegyikén a `Currency` mezőben válassza ki a pénznemet:

- [Bankszámlák és készpénzszámlák](/banking/bank-accounts/)
- [Ügyfelek](/sales/customers/)
- [Beszállítók](/purchases/suppliers/)
- [Alkalmazottak](/payroll/employees/)
- [Különleges számlák](/assets/special-accounts/)

Az alappénznemhez hagyja üresen.

::: warning Az első tranzakció előtt válassza ki a pénznemet
Az ügyfél, a beszállító vagy a bankszámla pénznemét a létrehozáskor állítsa be. Ha később megváltoztatja, az adott tétel minden meglévő összege úgy értelmeződik, mintha az új pénznemben lenne.
:::

Annak az ügyfélnek, akinek két pénznemben számláz, két ügyféladat kell, pénznemenként egy.

## Nyitóegyenlegek

Ha külföldi pénznemű egyenlegekkel indul, adja meg az egyes pénznemek árfolyamát a `Settings` → `Starting Balances` → `Exchange Rates` menüpontban. Ez számítja át a külföldi pénznemű nyitóegyenlegeket, és ez az árfolyam érvényes mindaddig, amíg nem rögzít dátummal ellátott árfolyamot. Lásd [Nyitóegyenlegek](/accountants/starting-balances/).
