---
title: "Llogaritë e integruara"
description: "Referencë: çdo llogari që Manager e krijon vetë, ku ndodhet, çfarë e bën të shfaqet dhe për çfarë shërben."
sourceHash: "1efad2ad0ded"
---
Manager shton llogari në [planin tuaj të llogarive](/accountants/chart-of-accounts/) ndërsa filloni të përdorni funksionet. Mund t'i riemërtoni, t'u jepni një kod dhe t'i zhvendosni në një grup tjetër. Nuk mund t'i fshini për sa kohë që funksioni që ka nevojë për to është në përdorim. Ato zhduken kur funksioni nuk përdoret më.

## Bilanci: asetet

| Llogaria | Shfaqet kur | Çfarë përmban |
|---|---|---|
| `Cash & cash equivalents` | Shtoni një llogari bankare ose arkë | Totalin e të gjitha llogarive bankare dhe arkave |
| `Accounts receivable` | Shtoni një klient | Sa ju detyrohen klientët |
| `Inventory on hand` | Shtoni një artikull stoku | Koston e stokut që zotëroni |
| `Negative inventory clearing` | Shtoni një artikull stoku | Koston e lidhur me artikujt, sasia në zotërim e të cilëve është zero ose negative. Normalisht bosh |
| `Fixed assets, at cost` | Shtoni një aset fiks | Sa keni paguar për asetet fikse |
| `Fixed assets, accumulated depreciation` | Shtoni një aset fiks | Zhvlerësimin e llogaritur deri më sot (shumë negative) |
| `Intangible assets, at cost` | Shtoni një aset jomaterial | Sa keni paguar për asetet jomateriale |
| `Intangible assets, accumulated amortization` | Shtoni një aset jomaterial | Amortizimin e llogaritur deri më sot |
| `Investments` | Shtoni një investim | Investimet me vlerën e tregut |
| `Special Accounts` | Shtoni një llogari të veçantë | Totalin e llogarive të veçanta në llogarinë e parazgjedhur të kontrollit |
| `Billable time` | Regjistroni kohë të faturueshme | Punën e kryer dhe ende të pafaturuar |
| `Billable expenses` | Aktivizoni shpenzimet e faturueshme | Kostot që do t'u faturohen klientëve |
| `Withholding tax receivable` | E aktivizoni te `Settings` → `Withholding tax` | Tatimin që klientët kanë mbajtur në burim, në pritje të vërtetimeve |
| `Withholding tax` | Regjistroni një dëftesë të tatimit në burim | Tatimin në burim të vërtetuar, që mund ta kërkoni |

## Bilanci: detyrimet

| Llogaria | Shfaqet kur | Çfarë përmban |
|---|---|---|
| `Accounts payable` | Shtoni një furnitor | Sa u detyroheni furnitorëve |
| `Tax payable` | Shtoni një kod tatimor me normë, në llogarinë e parazgjedhur | Tatimin e mbledhur minus tatimin e paguar: sa i detyroheni administratës tatimore |
| `Employee clearing account` | Shtoni një punonjës | Sa u detyroheni punonjësve, ose sa ju detyrohen ata |
| `Expense claims` | Shtoni një pagues të kërkesave për rimbursim shpenzimesh | Sa u detyroheni personave që kanë paguar kosto të biznesit |
| `Withholding tax payable` | E aktivizoni te `Settings` → `Withholding tax` | Tatimin që u keni mbajtur në burim furnitorëve dhe që ia detyroheni administratës tatimore |
| `Interdivisional loan` | Shtoni një sektor | Sa i detyrohen sektorët njëri-tjetrit. Për biznesin në tërësi del zero |

## Bilanci: kapitali

| Llogaria | Shfaqet kur | Çfarë përmban |
|---|---|---|
| `Retained earnings` | Gjithmonë | Gjithë fitimin dhe humbjen deri më sot, plus kundërpartitë e gjendjeve fillestare dhe regjistrimet e drejtpërdrejta |
| `Capital Accounts` | Shtoni një llogari kapitali | Pjesët e pronarëve |
| `Inter Account Transfers` | Shtoni një llogari bankare ose arkë | Llogari kalimtare për transfertat e regjistruara si pagesë dhe arkëtim më vete. Duhet të jetë zero |
| `Suspense` | Gjithmonë, por shfaqet vetëm kur ka gjendje | Shumat që Manager nuk ka mundur t'i sistemojë. Duhet të jetë zero |

## Fitimi dhe humbja: të ardhurat

| Llogaria | Shfaqet kur | Çfarë përmban |
|---|---|---|
| `Inventory - sales` | Shtoni një artikull stoku | Shitjet e artikujve të stokut |
| `Billable time - invoiced` | Regjistroni kohë të faturueshme | Kohën e faturuar |
| `Billable time - movement` | Regjistroni kohë të faturueshme | Kohën e regjistruar minus kohën e faturuar ose të fshirë |
| `Billable expenses - invoiced` | Aktivizoni shpenzimet e faturueshme | Shpenzimet e rifaturuara |
| `Late payment fees` | Regjistroni një kamatëvonesë | Kamatëvonesat e ngarkuara klientëve |
| `Investment gains (losses)` | Shtoni një investim | Ndryshimin e vlerës së tregut të investimeve |

## Fitimi dhe humbja: shpenzimet

| Llogaria | Shfaqet kur | Çfarë përmban |
|---|---|---|
| `Inventory - cost` | Shtoni një artikull stoku | Koston e artikujve të stokut të shitur |
| Shlyerjet e Stokut | Regjistroni një shlyerje stoku | Koston e stokut të shlyer |
| `Billable expenses - cost` | Aktivizoni shpenzimet e faturueshme | Koston e shpenzimeve të rifaturuara |
| `Fixed assets - depreciation` | Shtoni një aset fiks | Zhvlerësimin e periudhës |
| `Fixed assets - loss on disposal` | Nxirrni jashtë përdorimit një aset fiks | Vlerën kontabël të aseteve të nxjerra jashtë përdorimit, minus të ardhurat nga shitja |
| `Intangible assets - amortization` | Shtoni një aset jomaterial | Amortizimin e periudhës |
| `Intangible assets - loss on disposal` | Nxirrni jashtë përdorimit një aset jomaterial | Vlerën kontabël të aseteve jomateriale të nxjerra jashtë përdorimit, minus të ardhurat nga shitja |
| `Foreign exchange gains (losses)` | Shtoni një valutë të huaj | Fitimet dhe humbjet nga kursi i këmbimit, të realizuara dhe të parealizuara |
| `Rounding expense` | Përdorni `Rounding` në një faturë shitjeje | Diferencat nga rrumbullakimi |

## Llogaritë e kontrollit dhe versionet e tyre të përshtatura

Shumë nga llogaritë e bilancit më sipër janë llogari kontrolli: një rresht që mbledh totalin e një libri ndihmës. Mund të krijoni të tjera të secilit lloj te `Settings` → `Control Accounts` dhe t'u caktoni regjistrime. Sapo llogarinë e parazgjedhur të mos e përdorë më asgjë, ajo zhduket. Shihni [Llogaritë e kontrollit](/accountants/control-accounts/).

## Llogaritë që i krijoni vetë

Gjithçka tjetër: llogaritë tuaja të shitjeve për shërbime, çdo shpenzim i zakonshëm, huatë, kapitali aksionar, shpenzimet e përllogaritura dhe parapagimet. Shihni [Plani i llogarive](/accountants/chart-of-accounts/).
