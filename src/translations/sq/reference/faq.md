---
title: "Pyetje dhe probleme të shpeshta"
navTitle: "Pyetje të shpeshta"
description: "Përgjigje të shkurtra për pyetjet që bëhen më shpesh, secila me një lidhje te udhëzuesi i plotë."
sourceHash: "2faf14128f93"
---
## Hapat e parë

**A është vërtet falas edicioni desktop?** Po. Ka të gjitha funksionet, pa kufi kohor dhe pa regjistrim. Shihni [Çfarë është Manager?](/start/what-is-manager/).

**Ku janë të dhënat e mia?** Në një skedar për çdo biznes, në dosjen `Manager.io` brenda dosjes suaj Documents. Shihni [Zhvendosja e një biznesi](/admin/moving-data/).

**Ku është butoni Ruaj?** Për biznesin nuk ka të tillë. Çdo formular ruhet kur klikoni `Create` ose `Update`.

**Shoh vetëm katër skeda.** Klikoni `Customize` poshtë skedave dhe shënoni ato që ju duhen. Shihni [Zgjidhni skedat tuaja](/start/tabs/).

**Nuk e gjej një fushë që përmendet në një udhëzues.** Fushat shfaqen kur mund të përdoren. Për `Tax Code` duhet të ekzistojë një kod tatimor; për `Currency` duhet një valutë e huaj; për `Division` duhet një sektor; për `Control account` duhet një llogari kontrolli e përshtatur. Të tjerat fshihen pas një kutie në formular.

**A mund ta përdorin dy persona njëkohësisht edicionin desktop?** Jo. Përdorni edicionin server ose cloud. Shihni [Përdoruesit dhe qasjet](/admin/users-and-permissions/).

## Skeda Përmbledhje

**Ka një llogari që quhet „Në pritje“.** Diçka është e paplotë. Klikoni gjendjen dhe rregulloni çdo transaksion. Shihni [Llogaria „Në pritje“](/accountants/suspense/).

**Fitimi duket shumë i lartë.** Kontrolloni me radhë: periudha e Përmbledhjes mbulon më shumë se një vit ([Skeda Përmbledhje](/reports/summary/)); hua ose para të pronarit të regjistruara si të ardhura ([As e ardhur, as shpenzim](/concepts/not-income-not-expense/)); pagesa të klientëve të regjistruara si shitje, përveç faturës ([Arkëtimi i pagesave](/sales/getting-paid/)); artikuj stoku pa kosto për njësi ([Kostoja e stokut](/inventory/costing/)).

**Fitimi duket shumë i ulët.** Pajisje ose stok të regjistruar si shpenzim; pagesa ndaj furnitorëve të regjistruara si shpenzime, përveç faturës së blerjes; pagesa pagash të regjistruara si shpenzim, përveç listëpagesës.

**Gjendja ime bankare është e saktë, por fitimi nuk është sa paratë që kam në bankë.** Janë dy gjëra të ndryshme. Shihni [Fitimi nuk është para](/concepts/profit-vs-cash/).

**Si ta filloj një vit të ri financiar?** Ndryshoni datën `From` në skedën `Summary`. Nuk duhet asgjë tjetër. Shihni [Fundi i vitit](/accountants/year-end/).

**Fitimi i Mbajtur ndryshon çdo ditë.** Ai përfshin fitimin deri më sot. Kështu funksionon Manager. Shihni [Fundi i vitit](/accountants/year-end/).

**Ka një gjendje te Transfertat e brendshme të llogarive.** Mungon njëra anë e një transferte. Shihni [Transfertat ndërmjet llogarive](/banking/transfers/).

## Banka

**Gjendja në Manager nuk përputhet me bankën time.** Krahasoni me pasqyrën bankare `Cleared balance`, jo `Actual balance`, pastaj bëni barazimin. Shihni [Barazimi bankar](/banking/reconciliation/).

**E importova dy herë një pasqyrë bankare.** Rreshtat me të njëjtën datë dhe shumë si transaksionet ekzistuese të shlyera anashkalohen, kështu që zakonisht asgjë nuk dyfishohet. Shihni [Importimi i pasqyrave bankare](/banking/import-bank-statements/).

**Si ta regjistroj një kartë krediti?** Si llogari bankare në një llogari kontrolli të detyrimeve. Shihni [Llogaritë bankare dhe arkat](/banking/bank-accounts/).

**Si ta regjistroj një hua?** Paratë e marra shkojnë në një llogari detyrimesh, jo te të ardhurat. Shihni [Llogaritë e veçanta](/assets/special-accounts/).

## Shitjet dhe blerjet

**Një faturë shfaqet ende si e papaguar, edhe pse e regjistrova pagesën.** Arkëtimi ka shumë gjasa të jetë regjistruar në një llogari të ardhurash. Duhet të shkojë te `Accounts receivable` → klienti. Shihni [Arkëtimi i pagesave](/sales/getting-paid/).

**Një klient pagoi paraprakisht.** Regjistrojeni arkëtimin te `Accounts receivable` → klienti. Ai zbatohet në faturën e tij të radhës. Shihni [Arkëtimi i pagesave](/sales/getting-paid/).

**Si t'ia kthej paratë një klienti?** Për një shitje të faturuar: një notë kreditimi, pastaj një pagesë te `Accounts receivable`. Për një shitje me para në dorë të regjistruar si arkëtim: një arkëtim negativ. Shihni [Notat e kreditimit dhe kthimi i parave](/sales/credit-notes/).

**Si të marr numra automatikë të faturave?** Shënoni `Automatic reference` dhe vendoseni te `Form Defaults`, që të jetë gjithmonë i aktivizuar. Shihni [Faturat e shitjeve](/sales/sales-invoices/).

**Numri automatik i faturës kërceu në një numër shumë të madh.** Një faturë e mëparshme ka një referencë me shkronja ose shenja pikësimi, si p.sh. „INV2018-45“. Manager lexon vetëm shifrat, prandaj ajo llogaritet si 201845. Ndryshojeni atë referencë në një numër të thjeshtë. Shihni [Listat dhe mjetet për veprime në grup](/customize/lists-and-bulk-tools/).

**Si t'i vendos të dhënat e mia bankare në fatura?** Me një fund faqeje. Shihni [Pamjet dhe fundet e faqes](/customize/themes-and-footers/).

**A mund të dërgoj skedarë të tjerë bashkë me një faturë të dërguar me email?** Po. Bashkëngjitini fillimisht te fatura, pastaj shënojini në ekranin e emailit. Shihni [Email](/customize/email/).

**A mund ta shoh nëse klienti e ka hapur emailin tim?** Jo. `Emails` tregon çfarë është dërguar, kujt dhe kur.

**A mund ta vendos emrin e klientit në një shabllon emaili?** Jo. I vetmi vendmbajtës është `{{reference}}`, numri i dokumentit. Shihni [Email](/customize/email/).

**Si ta fshij nga librat një borxh të keq?** Shihni [Regjistrimet kontabël](/accountants/journal-entries/).

**Si ta regjistroj një zbritje?** Në faturë, aktivizoni kolonën e zbritjes. Pas faturimit, lëshoni një notë kreditimi.

## Stoku

**Sasia në stok nuk ndryshon kurrë.** Shënoni `Also acts as delivery note` në faturat e shitjeve dhe `Also acts as goods receipt` në faturat e blerjeve, ose përdorni fletëdërgesa dhe fletëhyrje. Shihni [Sasitë që ndjek Manager](/inventory/quantities/).

**Kostoja e shitjeve është zero.** Ekzekutoni `Inventory Cost Correction`. Shihni [Kostoja e stokut](/inventory/costing/).

**Ka një gjendje te Pastrim negativ i inventarit.** Shihni [Problemet me stokun](/inventory/troubleshooting/).

**Cili është ndryshimi ndërmjet Sasia në stok dhe Sasia në zotërim?** Në stok është ajo që ndodhet fizikisht te ju. Në zotërim është ajo që ju përket. Shihni [Sasitë që ndjek Manager](/inventory/quantities/).

## Tatimi

**Tatimi shtohet, edhe pse çmimet e mia e përfshijnë tashmë.** Shënoni `Amounts are tax inclusive` në faturë. Shihni [Tatimi në transaksione](/tax/tax-on-transactions/).

**Si ta regjistroj pagesën e detyrimit tim tatimor?** Një pagesë te `Tax payable`, pa kod tatimor. Shihni [Raportet tatimore](/tax/tax-reports/).

**Norma tatimore ndryshoi.** Krijoni një kod tatimor të ri. Mos e ndryshoni të vjetrin. Shihni [Kodet tatimore](/tax/tax-codes/).

**Një pjesë e një shpenzimi është private.** Ndajeni në dy rreshta: pjesa e biznesit me kodin tatimor, pjesa private pa kod, e regjistruar te pronari. Shihni [Tatimi në transaksione](/tax/tax-on-transactions/).

**Blej nga jashtë dhe tatimin duhet ta llogaris vetë.** Përdorni një kod tatimor me `Reverse charged` të shënuar. Shihni [Kodet tatimore](/tax/tax-codes/).

**Një klient pagoi më pak, sepse mbajti tatim në burim.** Regjistrojeni tatimin në burim në faturën e shitjes, jo në arkëtim. Shihni [Tatimi në burim](/tax/withholding-tax/).

## Pagat

**Detyrimet ndaj punonjësve vazhdon të rritet.** Pagesat e pagave ka shumë gjasa të shkojnë në një llogari shpenzimesh. Duhet të shkojnë te `Employee clearing account` → punonjësi. Shihni [Listëpagesat](/payroll/payslips/).

**A i llogarit Manager tatimet mbi pagat?** Jo. Shumat i vendosni ju. Shihni [Listëpagesat](/payroll/payslips/).

## Valuta

**Një gjendje në valutë të huaj tregon një fitim ose humbje shumë të madhe.** Mungon një kurs këmbimi ose është vendosur mbrapsht. Shihni [Fitimet dhe humbjet nga kursi i këmbimit](/currencies/gains-and-losses/).

**Si të faturoj në një valutë tjetër?** Caktoni fushën `Currency` të klientit. Shihni [Konfigurimi i valutave](/currencies/setup/).

## Të dhënat

**Si të bëj një kopje rezervë?** `Backup`, lart djathtas te biznesi. Shihni [Kopja rezervë dhe rikthimi](/admin/backup/).

**Fshiva diçka gabimisht.** Shikoni te `History`. Shihni [Historiku dhe përditësimet](/admin/history-and-updates/).

**Si t'ia dërgoj librat kontabilistit tim?** Me një skedar kopjeje rezervë, ose shtojeni si përdorues. Shihni [Zhvendosja e një biznesi](/admin/moving-data/).

**A mund të importoj të dhëna nga një tabelë llogaritëse?** Po, me `Batch Create`. Shihni [Listat dhe mjetet për veprime në grup](/customize/lists-and-bulk-tools/).

**A mund të eksportoj në një tabelë llogaritëse?** Po: `Copy to clipboard` në çdo listë ose raport.

**A mund të shkruaj një llogaritje në një fushë shume?** Po. Shkruani `1200/12` ose `(40+25)*2` dhe Manager përdor rezultatin. Shihni [Listat dhe mjetet për veprime në grup](/customize/lists-and-bulk-tools/).

**Kërkimi nuk gjen asgjë, por e di që regjistrimi është aty.** Kërkimi shikon vetëm në kolonat e shfaqura. Shtojeni kolonën me `Edit columns`. Shihni [Listat dhe mjetet për veprime në grup](/customize/lists-and-bulk-tools/).


**Manager thotë se kërkohet një version më i ri.** Skedari është ruajtur nga një version më i ri. Përditësojeni programin. Shihni [Historiku dhe përditësimet](/admin/history-and-updates/).

## Ende të bllokuar?

Kërkoni në këta udhëzues me kutinë në krye të faqes, ose pyesni në [forum](https://forum.manager.io).
