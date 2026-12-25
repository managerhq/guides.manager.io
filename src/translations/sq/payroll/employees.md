---
title: "Punonjësit"
description: "Shtoni personat që paguani dhe kuptoni gjendjen që Manager mban për secilin."
sourceHash: "8b2e4ff1237c"
---
Skeda `Employees` mban personat në listën tuaj të pagave. Për secilin Manager mban një gjendje të vazhdueshme: sa u detyrohet biznesi atyre, ose sa i detyrohen ata biznesit.

Aktivizoni `Employees` me `Customize`.

## A ju duhet kjo skedë?

::: note Kush quhet punonjës
Këtë e vendos ligji vendas. Dikush që paguhet rregullisht mund të jetë megjithatë ortak ose pronar i vetëm, pagesa e të cilit është [tërheqje](/assets/capital-accounts/), ose nënkontraktor, i cili është [furnitor](/purchases/suppliers/). Regjistrojeni një person si punonjës kur ajo që i paguani është pagë.
:::

Nëse pagat i llogarit një shërbim pagash ose kontabilisti juaj, i cili mban edhe të dhënat për çdo person, mund të mos keni fare nevojë për `Employees` ose `Payslips`. Në vend të tyre, regjistrojeni çdo pagesë pagash si disa shuma të përgjithshme, sipas shifrave që ju jep shërbimi: pagat e paguara, si dhe tatimi dhe shumat e tjera të derdhura. Kjo është zgjedhja më e thjeshtë atje ku rregullat e pagave janë të ndërlikuara ose ndryshojnë shpesh.

Përdorini këto skeda kur doni që Manager të prodhojë listëpagesa dhe të mbajë një gjendje për çdo person.

## Shtoni një punonjës

Hapni `Employees`, klikoni `New Employee`, plotësoni formularin dhe klikoni `Create`.

| Fusha | Çfarë bën |
|---|---|
| `Name` | Shtypet në listëpagesa |
| `Code` | Opsionale: një numër punonjësi |
| `Address` | Shtypet në listëpagesa |
| `Email` | Përdoret kur i dërgoni listëpagesat me email |
| `Currency` | Nëse punonjësi paguhet në valutë të huaj |
| `Division` | Nëse përdorni sektorë |
| `Control account` | Nëse keni krijuar llogari kontrolli të përshtatura për punonjësit |
| `Inactive` | Fsheh dikë që është larguar. Historiku i tij mbetet. Hiqjani shenjën nëse kthehet |

Nëse ditën që filluat të përdornit Manager i kishit borxh paga një punonjësi, ose ai ju kishte borxh para, regjistrojeni këtë te `Settings` → `Starting Balances` → `Employees`. Shihni [Gjendjet fillestare](/accountants/starting-balances/).

## Gjendja e punonjësit

Gjendja e çdo punonjësi mbahet në një llogari me emrin `Employee clearing account`, e cila shfaqet në bilancin tuaj te detyrimet.

| Çfarë ndodh | Efekti mbi gjendjen |
|---|---|
| Lëshoni një listëpagesë | Rritet me pagën neto: ju i keni borxh atij |
| I paguani pagën | Ulet |
| Ai kërkon rimbursimin e shpenzimeve që i ka paguar vetë | Rritet |
| I jepni një paradhënie | Ulet, ndoshta edhe nën zero: ai ju ka borxh juve |

Lista tregon gjendjen dhe një status:

| `Status` | Kuptimi |
|---|---|
| `Paid` | Gjendja është zero |
| `Unpaid` | Ju i keni borxh punonjësit |
| `Paid in advance` | Punonjësi ju ka borxh juve, ose është paguar përpara listëpagesës |

Klikoni mbi një gjendje për të parë listëpagesat dhe pagesat që qëndrojnë pas saj.

Butoni `Amount to pay` rendit çdo punonjës të cilit i keni borxh para, gjë që është e dobishme ditën e pagave.

## Rutina e zakonshme

1. **Krijoni një listëpagesë** për çdo punonjës për periudhën e pagës. Kjo regjistron koston e pagave dhe atë që keni borxh. Shihni [Listëpagesat](/payroll/payslips/).
2. **Paguani** çdo punonjës. Regjistroni një pagesë me `Employee clearing account` dhe punonjësin në rresht.
3. **Paguajini autoritetit tatimor** dhe fondeve të pensioneve shumat që keni mbajtur.

## Paradhënie dhe hua për personelin

Për të dhënë një paradhënie, regjistroni një pagesë te `Employee clearing account` → punonjësi. Statusi i tij bëhet `Paid in advance`. Listëpagesa e radhës e zvogëlon atë.

Për një hua më të gjatë që shlyhet gjatë shumë muajve, mund të parapëlqeni një llogari kontrolli të përshtatur e të veçantë për punonjësit, të quajtur për shembull „Hua për personelin“, që huatë të mos përzihen me pagat e papaguara. Shihni [Llogaritë e kontrollit](/accountants/control-accounts/).

Një mënyrë tjetër është ta mbani huan jashtë gjendjes së punonjësit dhe t'i merrni këstet nga paga e tij:

1. Krijoni në planin e llogarive një llogari asetesh, për shembull „Hua për personelin“.
2. Kur e jepni huan, regjistroni një pagesë në atë llogari.
3. Krijoni një [artikull listëpagese](/payroll/payslips/) të llojit zbritje, për shembull „Shlyerje huaje“, me „Hua për personelin“ si llogari të tij.
4. Shtojeni zbritjen në çdo listëpagesë derisa huaja të jetë shlyer.

Çdo listëpagesë e zvogëlon atëherë huan dhe pagën neto të punonjësit me të njëjtën shumë. Një llogari e thjeshtë mban një total të vetëm për të gjithë personelin, prandaj kjo i përshtatet një biznesi që ka vetëm pak hua për të ndjekur.

## Raportet

| Raporti | Çfarë tregon |
|---|---|
| `Employee Summary` | Totalet e listëpagesave për çdo punonjës gjatë një periudhe |
| `Employee Statements (Transactions)` | Çdo listëpagesë dhe pagesë për një punonjës |
| `Payslip Summary` | Totalet e çdo artikulli të listëpagesës gjatë një periudhe |
| `Payslip Totals per Item and Employee` | Të njëjtën gjë të ndarë sipas punonjësve |
