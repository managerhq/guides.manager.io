---
title: "Ügyfelek"
description: "Vegye fel azokat a személyeket és vállalkozásokat, akiknek halasztott fizetéssel értékesít, olvassa le, ki mennyivel tartozik, és küldjön kimutatásokat."
sourceHash: "810b109ce1fd"
---
A Managerben ügyfél az, akinek Ön számlát küld, és aki később fizet. Annak, aki azonnal fizet, nem kell ügyféladatlap: rögzítsen [pénzbevételt](/banking/receipts-and-payments/), és írja be a nevét.

Kapcsolja be az `Customers` lapot a `Customize` gombbal.

## Ügyfél felvétele

Nyissa meg az `Customers` lapot, kattintson az `New Customer` gombra, töltse ki az űrlapot, majd kattintson a `Create` gombra.

| Mező | Mire szolgál |
|---|---|
| `Name` | Az ügyfél neve, amely a bizonylatokra kerül |
| `Code` | Nem kötelező. Az ügyfél kiválasztásakor a név helyett az azonosítót is beírhatja |
| `Credit limit` | A legnagyobb összeg, amellyel az ügyfél tartozhat Önnek. A Manager megmutatja, mennyi maradt a keretből. Azt nem akadályozza meg, hogy a kereten felül számlázzon |
| `Currency` | Akkor jelenik meg, ha vannak külföldi pénznemei. Az ügyfél minden árajánlata, rendelése, számlája és jóváírása ebben a pénznemben készül |
| `Billing address` | Automatikusan kitöltődik az árajánlatokon, rendeléseken, számlákon és jóváírásokon |
| `Delivery address` | A szállítóleveleken töltődik ki. Akkor jelenik meg, ha használja a `Delivery Notes` lapot |
| `Email` | Erre a címre megy a bizonylat, amikor e-mailben küldi el az ügyfélnek |
| `Division` | Akkor jelenik meg, ha részlegeket használ |
| `Control account` | Akkor jelenik meg, ha egyéni ellenőrzőszámlákat hozott létre az ügyfelekhez |
| `Autofill` → `Sales Invoice` → `Due date` | Az ügyfélre vonatkozó fizetési feltételek, például `Net` 30 `Days`. Az ügyfél új számlái ezekkel a feltételekkel indulnak |
| `Autofill` → `Billable Time` → `Hourly rate` | Akkor jelenik meg, ha számlázható időt használ |
| `Inactive` | Elrejti az ügyfelet a listákból. Az előzmények megmaradnak |

::: tip Mire jó az azonosító
Az `Code` megkülönböztet két azonos nevű ügyfelet. Azt is lehetővé teszi, hogy egy nagy ügyfél minden osztályát vagy telephelyét külön ügyfélként vegye fel, saját számlákkal és saját egyenleggel.
:::

Ha bármi mást is nyilván szeretne tartani az ügyfélről, például a szállítási útvonalat vagy az értékesítési régiót, vegyen fel [egyéni mezőt](/customize/custom-fields/).

Az új ügyfél semmivel sem tartozik. Ha egy ügyfél már tartozott Önnek, amikor elkezdte használni a Managert, rögzítse a kifizetetlen számláit: lásd [Nyitóegyenlegek](/accountants/starting-balances/).

## Ügyfél eltávolítása

Ügyfelet csak addig lehet törölni, amíg semmi sem hivatkozik rá: `Edit`, majd `Delete`. Ha az ügyfélnek már vannak számlái vagy más tranzakciói, a Manager megtagadja a törlést, és felsorolja, mi hivatkozik rá. Ilyenkor jelölje be az `Inactive` négyzetet. Ha az ügyfél visszatér, törölje a jelölést.

## A lista olvasása

Az oszlopokat az `Edit columns` gombbal választhatja ki. A leghasznosabbak:

| Oszlop | Jelentése |
|---|---|
| `Accounts receivable` | Amennyivel az ügyfél most tartozik Önnek, a saját pénznemében. Kattintson rá a mögötte álló tranzakciókért |
| `Status` | `Paid`, ha az egyenleg nulla, `Unpaid`, ha az ügyfél tartozik Önnek, `Overpaid`, ha Ön tartozik az ügyfélnek |
| `Available credit` | `Credit limit` mínusz `Accounts receivable`. Üres, ha nincs keret beállítva |
| `Uninvoiced` | Az ügyfél számlázható ideje és számlázható költségei, amelyeket még nem számlázott ki. Kattintson rá a kiszámlázásukhoz |
| `Qty to deliver` | Az ügyfélnek már kiszámlázott, de még le nem szállított áru |
| `Qty to invoice` | Az ügyfélnek már leszállított, de még ki nem számlázott áru |
| `Withholding tax receivable` | Az ügyfél által a kifizetésekből levont adó, amelyről még igazolásra vár |
| `Sales Invoices`, `Sales Orders`, `Sales Quotes`, `Credit Notes`, `Delivery Notes`, `Receipts` | Hány darab van az ügyfélnek az egyes fajtákból. Kattintson a számra a megtekintésükhöz |

A `Accounts receivable` oszlop összege megegyezik a mérleg `Accounts receivable` sorával.

## Ügyfél, akinek túlfizetése van

A `Overpaid` állapot és a negatív `Accounts receivable` azt jelenti, hogy Ön tartozik az ügyfélnek. Ez akkor fordul elő, ha:

- az ügyfél előleget fizetett, mielőtt Ön számlázott volna,
- kétszer fizetett, vagy túl sokat fizetett, vagy
- Ön jóváírást állított ki, miután az ügyfél már fizetett.

A túlfizetést az ügyfél következő számlája automatikusan felhasználja. Ha inkább visszafizetné a pénzt, lásd [Jóváírások és visszatérítések](/sales/credit-notes/).

## Kimutatások

A kimutatás olyan összefoglaló, amelyet azért küld az ügyfélnek, hogy emlékeztesse a tartozására. Kétféle van, mindkettő a `Reports` lapon:

| Beszámoló | Mit mutat | Mire használja |
|---|---|---|
| `Customer Statements (Unpaid Invoices)` | Minden kifizetetlen számlát az esedékességével és az egyenlegével | A fizetés sürgetésére |
| `Customer Statements (Transactions)` | Egy időszak minden számláját, jóváírását és befizetését, göngyölített egyenleggel | Ha az ügyfél egyeztetni szeretné a saját nyilvántartását az Önével |

Kattintson a beszámolóra, majd az `New Report` gombra, válassza ki az ügyfelet és a dátumokat, és kattintson a `Create` gombra. A kimutatást innen kinyomtathatja (`Print`), menthet belőle `PDF` fájlt, vagy elküldheti e-mailben (`Email`).

A kimutatás nincs hatással a könyvelésre. A tranzakciós kimutatáson a számlák tartozik tételek (az ügyfél többel tartozik), a befizetések követel tételek (az ügyfél kevesebbel tartozik).

::: note A készpénzes eladások nem szerepelnek a kimutatásokon
A kimutatás azt mutatja, ami az ügyfél `Accounts receivable` egyenlegén ment keresztül. Az az eladás, amelyet csak pénzbevételként, közvetlenül egy bevételi számlára rögzített, soha nem érintette ezt az egyenleget, ezért nem jelenik meg, még akkor sem, ha a `Paid by` mezőben az ügyfelet választotta.
:::

## Ki tartozik Önnek, és mennyit késik

A `Reports` → `Aged Receivables` beszámoló a kifizetetlen számlákat aszerint sorolja fel, hogy mennyivel jártak le. Nézze meg hetente. Lásd [Minden beszámoló](/reports/all-reports/).

## Ügyfélportál

A szerveres és a felhős kiadásban lehetővé teheti, hogy az ügyfél online megnézze a saját bizonylatait.

### Portál létrehozása

Lépjen a `Settings` → `Customer Portals` menüpontra, kattintson az `New Customer Portal` gombra, válassza ki az ügyfelet, és jelölje be, mit láthat: értékesítési árajánlatokat, értékesítési rendeléseket, értékesítési számlákat, jóváírásokat, szállítóleveleket.

### Hozzáférés az ügyfélnek

Nincs felhasználónév és jelszó. A portál egy webcím, amely hosszú, véletlenszerű azonosítót tartalmaz, és bárki megnyithatja, aki ismeri a címet.

1. A `Settings` → `Customer Portals` képernyőn kattintson a portál mellett a `View` gombra.
2. Az `Customer Portal` mezőben megjelenik egy `Go to Customer Portal` hivatkozás. Másolja ki a hivatkozás címét.
3. Küldje el a címet az ügyfélnek.

### Mit lát az ügyfél

- Egy `Summary` oldalt a nevével, számlázási címével, szállítási címével és e-mail-címével, ahogyan azok Önnél nyilván vannak tartva.
- Egy-egy listát minden bejelölt bizonylatfajtához. A számlák listája minden számlánál mutatja a végösszeget, az esedékes egyenleget és azt, hogy ki van-e fizetve.
- Minden bizonylat megnyitható és kinyomtatható.

A portál csak olvasható. Az ügyfél semmit sem módosíthat, és nem látja a pénzbevételeket, a kimutatásokat és a beszámolókat. Az élő adatokat olvassa, így az új vagy módosított számla a következő megtekintéskor már megjelenik.

### Tudnivalók

- Az ügyfél böngészőjének el kell érnie az Ön Managerét. A felhős kiadásban ez mindig teljesül. A szerveres kiadásban a szervernek elérhetőnek kell lennie az internetről. Az asztali kiadásban a hivatkozás csak az Ön saját számítógépén nyílik meg.
- Ha módosítani szeretné, mit lát az ügyfél, szerkessze a portált, és jelöljön be bizonylatfajtákat, vagy törölje a jelölésüket.
- A portál megszüntetéséhez szerkessze, és kattintson a `Delete` gombra. A cím azonnal megszűnik működni.

::: warning Kezelje kulcsként a hivatkozást
Aki megszerzi a címet, ugyanazokat a bizonylatokat látja, az Ön áraival együtt. Kitalálni nem lehet, de továbbítani igen. Csak azokat a bizonylatfajtákat jelölje be, amelyekre az ügyfélnek szüksége van, és törölje a portált, ha a cím illetéktelen kezekbe kerül.
:::

## Beszállító, aki egyben ügyfél is

Mindkét lapon egyszer vegye fel. Az ügyfél `View` képernyőjén a `Copy to` → `New Supplier` átmásolja az adatokat. A két egyenleget a Manager külön tartja nyilván. Ha az egyiket be szeretné számítani a másikba, lásd [Beszállítók kifizetése](/purchases/paying-suppliers/).
