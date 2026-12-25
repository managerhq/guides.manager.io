---
title: "Gjendjet fillestare"
description: "Si ta kaloni në Manager një biznes ekzistues. Zgjedhja e datës së fillimit dhe regjistrimi i asaj që kishit dhe që detyroheshit atë ditë."
sourceHash: "54928ee58f72"
---
Një biznes krejt i ri nuk ka asgjë për të sjellë: kapërcejeni këtë udhëzues. Një biznes që ekziston tashmë ka gjendje bankare, fatura të papaguara, mallra në stok, pajisje dhe borxhe ditën kur fillon të përdorë Manager. Këto janë gjendjet e tij fillestare.

## Zgjidhni një datë fillimi

Zgjidhni ditën nga e cila çdo transaksion do të regjistrohet në Manager. Dita e parë e një viti financiar është më e lehta, sepse shifrat mund t'i merrni nga bilanci i gjendjes në mbyllje të vitit të kaluar. Edhe dita e parë e çdo muaji është e përshtatshme.

Gjendjet tuaja fillestare janë gjendjet **në fund të ditës së mëparshme**.

Manager nuk ka fushë për datën e fillimit. Gjendjet fillestare thjesht vendosen përpara çdo transaksioni me datë. Datës së fillimit i përmbaheni duke mos regjistruar transaksione të zakonshme me datë më të hershme se ajo.

## Ku regjistrohen gjendjet fillestare

Shkoni te `Settings` → `Starting Balances`. Ekrani rendit një seksion për çdo lloj llogarie që mund të ketë gjendje fillestare. Hapni një seksion dhe klikoni `New Starting Balance`.

| Seksioni | Çfarë regjistroni |
|---|---|
| `Bank and Cash Accounts` | Llogarinë dhe vlerën e saj te `Cleared balance`: gjendjen në pasqyrën bankare në fillim |
| `Sales Invoices` | Për një faturë që ishte paguar pjesërisht përpara fillimit: faturën dhe shumën te `Partial payment` |
| `Purchase Invoices` | E njëjta gjë, për faturat e furnitorëve |
| `Inventory Items` | Sasitë dhe vlerën te `Average cost` për çdo artikull |
| `Fixed Assets` | Vlerat te `Acquisition cost` dhe `Accumulated depreciation` për çdo aset |
| `Intangible Assets` | Koston e blerjes dhe amortizimin e akumuluar |
| `Investments` | Sasinë dhe vlerën te `Market price` |
| `Employees` | Nëse gjendja është `Debit` apo `Credit`, dhe shumën |
| `Capital Accounts` | `Debit` apo `Credit`, dhe shumën |
| `Special Accounts` | `Debit` apo `Credit`, dhe shumën |
| `Balance Sheet Accounts` | Për llogaritë që i keni krijuar vetë: `Debit` apo `Credit`, dhe shumën |
| `Exchange Rates` | Kursin e këmbimit për çdo valutë të huaj në fillim |

Llogaritë e të ardhurave dhe të shpenzimeve nuk kanë gjendje fillestare. Ato nisin nga zeroja.

::: tip Debi apo kredi?
Asetet janë në debi. Detyrimet dhe kapitali janë në kredi. Pra një hua që ju e detyroheni është në kredi. Pagat që i detyroheni një punonjësi janë në kredi. Paratë që një punonjës ju detyrohet juve janë në debi.
:::

## Llogaritë bankare

Te `Cleared balance` vendosni gjendjen e treguar në pasqyrën bankare në fund të ditës përpara datës suaj të fillimit.

Nëse çeqet që kishit lëshuar ose depozitimet që kishit bërë nuk ishin ende në pasqyrën bankare, regjistrojeni secilin si pagesë ose arkëtim të zakonshëm, me datën kur është lëshuar, dhe lëreni në pritje. Shihni [Barazimi bankar](/banking/reconciliation/).

Për ta kontrolluar, shikoni skedën `Bank and Cash Accounts`. Vlera te `Cleared balance` duhet të jetë e barabartë me pasqyrën bankare, dhe vlera te `Actual balance` duhet të jetë e barabartë me gjendjen në librat tuaj të vjetër, ndërsa diferencën e përbëjnë `Pending deposits` dhe `Pending withdrawals`.

## Klientët dhe furnitorët

Nuk ka një „gjendje çeljeje“ të vetme për një klient. Manager duhet të dijë cilat fatura janë të papaguara, në mënyrë që pagesat të mund të përputhen me to dhe pasqyrat e klientëve e raportet e vjetërsisë të jenë të sakta.

1. Për çdo faturë që ishte e papaguar në fillim, krijojeni në skedën `Sales Invoices` me datën e saj **origjinale** të lëshimit, me afatin e pagesës dhe me referencën.
2. Nëse një faturë ishte paguar pjesërisht, shkoni te `Settings` → `Starting Balances` → `Sales Invoices`, klikoni `New Starting Balance`, zgjidhni faturën dhe te `Partial payment` vendosni shumën e arkëtuar tashmë.

Bëni të njëjtën gjë për furnitorët me `Purchase Invoices`.

Një klient që ju kishte paguar paraprakisht, ose të cilit i detyroheshit një rimbursim, regjistrohet si notë kreditimi.

::: warning Faturat e vjetra dhe fitimi i këtij viti
Një faturë me datë përpara datës suaj të fillimit e mban të ardhurën e saj në atë datë të mëparshme. Nëse skeda juaj `Summary` tregon gjithë kohën, ajo e ardhur përfshihet në shifrën e fitimit. Për ta lënë jashtë, caktojeni periudhën e Përmbledhjes në vitin tuaj financiar aktual: në skedën `Summary` klikoni `Edit`, shënoni kutinë `Show balances for specified period` dhe caktoni datat. Shihni [Skeda Përmbledhje](/reports/summary/).
:::

## Stoku

Për çdo artikull, te `Settings` → `Starting Balances` → `Inventory Items`:

1. Zgjidhni artikullin te `Inventory Item`.
2. Shënoni kutinë `Qty on hand` dhe vendosni sasinë në çdo lokacion.
3. Nëse kishit blerë mallra që nuk kishin mbërritur, shënoni kutinë `Qty to receive` dhe vendosini sipas furnitorit. Nëse kishit shitur mallra që nuk i kishit dorëzuar, shënoni kutinë `Qty to deliver` dhe vendosini sipas klientit.
4. Vendosni koston për njësi te `Average cost`. Manager tregon vlerat `Qty owned` dhe `Total cost`.

Pastaj shtoni një kosto për njësi për artikullin, në mënyrë që shitjet tuaja të para të marrin një kosto: shihni [Kostoja e stokut](/inventory/costing/).

::: warning Edhe faturat e vjetra e lëvizin stokun
Një faturë e papaguar që e regjistroni me datën e saj origjinale i llogarit përsëri artikujt e saj të stokut. Një faturë e vjetër shitjeje i nxjerr njësitë e saj nga stoku, dhe një faturë e vjetër blerjeje i fut njësitë e saj në stok, përveç gjendjes fillestare. Pra sasia fillestare për një artikull është sasia **përpara** këtyre faturave:

- njësitë në faturat e vjetra të papaguara të shitjeve shtojini asaj që keni numëruar, dhe
- njësitë në faturat e vjetra të papaguara të blerjeve lërini jashtë.

Nëse mallrat ishin dorëzuar ose ishin marrë tashmë, shënoni në faturën e vjetër kutinë `Also acts as delivery note` ose `Also acts as goods receipt`. Pastaj kontrolloni që vlera `Qty on hand` në skedën `Inventory Items` të jetë e barabartë me atë që ndodhej vërtet në raft në datën tuaj të fillimit.
:::

## Asetet fikse

Së pari krijoni çdo aset në skedën `Fixed Assets`. Pastaj te `Starting Balances` → `Fixed Assets` vendosni koston e tij origjinale te `Acquisition cost` dhe zhvlerësimin deri në datën e fillimit te `Accumulated depreciation`. Diferenca është vlera e tij kontabël.

## Gjithçka tjetër në bilancin e gjendjes

Huat, tatimet e papaguara, shpenzimet e përllogaritura, parapagimet: krijoni llogarinë në planin e llogarive, pastaj regjistroni gjendjen e saj te `Balance Sheet Accounts`.

Për llogarinë `Tax payable`, mënyra më e thjeshtë është ta regjistroni në kredi të kësaj llogarie atë që i detyroheshit administratës tatimore në fillim.

## Si balancohet

Çdo gjendje fillestare e kontabilizon automatikisht anën e saj të kundërt te llogaria `Retained earnings`. Nuk regjistroni kurrë një shifër balancuese dhe asgjë nuk është „e pabalancuar“ ndërkohë që jeni në mes të punës.

Kur të keni regjistruar gjithçka, llogaria `Retained earnings` është e barabartë me asetet minus detyrimet minus kapitalin e pronarëve në fillim, pra aq sa duhet të jetë.

## Kontrolloni punën tuaj

1. Hapni `Reports` → `Balance Sheet` dhe krijoni një raport me datën e ditës përpara datës suaj të fillimit.
2. Krahasojeni rresht pas rreshti me bilancin e gjendjes në mbyllje nga sistemi juaj i vjetër.
3. Krahasoni totalin e llogarisë `Accounts receivable` me listën tuaj të vjetër të faturave të papaguara të klientëve, dhe atë të llogarisë `Accounts payable` me faturat e papaguara të furnitorëve.

Nëse llogaria `Retained earnings` ndryshon nga sistemi i vjetër, diçka mungon ose është regjistruar në anën e gabuar, ose bilanci i vjetër i gjendjes nuk ishte i balancuar. Gjeni shkakun dhe korrigjoni atë gjendje fillestare. Mos kontabilizoni një rregullim te llogaria `Retained earnings` për t'i detyruar shifrat të përputhen: kjo e fsheh gabimin dhe lë të gabuar një llogari tjetër.

## Nëse sistemi juaj i vjetër mund të eksportojë një bilanc vërtetues

Përdoreni si listë kontrolli. Çdo rresht i bilancit të gjendjes në të duhet të përfundojë në Manager përmes njërit nga seksionet e mësipërme. Rreshtat e të ardhurave dhe shpenzimeve në një bilanc vërtetues të fundvitit janë tashmë brenda fitimit të mbajtur dhe nuk regjistrohen.

Nëse filloni në mes të vitit dhe dëshironi që të ardhurat dhe shpenzimet e këtij viti deri më sot të jenë në Manager, ose regjistroni transaksionet që nga fillimi i vitit, ose kontabilizoni një regjistrim kontabël me datën e ditës përpara datës suaj të fillimit, me totalet e secilës llogari të ardhurash dhe shpenzimesh nga fillimi i vitit, të balancuar kundrejt llogarisë `Retained earnings`.
