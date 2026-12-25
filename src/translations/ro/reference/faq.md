---
title: "Întrebări și probleme frecvente"
navTitle: "Întrebări frecvente"
description: "Răspunsuri scurte la întrebările puse cel mai des, fiecare cu un link către ghidul complet."
sourceHash: "2faf14128f93"
---
## Primii pași

**Ediția desktop este chiar gratuită?** Da. Are toate funcțiile, fără limită de timp și fără înregistrare. Vedeți [Ce este Manager?](/start/what-is-manager/).

**Unde sunt datele mele?** Într-un fișier pentru fiecare companie, în dosarul `Manager.io` din dosarul Documente. Vedeți [Mutarea unei companii](/admin/moving-data/).

**Unde este butonul de salvare?** Pentru companie nu există unul. Fiecare formular se salvează când faceți clic pe `Create` sau pe `Update`.

**Văd doar patru taburi.** Faceți clic pe `Customize`, sub taburi, și bifați-le pe cele de care aveți nevoie. Vedeți [Alegeți taburile](/start/tabs/).

**Nu găsesc un câmp despre care vorbește un ghid.** Câmpurile apar atunci când pot fi folosite. Pentru `Tax Code` trebuie să existe un cod de taxă; pentru `Currency`, o valută străină; pentru `Division`, o divizie; pentru `Control account`, un cont de control personalizat. Altele se află în spatele unei casete de bifat din formular.

**Pot lucra două persoane în același timp în ediția desktop?** Nu. Folosiți ediția server sau ediția cloud. Vedeți [Utilizatori și permisiuni](/admin/users-and-permissions/).

## Tabul Total

**Există un cont numit „Cont pentru sume tranzitori”.** Ceva este incomplet. Faceți clic pe sold și corectați fiecare tranzacție. Vedeți [Contul pentru sume tranzitorii](/accountants/suspense/).

**Profitul pare mult prea mare.** Verificați, în ordine: perioada din tabul Total acoperă mai mult de un an ([Tabul Total](/reports/summary/)); împrumuturi sau bani ai proprietarului înregistrați ca venit ([Nici venit, nici cheltuială](/concepts/not-income-not-expense/)); plăți de la clienți înregistrate ca vânzări, pe lângă factură ([Încasarea facturilor](/sales/getting-paid/)); articole de stoc fără cost unitar ([Costul stocurilor](/inventory/costing/)).

**Profitul pare mult prea mic.** Echipamente sau stocuri înregistrate drept cheltuială; plăți către furnizori înregistrate drept cheltuieli, pe lângă factura de achiziții; plăți de salarii înregistrate drept cheltuială, pe lângă fluturașul de salariu.

**Soldul bancar este corect, dar profitul nu este egal cu ce am în bancă.** Sunt lucruri diferite. Vedeți [Profitul nu înseamnă bani în cont](/concepts/profit-vs-cash/).

**Cum încep un nou exercițiu financiar?** Schimbați data `From` din tabul `Summary`. Nu este nevoie de nimic altceva. Vedeți [Închiderea anului](/accountants/year-end/).

**„Rezultat reportat” se schimbă în fiecare zi.** Include profitul până la zi. Așa funcționează Manager. Vedeți [Închiderea anului](/accountants/year-end/).

**Există un sold în „Transfer între conturi”.** Lipsește una dintre părțile unui transfer. Vedeți [Transferuri între conturi](/banking/transfers/).

## Bancă

**Soldul din Manager nu se potrivește cu cel de la bancă.** Comparați cu extrasul `Cleared balance`, nu `Actual balance`, apoi faceți reconcilierea. Vedeți [Reconcilierea bancară](/banking/reconciliation/).

**Am importat un extras de două ori.** Rândurile care au aceeași dată și aceeași sumă ca tranzacțiile decontate existente sunt sărite, așa că de obicei nu se dublează nimic. Vedeți [Importul extraselor bancare](/banking/import-bank-statements/).

**Cum înregistrez un card de credit?** Ca un cont bancar pe un cont de control de datorii. Vedeți [Conturi bancare și de numerar](/banking/bank-accounts/).

**Cum înregistrez un împrumut?** Banii primiți merg într-un cont de datorii, nu la venituri. Vedeți [Conturi speciale](/assets/special-accounts/).

## Vânzări și achiziții

**O factură apare tot ca neplătită după ce am înregistrat plata.** Probabil că chitanța a fost înregistrată într-un cont de venituri. Ar trebui să meargă în `Accounts receivable` → clientul. Vedeți [Încasarea facturilor](/sales/getting-paid/).

**Un client a plătit în avans.** Înregistrați chitanța în `Accounts receivable` → clientul. Suma este aplicată următoarei sale facturi. Vedeți [Încasarea facturilor](/sales/getting-paid/).

**Cum îi restitui banii unui client?** Pentru o vânzare facturată: o notă de credit, apoi o plată în `Accounts receivable`. Pentru o vânzare pe loc înregistrată ca chitanță: o chitanță negativă. Vedeți [Note de credit și rambursări](/sales/credit-notes/).

**Cum obțin numere de factură automate?** Bifați `Automatic reference` și setați opțiunea în `Form Defaults`, ca să fie mereu activă. Vedeți [Facturi de vânzare](/sales/sales-invoices/).

**Numărul automat al facturii a sărit la un număr uriaș.** O factură anterioară are o referință care conține litere sau semne de punctuație, de exemplu „INV2018-45”. Manager citește doar cifrele, deci o socotește 201845. Schimbați referința aceea într-un număr simplu. Vedeți [Liste și instrumente pentru operațiuni în lot](/customize/lists-and-bulk-tools/).

**Cum îmi pun datele bancare pe facturi?** Cu un subsol. Vedeți [Teme și subsoluri](/customize/themes-and-footers/).

**Pot trimite și alte fișiere împreună cu o factură trimisă prin e-mail?** Da. Atașați-le mai întâi la factură, apoi bifați-le în ecranul de e-mail. Vedeți [E-mail](/customize/email/).

**Pot vedea dacă clientul mi-a deschis e-mailul?** Nu. `Emails` arată ce s-a trimis, cui și când.

**Pot pune numele clientului într-un model de e-mail?** Nu. Singurul substituent este `{{reference}}`, numărul documentului. Vedeți [E-mail](/customize/email/).

**Cum scot din evidență o creanță nerecuperabilă?** Vedeți [Înregistrări în jurnal](/accountants/journal-entries/).

**Cum înregistrez o reducere?** Pe factură, activați coloana de reducere. După facturare, emiteți o notă de credit.

## Stocuri

**„Stoc disponibil” nu se schimbă niciodată.** Bifați `Also acts as delivery note` pe facturile de vânzare și `Also acts as goods receipt` pe facturile de achiziții sau folosiți note de livrare și recipise de bunuri. Vedeți [Cantitățile pe care le urmărește Manager](/inventory/quantities/).

**Costul vânzărilor este zero.** Rulați `Inventory Cost Correction`. Vedeți [Costul stocurilor](/inventory/costing/).

**Există un sold în „Compensarea stocului negativ”.** Vedeți [Probleme cu stocurile](/inventory/troubleshooting/).

**Care este diferența dintre „Stoc disponibil” și „Cantitate proprie”?** „Stoc disponibil” este ce se află fizic la dumneavoastră. „Cantitate proprie” este ce vă aparține. Vedeți [Cantitățile pe care le urmărește Manager](/inventory/quantities/).

## Taxe

**Se adaugă taxă deși prețurile mele o includ deja.** Bifați `Amounts are tax inclusive` pe factură. Vedeți [Taxa pe tranzacții](/tax/tax-on-transactions/).

**Cum înregistrez plata taxei datorate?** O plată în `Tax payable`, fără cod de taxă. Vedeți [Rapoarte de taxe](/tax/tax-reports/).

**Cota de taxă s-a schimbat.** Creați un cod de taxă nou. Nu îl modificați pe cel vechi. Vedeți [Coduri de taxă](/tax/tax-codes/).

**O parte dintr-o cheltuială este personală.** Împărțiți-o în două rânduri: partea companiei cu codul de taxă, partea personală fără cod, înregistrată pe proprietar. Vedeți [Taxa pe tranzacții](/tax/tax-on-transactions/).

**Cumpăr din străinătate și trebuie să calculez și să declar singur taxa.** Folosiți un cod de taxă cu `Reverse charged` bifat. Vedeți [Coduri de taxă](/tax/tax-codes/).

**Un client a plătit mai puțin pentru că a reținut impozit.** Înregistrați reținerea pe factura de vânzare, nu pe chitanță. Vedeți [Impozit cu reținere la sursă](/tax/withholding-tax/).

## Salarii

**„Cont bancar angajat” crește întruna.** Probabil că plățile de salarii merg într-un cont de cheltuieli. Ar trebui să meargă în `Employee clearing account` → angajatul. Vedeți [Fluturași de salariu](/payroll/payslips/).

**Calculează Manager impozitele pe salarii?** Nu. Sumele le introduceți dumneavoastră. Vedeți [Fluturași de salariu](/payroll/payslips/).

## Valute

**Un sold în valută arată un câștig sau o pierdere uriașă.** Lipsește un curs de schimb sau este introdus invers. Vedeți [Câștiguri și pierderi valutare](/currencies/gains-and-losses/).

**Cum facturez în altă valută?** Setați câmpul `Currency` al clientului. Vedeți [Configurarea valutelor](/currencies/setup/).

## Date

**Cum fac o copie de siguranță?** Cu `Backup`, în dreapta sus în ecranul companiei. Vedeți [Copii de siguranță și restaurare](/admin/backup/).

**Am șters ceva din greșeală.** Căutați în `History`. Vedeți [Istoric și actualizări](/admin/history-and-updates/).

**Cum îi trimit contabilului evidențele mele?** Printr-un fișier cu copia de siguranță sau adăugându-l ca utilizator. Vedeți [Mutarea unei companii](/admin/moving-data/).

**Pot importa date dintr-o foaie de calcul?** Da, cu `Batch Create`. Vedeți [Liste și instrumente pentru operațiuni în lot](/customize/lists-and-bulk-tools/).

**Pot exporta într-o foaie de calcul?** Da: `Copy to clipboard` în orice listă sau raport.

**Pot scrie un calcul într-un câmp de sumă?** Da. Scrieți `1200/12` sau `(40+25)*2` și Manager folosește rezultatul. Vedeți [Liste și instrumente pentru operațiuni în lot](/customize/lists-and-bulk-tools/).

**Căutarea nu găsește nimic, deși știu că înregistrarea există.** Căutarea se face numai în coloanele afișate. Adăugați coloana cu `Edit columns`. Vedeți [Liste și instrumente pentru operațiuni în lot](/customize/lists-and-bulk-tools/).


**Manager spune că este necesară o versiune mai nouă.** Fișierul a fost salvat cu o versiune mai nouă. Actualizați programul. Vedeți [Istoric și actualizări](/admin/history-and-updates/).

## Tot nu ați găsit răspunsul?

Căutați în aceste ghiduri cu caseta din partea de sus a paginii sau întrebați pe [forum](https://forum.manager.io).
