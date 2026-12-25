---
title: "Befizetések fogadása"
description: "Rögzítse az ügyfél befizetését egy számlával szemben. Részfizetések, egy befizetés több számlára, előlegek, és hogyan párosítja a Manager magától a befizetéseket."
sourceHash: "1d26f8855b38"
---
Amikor az ügyfél kifizet egy számlát, Ön pénzbevételt rögzít. A pénzbevétel a `Accounts receivable` számlára kerül, nem bevételi számlára: az eladást már elszámolta, amikor kiállította a számlát. Ha újra értékesítésként rögzítené, kétszer számolná el.

## A gyors módszer

1. Nyissa meg a számlát a `View` gombbal.
2. Kattintson ide: `Copy to` → `New Receipt`.
3. A Manager kitölti az ügyfelet, a könyvelési számlát, a számlát és az esedékes egyenleget. Állítsa be a `Date` mezőt, válassza ki a bank- vagy készpénzszámlát a `Received in` mezőben, és módosítsa az összeget, ha részfizetésről van szó.
4. Kattintson a `Create` gombra.

## A hosszabb módszer

Új pénzbevételen:

1. `Paid by`: `Customer`, és válassza ki az ügyfelet.
2. A sorban `Account`: `Accounts receivable`.
3. Két további mező jelenik meg. `Customer`: válassza ki az ügyfelet. `Invoice`: válassza ki a számlát, vagy hagyja `Automatic` értéken.
4. Adja meg az összeget.

## Hogyan hat a könyvelésre

| Könyvelési számla | Tartozás | Követel |
|---|--:|--:|
| Készpénz és készpénz-helyettesítők (a bankszámla) | 1,100.00 | |
| Követelések/kinnlevőségek (az ügyfél) | | 1,100.00 |

Az eredményt nem érinti.

## Részfizetések

A ténylegesen beérkezett összeget adja meg. A számla állapota `Coming due` vagy `Overdue` marad, kisebb `Balance due` összeggel. A következő befizetést ugyanígy rögzítse.

## Egy befizetés több számlára

Két lehetőség van:

- vegyen fel egy-egy sort minden számlához, mindegyikben a `Accounts receivable` számlával, az ügyféllel, a számlával és az arra a számlára jutó összeggel; vagy
- használjon egyetlen sort, a `Invoice` mezőt hagyja `Automatic` értéken, és bízza a Managerre a pénz elosztását.

Egy `Customer Statements (Unpaid Invoices)` beszámolóból a `Copy to` → `New Receipt` olyan pénzbevételt hoz létre, amelyen minden kifizetetlen számlához tartozik egy sor.

## Automatikus párosítás

Ha egy ügyfél javára úgy ír jóvá pénzt, hogy nem nevez meg számlát, a Manager számolja el Ön helyett:

1. Az ügyfél kifizetetlen számláit **esedékesség** szerinti sorrendben veszi, a legkorábbival kezdve. Az azonos napon esedékes számlák a hivatkozási számuk sorrendjében következnek.
2. Kiegyenlíti az elsőt, a maradékot pedig átviszi a következőre.
3. Ami az összes számla kiegyenlítése után megmarad, az túlfizetésként az ügyfél folyószámláján marad, és a következő számlája használja fel.

Ha a sorban megnevez egy számlát, az adott összegre az felülírja ezt a szabályt.

Próbálja ki. Az alábbi ügyfélnek három kifizetetlen számlája van. Adjon meg egy beérkezett összeget, és nézze meg, hová kerül. Ezután a felül található „+ Hozzáadás” gombbal nevezzen meg egy számlát a pénzbevétel sorában.

<div data-widget="allocation"></div>

Ugyanez a párosítás érvényes azokra a jóváírásokra, amelyeken nincs számla kiválasztva, a beszerzési oldalon pedig a beszállítóknak teljesített kifizetésekre.

::: tip Mikor nevezze meg a számlát
Hagyja az „Önműködő” beállításon, ha az ügyfél egyszerűen kifizeti, amivel tartozik, a legrégebbivel kezdve. Nevezze meg a számlát, ha az ügyfél közli, melyiket fizeti, különösen ha egy régebbit vitat.
:::

## Előlegek és előre fizetés

Az ügyfél azelőtt fizet, hogy Ön számlázott volna.

1. Rögzítse a pénzbevételt ide: `Accounts receivable` → az ügyfél. Nincs számla, amelyet ki lehetne választani.
2. Az ügyfélnél az `Status` értéke `Overpaid` lesz, az egyenlege pedig negatív: Ön áruval vagy a pénze visszafizetésével tartozik neki.
3. Amikor kiállítja a számlát, a Manager automatikusan elszámolja rá az előleget.

Addig a pénz nem árbevétel. Ott van a bankszámláján, de tartozik vele az ügyfélnek.

Amire figyelni kell:

- **Ne válasszon `Item` értéket** az előleg sorában, még akkor sem, ha az előleg árura vonatkozik. A cikk eladást rögzítene. Az eladást később a számla rögzíti.
- **Adó.** Az előleghez általában nem tartozik `Tax Code`, mert még semmit sem teljesítettek. Egyes adóhatóságok azonban már a beérkezéskor megadóztatják az előleget. Nézzen utána az Önre vonatkozó szabálynak.
- **Valaki más fizeti az előleget.** A `Paid by` mezőt állítsa `Other` értékre, és írja be a befizető nevét. A `Accounts receivable` sorban ezután bármelyik ügyfelet kiválaszthatja.
- **Az előleget csak számla használja fel.** Ha az eladást később egyszerű pénzbevételként, közvetlenül egy bevételi számlára rögzíti, az előleg érintetlenül az ügyfél folyószámláján marad. Állítson ki számlát az eladásról, és arra a részre, amelyet az előleg nem fedezett, rögzítsen pénzbevételt a számlával szemben.
- **Az ügyfélnek régebbi kifizetetlen számlái vannak.** Az így rögzített előleget a Manager először azokra számolja el, a legkorábbi esedékességűvel kezdve, ami nem biztos, hogy megfelel a megállapodásuknak. Ennek megelőzésére tartsa az előleget a `Accounts receivable` számlán kívül, ahogyan a következő rész leírja.

### Az előleg elkülönítése

Ha az előleget nem nyelhetik el más számlák, vagy azt szeretné, hogy az előlegek külön összegként jelenjenek meg a mérlegben, tartsa [különleges számlán](/assets/special-accounts/).

1. Hozzon létre egy különleges számlát az ügyfél előlegéhez, egy kötelezettségek közé tartozó ellenőrzőszámla alatt, például „Ügyfelektől kapott előlegek” néven.
2. A pénzbevételt a `Accounts receivable` helyett erre a különleges számlára rögzítse. Az ügyfél számlái kifizetetlenek maradnak, a különleges számla pedig megmutatja, mennyit tart Önnél.
3. Amikor kiszámlázza a munkát, vegyen fel a számlára egy sort ugyanerre a különleges számlára, az előleg összegével negatív számként. A számla végösszege az, amit az ügyfélnek még fizetnie kell, a különleges számla pedig visszaáll nullára.

::: example
Egy ügyfél, akinek két kifizetetlen számlája van, 5,000 előleget fizet egy új rendelésre. Ha a `Accounts receivable` számlára rögzítené, az 5,000 a két régi számlát egyenlítené ki. A különleges számlára rögzítve a régi számlák esedékesek maradnak. A rendelést később 12,000-ért számlázza ki, egy második, −5,000 összegű sorral a különleges számlára, így a számla 7,000-et kér.
:::

Ez nem kötelező. A legtöbb vállalkozásnak elég a fenti egyszerű módszer.

## Túlfizetések

Ha az ügyfél többet fizet, mint amennyivel tartozik, azt rögzítse, amit kapott. A többlet túlfizetésként a folyószámláján marad. Hagyja meg a következő számlára, vagy [térítse vissza](/sales/credit-notes/).

## Ha a párosítás meglepetést okoz

### Egy új számla már részben ki van fizetve

Létrehoz egy számlát, és az `Balance due` összege azonnal kisebb a végösszegnél. Az ügyfélnek túlfizetése volt a folyószámláján, és a Manager felhasználta. Ez általában így helyes: ne kérjen az ügyféltől olyan pénzt, amely már Önnél van.

Ha nem számított túlfizetésre, derítse ki, honnan származik:

1. Kattintson a számla `Balance due` összegére. A lista megmutatja, melyik pénzbevételt vagy jóváírást számolta el rá a Manager.
2. A teljes képhez kattintson az ügyfél `Accounts receivable` összegére az `Customers` lapon, vagy készítsen róla `Customer Statements (Transactions)` beszámolót.

A szokásos okok:

| Ok | Megoldás |
|---|---|
| Az ügyfél valóban túlfizetett vagy előre fizetett | Semmi. Ez így helyes |
| Egy pénzbevételt rossz ügyfélhez rögzítettek | Szerkessze a pénzbevételt, és válassza ki a helyes ügyfelet |
| Egy adott számlának szánt pénzbevétel vagy jóváírás `Automatic` értéken maradt, és nem az a számla volt a legrégebbi | Szerkessze, és válassza ki a számlát |

### Egy számla állapota `Overpaid`

A számlára a végösszegénél többet számoltak el, ezért az `Balance due` összege negatív. Kattintson az `Balance due` összegére, hogy lássa mindazt, amit rá elszámoltak, majd szerkessze a hibás tranzakciót.

| Ok | Megoldás |
|---|---|
| Az ügyfél többet fizetett, mint a számla összege | Szerkessze a pénzbevételt, és bontsa két sorra: az egyik a számla összege a kiválasztott számlával, a másik a maradék, amelynél a `Invoice` mező `Automatic` értéken marad. A maradék az ügyfél többi kifizetetlen számlájára kerül, vagy túlfizetésként megmarad |
| Egy pénzbevétel rossz számlát nevez meg | Szerkessze a pénzbevételt, és válassza ki a helyeset |
| Egy jóváírás olyan számlát nevez meg, amelyet már kifizettek | Az ügyfél egyenlegével nincs baj. Ha azt szeretné, hogy a jóváírás más számlákra kerülhessen, szerkessze a jóváírást, és törölje az `Sales Invoice` mező tartalmát |
| Az egyik pénzbevételen megnevezett egy számlát, de az ügyfél egy másikra gondolt | Lásd a példát |

::: example Rossz számla megnevezése
Egy ügyfélnek két kifizetetlen számlája van: egy régebbi 5,000-ről és egy újabb 150-ről.

1. Befizet 150-et, de nem mondja meg, mire. Ön a régebbi számlával szemben rögzíti, amely így 4,850 esedékes összeget mutat.
2. Befizet 5,000-et, és közli, hogy a régebbi számlára szánja. Ön így rögzíti.

A régebbi számla állapota most `Overpaid`, 150-nel, az újabb pedig még mindig 150 esedékes összeget mutat, noha az ügyfél semmivel sem tartozik. Az első pénzbevétel volt a hiba. Szerkessze, és törölje a `Invoice` mező tartalmát. A Manager átteszi a 150-et arra a számlára, amelynek még szüksége van rá, és mindkettő állapota `Paid in full` lesz.
:::

A `Overpaid` állapotú számla nem jelenti azt, hogy az ügyfél teljes egyenlege hibás. Az ügyfél `Accounts receivable` összege mindkét esetben ugyanannyi. Azt jelenti, hogy a pénz rossz bizonylathoz van rendelve. Tisztázza ezeket, mielőtt kimutatásokat küld.

## Kiegyenlítés nem pénzzel

| Helyzet | Hogyan rögzítse |
|---|---|
| Az ügyfél árut küldött vissza, vagy engedményben állapodtak meg | [Jóváírás](/sales/credit-notes/) |
| Az ügyfél adót vont le a kifizetésből | [Forrásadó](/tax/withholding-tax/) |
| Ugyanannak a partnernek Ön beszállítóként tartozik, és megállapodnak a beszámításban | Naplóbejegyzés: tartozik `Accounts payable` → beszállító, követel `Accounts receivable` → ügyfél |
| A tartozást soha nem fogják megfizetni | Írja le: lásd [Naplóbejegyzések](/accountants/journal-entries/) |
| A bank díjat vont le a befizetésből | Két sor a pénzbevételen: `Accounts receivable` a számla teljes összegével, és egy negatív sor a díjról egy bankköltség-számlára |

## Bankszámlakivonat importálásával érkező befizetések

Amikor bankszámlakivonatot importál, az ügyfél befizetése nem kategorizált pénzbevételként érkezik. Kategorizálja ide: `Accounts receivable` → az ügyfél. A rendszeresen fizető ügyfeleknél ezt egy [banki szabály](/banking/bank-rules/) is elvégezheti.

## Ki fizetett már

- Az `Sales Invoices` lap: rendezze `Status` vagy `Days overdue` szerint.
- Az `Customers` lap: a `Accounts receivable` oszlop.
- `Reports` → `Aged Receivables`.
