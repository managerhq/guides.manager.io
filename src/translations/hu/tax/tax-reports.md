---
title: "Adóbeszámolók és az adó befizetése"
description: "Kérje le az adóbevallás számait, ellenőrizze őket, és rögzítse az adóhatóságnak teljesített befizetést."
navTitle: "Adóbeszámolók"
sourceHash: "b35b156167b0"
---
Minden adómegállapítási időszak végén két dologra van szüksége: a bevallásba kerülő számokra, valamint a befizetés vagy a visszatérítés rögzítésére.

## A beszámolók

A `Reports` lapon találhatók, az `Tax Codes` címsor alatt, amint van legalább egy adókódja (a Manager képernyőin a neve „Adó azonosító”).

| Beszámoló | Mit mutat | Mire használja |
|---|---|---|
| `Tax Summary` | Adókódonként: az értékesítés után beszedett adó, a beszerzések után megfizetett adó és a nettó összeg | A bevallás fő számai |
| `Tax Audit` | Adókódonként: a nettó értékesítés és beszerzés, valamint az adó, lefúrással minden egyes tranzakcióig | A számok ellenőrzése és a velük kapcsolatos kérdések megválaszolása |
| `Tax Totals` | Adókódonként és összetevőnként: adó nélküli összeg, adó, adóval növelt összeg | Olyan bevallások, amelyek az adóköteles forgalmat kérik |
| `Tax Transactions` | Az időszak minden adózott sora | Teljes lista, áttekintéshez vagy exportáláshoz |
| `Tax Reconciliation` | Az adószámlák: nyitóegyenleg, az adókódokból keletkező adó, befizetések és visszatérítések, záróegyenleg | Annak igazolása, hogy a mérleg egyezik a bevallásaival |
| `Taxable Sales per Customer` | Az adóköteles értékesítés ügyfelenként csoportosítva | Olyan bevallások, amelyek felsorolják az ügyfeleket |
| `Taxable Purchases per Supplier` | Az adóköteles beszerzés beszállítónként csoportosítva | Olyan bevallások, amelyek felsorolják a beszállítókat |

## Beszámoló létrehozása

1. Kattintson a beszámoló nevére, majd az `New Report` gombra.
2. Adja meg az időszakot a `From` és a `To` mezőben.
3. Válassza ki a `Accounting method` értékét:
   - `Accrual basis`: az adó a számla keltének napján számít.
   - `Cash basis`: az adó akkor számít, amikor a számlát kifizetik, a kifizetett összeg arányában.
4. Kattintson a `Create` gombra.

A beszámolókat a Manager elmenti. A következő időszakban nyissa meg az előző időszak beszámolóját, kattintson a `Clone` gombra, és írja át a dátumokat.

## Ellenőrzés a benyújtás előtt

1. **Ürítse ki a `Suspense` számlát**, és kategorizálja az összes importált banki tranzakciót. Aminek nincs kategóriája, annak adókódja sincs.
2. **Nyissa meg az `Tax Audit` beszámolót**, és fussa át az egyes kódok tranzakcióit. Keresse az értékesítési típusú kóddal rögzített beszerzéseket, valamint a nagy vagy szokatlan összegeket.
3. **Keresse a hiányzó kódokat.** Az `Summary` lapon kattintson egy bevételi számla egyenlegére, és ellenőrizze, hogy minden sor, amelyet adónak kell terhelnie, kapott-e adókódot.
4. **Egyeztessen.** Az `Tax Reconciliation` beszámolóban a `Tax payable` záróegyenlegének meg kell egyeznie azzal az összeggel, amelyet most készül befizetni, plusz mindazzal, ami a korábbi időszakokból még kifizetetlen.

## A befizetés rögzítése

Amikor befizeti az adót az adóhatóságnak:

1. `Payments` → `New Payment`.
2. `Paid from`: az Ön bankszámlája. `Payee`: `Other`, az adóhatóság.
3. Sor: `Account` `Tax payable`. Összeg: amennyit befizetett. **Adókód nélkül.**

| Könyvelési számla | Tartozás | Követel |
|---|--:|--:|
| Fizetendő adó | 1,850.00 | |
| Készpénz és készpénz-helyettesítők | | 1,850.00 |

Az adóhatóságtól kapott visszatérítés ugyanígy a `Tax payable` számlára könyvelt pénzbevétel.

A befizetés után a `Tax payable` számlán már csak az az adó szerepelhet, amely a kifizetett időszak vége óta keletkezett.

## Kerekítés és helyesbítések

A bevallásokat gyakran egész egységekre kerekítik. Ha 1,850-et fizet be, a könyvek szerint pedig 1,850.37 a tartozás, a 0.37 a `Tax payable` számlán marad. Vezesse ki egy kis összegű naplóbejegyzéssel egy költség- vagy bevételi számlára.

Az adóhatóság által felszámított bírság és kamat nem adó: költségszámlára könyvelje, ne a `Tax payable` számlára.

## Az időszak zárolása

A benyújtás után állítsa a [zárolás dátumát](/accountants/lock-date/) az időszak utolsó napjára, hogy a bevallott számok ne változhassanak meg.

## Országspecifikus bevallások

Egyes országok bevallásaiban olyan rovatok vannak, amelyek nem feleltethetők meg egy az egyben az adókódoknak. Nézze meg a felső sávon a `Extensions` pontban, mi érhető el az országához: több bővítmény munkalapot vagy a hivatalos elrendezésű bevallást is ad. Lásd [Bővítmények](/customize/extensions/).
