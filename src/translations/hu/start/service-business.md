---
title: "Egyszemélyes szolgáltató vállalkozás beállítása"
navTitle: "Egyszemélyes szolgáltató vállalkozás"
description: "Beállítás szabadúszóknak, tanácsadóknak, iparosoknak és más önálló vállalkozóknak, akik az idejüket adják el. Mely lapokat kapcsolja be, mely számlákat hozza létre, és mit hagyjon ki."
sourceHash: "dbb04d141310"
---
Ez a beállítás akkor való Önnek, ha önállóan dolgozik, és szolgáltatást értékesít: könyvelő, ügyvéd, tanácsadó, vízvezeték-szerelő, asztalos, szerviztechnikus, tervező vagy fejlesztő. Nem tart készletet, nincsenek alkalmazottai, általában a vásárláskor fizet, és nincsenek üzlettársai.

Árajánlatot szeretne adni, számlázni, munkánként rögzíteni az időt és a költségeket, szükség esetén adót felszámítani, és látni, mennyit keresett. Mindaz, ami alább következik, körülbelül fél órát vesz igénybe.

## 1. Hozza létre a céget

Hozza létre, és adja meg az adatait és a logóját: lásd [Telepítés és cég létrehozása](/start/install/).

## 2. Kapcsolja be a lapokat

Kattintson a `Customize` gombra, és jelölje be ezeket.

| Lap | Miért |
|---|---|
| `Bank and Cash Accounts` | Minden vállalkozásnak kell legalább egy hely, ahol a pénz van, még ha az a saját zsebe is |
| `Receipts`, `Payments` | Beérkező és kimenő pénz |
| `Customers`, `Sales Invoices` | Hogy számlázhasson az ügyfeleknek, és lássa, ki tartozik még Önnek |
| `Capital Accounts` | Hogy rögzíthesse a cégbe betett és az onnan kivett pénzt |

Ezeket csak akkor vegye hozzá, ha Önre is érvényesek.

| Lap vagy beállítás | Akkor vegye hozzá, ha |
|---|---|
| `Sales Quotes` | Az ügyfelek árajánlatot, költségbecslést vagy ajánlatot várnak, mielőtt Ön munkához lát |
| `Billable Time` | Óradíjban számláz. Lásd: [Számlázható idő és számlázható költségek](/sales/billable-time/) |
| `Settings` → `Billable Expenses` | Anyagot vagy más költséget fizet ki az ügyfél nevében, és továbbszámlázza |
| `Expense Claims` | Gyakran fizet üzleti költségeket magánpénzből. Lásd: [Költségelszámolások](/purchases/expense-claims/) |
| `Inter Account Transfers` | Egynél több bankszámlája vagy készpénzszámlája van, és pénzt mozgat közöttük |
| `Fixed Assets` | Olyan berendezése, szerszáma vagy járműve van, amelyre értékcsökkenést számol el. Lásd: [Befektetett eszközök](/assets/fixed-assets/) |
| `Suppliers`, `Purchase Invoices` | Halasztott fizetéssel vásárol, és a beszállítók számláit később fizeti ki |

Ha egy lapban nem biztos, hagyja kikapcsolva. Azon a napon is hozzáadhatja, amikor szüksége lesz rá.

## 3. Vegye fel a bankszámláját

Vegyen fel minden számlát, amelyet a vállalkozás használ: lásd [Bankszámlák és készpénzszámlák](/banking/bank-accounts/). A céges hitelkártyát és a házipénztárat ugyanígy kell felvenni.

## 4. Hozza létre a számláit

Nyissa meg a `Settings` → `Chart of Accounts` elemet, és hozza létre a szükséges bevétel- és költségszámlákat. A lista legyen rövid.

| Fajta | Példák |
|---|---|
| Bevételek | „Díjbevétel”, vagy „Óradíjas munka” és „Fix áras munka”, ha külön szeretné látni őket. „Egyéb bevétel” az alkalmi tételekhez |
| Költségek | „Bérleti díj”, „Telefon és internet”, „Utazás”, „Szerszámok és berendezések”, „Biztosítás”, „Szakértői díjak”, „Bankköltség” |

::: tip Igazodjon az adóbevallásához
Nézze meg, milyen költségkategóriák szerepelnek azon az adóbevalláson, amelyet önálló vállalkozóként benyújt, és ezek után nevezze el a költségszámláit. Év végén a számok egyenesen a helyükre kerülnek.
:::

Azokat a számlákat, amelyekre a lapoknak szükségük van, a Manager veszi fel, amikor Ön először használja a lapot: a `Accounts receivable` számlát az első számlájával, a `Billable time` számlát az első időbejegyzésével. Átnevezheti őket, de nem törölheti, amíg használatban vannak. Egyedüli tulajdonos esetében a `Retained earnings` egyszerűen azt a nyereséget jelenti, amelyet a cégben hagyott. Átnevezheti például „Tulajdonosi tőke” névre. Lásd: [Számlatükör](/accountants/chart-of-accounts/).

## 5. Vegye fel magát tulajdonosként

Nyissa meg a `Capital Accounts` lapot, és vegyen fel egy tőkeszámlát a saját nevére. A betett pénz pénzbevétel erre a számlára. A saját magának kivett pénz kifizetés erről a számláról. Egyik sem bevétel vagy költség. Lásd: [Tőkeszámlák](/assets/capital-accounts/).

## 6. Adó, ha felszámítja

Ha a szolgáltatásaira forgalmi adót, áfát vagy GST-t kell felszámítania, az első számlája előtt hozza létre az adókódokat a `Settings` → `Tax Codes` alatt: lásd [Adókódok](/tax/tax-codes/). Előbb nézze meg a felső sávban a `Extensions` elemet, hátha létezik kész beállítás az országához. Ha a szolgáltatásai nem adókötelesek, ezt hagyja ki, és az adómezők nem lesznek útban.

## 7. Állítsa be a számlák megjelenését

- Az `Sales Invoices` lapon az `Form Defaults` gombbal állítsa be az automatikus számlaszámozást és a szokásos fizetési feltételeit.
- A banki adatait és a fizetési tudnivalókat tegye egy láblécbe: lásd [Témák és láblécek](/customize/themes-and-footers/).
- Állítsa be az [e-mailt](/customize/email/), hogy a Managerből küldhesse el a számlákat.

## A mindennapokban

| Mi történik | Mit rögzít |
|---|---|
| Egy ügyfél árat kér | Értékesítési árajánlatot. Amikor elfogadja, a `Copy to` gombbal készítse el belőle a számlát |
| Óradíjban dolgozik | Számlázható időt, menet közben. Akkor számlázza ki, amikor az ügyfélnek számlát állít ki |
| Befejez egy munkát | Értékesítési számlát |
| Az ügyfél fizet | Pénzbevételt a számlával szemben. Lásd: [Befizetések fogadása](/sales/getting-paid/) |
| Vásárol valamit a cégnek a céges számláról | Kifizetést, a költségszámlára |
| Vásárol valamit a cégnek a saját pénzéből | Költségelszámolást, amelyen a `Paid by` mezőben Ön szerepel |
| Anyagot vásárol egy ügyfél munkájához | Kifizetést a `Billable expenses` számlára, az ügyfél kiválasztásával |
| Pénzt vesz ki saját magának | Kifizetést a tőkeszámlájára |

## Maradjon egyszerű

- Ha minden ügyfél a helyszínen fizet, és senkinek sem kell számla, kihagyhatja az `Customers` és az `Sales Invoices` lapot, és minden értékesítést pénzbevételként rögzíthet.
- Ha év közben kezd, vagy más programról tér át, rögzítse a nyitó helyzetét: lásd [Beállítás éles használatra](/start/setup-checklist/).
- Nem biztos benne, hogyan fog valami viselkedni? Próbálja ki előbb egy [tesztcégben](/start/practice-business/).
