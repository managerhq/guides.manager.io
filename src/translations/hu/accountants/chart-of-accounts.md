---
title: "Számlatükör"
description: "Hogyan építse fel a számlák listáját. Csoportok, részösszegek, a Manager által magától felvett számlák, és az, hogy az elrendezés hogyan határozza meg a beszámolókat."
sourceHash: "ec0c81c82ef0"
---
A számlatükör azoknak a könyvelési számláknak a listája, amelyekbe a tranzakciói besorolódnak. A Managerben ez egyben az `Summary` lap, a mérleg és az eredménykimutatás elrendezése is: az itt beállított sorrendben jelennek meg.

A `Settings` → `Chart of Accounts` menüpontban nyithatja meg.

## Két oldal

A képernyő két panelből áll.

| Panel | Tartalma | Gombok |
|---|---|---|
| `Balance Sheet` | Három rögzített címsor: `Assets`, `Liabilities`, `Equity` | `New Group`, `New Account` |
| `Profit and Loss Statement` | Az Ön bevételi és költségcsoportjai, valamint számlái | `New Group`, `New Account`, `New Total` |

Minden sorban van egy `Edit` gomb, valamint nyilak, amelyekkel a sor feljebb vagy lejjebb mozgatható.

Nincs kiválasztandó „számlatípus”. Egy számla attól eszközszámla, hogy az `Assets` alá teszi. Attól költségszámla, hogy egy költségcsoportba teszi.

Az `Assets` és a `Liabilities` nem nevezhető át. A `Equity` igen: kattintson a mellette lévő `Edit` gombra, és nevezze el például „Tagi vagyon”-nak egy egyesület vagy „Felhalmozott vagyon”-nak egy jótékonysági szervezet esetében.

## Tervezzen, mielőtt építeni kezd

A számlatükör dönti el, mit tudnak megmutatni a beszámolók, ezért szánjon rá néhány percet, mielőtt tranzakciókat rögzít.

- **Induljon ki azokból a nyomtatványokból, amelyeket be kell nyújtania.** Ha az adóbevallás külön kéri a gépjárműköltségeket és az utazási költségeket, vegye fel őket külön számlaként. Sokkal könnyebb a nyomtatványnak megfelelő számlákra könyvelni, mint a határidő napján szétbontani egyetlen számlát.
- **Gondolja végig, mit akar majd összehasonlítani.** Vegyen fel egy-egy számlát minden olyan számadathoz, amelyet hónapról hónapra vagy évről évre látni szeretne. Ne gyűjtsön olyan részleteket, amelyeket soha nem fog használni.
- **Tartós számlákat hozzon létre.** Az a számla, amelyen van tranzakció, nem törölhető. A „Rendezvények” jó számla. A „2026-os jótékonysági vacsora” nem az: évek múlva is ott lesz a beszámolóiban. Az egyszeri munkákhoz használjon [projektet](/accountants/divisions-and-projects/), és soha ne nyisson ügyfelenként külön számlát.
- **Írja le, mi hová tartozik.** Számlánként egy sor arról, hogy mely tranzakciók tartoznak oda, sokat segít annak, aki Ön után vezeti a könyveket.

::: tip Próbálja ki egy tesztcégben
Hozzon létre egy második céget, építse fel benne a számlatükröt, és rögzítsen néhány jellemző tranzakciót. Nézze meg az `Summary` lapot és a beszámolókat. Egy tesztcéget eldobni könnyebb, mint az éles könyvelést átszervezni.
:::

## Bevétel- vagy költségszámla felvétele

1. A `Profit and Loss Statement` oldalon kattintson a `New Account` gombra.
2. Töltse ki az űrlapot, majd kattintson a `Create` gombra.

| Mező | Mire való |
|---|---|
| `Name` | Így jelenik meg a számla a képernyőn és a beszámolókban |
| `Code` | Nem kötelező. Ha azonosítókat használ, a számla a listákban „Azonosító - Név” formában jelenik meg |
| `Group` | Melyik csoportba tartozik. A csoport nélküli számla a `Uncategorized` alatt jelenik meg |
| `Cash Flow Statement` | Azt adja meg, hogy a mozgások működési, befektetési vagy finanszírozási tevékenységnek számítanak-e |
| `Autofill` → `Line description` | A sorba kerülő szöveg, amikor ezt a számlát választják |
| `Autofill` → `Tax Code` | A sorba kerülő adókód, amikor ezt a számlát választják. Akkor jelenik meg, ha már van adókódja |
| `Inactive` | Elrejti a számlát a listákból, az előzményeit pedig érintetlenül hagyja |

::: tip Kezdje kevés számlával
Akkor hozzon létre egy számlát, ha az összegét látni szeretné egy beszámolóban. A „Jármű költségei” hasznos. Minden járműhöz külön számla ritkán az: erre használjon [projekteket vagy részlegeket](/accountants/divisions-and-projects/), illetve egyéni mezőt.
:::

## Csoportok és összesítő sorok az eredménykimutatás oldalán

A csoportok egy címsor alá gyűjtik a számlákat, részösszeggel. Csoport létrehozásakor meg kell adnia, hogy az `Income group`, `Expense group`, vagy egy másik csoport alcsoportja (`Subgroup of`).

A `New Total` göngyölített összesítő sort szúr be a csoportok közé. Így készíthet többlépcsős eredménykimutatást:

| Sor | Fajta |
|---|---|
| Értékesítés | Bevételi csoport |
| Értékesítési költség | Költségcsoport |
| **Bruttó nyereség** | Összesen |
| Működési költségek | Költségcsoport |
| **Üzemi eredmény** | Összesen |
| Egyéb bevételek | Bevételi csoport |
| Pénzügyi ráfordítások | Költségcsoport |
| **Nettó nyereség (veszteség)** | A végösszeg, amely mindig megvan. Átnevezheti |

## Mérlegszámla felvétele

Kattintson a `New Account` gombra a `Balance Sheet` oldalon. A mezők ugyanazok. Saját mérlegszámlát olyasmihez használjon, amire a Managernek nincs külön funkciója, például kölcsönhöz, előre fizetett költségekhez, elhatárolt költségekhez vagy adott letéthez.

A `New Group` gombbal olyan címsorokat hozhat létre, mint a „Forgóeszközök” és a „Befektetett eszközök”. A csoportok más csoportokon belül is elhelyezhetők.

Mielőtt mérlegszámlát hozna létre, ellenőrizze, hogy a Managerben nincs-e már erre szolgáló funkció:

| Mire | Ezt használja egyszerű számla helyett |
|---|---|
| Bankszámlák, készpénz, hitelkártyák | A `Bank and Cash Accounts` lap |
| Az ügyfelek tartozásai | `Customers` és `Sales Invoices` |
| Az Ön tartozásai a beszállítók felé | `Suppliers` és `Purchase Invoices` |
| Berendezések és járművek | `Fixed Assets` |
| Árukészlet | `Inventory Items` |
| A tulajdonosok befizetései és kivétjei | `Capital Accounts` |
| Sok azonos jellegű kölcsön vagy letét | `Special Accounts` |
| A dolgozóknak járó, még ki nem fizetett bér | `Employees` és `Payslips` |

Ezek mindegyike bankszámlánként, ügyfelenként, eszközönként vagy személyenként vezet egyenleget, amire egy egyszerű számla nem képes.

::: warning Ne hozzon létre saját „Követelések/kinnlevőségek” számlát
Ha ilyen néven egyszerű számlát hoz létre, a Manager nem tudja az értékesítési számlákat ügyfelekhez kötni, a tartozásokat korosítani, illetve egy előleget vagy túlfizetést számlára elszámolni. Ugyanez igaz a házilag készített „Fizetendő számlák” számlára. Vegyen fel egy ügyfelet vagy egy beszállítót, és megjelenik a valódi számla.
:::

## A Manager által felvett számlák

Amikor használni kezd egy funkciót, a hozzá szükséges számlák megjelennek a számlatükörben. Átnevezheti őket, azonosítót adhat nekik, és másik csoportba helyezheti őket. Törölni nem tudja őket, amíg a funkció használatban van. Az átnevezett beépített számla ezen a képernyőn az új neve mellett áthúzva az eredeti nevét is mutatja, így mindig megállapítható, melyik számláról van szó. Példák:

| Számla | Mikor jelenik meg |
|---|---|
| `Retained earnings` | Mindig |
| `Cash & cash equivalents` | Ha bankszámlát vagy készpénzszámlát vesz fel |
| `Accounts receivable` | Ha ügyfelet vesz fel |
| `Accounts payable` | Ha beszállítót vesz fel |
| `Inventory on hand`, `Inventory - sales`, `Inventory - cost` | Ha készletcikket vesz fel |
| `Tax payable` | Ha adókulccsal rendelkező adókódot vesz fel |
| `Employee clearing account` | Ha alkalmazottat vesz fel |
| `Fixed assets, at cost`, `Fixed assets, accumulated depreciation`, `Fixed assets - depreciation` | Ha befektetett eszközt vesz fel |
| `Capital Accounts` | Ha tőkeszámlát vesz fel |
| `Foreign exchange gains (losses)` | Ha külföldi pénznemet vesz fel |

A teljes lista a [Beépített számlák](/reference/built-in-accounts/) oldalon található.

::: tip Rendezze el előre a beépített számlákat
Egy beépített számla csak akkor jelenik meg, ha a funkciójában már van tétel. Ha még az indulás előtt el szeretné helyezni, át szeretné nevezni és azonosítóval szeretné ellátni, vegyen fel most egy tételt: egy bankszámlát, egy ügyfelet, egy befektetett eszközt. A számla megjelenik, és elrendezheti.
:::

## A sorrend kialakítása

A számlákat és a csoportokat a sorokban lévő nyilakkal mozgathatja. Az itteni sorrend lesz a sorrend az `Summary` lapon és a pénzügyi kimutatásokban is. Az általános gyakorlat szerint az eszközök a leginkább likvidtől a legkevésbé likvidig követik egymást (bank, követelések, készlet, befektetett eszközök), a kötelezettségek pedig a legkorábban esedékestől a legkésőbb esedékesig.

## A számlatükör későbbi módosítása

- Egy számla **átnevezése vagy áthelyezése** bármikor biztonságos. A korábbi időszakok beszámolói az új nevet és helyet használják, mert a főkönyv minden alkalommal újból áll elő.
- Két számla **összevonása**: összevonó gomb nincs. A tranzakciókat tartalmazó lapokon a `Batch Recode` funkcióval, vagy kereséssel és újrakódolással helyezze át a tranzakciókat az egyik számláról a másikra, majd törölje az üres számlát. Lásd: [Listák és tömeges eszközök](/customize/lists-and-bulk-tools/).
- Egy számla **törlése** csak akkor lehetséges, ha semmi sem használja. Egyébként jelölje meg `Inactive` jelzéssel.

## Kész számlatükrök

Ha nem szeretne a semmiből indulni, nézzen körül a felső sáv `Extensions` pontja alatt. Van ott számlatükör-készítő, és egyes országcsomagok is tartalmaznak számlatükröt. Lásd: [Bővítmények](/customize/extensions/).
