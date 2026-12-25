---
title: "Hogyan vezeti a Manager Ön helyett a könyvelést"
navTitle: "Hogyan vezeti a Manager a könyvelést"
description: "Ön pénzbevételként, kifizetésként vagy számlaként rögzíti, ami történt. A Manager ebből kettős könyvvitelt készít. Így függ össze a kettő."
sourceHash: "1e9c951303ec"
---
A régebbi könyvelési rendszerek és a legtöbb tankönyv a naplóból indulnak ki: Ön megír egy tételt, majd lekönyveli a főkönyvbe. A Manager fordítva működik. Ön azt rögzíti, **ami történt**, olyan bizonylattal, amilyen egy vállalkozásnak amúgy is van, és a Manager ebből vezeti le a könyvelési tételt.

## Ön bizonylatokat rögzít

| Mi történt | Mit rögzít a Managerben | Lap |
|---|---|---|
| Pénz érkezett egy bankszámlára vagy készpénzszámlára | Pénzbevételt | `Receipts` |
| Pénz távozott egy bankszámláról vagy készpénzszámláról | Kifizetést | `Payments` |
| Pénzt mozgatott a saját számlái között | Számlaközi átutalást | `Inter Account Transfers` |
| Számlát állított ki egy ügyfélnek, aki később fizet | Értékesítési számlát | `Sales Invoices` |
| Egy beszállító számlát állított ki Önnek, és Ön később fizet | Beszerzési számlát | `Purchase Invoices` |
| Visszatérítést adott egy ügyfélnek, vagy csökkentette a tartozását | Jóváírást | `Credit Notes` |
| Egy beszállító csökkentette az Ön tartozását | Terhelési értesítőt | `Debit Notes` |
| Valaki a saját zsebéből fizetett ki egy üzleti költséget | Költségelszámolást | `Expense Claims` |
| Kiszámította egy alkalmazott bérét | Bérelszámolást | `Payslips` |
| Bármi, ami máshová nem illik | Naplóbejegyzést | `Journal Entries` |

Minden lapot csak akkor kell bekapcsolni, amikor szükség van rá. Az a vállalkozás, amely készpénzért értékesít, és nincs készlete, beérheti a `Bank and Cash Accounts`, a `Receipts` és a `Payments` lappal, semmi mással. Lásd: [A lapok kiválasztása](/start/tabs/).

## A Manager készíti el a könyvelési tételeket

Minden bizonylatnak rögzített mintája van. Néhány példa, mindegyik 100-as összegre, adó nélkül:

**Bérleti díj kifizetése a bankszámláról**

| Könyvelési számla | Tartozás | Követel |
|---|--:|--:|
| Bérlés | 100.00 | |
| Készpénz és készpénz-helyettesítők | | 100.00 |

**Értékesítési számla tanácsadásról**

| Könyvelési számla | Tartozás | Követel |
|---|--:|--:|
| Követelések/kinnlevőségek | 100.00 | |
| Tanácsadási bevétel | | 100.00 |

**Pénzbevétel ettől az ügyféltől, aki kifizeti a számlát**

| Könyvelési számla | Tartozás | Követel |
|---|--:|--:|
| Készpénz és készpénz-helyettesítők | 100.00 | |
| Követelések/kinnlevőségek | | 100.00 |

A bizonylatokon Ön csak azt választotta ki, hogy „melyik bankszámla”, „melyik ügyfél” és „melyik bevétel- vagy költségszámla”. A másik oldal a bizonylat fajtájából következett.

A teljes lista itt található: [Mit könyvelnek az egyes tranzakciók](/reference/postings/).

## A főkönyv mindig naprakész

A Manager nem tárol főkönyvi tételeket. Minden alkalommal a bizonylataiból számítja ki őket, amikor egy számot megjelenít. Ebből három hasznos dolog következik:

- **Nincs külön „könyvelés” lépés.** A bizonylat abban a pillanatban hat a beszámolókra, amikor elmenti.
- **A szerkesztés mindent kijavít.** Ha egy régi számlán módosítja az összeget, a dátumot vagy a számlát, minden beszámoló követi a változást. Semmit sem kell sztornózni és újra rögzíteni.
- **A törlés valóban eltávolít.** A törölt bizonylat semmilyen nyomot nem hagy a számlákon.

Emiatt a szabadság miatt van a Managerben [zárolás dátuma](/accountants/lock-date/) is: amint egy időszak végleges, zárolja, hogy senki se módosítsa véletlenül.

## Nézze meg a tételeket bármelyik szám mögött

Az `Summary` lapon minden egyenleg hivatkozás. Kattintson a `Accounts receivable` melletti számra, és a Manager megmutatja, ki tartozik a pénzzel. Kattintson egy ügyfél egyenlegére, és felsorolja azokat a számlákat és pénzbevételeket, amelyekből az összeáll. Kattintson egy költségszámla melletti számra, és a számla minden tranzakcióját látja, `Debit` és `Credit` oszloppal.

Ha egy szám hibásnak tűnik, így derítheti ki az okát: kattintson rá, és kattintson tovább, amíg el nem jut a bizonylatig.

## Számlák, amelyeket sosem kell létrehoznia

Egyes számlák maguktól megjelennek, amikor használni kezd egy funkciót:

| Amikor felvesz | A Manager felveszi ezt a számlát |
|---|---|
| Egy bankszámlát vagy készpénzszámlát | `Cash & cash equivalents` |
| Egy ügyfelet | `Accounts receivable` |
| Egy beszállítót | `Accounts payable` |
| Egy készletcikket | `Inventory on hand`, `Inventory - sales`, `Inventory - cost` |
| Egy alkalmazottat | `Employee clearing account` |
| Egy befektetett eszközt | `Fixed assets, at cost`, `Fixed assets, accumulated depreciation` |
| Egy adókódot | `Tax payable` |

Mindegyik egyetlen sor a mérlegben, amely sok kisebb egyenleget összesít. A `Accounts receivable` az összes ügyfél tartozásának összege; az egyes ügyfelekre jutó összeg az `Customers` lapon látható. A könyvelők ezeket **gyűjtőszámláknak** hívják (a Managerben a nevük ellenőrzőszámla). Átnevezheti és megoszthatja őket, de nem törölheti, amíg a funkció használatban van. Bővebben: [Ellenőrzőszámlák](/accountants/control-accounts/).

A bevétel- és költségszámlákat Ön alakítja ki. Lásd: [Számlatükör](/accountants/chart-of-accounts/).

## Amikor a Manager nem tudja, hová tegyen valamit

Ha úgy ment el egy sort, hogy nem választ számlát, az összeg a `Suspense` nevű számlára kerül. Ez csak akkor jelenik meg az `Summary` lapon, ha van rajta valami. Kezelje teendőlistaként: kattintson az egyenlegre, nyissa meg az egyes tranzakciókat, és válassza ki a helyes számlát. A kész könyvelésben a `Suspense` számlának nincs egyenlege. Lásd: [A Függő számla](/accountants/suspense/).
