---
title: "Beszállítók kifizetése"
description: "Rögzítse a beszállítói számlák kifizetését, a részfizetéseket, az előre fizetést és a beszámítást."
sourceHash: "f6985db32757"
---
Amikor kifizeti egy beszállító számláját, a kifizetést az `Accounts payable` számlára rögzíti. A költség már megjelent, amikor a beszerzési számlát rögzítette, ezért a kifizetés nem kerülhet még egyszer költségszámlára.

## A gyors módszer

1. Nyissa meg a beszerzési számlát a `View` gombbal.
2. Kattintson a `Copy to` → `New Payment` parancsra.
3. A Manager kitölti a beszállítót, a könyvelési számlát, a számlát és az esedékes egyenleget. Állítsa be a `Date` mezőt, és a `Paid from` mezőben válassza ki a bank- vagy készpénzszámlát.
4. Kattintson a `Create` gombra.

## A hosszabb módszer

Egy új kifizetésen:

1. `Payee`: `Supplier`, majd válassza ki a beszállítót.
2. A sorban `Account`: `Accounts payable`. Ezután válassza ki a beszállítót a `Supplier` mezőben és a számlát az `Invoice` mezőben, vagy az utóbbit hagyja az `Automatic` értéken.
3. Adja meg az összeget.

## Mit eredményez

| Könyvelési számla | Tartozás | Követel |
|---|--:|--:|
| Fizetendő számlák (a beszállító) | 550.00 | |
| Készpénz és készpénz-helyettesítők (a bankszámla) | | 550.00 |

## Több számla egy kifizetésben

Vegyen fel számlánként egy sort, vagy használjon egyetlen sort, amelyben az `Invoice` mező az `Automatic` értéken áll. Az automatikus hozzárendelés ugyanúgy működik, mint az ügyfeleknél: a pénz a beszállító kifizetetlen számláira kerül, az esedékesség sorrendjében. A szabályt és egy kipróbálható példát lásd itt: [Befizetések fogadása](/sales/getting-paid/).

Ha mindent ki szeretne fizetni, amivel egy beszállítónak tartozik, úgy, hogy minden számla meg legyen nevezve: nyissa meg a `Reports` → `Supplier Statements (Unpaid Invoices)` beszámolót, tekintse meg a beszállító egyenlegközlőjét, és kattintson a `Copy to` → `New Payment` parancsra. A kifizetésben minden kifizetetlen számlához egy sor tartozik. Távolítsa el azokat a sorokat, amelyeket nem fizet ki, a `Paid from` mezőben válassza ki a bank- vagy készpénzszámlát, és kattintson a `Create` gombra.

## Részfizetések

Azt az összeget adja meg, amennyit kifizetett. A számlán a maradék `Balance due` összegként megmarad.

## Előre fizetés

Egyes beszállítók előleget kérnek, mielőtt szállítanának.

1. Rögzítsen kifizetést az `Accounts payable` → a beszállító számlára, számla megadása nélkül.
2. A beszállító állapota `Overpaid` lesz: áruval vagy a pénzzel tartozik Önnek.
3. Amikor megérkezik a számlája, és Ön rögzíti, az előleg automatikusan beszámít a számlába.

Az előleg rögzítésekor:

- Ne válasszon semmit az `Item` mezőben, még akkor sem, ha az előleg készletre szól. Még semmit nem vásárolt. Az árut a beszerzési számla rögzíti.
- Hagyja üresen a `Tax Code` mezőt, kivéve, ha az Önre vonatkozó adószabályok magát az előleget is adókötelesnek tekintik. Ha nem biztos benne, kérdezze meg a könyvelőjét.

Ugyanez az eljárás illik a szállodai előlegre, a közüzemi szolgáltatónak fizetett előlegre vagy a bérbeadónak fizetett bérlői kaucióra is, feltéve, hogy a beszállító később számlát állít ki Önnek. Az előleget csak beszerzési számla használja fel. Egy költségszámlára könyvelt egyszerű kifizetés érintetlenül hagyja.

## Korai fizetési kedvezmények

Egy beszállító 5% engedményt kínál, ha 10 napon belül fizet. Ön él ezzel. A kedvezmény árcsökkentés, és ezt a Managerrel is közölni kell, különben a számla 5%-a kifizetetlen marad.

Egy 300.00 összegű számla 10% adóval 330.00. Ön 313.50-et fizet. A kedvezmény 16.50.

**Terhelési értesítővel.** Rögzítsen a beszállítóhoz egy [terhelési értesítőt](/purchases/debit-notes/), és a `Purchase Invoice` mezőben válassza ki a számlát:

- Sor: ugyanaz a költségszámla, mint a számlán, vagy egy külön számla, például „Kapott engedmények”, ha látni szeretné, mennyit takarít meg. A `Unit price` 16.50, a `Tax Code` ugyanaz, és az `Amounts are tax inclusive` be van jelölve.

A számla egyenlege 313.50-re csökken. Ennyit fizessen ki.

| Könyvelési számla | Tartozás | Követel |
|---|--:|--:|
| Fizetendő számlák (a beszállító) | 16.50 | |
| A költségszámla | | 15.00 |
| Fizetendő adó | | 1.50 |

**Terhelési értesítő nélkül.** A kedvezményt magára a kifizetésre vegye fel, második sorként, negatív összeggel:

| Sor | Könyvelési számla | Adó azonosító | Összeg |
|---|---|---|--:|
| 1 | `Accounts payable` → a beszállító → a számla | | 330.00 |
| 2 | A költségszámla | 10% | −16.50 |

A kifizetés összege 313.50, a számla teljes egészében ki van fizetve, a könyvelési tételek pedig ugyanazok.

Ha a számlán különböző adókulcsú sorok voltak, adókulcsonként használjon egy kedvezménysort.

::: warning Csökkenti a kedvezmény az adót?
A legtöbb helyen a korai fizetési kedvezmény csökkenti az árat, így a visszaigényelhető adót is, ahogy a fenti példában. Néhol azonban nem. Ilyenkor ne adjon meg adókódot (a képernyőn: „Adó azonosító”) a kedvezménysorban. Nézzen utána a helyi szabálynak.
:::

## Ha a beszállító jóváírást ad

Ha a beszállító csökkenti az Ön tartozását, rögzítsen [terhelési értesítőt](/purchases/debit-notes/). Ha pénzt küld vissza, rögzítsen pénzbevételt a beszállítótól az `Accounts payable` számlára.

## Beszámítás egy ügyfélegyenleggel szemben

Ha ugyanaz a partner egyszerre ügyfél és beszállító, és megállapodnak a két egyenleg egymással szembeni beszámításában, használjon naplóbejegyzést:

| Könyvelési számla | Tartozás | Követel |
|---|--:|--:|
| Fizetendő számlák → a beszállító | 300.00 | |
| Követelések/kinnlevőségek → az ügyfél | | 300.00 |

## A kifizetések tervezése

A `Reports` → `Aged Payables` beszámoló a kifizetetlen számlákat koruk szerint mutatja. A `Purchase Invoices` lapon rendezze a listát a `Due date` vagy a `Days overdue` oszlop szerint.

## Banki importtal érkező kifizetések

Ha netbankból fizet, és importálja a bankszámlakivonatot, a kifizetés kategorizálatlanul érkezik. Kategorizálja az `Accounts payable` → a beszállító számlára. Azoknál a beszállítóknál, akiknek rendszeresen fizet, ezt egy [banki szabály](/banking/bank-rules/) is elvégezheti.
