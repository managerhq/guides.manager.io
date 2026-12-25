---
title: "Banki egyeztetés"
description: "Igazolja, hogy a nyilvántartása egyezik a bankszámlakivonattal, és ha nem egyezik, találja meg az eltérést."
sourceHash: "27eb22e19144"
---
Az egyeztetés annak ellenőrzése, hogy a Managerben látható egyenleg ugyanazon a napon megegyezik-e a bankszámlakivonaton szereplő egyenleggel. Kiszűri a hiányzó tranzakciókat, a kétszer rögzített tételeket, a hibás összegeket és a rossz számlára került tranzakciókat. Végezze el minden számlánál, valahányszor kivonat érkezik.

## Az alapgondolat

Az Ön könyvei és a bank nyilvántartása ugyanazt a számlát írják le, egyetlen különbséggel: ez az **időzítés**. Ön azon a napon rögzíti a kifizetést, amikor teljesíti. A bank azon a napon, amikor feldolgozza.

A Manager ezt az egyes tranzakciók rendezési dátumával kezeli (lásd [Bankszámlák és készpénzszámlák](/banking/bank-accounts/)):

- **Rendezett egyenleg egy adott napon** = mindaz, amit a bank addig a napig feldolgozott. Ennek a számnak kell megegyeznie a kivonattal.
- **A függőben lévő** tranzakciók szerepelnek a könyveiben, de kivonaton még nem.

Gyakoroljon az alábbi példán. Kezdetben egy dolog hibás a könyvekben. Ha kijavította, a fent található „+ Hozzáadás” gombbal próbáljon ki egy elgépelt összeget, majd egy csekket, amelyet a bank még nem dolgozott fel.

<div data-widget="reconciliation"></div>

## Számla egyeztetése

Kapcsolja be a `Bank Reconciliations` lapot a `Customize` gombbal.

1. Nyissa meg a `Bank Reconciliations` lapot, és kattintson az `New Bank Reconciliation` gombra.
2. Adja meg:
   - `Date`: a bankszámlakivonat zárónapja.
   - `Bank account`: a számla.
   - `Statement balance`: a kivonatra nyomtatott záróegyenleg.
3. Kattintson a `Create` gombra.

A Manager összeveti a kivonat egyenlegét a számla összes olyan tranzakciójának összegével, amely azon a napon vagy korábban rendeződött.

| `Status` | Jelentése |
|---|---|
| `Reconciled` | A kettő egyezik. Készen van |
| `Not reconciled` | Eltérnek. Az `Discrepancy` oszlop mutatja, mennyivel |

Az egyes sorokat nem kell egyenként kipipálni. Ha az összegek a kivonat napján egyeznek, a számla egyeztetve van.

Kattintson a `View` gombra egy egyeztetésnél, hogy lássa a levezetést, amelyet a nyilvántartásához ki is nyomtathat:

| Sor | Jelentése |
|---|---|
| `Closing balance as per bank statement` | Az Ön által megadott összeg |
| `Pending deposit`, `Pending withdrawal` | Egy-egy sor minden olyan tranzakcióról, amely addig a napig szerepelt a könyveiben, de a bank még nem dolgozta fel |
| `Adjusted closing balance as per bank statement` | A kivonat egyenlege e függő tételek figyelembevétele után |
| `Closing balance as per balance sheet` | A számla könyvek szerinti egyenlege azon a napon |
| `Discrepancy` | Az utolsó kettő különbsége. Nulla, ha a számla egyeztetve van |

## Az eltérés megkeresése

Kattintson az `Discrepancy` oszlopban álló összegre. A Manager végigvezeti az ellenőrzésen:

1. Megmutatja az Ön által megadott záróegyenleget, és ha van, az azt megelőző egyeztetés záróegyenlegét is. Győződjön meg róla, hogy helyesen írta be őket.
2. Felsorolja a még függőben lévő tranzakciókat. Ellenőrizze, hogy valamelyikük nem érkezett-e meg valójában a bankba a kivonat napjáig. Ha igen, kattintson a `Edit` gombra, és adja meg a rendezés dátumát.
3. Felsorolja az előző egyeztetés óta rendezett tranzakciókat; a hiányzó sorokhoz ott az `New Receipt` és az `New Payment` gomb. E tranzakciók nettó változásának meg kell egyeznie a két záróegyenleg különbségével.

Vesse össze a listát a kivonattal.

| Amit talál | Megoldás |
|---|---|
| Olyan sor a kivonaton, amely nincs a Managerben | Vigye be a hiányzó pénzbevételt vagy kifizetést. Legtöbbször a banki díjak és a kamatok hiányoznak |
| Olyan tranzakció a Managerben, amely nincs a kivonaton | Ha még nem érkezett meg a bankba, szerkessze, és a `Cleared` mezőt állítsa `On a later date` értékre dátum nélkül, így függőben lévő lesz. Ha nem is kellene léteznie, törölje |
| Ugyanaz a tranzakció kétszer | Törölje az egyiket |
| Eltérő összeg | Javítsa ki az összeget a Managerben |
| Jó összeg, rossz számla | Szerkessze a tranzakciót, és válassza ki a megfelelő bankszámlát |
| A rendezés dátuma a kivonat napja utáni vagy előtti, holott a kivonat mást mutat | Javítsa ki a rendezés dátumát |

Hasznos fogások:

- **Az eltérés megegyezik egy tranzakció összegével:** az a tranzakció hiányzik, vagy kétszer szerepel.
- **Az eltérés egy tranzakció összegének kétszerese:** egy pénzbevételt kifizetésként vittek be, vagy fordítva.
- **Az eltérés osztható 9-cel:** két számjegy felcserélődött, például 540 helyett 450 került be.
- **A lista hosszú:** a Manager felajánlja, hogy megadhat egy záróegyenleget az időszak közepére eső napra. Olvassa le a kivonatról az aznapi egyenleget, és írja be. Az a fele, amelyik egyezik, ezzel egyeztetve van, és csak a másik felét kell ellenőriznie. Ismételje meg, és hamarosan egy hónap helyett csak néhány napot kell átnéznie.
- **Az eltérés egy korábbi kivonat óta fennáll:** először a korábbi dátumot egyeztesse. Haladjon előre az utolsó olyan dátumtól, amely még egyezett.

Amint megszüntette az okot, az állapot magától `Reconciled` értékre vált. Az egyeztetést nem kell szerkesztenie.

## Úton lévő csekkek és befizetések

Az a csekk, amelyet június 28-án állítottak ki, és amelyet a bank július 3-án dolgoz fel, mindkét helyen helyesen szerepel:

- A könyveiben a pénz június 28-án távozott. A júniusi eredménykimutatás és a június 30-i mérleg tartalmazza.
- A június 30-i kivonaton nem szerepel. A rendezés dátuma július 3., ezért a június 30-i egyeztetés kihagyja.

Ezért kell a számlán bejelölni a `Can have pending transactions` beállítást: ettől kap minden tranzakció a saját dátumától független rendezési dátumot.

## Milyen gyakran

Legalább havonta, minden bankszámlánál és hitelkártyánál. Ha hetente importálja a kivonatokat, a `Cleared balance` összevetése a bank szerinti egyenleggel minden alkalommal csak másodpercekig tart.

## Egyeztetés után

A `Bank and Cash Accounts` lapon az `Last Bank Reconciliation` oszlopban látható a dátum. Ha egy teljes időszak egyeztetve és ellenőrizve van, érdemes beállítani a [zárolás dátumát](/accountants/lock-date/).
