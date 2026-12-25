---
title: "Arkëtimi i pagesave"
description: "Regjistroni pagesën e një klienti për një faturë. Pagesat e pjesshme, një pagesë për disa fatura, paradhëniet dhe si i përputh Manager pagesat vetë."
sourceHash: "1d26f8855b38"
---
Kur një klient paguan një faturë, ju regjistroni një arkëtim. Arkëtimi shkon te `Accounts receivable`, jo në një llogari shitjesh: shitja është llogaritur tashmë kur keni lëshuar faturën. Po ta regjistronit sërish si shitje, do ta numëronit dy herë.

## Mënyra e shpejtë

1. Hapni faturën me `View`.
2. Klikoni `Copy to` → `New Receipt`.
3. Manager plotëson klientin, llogarinë, faturën dhe detyrimin e mbetur. Caktoni fushën `Date`, zgjidhni llogarinë te `Received in` dhe ndryshoni shumën nëse është pagesë e pjesshme.
4. Klikoni `Create`.

## Mënyra e gjatë

Në një arkëtim të ri:

1. `Paid by`: `Customer`, dhe zgjidhni klientin.
2. Në rresht, `Account`: `Accounts receivable`.
3. Shfaqen edhe dy fusha të tjera. `Customer`: zgjidhni klientin. `Invoice`: zgjidhni faturën, ose lëreni te `Automatic`.
4. Shkruani shumën.

## Çfarë bën në llogaritë tuaja

| Llogaria kontabël | Debitim | Kreditim |
|---|--:|--:|
| Mjetet monetare dhe ekuivalentët e tyre (llogaria bankare) | 1,100.00 | |
| Llogaritë e arkëtueshme (klienti) | | 1,100.00 |

Fitimi nuk preket.

## Pagesat e pjesshme

Shkruani shumën që keni marrë në të vërtetë. Fatura mbetet `Coming due` ose `Overdue`, me një `Balance due` më të vogël. Pagesën e radhës regjistrojeni në të njëjtën mënyrë.

## Një pagesë për disa fatura

Ose:

- shtoni një rresht për çdo faturë, secilin me `Accounts receivable`, klientin, faturën dhe shumën për atë faturë; ose
- përdorni një rresht të vetëm, lëreni `Invoice` te `Automatic` dhe lëreni Manager-in t'i shpërndajë paratë.

Nga një raport `Customer Statements (Unpaid Invoices)`, `Copy to` → `New Receipt` krijon një arkëtim me një rresht për çdo faturë të papaguar.

## Përputhja automatike

Kur një klienti i kreditohen para pa u përmendur ndonjë faturë, Manager i zbaton vetë për ju:

1. Merr faturat e papaguara të klientit sipas radhës së **afatit të pagesës**, duke filluar nga më e hershmja. Faturat me afat në të njëjtën ditë renditen sipas referencës.
2. Shlyen të parën, pastaj e bart atë që mbetet te tjetra.
3. Çdo gjë që mbetet pasi të jenë paguar të gjitha faturat qëndron në llogarinë e klientit si kredit dhe përdoret nga fatura e tij e ardhshme.

Përmendja e një fature në rresht e anulon këtë rregull për atë shumë.

Provojeni. Klienti më poshtë ka tri fatura të papaguara. Shkruani një shumë të arkëtuar dhe shihni ku shkon. Pastaj përdorni butonin „+ Shto“ në krye për të përmendur një faturë në rreshtin e arkëtimit.

<div data-widget="allocation"></div>

E njëjta përputhje zbatohet për notat e kreditimit pa faturë të zgjedhur dhe, në anën e blerjeve, për pagesat që u bëni furnitorëve.

::: tip Kur ta përmendni faturën
Lëreni automatik kur klienti thjesht paguan sa ju detyrohet, duke filluar nga më e vjetra. Përmendeni faturën kur klienti ju tregon cilën po paguan, sidomos nëse po kundërshton një më të vjetër.
:::

## Paradhëniet dhe pagesat paraprake

Një klient paguan përpara se ta keni faturuar.

1. Regjistroni arkëtimin te `Accounts receivable` → klienti. Nuk ka faturë për të zgjedhur.
2. Fusha `Status` e klientit bëhet `Overpaid` dhe gjendja e tij është negative: ju i keni borxh mallra ose kthimin e parave.
3. Kur lëshoni faturën, paradhënia zbatohet tek ajo automatikisht.

Deri atëherë paratë nuk janë të ardhura. Ato janë në llogarinë tuaj bankare, por ju ia keni borxh klientit.

Gjëra për të pasur kujdes:

- **Mos zgjidhni asgjë te `Item`** në rreshtin e paradhënies, edhe nëse paradhënia është për mallra. Një artikull do të regjistronte një shitje. Shitja regjistrohet më vonë, nga fatura.
- **Tatimi.** Një paradhënie zakonisht nuk ka `Tax Code`, sepse ende nuk është furnizuar asgjë. Disa autoritete tatimore i tatojnë paradhëniet në çastin e arkëtimit. Kontrolloni rregullin që vlen për ju.
- **Paradhënien e paguan dikush tjetër.** Vendosni `Paid by` në `Other` dhe shkruani emrin e paguesit. Në rreshtin `Accounts receivable` mund të zgjidhni atëherë cilindo klient.
- **Paradhënien e përdor vetëm një faturë.** Nëse më vonë e regjistroni shitjen si një arkëtim të thjeshtë në një llogari të ardhurash, paradhënia mbetet e paprekur në llogarinë e klientit. Lëshoni një faturë për shitjen dhe regjistroni një arkëtim për të, për pjesën që paradhënia nuk e ka mbuluar.
- **Klienti ka fatura më të vjetra të papaguara.** Një paradhënie e regjistruar në këtë mënyrë zbatohet më parë tek ato, duke filluar nga afati më i hershëm i pagesës, gjë që mund të mos jetë ajo për të cilën keni rënë dakord. Për ta shmangur këtë, mbajeni paradhënien jashtë `Accounts receivable`, siç përshkruhet më poshtë.

### Mbajtja e një paradhënieje veçmas

Nëse një paradhënie nuk duhet të përthithet nga fatura të tjera, ose doni që paradhëniet të shfaqen si shifër më vete në bilanc, mbajeni në një [llogari të veçantë](/assets/special-accounts/).

1. Krijoni një llogari të veçantë për paradhënien e klientit, në një llogari kontrolli nën detyrimet, si për shembull „Paradhënie të marra nga klientët“.
2. Regjistrojeni arkëtimin në atë llogari të veçantë në vend të `Accounts receivable`. Faturat e klientit mbeten të papaguara dhe llogaria e veçantë tregon sa mbani.
3. Kur ta faturoni punën, shtoni në faturë një rresht për të njëjtën llogari të veçantë, me paradhënien si shumë negative. Totali i faturës është ajo që klienti ka ende për të paguar, dhe llogaria e veçantë kthehet në zero.

::: example
Një klient me dy fatura të papaguara paguan 5,000 si paradhënie për një porosi të re. Po të regjistroheshin te `Accounts receivable`, 5,000 do të shlyenin dy faturat e vjetra. Të regjistruara në llogarinë e veçantë, faturat e vjetra mbeten për t'u paguar. Porosia faturohet më vonë me 12,000, me një rresht të dytë prej −5,000 në llogarinë e veçantë, kështu që fatura kërkon 7,000.
:::

Kjo nuk është e detyrueshme. Për shumicën e bizneseve mjafton mënyra e thjeshtë më sipër.

## Pagesat e tepërta

Nëse një klient paguan më shumë sesa ju detyrohet, regjistroni atë që keni marrë. Teprica mbetet si kredit në llogarinë e tij. Lëreni për faturën e ardhshme ose [kthejani paratë](/sales/credit-notes/).

## Kur përputhja ju befason

### Një faturë e re është tashmë pjesërisht e paguar

Krijoni një faturë dhe `Balance due` i saj është që në fillim më i ulët se totali. Klienti kishte një kredit në llogarinë e tij dhe Manager e përdori. Zakonisht kjo është e drejtë: nuk duhet t'i kërkoni një klienti para që i keni tashmë.

Nëse nuk e prisnit një kredit, gjeni nga ka ardhur:

1. Klikoni `Balance due` të faturës. Lista tregon cili arkëtim ose cila notë kreditimi është zbatuar.
2. Për pamjen e plotë, klikoni shifrën `Accounts receivable` të klientit në skedën `Customers`, ose krijoni për të një raport `Customer Statements (Transactions)`.

Shkaqet e zakonshme:

| Shkaku | Zgjidhja |
|---|---|
| Klienti vërtet ka paguar më tepër ose paraprakisht | Asgjë. Kjo është e saktë |
| Një arkëtim është regjistruar te klienti i gabuar | Ndryshoni arkëtimin dhe zgjidhni klientin e duhur |
| Një arkëtim ose notë kreditimi e destinuar për një faturë është lënë te `Automatic`, dhe ajo faturë nuk ishte më e vjetra | Ndryshojeni dhe zgjidhni faturën |

### Një faturë tregon `Overpaid`

Te fatura është zbatuar më shumë se totali i saj, prandaj `Balance due` i saj është negativ. Klikoni `Balance due` për të parë gjithçka që është zbatuar tek ajo, pastaj ndryshoni transaksionin që është i gabuar.

| Shkaku | Zgjidhja |
|---|---|
| Klienti ka paguar më shumë se fatura | Ndryshoni arkëtimin dhe ndajeni në dy rreshta: shuma e faturës me faturën të zgjedhur, dhe pjesa tjetër me `Invoice` të lënë te `Automatic`. Pjesa tjetër shkon te faturat e tjera të papaguara të klientit ose mbetet si kredit |
| Një arkëtim përmend faturën e gabuar | Ndryshoni arkëtimin dhe zgjidhni të duhurën |
| Një notë kreditimi përmend një faturë që ishte paguar tashmë | Gjendja e klientit nuk ka asgjë të gabuar. Që krediti të kalojë te fatura të tjera, ndryshoni notën e kreditimit dhe pastroni fushën `Sales Invoice` |
| Keni përmendur një faturë në një arkëtim, ndërsa klienti kishte parasysh një tjetër | Shihni shembullin |

::: example Përmendja e faturës së gabuar
Një klient ka dy fatura të papaguara: një më të vjetër prej 5,000 dhe një më të re prej 150.

1. Ai paguan 150 pa thënë për çfarë janë. Ju i regjistroni për faturën më të vjetër, e cila tani tregon 4,850 për t'u paguar.
2. Ai paguan 5,000 dhe thotë se janë për faturën më të vjetër. Ju i regjistroni ashtu.

Fatura më e vjetër është tani `Overpaid` me 150, ndërsa më e reja tregon ende 150 për t'u paguar, megjithëse klienti nuk ju detyrohet asgjë. Gabimi ishte arkëtimi i parë. Ndryshojeni dhe pastroni fushën `Invoice`. Manager i kalon 150 te fatura që ende ka nevojë për to, dhe të dyja tregojnë `Paid in full`.
:::

Një faturë me status `Overpaid` nuk do të thotë se totali i klientit është i gabuar. Shuma `Accounts receivable` e klientit është e njëjtë në të dyja rastet. Do të thotë se paratë janë vendosur te dokumenti i gabuar. Sqarojini këto përpara se të dërgoni kartela.

## Pagesa me diçka tjetër përveç parave

| Situata | Si ta regjistroni |
|---|---|
| Klienti ka kthyer mallra ose keni rënë dakord për një ulje | Një [notë kreditimi](/sales/credit-notes/) |
| Klienti ka mbajtur tatim nga pagesa | [Tatimi në burim](/tax/withholding-tax/) |
| Ju i keni borxh të njëjtës palë si furnitor dhe bini dakord për kompensim | Një regjistrim kontabël: debitoni `Accounts payable` → furnitori, kreditoni `Accounts receivable` → klienti |
| Borxhi nuk do të paguhet kurrë | Fshijeni borxhin: shihni [Regjistrimet kontabël](/accountants/journal-entries/) |
| Banka ka mbajtur një komision nga pagesa | Dy rreshta në arkëtim: `Accounts receivable` për shumën e plotë të faturës, dhe një rresht negativ në një llogari shpenzimesh për komisione bankare, për komisionin |

## Pagesat që vijnë në një import bankar

Kur importoni një pasqyrë bankare, pagesa e një klienti vjen si arkëtim i pakategorizuar. Kategorizojeni te `Accounts receivable` → klienti. Një [rregull bankar](/banking/bank-rules/) mund ta bëjë këtë për klientët që paguajnë rregullisht.

## Kontrolloni kush ka paguar

- Skeda `Sales Invoices`: renditni sipas `Status` ose `Days overdue`.
- Skeda `Customers`: kolona `Accounts receivable`.
- `Reports` → `Aged Receivables` (raporti i vjetërsisë).
