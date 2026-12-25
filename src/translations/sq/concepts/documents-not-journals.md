---
title: "Si e mban Manager kontabilitetin për ju"
navTitle: "Si e mban Manager kontabilitetin"
description: "Ju regjistroni çfarë ka ndodhur si arkëtim, pagesë ose faturë. Manager e kthen në regjistrim të dyfishtë. Ja si lidhen të dyja."
sourceHash: "1e9c951303ec"
---
Sistemet e vjetra të kontabilitetit, dhe shumica e teksteve mësimore, nisen nga ditari: shkruani një regjistrim, pastaj e kaloni në librin e madh. Manager punon në të kundërt. Ju regjistroni **çfarë ka ndodhur**, duke përdorur llojin e dokumentit që biznesi e ka tashmë, dhe Manager e nxjerr regjistrimin prej tij.

## Ju regjistroni dokumente

| Çfarë ka ndodhur | Çfarë regjistroni në Manager | Skeda |
|---|---|---|
| Kanë mbërritur para në një llogari bankare ose arkë | Një arkëtim | `Receipts` |
| Kanë dalë para nga një llogari bankare ose arkë | Një pagesë | `Payments` |
| Keni lëvizur para ndërmjet llogarive tuaja | Një transfertë të brendshme ndërmjet llogarive | `Inter Account Transfers` |
| I keni faturuar një klienti që do të paguajë më vonë | Një faturë shitjeje | `Sales Invoices` |
| Një furnitor ju ka faturuar dhe do ta paguani më vonë | Një faturë blerjeje | `Purchase Invoices` |
| I keni kthyer para një klienti ose keni zvogëluar shumën që ju ka borxh | Një notë kreditimi | `Credit Notes` |
| Një furnitor ka zvogëluar shumën që i keni borxh | Një notë debitimi | `Debit Notes` |
| Dikush ka paguar një shpenzim të biznesit nga xhepi i vet | Një kërkesë për rimbursim shpenzimesh | `Expense Claims` |
| Keni llogaritur pagën e një punonjësi | Një listëpagesë | `Payslips` |
| Çdo gjë që nuk përshtatet askund tjetër | Një regjistrim kontabël | `Journal Entries` |

Çdo skedë aktivizohet vetëm kur ju duhet. Një biznes që shet me para në dorë dhe nuk ka stok mund të përdorë `Bank and Cash Accounts`, `Receipts` dhe `Payments` dhe asgjë tjetër. Shihni [Zgjidhni skedat tuaja](/start/tabs/).

## Manager i bën regjistrimet

Çdo dokument ka një model të caktuar. Disa shembuj, secili për një shumë prej 100, pa tatim:

**Një pagesë për qiranë nga llogaria bankare**

| Llogaria kontabël | Debitim | Kreditim |
|---|--:|--:|
| Shpenzimet e qirasë | 100.00 | |
| Mjetet monetare dhe ekuivalentët e tyre | | 100.00 |

**Një faturë shitjeje për konsulencë**

| Llogaria kontabël | Debitim | Kreditim |
|---|--:|--:|
| Llogaritë e arkëtueshme | 100.00 | |
| Të ardhura nga konsulenca | | 100.00 |

**Një arkëtim nga ai klient, që paguan faturën**

| Llogaria kontabël | Debitim | Kreditim |
|---|--:|--:|
| Mjetet monetare dhe ekuivalentët e tyre | 100.00 | |
| Llogaritë e arkëtueshme | | 100.00 |

Në dokumente ju zgjodhët vetëm „cilën llogari bankare“, „cilin klient“ dhe „cilën llogari të ardhurash ose shpenzimesh“. Ana tjetër nënkuptohej nga lloji i dokumentit.

Lista e plotë gjendet te [Çfarë regjistron çdo transaksion](/reference/postings/).

## Libri i madh është gjithmonë i përditësuar

Manager nuk i ruan regjistrimet e librit të madh. Ai i nxjerr nga dokumentet tuaja sa herë që shfaq një shifër. Prej kësaj rrjedhin tri gjëra të dobishme:

- **Nuk ka hap „kontabilizimi“.** Një dokument ndikon në raporte që në çastin kur e ruani.
- **Ndryshimi rregullon gjithçka.** Nëse ndryshoni shumën, datën ose llogarinë në një faturë të vjetër, çdo raport e pasqyron ndryshimin. Nuk ka asgjë për të stornuar e për të regjistruar nga e para.
- **Fshirja e heq vërtet.** Një dokument i fshirë nuk lë asnjë gjurmë në llogari.

Për shkak të kësaj lirie Manager ka edhe një [datë mbylljeje](/accountants/lock-date/): sapo një periudhë të jetë përfundimtare, e mbyllni që askush të mos e ndryshojë pa dashje.

## Shihni regjistrimet pas çdo numri

Në skedën `Summary`, çdo gjendje është një lidhje. Klikoni shifrën pranë `Accounts receivable` dhe Manager tregon kush i ka borxh paratë. Klikoni gjendjen e një klienti dhe ai rendit faturat dhe arkëtimet që e përbëjnë. Klikoni shifrën pranë një llogarie shpenzimesh dhe shihni çdo transaksion në të, me kolonat `Debit` dhe `Credit`.

Kur një numër duket i gabuar, kështu e gjeni arsyen: klikojeni dhe vazhdoni të klikoni derisa të arrini te dokumenti.

## Llogari që nuk keni nevojë t'i krijoni kurrë

Disa llogari shfaqen vetë kur filloni të përdorni një funksion:

| Kur shtoni | Manager shton llogarinë |
|---|---|
| Një llogari bankare ose arkë | `Cash & cash equivalents` |
| Një klient | `Accounts receivable` |
| Një furnitor | `Accounts payable` |
| Një artikull stoku | `Inventory on hand`, `Inventory - sales`, `Inventory - cost` |
| Një punonjës | `Employee clearing account` |
| Një aset fiks | `Fixed assets, at cost`, `Fixed assets, accumulated depreciation` |
| Një kod tatimor | `Tax payable` |

Secila është një rresht i vetëm në bilanc që mbledh shumë gjendje më të vogla. `Accounts receivable` është totali që ju kanë borxh të gjithë klientët; shuma për çdo klient gjendet në skedën `Customers`. Kontabilistët i quajnë këto **llogari kontrolli**. Mund t'i riemërtoni dhe mund t'i ndani, por nuk mund t'i fshini për sa kohë funksioni është në përdorim. Më shumë te [Llogaritë e kontrollit](/accountants/control-accounts/).

Llogaritë e të ardhurave dhe të shpenzimeve i hartoni ju vetë. Shihni [Plani i llogarive](/accountants/chart-of-accounts/).

## Kur Manager nuk e di ku ta vendosë diçka

Nëse ruani një rresht pa zgjedhur një llogari, shuma shkon në një llogari të quajtur `Suspense`. Ajo shfaqet në skedën `Summary` vetëm kur përmban diçka. Trajtojeni si një listë detyrash: klikoni gjendjen, hapni çdo transaksion dhe zgjidhni llogarinë e duhur. Librat e përfunduar nuk kanë gjendje në llogarinë `Suspense`. Shihni [Llogaria „Në pritje“](/accountants/suspense/).
