---
title: "Az első tranzakciók"
description: "Félórás bevezető. Vegyen fel egy bankszámlát, rögzítsen egy kifizetést és egy pénzbevételt, számlázzon egy ügyfélnek, kapja meg a pénzét, és olvassa le az eredményt az Összesítés lapon."
sourceHash: "a1d2e2c4a81c"
---
Ez a bevezető egy új, üres céget vezet végig azon, amit a legtöbb vállalkozás hetente csinál. Ha szeretné, használjon tesztcéget: hozzon létre egyet „Gyakorlás” néven a `Businesses` képernyőn, és utána távolítsa el. Lásd: [Gyakorlás egy tesztcégben](/start/practice-business/).

## 1. Kapcsolja be a lapokat

Kattintson a `Customize` gombra, és jelölje be a következőket: `Bank and Cash Accounts`, `Receipts`, `Payments`, `Customers` és `Sales Invoices`. Kattintson a `Update` gombra.

## 2. Vegyen fel egy bankszámlát

1. Nyissa meg a `Bank and Cash Accounts` lapot, és kattintson az `New Bank or Cash Account` gombra.
2. A `Name` mezőbe írja be, hogyan nevezi a számlát, például „Céges folyószámla”.
3. Kattintson a `Create` gombra.

A számla nulláról indul. Ha a valódi számláján már van pénz, azt a `Settings` → `Starting Balances` alatt közölheti a Managerrel. Lásd: [Nyitóegyenlegek](/accountants/starting-balances/). Ebben a bevezetőben hagyja nullán.

Most nézze meg az `Summary` lapot. Az `Assets` alatt új sor jelent meg: `Cash & cash equivalents`. Ezt a számlát a Manager vette fel Ön helyett.

## 3. Rögzítse a tulajdonos által betett pénzt

Üres számláról nem lehet költeni, ezért először rögzítse a tulajdonos pénzét.

1. A `Customize` gombbal kapcsolja be a `Capital Accounts` lapot, nyissa meg, kattintson az `New Capital Account` gombra, írja be a tulajdonos nevét, és kattintson a `Create` gombra.
2. Nyissa meg a `Receipts` lapot, és kattintson az `New Receipt` gombra.
3. Állítsa be a `Date` mezőt. A `Received in` mezőben válassza ki a bankszámláját.
4. Az első sorban a `Account` mezőben válassza a `Capital Accounts` lehetőséget, majd válassza ki a tulajdonost.
5. Összegnek írjon be 5,000-et. Kattintson a `Create` gombra.

Az `Summary` lapon a `Cash & cash equivalents` 5,000.00, és ugyanennyi a `Capital Accounts` a `Equity` alatt. Az eredmény még nulla: a tulajdonos pénze nem bevétel.

## 4. Hozzon létre egy költségszámlát, és fizessen ki egy számlát

A Managerben nincs előre elkészített lista a bevétel- és költségszámlákról. Azokat hozza létre, amelyekre a vállalkozásának szüksége van.

1. Nyissa meg a `Settings` → `Chart of Accounts` elemet.
2. Az `Profit and Loss Statement` oldalán kattintson az `New Account` gombra.
3. Adja neki a „Bérlés” nevet, és kattintson a `Create` gombra. Tegye ugyanezt az „Értékesítés” és az „Irodaszerek” számlával.

Most fizesse ki a bérleti díjat:

1. Nyissa meg a `Payments` lapot, és kattintson az `New Payment` gombra.
2. Állítsa be a `Date` mezőt, és a `Paid from` mezőben válassza ki a bankszámlát.
3. A `Payee` mezőben válassza az `Other` lehetőséget, és írja be a bérbeadó nevét.
4. A sorban a `Account` mezőben válassza a `Rent` számlát, és írjon be 800-at.
5. Kattintson a `Create` gombra.

Az `Summary` most a költségek között a `Rent` számlán 800.00-t, 800.00 nettó veszteséget és a bankban 4,200.00-t mutat.

## 5. Számlázzon egy ügyfélnek

1. Nyissa meg az `Customers` lapot, kattintson az `New Customer` gombra, írjon be egy nevet, és kattintson a `Create` gombra.
2. Nyissa meg az `Sales Invoices` lapot, és kattintson az `New Sales Invoice` gombra.
3. Állítsa be a `Issue date` mezőt, és válassza ki az ügyfelet az `Customer` mezőben.
4. A sorban töltse ki a `Description` mezőt, a `Account` mezőben válassza az `Sales` számlát, a `Qty` mezőbe írjon 1-et, az `Unit price` mezőbe pedig 1,500-at.
5. Kattintson a `Create` gombra.

Most úgy látja a számlát, ahogyan az ügyfél fogja. Az elküldéséhez használja a `Print`, a `PDF` vagy az `Email` gombot.

Ellenőrizze az `Summary` lapot: a `Accounts receivable` 1,500.00, és az `Sales` is 1,500.00. Az eredménye 700.00 nyereség, a bankszámla egyenlege pedig nem változott. Az értékesítés a számla keltétől számít, akár kifizették már, akár nem.

Az `Sales Invoices` listában a számla `Balance due` oszlopában 1,500.00 áll.

## 6. Kapja meg a pénzét

1. Nyissa meg a számlát a `View` gombbal.
2. Kattintson a `Copy to` gombra, majd az `New Receipt` lehetőségre.
3. A Manager kitölti az ügyfelet, a `Accounts receivable` számlát, a számlát és a még fennálló tartozás összegét. A `Received in` mezőben válassza ki a bankszámlát, és állítsa be a `Date` mezőt.
4. Kattintson a `Create` gombra.

A számla állapota most `Paid in full`. Az `Summary` lapon a `Accounts receivable` újra nulla, a bankban pedig 5,700.00 van. Az eredmény továbbra is 700.00, mert a befizetés csak az egyik eszközt (egy Önnel szemben fennálló tartozást) változtatta át egy másikká (pénzzé).

## 7. Olvassa le az eredményt

Az `Summary` lapján ennek kell állnia:

| Mérleg | | Eredménykimutatás | |
|---|--:|---|--:|
| Készpénz és készpénz-helyettesítők | 5,700.00 | Értékesítés | 1,500.00 |
| Tőkeszámlák | 5,000.00 | Bérlés | 800.00 |
| Felhalmozott eredmény | 700.00 | Nettó nyereség (veszteség) | 700.00 |

A `Retained earnings` a Manager elnevezése arra a nyereségre, amelyet a vállalkozás megtartott. Mindig megegyezik az eddigi teljes eredménnyel, ezért a mérleg egyezik: 5,700 eszköz, szemben a tulajdonostól származó 5,000-rel és a megkeresett 700-zal.

Kattintson bármelyik számra. Mindegyik megnyitja a mögötte álló tranzakciókat.

## Amit megtanult

- A beérkező pénz **pénzbevétel**. A kimenő pénz **kifizetés**. Mindkettőhöz kell egy bankszámla vagy készpénzszámla, és egy számla, amely megmondja, mire szólt.
- Az **értékesítési számla** a számlázás napján rögzíti a bevételt, és vele az ügyfél tartozását. A `Accounts receivable` számlára rögzített **pénzbevétel** megszünteti a tartozást.
- Egyes számlákat a Manager hoz létre. A bevétel- és költségszámlákat Ön hozza létre.
- Az `Summary` mindig a pillanatnyi helyzetet mutatja. Semmit sem kell külön lekönyvelni vagy lezárni.

## Merre tovább

- [Beállítás éles használatra](/start/setup-checklist/)
- [Bankszámlák és készpénzszámlák](/banking/bank-accounts/)
- [Értékesítési számlák](/sales/sales-invoices/)
- [Számvitel tíz percben](/concepts/the-big-picture/), ha a fenti szavak újak voltak Önnek
