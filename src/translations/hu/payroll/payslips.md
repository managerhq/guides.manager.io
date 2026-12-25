---
title: "Bérelszámolások"
description: "Állítsa be a bérelszámolás-tételeket, készítsen bérelszámolást, fizesse ki az alkalmazottat, és fizesse be, amit levont. Kidolgozott példával."
sourceHash: "594e5123bd7a"
---
A bérelszámolás azt mutatja meg, mennyit keresett az alkalmazott egy bérfizetési időszakban, mennyit vontak le belőle, és mennyit kap kézhez. A könyvelésében a bérköltséget rögzíti, valamint azt, amivel Ön az alkalmazottnak, az adóhatóságnak és másoknak tartozik.

A bérelszámolás nem mozgat pénzt. Az alkalmazott kifizetése külön lépés.

::: note A Manager nem számít adót
A Manager nem ismeri az Ön országának jövedelemadó-tábláit és társadalombiztosítási járulékkulcsait. A levonásokat Ön számítja ki, vagy az adóhatóság kalkulátorát használja, és beírja az összegeket. Nézze meg a felső sávon a `Extensions` menüpontot: egyes országokhoz van bérszámfejtési bővítmény.
:::

## 1. A bérelszámolás-tételek beállítása

A bérelszámolás-tételek az építőelemek: azok a járandóság-, levonás- és hozzájárulásfajták, amelyek a bérelszámolásain megjelennek. Egyszer kell beállítani őket a `Settings` → `Payslip Items` menüpontban.

| Típus | Mi ez | Példák | Ön választja ki |
|---|---|---|---|
| Járandóságok (a képernyőn: „Bevételek”) | Amit az alkalmazott megkeres | Havibér, órabér, túlóra, prémium, jutalék | Egy költségszámlát, például „Bérek” |
| Levonások | Amit az alkalmazott béréből levonnak | Levont jövedelemadó, munkavállalói nyugdíjjárulék, kölcsöntörlesztés | Általában egy kötelezettségszámlát, például „Fizetendő béradók” |
| Hozzájárulások | Amit Ön fizet az alkalmazott bérén felül | Munkáltatói nyugdíjjárulék, munkáltatói társadalombiztosítási járulék | Egy költségszámlát és egy kötelezettségszámlát |

Először hozza létre a számlákat a [számlatükörben](/accountants/chart-of-accounts/). Jellemző számlák:

- Költségek: „Bérek és fizetések”, „Munkáltatói nyugdíjjárulék”
- Kötelezettségek: „Fizetendő béradók”, „Fizetendő nyugdíjjárulék”

Az a tétel, amelyhez nincs számla rendelve, a `Suspense` számlára küldi az összegeit.

Néhány szempont, amely segít a tételek és a számlák megválasztásában:

- **A tételeket az alkalmazott látja. A számlákat Ön látja.** Több tétel is használhatja ugyanazt a számlát. Az „Alapbér”, a „Szabadságra járó bér” és a „Túlóra” mind mehet a „Bérek és fizetések” számlára, vagy mindegyik a saját számlájára, ha külön szeretné látni őket az eredménykimutatásban. Nézzen utána, hogy az adóhatósága előírja-e egyes bérfajták elkülönített bevallását.
- **A levonás számláját annak alapján válassza ki, hogy ki kapja a pénzt.** Az adó az adóhatósághoz, a szakszervezeti tagdíj a szakszervezethez kerül, ezek tehát kötelezettségszámlák. Az a levonás, amelyet maga a vállalkozás tart meg, például egy munkavállalói kölcsön törlesztése, arra az eszközszámlára kerül, amely a kölcsönt tartalmazza. Lásd [Előlegek és kölcsönök a munkatársaknak](/payroll/employees/#advances-and-loans-to-staff).
- **A hozzájárulás egyszerre költség és tartozás.** Az alkalmazott bérén felül fizeti, tehát költség. Még nem fizette be, tehát kötelezettség is. Ezért van a hozzájárulás-tételnek két számlája. A munkáltató és a munkavállaló nyugdíjjáruléka használhatja ugyanazt a kötelezettségszámlát, mivel mindkettő ugyanahhoz a pénztárhoz kerül.
- **Régi tételek.** Jelölje be az `Inactive` négyzetet azon a tételen, amelyet már nem használ. A korábbi bérelszámolásokon megmarad.

## 2. Bérelszámolás készítése

Kapcsolja be a `Payslips` lapot a `Customize` gombbal. Kattintson az `New Payslip` gombra.

| Mező | Mit kell megadni |
|---|---|
| `Date` | A bérfizetés napja vagy a bérfizetési időszak utolsó napja |
| `Reference` | Nem kötelező |
| `Employee` | Kinek szól |
| `Description` | Például „Márciusi bér” |
| `Earnings` sorai | `Item`, nem kötelező `Description`, `Units` és díjtétel (például órák × órabér; havibérnél 1 × az összeg) |
| `Deductions` sorai | `Item`, `Amount` |
| `Contributions` sorai | `Item`, `Amount` |
| `Show totals for the period` | Az év eleje óta göngyölített összegeket nyomtatja a bérelszámolásra. Adja meg a dátumot, amelytől az összegek számítanak |

Kattintson a `Create` gombra. A bérelszámoláson megjelenik a `Gross pay`, a `Deduction`, a `Net pay` és a `Contribution`.

- **Bruttó fizetés** = az összes járandóság
- **Nettó fizetés** = bruttó fizetés − levonások. Ezt kapja kézhez az alkalmazott.
- A **hozzájárulások** nem változtatják meg a nettó fizetést.

## 3. Kidolgozott példa

Maria havi 3,000-et keres. Ön 450 jövedelemadót és 150 nyugdíjjárulékot von le tőle. Ezen felül Ön 240-nel járul hozzá a nyugdíjához.

| | Összeg |
|---|--:|
| Járandóság: Havibér | 3,000.00 |
| Levonás: Jövedelemadó | 450.00 |
| Levonás: Nyugdíjjárulék (munkavállalói) | 150.00 |
| **Nettó fizetés** | **2,400.00** |
| Hozzájárulás: Nyugdíjjárulék (munkáltatói) | 240.00 |

Így hat a bérelszámolás a könyvelési számláira:

| Könyvelési számla | Tartozás | Követel |
|---|--:|--:|
| Bérek és fizetések | 3,000.00 | |
| Munkáltatói nyugdíjjárulék | 240.00 | |
| Fizetendő béradók | | 450.00 |
| Fizetendő nyugdíjjárulék | | 390.00 |
| Munkavállalói elszámolószámla (Maria) | | 2,400.00 |

Az Ön havi bérköltsége 3,240. Mariának 2,400-zal, az adóhatóságnak 450-nel, a nyugdíjpénztárnak 390-nel tartozik.

## 4. Az alkalmazott kifizetése

A kifizetést háromféleképpen indíthatja el. Mindegyik ugyanazzal a könyveléssel végződik.

| Helyzet | Teendő |
|---|---|
| Egy bérelszámolás egy alkalmazottnak | Nyissa meg a bérelszámolást, és kattintson a `Copy to` → `New Payment` lehetőségre. A sor kitöltve jelenik meg: `Employee clearing account`, az alkalmazott és a nettó fizetés. Válassza ki a bankszámlát a `Paid from` mezőben |
| Mindenki egyszerre, a bérfizetés napján | Az `Employees` lapon nyissa meg a `Amount to pay` listát, és kattintson az `New Payment` gombra. A kifizetésben minden alkalmazotthoz, akinek tartozik, egy sor tartozik a tartozás összegével. A `Payee` mezőbe írjon például annyit: „Bérfizetés” |
| Kézzel | `Payments` → `New Payment`. `Paid from`: az Ön bankszámlája. Sor: `Account` `Employee clearing account`, majd az alkalmazott. Összeg: amennyit kifizet |

Ha egy alkalmazottnak több bérelszámolás alapján, vagy költségelszámolások miatt is tartozik, a teljes egyenlegét egy sorban fizesse ki. Kattintson az egyenlegre az `Employees` lapon, hogy lássa, miből áll.

A kifizetés rögzítése nem küld pénzt. A banki átutalásokat is indítsa el, a csekkeket is állítsa ki, vagy a bérborítékokat is töltse meg.

| Könyvelési számla | Tartozás | Követel |
|---|--:|--:|
| Munkavállalói elszámolószámla (Maria) | 2,400.00 | |
| Készpénz és készpénz-helyettesítők | | 2,400.00 |

Maria egyenlege ismét nulla.

::: warning A kifizetett bért ne rögzítse költségként
A költséget már a bérelszámolás rögzítette. Ha a kifizetés is a „Bérek” számlára megy, a bérköltsége megduplázódik, a `Employee clearing account` egyenlege pedig egyre csak nő. A munkatársaknak teljesített kifizetések a `Employee clearing account` számlára kerülnek.
:::

## 5. A levonások befizetése

Amikor befizeti az adót az adóhatóságnak, rögzítsen kifizetést a „Fizetendő béradók” számlára. Amikor fizet a nyugdíjpénztárnak, rögzítsen kifizetést a „Fizetendő nyugdíjjárulék” számlára. Ezeknek a számláknak minden befizetés után nullára kell visszaállniuk.

## Ismétlődő bérelszámolások

Azoknak a havibéres munkatársaknak, akiknek a bérelszámolása minden hónapban ugyanaz, állítson be ismétlődő bérelszámolást a `Settings` → `Recurring Transactions` menüpontban. Lásd [Ismétlődő tranzakciók](/customize/recurring-transactions/).

## Bérelszámolások elküldése

A bérelszámolás megtekintő képernyőjén használja a `Print`, a `PDF` vagy az `Email` gombot. Ha egy teljes bérfizetés összes bérelszámolását egyszerre szeretné kinyomtatni, használja a `Batch View` funkciót a `Payslips` lapon.

## Projektek és részlegek

A járandóságok soraihoz megadható `Project` és `Division`, így a bérköltség egy munkára vagy egy részlegre terhelhető.

## Gyakori kérdések

**Egy alkalmazott rossz összeget kapott.** Szerkessze a bérelszámolást. Az egyenlege megmutatja a különbözetet, amelyet a következő kifizetéssel rendezhet.

**Szabadságra járó bér, betegszabadságra járó bér, pótlékok.** Hozzon létre járandóságtételt minden fajtához, amelyet külön szeretne látni a bérelszámolásokon és a `Payslip Summary` beszámolóban.

**Adóköteles, de nem készpénzben adott juttatások.** Vegye fel őket járandóságtételként, és ugyanezt az összeget vonja le egy levonástétellel, így a nettó fizetés nem változik, az adóhoz szükséges összesítések viszont helyesek.

**Alvállalkozók.** Az az alvállalkozó, aki számlát állít ki Önnek, beszállító, nem alkalmazott.
