---
title: "Regjistrimet kontabël"
description: "Kur të përdorni një regjistrim kontabël dhe kur jo, si ta plotësoni formularin, si dhe rregullimet e zakonshme me shembuj të zgjidhur."
sourceHash: "f523927e0799"
---
Regjistrimi kontabël është i vetmi vend në Manager ku debitë dhe kreditë i shkruani vetë. Ai shërben për rregullimet që nuk i mbulon asnjë dokument tjetër.

## Kur ta përdorni dhe kur jo

Sa herë që ka një skedë të posaçme për atë punë, përdoreni atë. Ajo ju jep numërtim, statuse, pasqyra dhe raporte që një regjistrim kontabël nuk i jep.

| Mos përdorni regjistrim kontabël për | Përdorni në vend të tij |
|---|---|
| Para të arkëtuara ose të paguara | `Receipts`, `Payments` |
| Lëvizjen e parave ndërmjet llogarive tuaja | `Inter Account Transfers` |
| Shitjet dhe blerjet me afat pagese | `Sales Invoices`, `Purchase Invoices` |
| Pagat | `Payslips` |
| Zhvlerësimin | `Depreciation Entries` |
| Humbjet e stokut | `Inventory Write-offs` |
| Gjendjet e çeljes | `Settings` → `Starting Balances` |

Përdorni regjistrim kontabël për:

- Shpenzimet e përllogaritura dhe parapagimet në fund të periudhës
- Korrigjimin e një shume që është vendosur në llogarinë e gabuar, kur nuk mund ta ndryshoni origjinalin
- Shpërndarjen e fitimit në llogaritë e kapitalit të ortakëve
- Shpalljen e një dividendi
- Regjistrimin e interesit që i shtohet një huaje
- Fshirjen nga librat të një borxhi të keq
- Riklasifikimin ndërmjet llogarive të bilancit të gjendjes

## Plotësoni formularin

Hapni `Journal Entries` dhe klikoni `New Journal Entry`.

| Fusha | Çfarë të vendosni |
|---|---|
| `Date` | Data së cilës i përket rregullimi |
| `Reference` | Një numër. Shënoni kutinë `Automatic reference` që Manager t'i numërtojë regjistrimet për ju |
| `Narration` | Pse bëhet regjistrimi. Shkruajeni për personin që do ta lexojë pas dy vjetësh |
| `Currency` | Vetëm nëse regjistrimi është në valutë të huaj |

Çdo rresht ka:

| Kolona | Çfarë të vendosni |
|---|---|
| `Account` | Llogarinë. Llogaritë e kontrollit kërkojnë klientin, furnitorin, punonjësin, asetin e kështu me radhë |
| `Description` | Hollësi fakultative për rreshtin |
| `Debit` ose `Credit` | Shumën, vetëm në njërën anë |
| `Tax Code` | Vetëm nëse rreshti duhet të shfaqet në raportet tatimore. Shihni [Rreshtat me kod tatimi](#lines-with-a-tax-code) |
| `Project`, `Division` | Nëse i përdorni dhe nëse llogaria i lejon |

Klikoni `Add line` për më shumë rreshta. Një regjistrim ka nevojë për të paktën dy.

**Debitë duhet të jenë të barabarta me kreditë.** Ndërsa punoni, Manager e tregon diferencën si `Out of balance`. Në listë, një kolonë `Status` tregon `Balanced` ose `Unbalanced`. Çdo diferencë në një regjistrim të pabalancuar kontabilizohet te llogaria `Suspense`, në mënyrë që librat në tërësi të mbeten të balancuar.

Opsionet poshtë rreshtave:

- `Column` → `Item`, `Description`, `Qty`: kolona shtesë, për regjistrimet që lëvizin artikuj stoku, si [shtimi në stok i mallrave që gjeni](/inventory/locations-and-write-offs/#stock-you-find-writing-on).
- `For tax purposes, this is`: nëse rreshtat me kod tatimi llogariten si shitje apo si blerje në raportet tatimore.
- `Cash transaction for cash flow statement purposes`: shënojeni nëse regjistrimi përfaqëson një lëvizje parash.

### Rreshtat me kod tatimi

Në një regjistrim kontabël, një shumë me kod tatimi është gjithmonë shuma **me tatimin e përfshirë**. Manager e ndan: pjesa neto shkon te llogaria në rresht dhe pjesa e tatimit shkon te llogaria e tatimit, në të njëjtën anë. Rreshtat pa kod tatimi kontabilizohen të plotë.

Kur ndonjë rresht ka kod tatimi, shfaqet opsioni `For tax purposes, this is`. Zgjidhni `sale or sale adjustment` ose `purchase or purchase adjustment`, në mënyrë që tatimi të bjerë në anën e duhur të raporteve tuaja tatimore.

::: example Kalimi i një shpenzimi me tatim në një aset fiks
Një mbajtëse për një kamion të ri kushtoi 100.00, përfshirë tatimin 10%, dhe u regjistrua si shpenzim automjetesh, me tatimin të zbritur. Kontabilisti juaj vendos që të gjitha 100.00, bashkë me tatimin, i përkasin kostos së kamionit dhe se tatimi nuk mund të zbritet.

| Llogaria kontabël | Kodi i Tatimit | Debitim | Kreditim |
|---|---|--:|--:|
| Asetet fikse, në kosto → kamioni | | 100.00 | |
| Shpenzimet e automjeteve | 10% | | 100.00 |

`For tax purposes, this is` → `purchase or purchase adjustment`. Kostoja e kamionit rritet me 100.00. Shpenzimi ulet me 90.91, pra aq sa ishte kontabilizuar në të që në fillim, dhe 9.09 e tatimit të zbritur anulohet.
:::

## Shembuj të zgjidhur

Shumat janë shembuj. Emrat e llogarive, përveç atyre të integruara të Manager, janë llogari që do t'i krijonit ju.

### Përllogaritni një shpenzim

Energjia elektrike e përdorur në dhjetor, 400, do të faturohet në janar.

| Llogaria kontabël | Debitim | Kreditim |
|---|--:|--:|
| Shpenzimet e energjise elektrike | 400.00 | |
| Shpenzime të përllogaritura | | 400.00 |

Me datë 31 dhjetor. Kur fatura të mbërrijë në janar, regjistrojeni faturën e blerjes kundrejt llogarisë „Shpenzime të përllogaritura“ në vend të llogarisë `Electricity`.

### Regjistroni një parapagim

Më 1 tetor paguat 1,200 për sigurimin e një viti dhe e regjistruat pagesën kundrejt llogarisë „Shpenzime të parapaguara“. Më 31 dhjetor janë konsumuar tre muaj.

| Llogaria kontabël | Debitim | Kreditim |
|---|--:|--:|
| Sigurime | 300.00 | |
| Shpenzime të parapaguara | | 300.00 |

### Fshini nga librat një borxh të keq

Një klient nuk do ta paguajë kurrë faturën 1042 prej 950.

| Llogaria kontabël | Debitim | Kreditim |
|---|--:|--:|
| Borxhe të këqija | 950.00 | |
| Llogaritë e arkëtueshme → klienti → fatura 1042 | | 950.00 |

Fatura pastaj shfaqet si e paguar. E ardhura mbetet aty ku është regjistruar fillimisht, ndaj shifrat tuaja të shitjeve e tregojnë ende shitjen, kurse shpenzimi te „Borxhe të këqija“ e kompenson atë.

Fshirja nga librat është për paratë që nuk mund t'i arkëtoni. Mallrat e kthyera, uljet e çmimit dhe rimbursimet e garancisë janë [nota kreditimi](/sales/credit-notes/), jo borxhe të këqija.

**Nëse fatura përfshinte tatim**, regjistrimi varet nga rregullat tuaja tatimore. Pyetni kontabilistin tuaj se cili rast vlen. Merrni një faturë prej 350.00 plus tatimin 10%, gjithsej 385.00.

*Tatimi mbetet për t'u paguar edhe pse ju nuk u paguat kurrë.* Fshini nga librat të gjitha 385.00 pa kod tatimi. Tatimi prej 35.00 bëhet pjesë e humbjes suaj.

| Llogaria kontabël | Debitim | Kreditim |
|---|--:|--:|
| Borxhe të këqija | 385.00 | |
| Llogaritë e arkëtueshme → klienti → fatura | | 385.00 |

*Tatimi mund të kërkohet mbrapsht.* Vendosni të njëjtat shuma, vendosni kodin e tatimit të faturës në rreshtin „Borxhe të këqija“ dhe caktoni `For tax purposes, this is` në `sale or sale adjustment`. Manager kontabilizon 350.00 te „Borxhe të këqija“ dhe heq 35.00 nga llogaria `Tax payable`.

| Llogaria kontabël | Kodi i Tatimit | Debitim | Kreditim |
|---|---|--:|--:|
| Borxhe të këqija | 10% | 385.00 | |
| Llogaritë e arkëtueshme → klienti → fatura | | | 385.00 |

**Nëse klienti megjithatë paguan**, mos e hiqni regjistrimin e fshirjes së borxhit. Bëni regjistrimin e kundërt ditën kur e merrni vesh: debitoni llogarinë `Accounts receivable` për klientin dhe faturën, kreditoni „Borxhe të këqija“, me të njëjtin kod tatimi nëse keni përdorur një të tillë. Fatura është përsëri e papaguar dhe arkëtimin e regjistroni kundrejt saj në mënyrën e zakonshme.

### Kompensoni atë që ju detyrohet një klient me atë që i detyroheni ju atij

Një biznes është njëkohësisht klienti dhe furnitori juaj. Ai ju detyrohet 1,000 për një faturë shitjeje dhe ju i detyroheni 200 për një faturë blerjeje. Bini dakord t'i kompensoni njërën me tjetrën.

| Llogaria kontabël | Debitim | Kreditim |
|---|--:|--:|
| Llogaritë e pagueshme → furnitori → fatura e blerjes | 200.00 | |
| Llogaritë e arkëtueshme → klienti → fatura e shitjes | | 200.00 |

Shuma është më e vogla nga dy gjendjet. Fatura e blerjes shfaqet si e paguar dhe faturës së shitjes i mbeten 800 për t'u arkëtuar.

Nëse përfshihen disa fatura, lëreni fushën `Invoice` në `Automatic` në të dy rreshtat. Manager e zbaton shumën së pari te faturat me afatet më të hershme të pagesës.

Një regjistrim kontabël është një shënim i brendshëm, pa asgjë për t'i dërguar palës tjetër, ndaj bini dakord me të me shkrim për kompensimin. Nëse parapëlqeni të shkëmbeni dokumente, lëshojini asaj një [notë kreditimi](/sales/credit-notes/) si kliente dhe regjistroni një [notë debitimi](/purchases/debit-notes/) për të si furnitore, secilën për shumën që kompensohet.

### Shtojini interes një huaje

Banka i shtoi 85 interes gjendjes së huas suaj.

| Llogaria kontabël | Debitim | Kreditim |
|---|--:|--:|
| Shpenzime interesi | 85.00 | |
| Hua bankare | | 85.00 |

### Ndani fitimin ndërmjet ortakëve

Fitimi prej 60,000 për vitin ndahet në mënyrë të barabartë ndërmjet dy ortakëve.

| Llogaria kontabël | Debitim | Kreditim |
|---|--:|--:|
| Fitimi i Mbajtur | 60,000.00 | |
| Llogaritë Kapitale → Ortaku A → Shpërndarja e fitimit | | 30,000.00 |
| Llogaritë Kapitale → Ortaku B → Shpërndarja e fitimit | | 30,000.00 |

Shihni [Llogaritë e kapitalit](/assets/capital-accounts/).

### Shpallni një dividend

| Llogaria kontabël | Debitim | Kreditim |
|---|--:|--:|
| Fitimi i Mbajtur | 10,000.00 | |
| Dividendë për t'u paguar | | 10,000.00 |

Pagimi i tij më vonë është një pagesë kundrejt llogarisë „Dividendë për t'u paguar“.

## Regjistrimet kontabël të përsëritura

Për një regjistrim që e bëni çdo muaj, si njohja graduale e një parapagimi si shpenzim, krijoni një regjistrim kontabël të përsëritur te `Settings` → `Recurring Transactions`. Shihni [Transaksionet e përsëritura](/customize/recurring-transactions/).

## Anulimi i një regjistrimi

Manager nuk ka buton „anulo“. Për ta anuluar një shpenzim të përllogaritur në periudhën pasardhëse, hapeni regjistrimin me `View`, klikoni `Clone`, ndryshoni datën dhe këmbeni shumat e debisë dhe të kredisë.
