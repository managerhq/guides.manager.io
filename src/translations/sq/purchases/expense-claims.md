---
title: "Rimbursimi i shpenzimeve"
description: "Regjistroni kostot e biznesit që dikush i ka paguar me paratë e veta dhe kthejani ato."
sourceHash: "c3de8b983313"
---
Një punonjës blen letër për printer me kartën e vet. Pronari paguan një drekë pune me para në dorë nga portofoli i tij. Biznesi nuk ka paguar, prandaj nuk ka pagesë për të regjistruar, por ka një shpenzim, dhe biznesi tani i detyrohet atij personi.

Kërkesa për rimbursim shpenzimesh i regjistron të dyja.

Përdoreni edhe për një kosto biznesi të paguar me një kartë krediti personale. Mos e krijoni kartën personale si llogari bankare.

Kërkesat për rimbursim vlejnë edhe për kompensimet: një tarifë për kilometër për përdorimin e makinës private, ose një dietë ditore për ushqim. Nuk është paguar asnjë dyqan, por biznesi ka një kosto dhe i detyrohet personit. Përshkruajeni kompensimin te `Payee` ose `Description`, për shembull „Kompensim për kilometrazh“, dhe shkruani sasinë dhe tarifën në rresht.

Aktivizoni `Expense Claims` te `Customize`.

## Kush mund të jetë paguesi

| Paguesi | Krijohet te | Biznesi i detyrohet pastaj përmes |
|---|---|---|
| Një punonjës | Skeda `Employees` | `Employee clearing account` |
| Një pronar | Skeda `Capital Accounts` | Llogarisë së tij të kapitalit |
| Kushdo tjetër | `Settings` → `Expense Claim Payers` | `Expense claims` |

Një person mund të krijohet në më shumë se një prej tyre. Një ortak mund të shtohet edhe si pagues i kërkesave për rimbursim, që kërkesat e përditshme të mos përzihen me llogarinë e tij të kapitalit. Ai shfaqet atëherë dy herë në listën `Paid by`, prandaj jepuni dy kartelave emra që i dalloni.

## Regjistroni një kërkesë

Hapni `Expense Claims` dhe klikoni `New Expense Claim`.

| Fusha | Çfarë të shkruani |
|---|---|
| `Date` | Data në kupon |
| `Reference` | Opsionale |
| `Paid by` | Personi që ka paguar |
| `Payee` | Dyqani ose furnitori te i cili kanë shkuar paratë |
| `Description` | Opsionale |
| Rreshtat | `Account` (shpenzimi), `Description`, `Qty`, `Unit price`, `Tax Code` |
| `Amounts are tax inclusive` | Shënojeni nëse shumat në kupon e përfshijnë tatimin, siç ndodh zakonisht |

Pasi ta ruani, bashkëngjitni një fotografi të kuponit.

Nëse kostoja do t'i faturohet më tej një klienti, zgjidhni `Billable expenses` si llogari dhe pastaj klientin. Shihni [Orët dhe shpenzimet e faturueshme](/sales/billable-time/).

## Çfarë bën

Një kërkesë e një punonjësi për 66.00 kancelari, me 10% tatim të përfshirë:

| Llogaria kontabël | Debitim | Kreditim |
|---|--:|--:|
| Kancelari | 60.00 | |
| Detyrime tatimore të pagueshme | 6.00 | |
| Detyrimet ndaj punonjësve (punonjësi) | | 66.00 |

## Kthejini paratë personit

Regjistroni një pagesë në të njëjtën llogari që ka kredituar kërkesa:

| Paguesi ishte | Rreshti i pagesës |
|---|---|
| Një punonjës | `Employee clearing account` → punonjësi. Ose shtojani shumën pagesës së tij të ardhshme të pagës: kërkesa është tashmë në gjendjen e tij |
| Një pronar | Shpesh asgjë. Kërkesa e ka rritur atë që biznesi i detyrohet pronarit, si një kontribut. Nëse megjithatë e paguani: `Capital Accounts` → pronari |
| Një pagues i kërkesave për rimbursim | `Expense claims` → paguesi |

Një drejtor ose një person fizik tregtar i krijuar si pagues i kërkesave për rimbursim mund të mos i dojë paratë mbrapsht. Atëherë mbylleni kërkesën me një [regjistrim kontabël](/accountants/journal-entries/): debitoni `Expense claims` → paguesi, kreditoni llogarinë e huas së drejtorit ose llogarinë e kapitalit të pronarit.

## Kërkesë për rimbursim apo pagesë?

| Kush ka paguar | Përdorni |
|---|---|
| Biznesi, nga llogaria e tij bankare, karta ose arka | Një pagesë |
| Një person, me paratë e veta | Një kërkesë për rimbursim shpenzimesh |
| Një furnitor me kredi | Një faturë blerjeje |

`Reports` → `Expense Claims Summary` tregon kërkesat, kthimet dhe gjendjen e detyruar për secilin pagues të kërkesave për rimbursim. Nuk i përfshin kërkesat e punonjësve, të cilat janë në gjendjen e secilit punonjës në skedën `Employees`, as ato të pronarëve, të cilat janë në llogaritë e tyre të kapitalit. Nëse i doni kërkesat e të gjithëve në një raport të vetëm, krijojini të gjithë si pagues të kërkesave për rimbursim.
