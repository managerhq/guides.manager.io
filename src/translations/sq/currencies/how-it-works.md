---
title: "Si funksionon puna me shumë valuta"
description: "Idetë që qëndrojnë pas valutave të huaja në Manager, me një faturë në euro me të cilën mund të eksperimentoni."
sourceHash: "e65e509fb28f"
---
Nëse punoni gjithmonë vetëm me një valutë, kapërcejeni këtë seksion. Nëse keni një llogari bankare në një valutë tjetër, ose klientë a furnitorë që faturojnë dhe paguajnë në një valutë tjetër, vazhdoni të lexoni.

## Tri ide

### 1. Një valutë bazë

Librat tuaj mbahen në një valutë, **valutën tuaj bazë**. Çdo raport është në të. Çdo vlerë në një valutë tjetër konvertohet në valutën bazë për librat.

### 2. Gjendje që jetojnë në një valutë të huaj

Disa gjëra kanë një gjendje që në të vërtetë është në një valutë tjetër: një llogari bankare në euro mban euro, dhe një klient që e faturoni në euro ju ka borxh euro. Manager i mban krah për krah **vlerën në valutë të huaj** dhe **kundërvlerën e saj në valutën bazë**.

Këto mund të jenë në valutë të huaj:

- llogaritë bankare dhe arkat
- klientët
- furnitorët
- punonjësit
- llogaritë e veçanta

Gjithçka tjetër është gjithmonë në valutën bazë: llogaritë tuaja të të ardhurave dhe të shpenzimeve, stoku, asetet fikse, llogaritë e kapitalit dhe llogaritë e tjera të bilancit.

### 3. Kurset e këmbimit ndryshojnë, prandaj ndryshojnë edhe vlerat

Një euro që ju kanë borxh vlen çdo ditë një numër tjetër dollarësh. Prandaj:

- Kur ndodh një transaksion, ai konvertohet me **kursin e asaj dite** (në ekran kursi quhet normë këmbimi) dhe kundërvlera e tij në valutën bazë fiksohet.
- Kur shikoni një raport, çdo gjendje në valutë të huaj që është ende e hapur tregohet me **kursin më të fundit në datën e raportit ose para saj**.
- Diferenca është një **fitim ose humbje nga kursi i këmbimit**.

Manager e bën vetë këtë rivlerësim, sa herë që hapet një raport. Ju nuk e regjistroni kurrë.

## Provojeni

Librat tuaj janë në dollarë amerikanë. Ju i faturoni një klienti 1,000 euro. Shembulli fillon me dy kurse këmbimi: ditën që faturoni dhe ditën që paguheni. Lëvizini.

Pastaj përdorni butonin „+ Shto“ në krye të shembullit për të shtuar ndërmjet tyre një raport të fundit të muajit dhe, pas kësaj, një faturë që mbetet e papaguar.

<div data-widget="currency"></div>

Gjëra për të provuar:

- Vendosini kurset të barabarta. Nuk ka as fitim, as humbje.
- Rriteni kursin e pagesës. Eurot kthehen në më shumë dollarë sesa keni regjistruar si shitje: një fitim.
- Me raportin e fundit të muajit të shtuar, rriteni kursin e fundit të janarit. Borxhi vlen më shumë dollarë: në janar shfaqet një fitim, megjithëse nuk është paguar asgjë. Ky është një fitim **i parealizuar**.
- Ndryshojeni përsëri kursin e pagesës. Sapo klienti paguan, fitimi fiksohet nga ajo që mbërriti realisht. Ky është një fitim **i realizuar**.
- Me faturën e papaguar të shtuar, hiqni shenjën nga `The customer pays in February`. Borxhi mbetet i hapur dhe vazhdon të rivlerësohet.

## I njëjti shembull në shifra

| Data | Ngjarja | Kursi (1 EUR =) | Në libra |
|---|---|--:|---|
| 10 janar | Faturë 1,000 EUR | 1.10 USD | E arkëtueshme dhe shitje prej 1,100 USD |
| 31 janar | Fundi i muajit | 1.12 USD | E arkëtueshmja tregohet me 1,120 USD. Fitimi i janarit: 20 |
| 15 shkurt | Klienti paguan; banka juaj i konverton në 1,150 USD | 1.15 USD | Banka rritet me 1,150 USD. E arkëtueshmja mbyllet. Fitimi i shkurtit: 30 |

Fitimi gjithsej: 50, që është 1,150 të arkëtuara minus 1,100 të regjistruara si shitje.

## Kush e përcakton valutën e një dokumenti

Në shumicën e dokumenteve nuk zgjidhni valutë. Ajo rrjedh nga ai ose ajo për të cilën është dokumenti.

| Dokumenti | Valuta e tij është valuta e |
|---|---|
| Ofertë, porosi, faturë shitjeje; notë kreditimi | Klientit |
| Ofertë, porosi, faturë blerjeje; notë debitimi | Furnitorit |
| Arkëtim, pagesë | Llogarisë bankare ose arkës |
| Listëpagesë | Punonjësit |
| Regjistrim kontabël, kërkesë për rimbursim shpenzimesh | E zgjidhni në formular |

Pra, për t'i faturuar dikujt në euro, bëjeni klient në euro.

## Ku shkojnë fitimet dhe humbjet

Në një llogari të vetme në pasqyrën e të ardhurave: `Foreign exchange gains (losses)`. Manager e shton kur krijoni valutën tuaj të parë të huaj.

## Çfarë duhet të bëni

1. Caktoni valutën tuaj bazë dhe shtoni valutat e huaja. Shihni [Konfigurimi i valutave](/currencies/setup/).
2. Futni kurset e këmbimit rregullisht: të paktën në çdo fund muaji dhe fund viti.
3. Shënojuni llogarive bankare, klientëve dhe furnitorëve valutën e tyre.
4. Futini transaksionet si zakonisht. Shihni [Transaksionet në valutë të huaj](/currencies/transactions/).

Si të kuptoni shifrat e fitimeve dhe humbjeve shpjegohet te [Fitimet dhe humbjet nga kursi i këmbimit](/currencies/gains-and-losses/).
