---
title: "Bankszámlák és készpénzszámlák"
description: "Vegye fel bankszámláit, kasszáit és hitelkártyáit, és ismerje meg, milyen egyenlegeket mutat a Manager az egyes számlákhoz."
sourceHash: "cf1b30d7cb99"
---
A Managerben bank- vagy készpénzszámla minden olyan hely, ahol a vállalkozás pénzt tart: folyószámla, megtakarítási számla, bolti kassza, kézipénztár, fizetési szolgáltatás (például a PayPal) vagy hitelkártya. A Manager mindegyiket ugyanúgy kezeli.

Ha még nem tette meg, kapcsolja be a `Bank and Cash Accounts` lapot a `Customize` gombbal.

## Számla felvétele

1. Nyissa meg a `Bank and Cash Accounts` lapot, és kattintson az `New Bank or Cash Account` gombra.
2. Töltse ki az űrlapot, majd kattintson a `Create` gombra.

| Mező | Mit kell megadni |
|---|---|
| `Name` | Ahogyan a számlát nevezi, például „ANZ vállalkozói számla” vagy „Bolti kassza” |
| `Code` | Rövid kód, nem kötelező |
| `Currency` | Csak akkor jelenik meg, ha vannak külföldi pénznemei. Az alappénznemhez hagyja üresen |
| `Division` | Csak akkor jelenik meg, ha részlegeket használ |
| `Control account` | Csak akkor jelenik meg, ha egyéni ellenőrzőszámlákat hozott létre a bankszámlákhoz. Ezzel mutathat ki egy hitelkártyát kötelezettségként: lásd [Ellenőrzőszámlák](/accountants/control-accounts/) |
| `International Bank Account Number (IBAN)` | Jelölje be, ha rögzíteni szeretné az IBAN-számot |
| `Can have pending transactions` | Jelölje be azoknál a számláknál, ahol egy kifizetést még azelőtt rögzíthet, hogy a bank feldolgozná. Magyarázat lejjebb |
| `Credit limit` | Jelölje be, ha folyószámlahitel-keretet vagy kártyalimitet szeretne rögzíteni |
| `Inactive` | A megszüntetett számlát elrejti a listákból |

Az új számla egyenlege nulla. A számlán már meglévő pénzt a `Settings` → `Starting Balances` → `Bank and Cash Accounts` menüpontban adhatja meg. Lásd [Nyitóegyenlegek](/accountants/starting-balances/).

::: note Csak a vállalkozás számláit vegye fel
Ne vegyen fel olyan személyes bankszámlát vagy személyes kártyát, amelyet csak alkalmanként használ a vállalkozás céljaira. Amit ilyennel vásárolt, azt inkább [költségelszámolásként](/purchases/expense-claims/) rögzítse.
:::

Az első számla felvételekor két számla jön létre a számlatükörben: a `Cash & cash equivalents`, amely a mérlegben az összes bank- és készpénzszámlát összesíti, valamint a `Inter Account Transfers`, amelyről a [Számlák közötti átutalások](/banking/transfers/) című útmutató szól.

## Bejövő és kimenő pénz

A bank- vagy készpénzszámla mozgásait három lap rögzíti:

| Lap | Mit rögzít |
|---|---|
| `Receipts` | A beérkezett pénzt |
| `Payments` | A kifizetett pénzt |
| `Inter Account Transfers` | Az egyik saját számláról a másikra áttett pénzt |

Lásd [Pénzbevételek és kifizetések](/banking/receipts-and-payments/).

## Az oszlopok

| Oszlop | Jelentése |
|---|---|
| `Uncategorized Receipts`, `Uncategorized Payments` | Importált tranzakciók, amelyekhez még könyvelési számlát kell rendelni. Kattintson a számra, hogy elintézze őket |
| `Cleared balance` | A bank által már feldolgozott tranzakciók összege. Ennek egyeznie kell a bankszámlakivonattal |
| `Pending deposits` | Olyan pénz, amelyet beérkezettként rögzített, de a bank még nem dolgozott fel |
| `Pending withdrawals` | Olyan kifizetések, amelyeket rögzített, de a bank még nem dolgozott fel |
| `Actual balance` | `Cleared balance` + `Pending deposits` − `Pending withdrawals`. Ennyi lesz a számlán, ha minden tétel teljesül. Ez a könyvek szerinti egyenleg |
| `Last Bank Reconciliation` | A számla legutóbbi egyeztetésének dátuma |

Az `Edit columns` gombbal választhatja ki, melyik oszlop látszódjon.

## Függőben lévő és rendezett tranzakciók

Egyes tranzakciókhoz idő kell. Ön 28-án kiállít egy csekket, a beszállító pedig 4-én váltja be. Pénteken kártyás fizetéseket fogad el, a pénz viszont hétfőn érkezik meg a számlájára.

Ha a számlán be van jelölve a `Can have pending transactions` beállítás, akkor a számla minden pénzbevételén, kifizetésén és átutalásán megjelenik a `Cleared` mező:

| Választás | Jelentése |
|---|---|
| `On the same date` | A bank a tranzakció napján dolgozta fel |
| `On a later date` | Adja meg azt a dátumot, amikor a tétel megjelent a bankszámlakivonaton. Amíg még vár rá, hagyja üresen a dátumot: a tranzakció ilyenkor `Pending` állapotú |

A könyvekben a tranzakció a saját dátumától számít. A bankszámlakivonattal való egyeztetésben viszont a rendezés dátumától, vagyis attól a naptól, amikor a bank feldolgozta. Ettől a különbségtől működik a [banki egyeztetés](/banking/reconciliation/).

Bolti kasszánál hagyja bejelöletlenül a `Can have pending transactions` beállítást. A készpénz sosincs függőben. Akkor is bejelöletlenül hagyhatja, ha egy bankszámlát kizárólag kivonatok importálásával tölt fel: az importált tranzakciók mindig a saját dátumukon rendezettek.

### Amikor egy függőben lévő tranzakció teljesül

A `Bank and Cash Accounts` lapon kattintson a számla `Pending deposits` vagy `Pending withdrawals` oszlopában álló összegre. A Manager felsorolja a még várakozó tranzakciókat. Kattintson a `Edit` gombra annál, amelyik megérkezett a bankba, és adja meg a kivonaton szereplő dátumot.

## Készpénzszámlák

Hozzon létre egy készpénzszámlát minden olyan helyhez, ahol készpénzt tart: „Bolti kassza”, „Kézipénztár”. A készpénzes értékesítést a kasszába érkező pénzbevételként rögzítse, a napi bevétel bankba történő befizetését pedig a kasszáról a bankszámlára irányuló számlaközi átutalásként.

Rendszeresen számolja meg a készpénzt, és vesse össze a Managerben látható egyenleggel. Ha eltérnek, rögzítsen kifizetést (pénztárhiány) vagy pénzbevételt (pénztártöbblet) egy erre szolgáló könyvelési számlára, például „Pénztárhiány és -többlet” néven.

## Hitelkártyák

A vállalkozás hitelkártyája negatív egyenlegű bankszámla. A vásárlások a kártyáról teljesített kifizetések, tehát az egyenleg csökken. A visszatérítések és a kártyatartozás kiegyenlítése visszaemelik.

1. Vegye fel a kártyát bankszámlaként. A kártya limitjének rögzítéséhez jelölje be a `Credit limit` mezőt.
2. Minden vásárlást a kártyáról teljesített kifizetésként rögzítsen.
3. A kártyatartozás kiegyenlítését a bankszámláról a kártyára irányuló számlaközi átutalásként rögzítse.

Ha a kártyán már volt tartozása, amikor elkezdte használni a Managert, a nyitóegyenlegét negatív összegként adja meg.

A kártyát kétféleképpen mutathatja ki a mérlegben. Mindkettő helyes.

| Hol jelenik meg a kártya | Hogyan | Mire jó |
|---|---|---|
| A `Cash & cash equivalents` soron belül, azt csökkentve | Ne tegyen semmit. Ez az alapértelmezés | Egy pillantással látja, mennyi pénze marad a kártya kiegyenlítése után |
| Kötelezettségként | Hozzon létre a kötelezettségek alatt egy egyéni ellenőrzőszámlát a bankszámlákhoz, például „Hitelkártyák” néven, és válassza ki a kártya `Control account` mezőjében. Lásd [Ellenőrzőszámlák](/accountants/control-accounts/) | Külön látja, mije van és mivel tartozik. Akkor jobb, ha nem egyenlíti ki a kártyát minden hónapban |

A `Bank and Cash Accounts` lapon a kártya egyenlege mindkét esetben negatív. Az `Summary` lapon a kötelezettségek alatt ugyanez az egyenleg pozitív összegű tartozásként jelenik meg.

## Kivonatok importálása gépelés helyett

Ha a bankjától letölthetők a kivonatok, importálhatja őket, és kategorizálhatja a sorokat, ahelyett hogy minden pénzbevételt és kifizetést kézzel vinne be. Lásd [Bankszámlakivonatok importálása](/banking/import-bank-statements/).
