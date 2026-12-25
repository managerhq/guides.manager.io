---
title: "Listëpagesat"
description: "Krijoni artikujt e listëpagesës, krijoni një listëpagesë, paguani punonjësin dhe derdhni atë që keni mbajtur. Me një shembull të zgjidhur."
sourceHash: "594e5123bd7a"
---
Një listëpagesë tregon sa ka fituar një punonjës në një periudhë page, sa i është mbajtur dhe sa merr. Në librat tuaj ajo regjistron koston e pagave dhe atë që i detyroheni punonjësit, autoritetit tatimor dhe të tjerëve.

Një listëpagesë nuk lëviz para. Pagesa e punonjësit është një hap më vete.

::: note Manager nuk e llogarit tatimin
Manager nuk i njeh tabelat e tatimit mbi të ardhurat dhe as normat e sigurimeve shoqërore të vendit tuaj. Zbritjet i llogaritni vetë, ose përdorni një kalkulator të autoritetit tuaj tatimor, dhe shkruani shumat. Kontrolloni `Extensions` në shiritin e sipërm: disa vende kanë një shtesë për pagat.
:::

## 1. Krijoni artikujt e listëpagesës

Artikujt e listëpagesës janë gurët e ndërtimit: llojet e të ardhurave, zbritjeve dhe kontributeve që shfaqen në listëpagesat tuaja. Krijojini një herë te `Settings` → `Payslip Items`.

| Lloji | Çfarë është | Shembuj | Ju zgjidhni |
|---|---|---|---|
| Të ardhurat | Ajo që fiton punonjësi | Rrogë mujore, pagë me orë, orë shtesë, shpërblim, komision | Një llogari shpenzimesh, për shembull „Pagat“ |
| Zbritjet | Mbahen nga paga e punonjësit | Tatimi mbi të ardhurat i mbajtur në burim, kontributi i punonjësit për pension, shlyerja e një huaje | Zakonisht një llogari detyrimesh, për shembull „Tatimi mbi pagat për t'u paguar“ |
| Kontributet (në ekran: „Kontribuesit“) | Paguhen nga ju mbi pagën e punonjësit | Kontributi i punëdhënësit për pension, sigurimet shoqërore të punëdhënësit | Një llogari shpenzimesh dhe një llogari detyrimesh |

Krijoni së pari llogaritë në [planin tuaj të llogarive](/accountants/chart-of-accounts/). Llogari tipike:

- Shpenzime: „Paga dhe rroga“, „Kontributet e punëdhënësit për pension“
- Detyrime: „Tatimi mbi pagat për t'u paguar“, „Pensioni për t'u paguar“

Një artikull pa llogari i dërgon shumat e veta te llogaria `Suspense`.

Disa gjëra që ndihmojnë kur vendosni për artikujt dhe llogaritë:

- **Artikujt janë ajo që sheh punonjësi. Llogaritë janë ajo që shihni ju.** Disa artikuj mund të ndajnë një llogari. „Paga e rregullt“, „Paga e pushimeve“ dhe „Orët shtesë“ mund të shkojnë të gjitha te „Paga dhe rroga“, ose secila në llogarinë e vet nëse doni t'i shihni të ndara në pasqyrën e të ardhurave. Kontrolloni nëse autoriteti juaj tatimor kërkon që disa lloje pagash të raportohen veçmas.
- **Llogarinë e një zbritjeje zgjidheni duke pyetur se kush i merr paratë.** Tatimi shkon tek autoriteti tatimor dhe kuotat e sindikatës te sindikata, prandaj këto janë llogari detyrimesh. Një zbritje që e mban vetë biznesi, si shlyerja e një huaje për personelin, shkon te llogaria e aseteve që mban huan. Shihni [Paradhënie dhe hua për personelin](/payroll/employees/#advances-and-loans-to-staff).
- **Një kontribut është njëkohësisht kosto dhe borxh.** E paguani mbi pagën e punonjësit, prandaj është shpenzim. Nuk e keni derdhur ende, prandaj është edhe detyrim. Ja pse një artikull kontributi ka dy llogari. Kontributet e punëdhënësit dhe të punonjësit për pension mund të ndajnë një llogari detyrimesh, meqë të dyja shkojnë në të njëjtin fond.
- **Artikujt e vjetër.** Shënoni `Inactive` tek një artikull që nuk e përdorni më. Ai mbetet në listëpagesat e kaluara.

## 2. Krijoni një listëpagesë

Aktivizoni `Payslips` me `Customize`. Klikoni `New Payslip`.

| Fusha | Çfarë të shkruani |
|---|---|
| `Date` | Data e pagesës, ose dita e fundit e periudhës së pagës |
| `Reference` | Opsionale |
| `Employee` | Për kë është |
| `Description` | Për shembull „Pagat për marsin“ |
| Rreshtat `Earnings` | `Item`, `Description` opsionale, `Units` dhe tarifa (për shembull orët × tarifa për orë; për një rrogë mujore, 1 × shuma) |
| Rreshtat `Deductions` | `Item`, `Amount` |
| Rreshtat `Contributions` | `Item`, `Amount` |
| `Show totals for the period` | Shtyp në listëpagesë totalet nga fillimi i vitit deri më sot. Shkruani datën nga e cila fillojnë totalet |

Klikoni `Create`. Listëpagesa tregon `Gross pay`, `Deduction`, `Net pay` dhe `Contribution`.

- **Paga Bruto** = totali i të ardhurave
- **Paga Neto** = paga bruto − zbritjet. Kjo është ajo që merr punonjësi.
- **Kontributet** nuk e ndryshojnë pagën neto.

## 3. Shembull i zgjidhur

Maria fiton 3,000 në muaj. Ju i mbani 450 tatim mbi të ardhurat dhe 150 për pensionin e saj. Përveç kësaj, ju kontribuoni me 240 për pensionin e saj.

| | Shuma |
|---|--:|
| Të ardhurat: Rroga | 3,000.00 |
| Zbritje: Tatimi mbi të ardhurat | 450.00 |
| Zbritje: Pensioni (punonjësi) | 150.00 |
| **Paga Neto** | **2,400.00** |
| Kontribut: Pensioni (punëdhënësi) | 240.00 |

Çfarë u bën listëpagesa llogarive tuaja:

| Llogaria kontabël | Debitim | Kreditim |
|---|--:|--:|
| Paga dhe rroga | 3,000.00 | |
| Kontributet e punëdhënësit për pension | 240.00 | |
| Tatimi mbi pagat për t'u paguar | | 450.00 |
| Pensioni për t'u paguar | | 390.00 |
| Detyrimet ndaj punonjësve (Maria) | | 2,400.00 |

Kostoja juaj e pagave për muajin është 3,240. Ju i keni borxh Marias 2,400, autoritetit tatimor 450 dhe fondit të pensioneve 390.

## 4. Paguani punonjësin

Ka tri mënyra për ta nisur pagesën. Të gjitha përfundojnë në të njëjtin regjistrim.

| Situata | Bëni këtë |
|---|---|
| Një listëpagesë për një punonjës | Hapni listëpagesën dhe klikoni `Copy to` → `New Payment`. Rreshti plotësohet me `Employee clearing account`, punonjësin dhe pagën neto. Zgjidhni llogarinë bankare te `Paid from` |
| Të gjithë njëherësh, ditën e pagave | Në skedën `Employees` hapni `Amount to pay` dhe klikoni `New Payment`. Pagesa ka një rresht për çdo punonjës të cilit i keni borxh, me shumën e detyruar. Te `Payee` shkruani diçka si „Pagat“ |
| Me dorë | `Payments` → `New Payment`. `Paid from`: llogaria juaj bankare. Rreshti: te `Account` zgjidhni `Employee clearing account`, pastaj punonjësin. Shuma: sa po paguani |

Nëse i keni borxh një punonjësi për më shumë se një listëpagesë, ose edhe për kërkesa për rimbursim shpenzimesh, paguajeni gjithë gjendjen e tij në një rresht. Klikoni mbi gjendjen në skedën `Employees` për të parë nga se përbëhet.

Regjistrimi i një pagese nuk dërgon para. Bëni edhe transfertat bankare, shkruani çeqet ose mbushni zarfet e pagave.

| Llogaria kontabël | Debitim | Kreditim |
|---|--:|--:|
| Detyrimet ndaj punonjësve (Maria) | 2,400.00 | |
| Mjetet monetare dhe ekuivalentët e tyre | | 2,400.00 |

Gjendja e Marias është kthyer në zero.

::: warning Mos i regjistroni pagat e paguara si shpenzim
Shpenzimi është regjistruar nga listëpagesa. Nëse edhe pagesa shkon te „Pagat“, kostoja juaj e pagave dyfishohet dhe `Employee clearing account` vazhdon të rritet. Pagesat për personelin shkojnë te `Employee clearing account`.
:::

## 5. Derdhni zbritjet

Kur paguani autoritetin tatimor, regjistroni një pagesë te „Tatimi mbi pagat për t'u paguar“. Kur paguani fondin e pensioneve, regjistroni një pagesë te „Pensioni për t'u paguar“. Këto llogari duhet të kthehen në zero pas çdo pagese.

## Listëpagesat që përsëriten

Për personelin me rrogë fikse, listëpagesa e të cilit është e njëjtë çdo muaj, krijoni një listëpagesë të përsëritur te `Settings` → `Recurring Transactions`. Shihni [Transaksionet e përsëritura](/customize/recurring-transactions/).

## Dërgimi i listëpagesave

Nga ekrani i shikimit të një listëpagese përdorni `Print`, `PDF` ose `Email`. Për të shtypur njëherësh të gjitha listëpagesat e një periudhe, përdorni `Batch View` në skedën `Payslips`.

## Projektet dhe sektorët

Rreshtat e të ardhurave mund të kenë një `Project` dhe një `Division`, në mënyrë që kostoja e pagave t'i ngarkohet një pune ose një departamenti.

## Pyetje të shpeshta

**Një punonjës është paguar me shumë të gabuar.** Ndryshoni listëpagesën. Gjendja e tij tregon diferencën, të cilën e rregulloni me pagesën e radhës.

**Paga e pushimeve, paga e sëmundjes, shtesat.** Krijoni një artikull të ardhurash për çdo lloj që doni ta shihni veçmas në listëpagesa dhe te `Payslip Summary`.

**Përfitime që tatohen, por nuk paguhen në para.** Shtojini si artikull të ardhurash dhe hiqni të njëjtën shumë me një artikull zbritjeje, në mënyrë që paga neto të mos ndryshojë, ndërsa totalet për tatimin të jenë të sakta.

**Kontraktorët.** Një kontraktor që ju faturon është furnitor, jo punonjës.
