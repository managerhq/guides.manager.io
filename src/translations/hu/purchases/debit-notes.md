---
title: "Terhelési értesítők"
description: "Rögzítse, ha csökken a beszállítónak járó tartozása: áruvisszaküldés, túlszámlázás vagy utólagos engedmény esetén."
sourceHash: "c7f8e7cf32bd"
---
A terhelési értesítő (a Manager magyar felületén „Terhelés”) a jóváírás beszerzési oldali párja. Csökkenti azt az összeget, amellyel egy beszállítónak tartozik, és csökkenti a rögzített költséget vagy készletet is.

A beszállítók az Önnek küldött bizonylatot általában „jóváírásnak” nevezik, mert az ő oldalukról nézve az. A Managerben terhelési értesítőként rögzíti.

Akkor használja, ha:

- árut küld vissza a beszállítónak,
- a beszállító túl sokat számlázott, és ezt helyesbíti, vagy
- a beszállító a számlázás után utólagos engedményt ad.

Kapcsolja be a `Debit Notes` lapot a `Customize` segítségével.

## Terhelési értesítő létrehozása

A beszerzési számlából: `Copy to` → `New Debit Note`. Távolítsa el a nem érintett sorokat, a többit pedig igazítsa ki.

Vagy kattintson a `New Debit Note` gombra.

| Mező | Mit kell megadni |
|---|---|
| `Issue date` | A beszállító jóváírásán szereplő dátum |
| `Reference` | A beszállító bizonylatának sorszáma |
| `Supplier` | Akitől érkezett |
| `Purchase Invoice` | A számla, amelyre vonatkozik, vagy hagyja az `Automatic` értéken |
| Sorok | Ugyanazok a cikkek vagy könyvelési számlák, mint a számlán, a visszavont mennyiségekkel és árakkal |
| `Also acts as goods receipt` | Visszaküldött készletcikkeknél: az áru ezzel a terhelési értesítővel kerül ki a készletéből |

Pozitív számokat adjon meg.

Ha használ áruátvételeket, és a visszaküldött árut annak idején áruátvétellel vette be, azt is megteheti, hogy az `Also acts as goods receipt` négyzetet üresen hagyja, és az áru távozását egy negatív mennyiségű áruátvétellel rögzíti.

A terhelési értesítő a saját nyilvántartására szolgál. A beszállítónak általában nem küldi el.

## Mit eredményez

Egy terhelési értesítő 100-ról, 10% adóval:

| Könyvelési számla | Tartozás | Követel |
|---|--:|--:|
| Fizetendő számlák (a beszállító) | 110.00 | |
| A költségszámla vagy a Rendelkezésre álló készlet | | 100.00 |
| Fizetendő adó | | 10.00 |

- Ha a számla kifizetetlen, az egyenlege csökken.
- Ha már kifizette, a beszállító tartozik Önnek. Az állapota `Overpaid` lesz. A jóváírást a következő számlája használja fel.

Ha a `Purchase Invoice` mezőben egy már kifizetett számlát választott, a jóváírás azon a számlán marad, és maga a számla mutat `Overpaid` állapotot. Hagyja a mezőt az `Automatic` értéken, ha azt szeretné, hogy a jóváírás a következő számlára kerüljön. Lásd: [Beszerzési számlák](/purchases/purchase-invoices/).

::: note Ha a beszerzés nem számlával történt
A terhelési értesítő az `Accounts payable` számlát csökkenti. Ha egyszerű kifizetéssel vásárolt, semmi sem ment át az `Accounts payable` számlán, ezért ne használjon terhelési értesítőt. Amikor a pénz visszaérkezik, rögzítsen pénzbevételt ugyanarra a költségszámlára vagy cikkre, mint a beszerzésnél.
:::

## A pénz visszakapása

Ha a beszállító visszatéríti a pénzt ahelyett, hogy jóváírást hagyna:

1. `Receipts` → `New Receipt`.
2. `Paid by`: `Supplier`, majd válassza ki a beszállítót.
3. Sor: `Accounts payable` → a beszállító. Összeg: a visszatérítés.
