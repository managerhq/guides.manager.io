---
title: "Kamatëvonesat dhe zbritjet për pagesë të hershme"
description: "Ngarkoni me kamatëvonesë klientët që paguajnë me vonesë dhe shpërbleni ata që paguajnë herët."
sourceHash: "6f0ed76f5a3a"
---
## Kamatëvonesat për pagesa të vonuara

Kamatëvonesa është një shumë shtesë që i ngarkohet një fature me afat të kaluar. Në Manager ajo është një dokument i vogël më vete, që i shtohet shumës që klienti detyrohet për atë faturë.

### Konfigurimi

1. Aktivizoni skedën `Late Payment Fees` me `Customize`.
2. Në çdo faturë që duhet të ngarkohet me kamatëvonesa, shënoni `Late payment fees` dhe shkruani përqindjen mujore. Që ta keni në çdo faturë të re, caktojeni te `Form Defaults` për faturat e shitjeve.

### Ngarkoni kamatëvonesat

Manager nuk shton kamatëvonesa pa ju njoftuar. Ai llogarit cilat janë për t'u ngarkuar dhe ju pyet.

1. Hapni skedën `Late Payment Fees`. Nëse ka kamatëvonesa për t'u ngarkuar, Manager shfaq një njoftim me numrin e atyre që janë në pritje.
2. Hapni listën e atyre në pritje. Çdo rresht është një faturë me afat të kaluar, me kamatëvonesën që ka llogaritur Manager.
3. Shënoni ato që doni të ngarkoni dhe klikoni `New Late Payment Fee`.

Si llogaritet kamatëvonesa:

- Kamatëvonesa e parë bëhet e kërkueshme një ditë pas afatit të pagesës së faturës.
- Çdo kamatëvonesë e mëpasshme bëhet e kërkueshme një muaj pas së mëparshmes.
- Shuma është detyrimi i mbetur i faturës në atë çast, shumëzuar me përqindjen mujore.

::: example Kamatëvonesat shtohen njëra mbi tjetrën
Një faturë prej 100.00 ngarkon 1.5% në muaj. Një ditë pasi i kalon afati, Manager propozon një kamatëvonesë prej 1.50 dhe detyrimi i mbetur bëhet 101.50. Një muaj më vonë fatura është ende e papaguar, prandaj kamatëvonesa e radhës është 1.5% e 101.50, pra 1.52. Çdo kamatëvonesë llogaritet mbi shumën e detyruar, duke përfshirë kamatëvonesat e mëparshme.
:::

Hollësi që ia vlen t'i dini:

- **Një kamatëvonesë për faturë në një kohë.** Nëse një faturë është disa muaj me vonesë, lista e atyre në pritje tregon vetëm kamatëvonesën e saj të radhës. Krijojeni dhe lista tregon tjetrën. Përsëriteni derisa të mos mbetet asgjë në pritje. Kjo është e nevojshme sepse çdo kamatëvonesë varet nga ajo përpara saj.
- **Muajt e shkurtër.** „Një muaj më vonë“ i përmbahet kalendarit. Një kamatëvonesë me datë 31 tetor pasohet nga 30 nëntori, pastaj nga 30 dhjetori.
- **Koha numërohet nga kamatëvonesa më e fundit në faturë**, përfshirë edhe një të tillë që e keni regjistruar me dorë. Një kamatëvonesë e regjistruar me dorë me datën e sotme e shtyn kamatëvonesën e radhës automatike një muaj pas ditës së sotme.
- **Një faturë e paguar nuk ngarkohet më me asgjë.** Kamatëvonesat ndalen kur detyrimi i mbetur arrin në zero.
- Një faturë e shënuar si `Closed invoice` nuk gjeneron më kamatëvonesa.

::: tip Mbyllja me një shumë më të vogël
Nëse bini dakord për një kamatëvonesë më të vogël që të paguhet një faturë e vjetër, fshini kamatëvonesat e ngarkuara tashmë në skedën `Late Payment Fees`, regjistroni me dorë shumën e rënë dakord si një kamatëvonesë të vetme dhe hiqni shenjën te `Late payment fees` në faturë, që të mos propozohen të tjera.
:::

Një kamatëvonesë mund ta regjistroni edhe me dorë: `New Late Payment Fee`, pastaj `Date`, `Customer`, `Sales Invoice` dhe `Amount`.

### Çfarë bën

| Llogaria kontabël | Debitim | Kreditim |
|---|--:|--:|
| Llogaritë e arkëtueshme (klienti, në atë faturë) | 15.00 | |
| Kamatëvonesat për pagesa të vonuara (të ardhura) | | 15.00 |

Detyrimi i mbetur i faturës rritet me shumën e kamatëvonesës. Llogarinë e të ardhurave `Late payment fees` e shton Manager në planin tuaj të llogarive. Mund ta riemërtoni ose ta zhvendosni në një grup tjetër te `Settings` → `Chart of Accounts`.

## Zbritjet për pagesë të hershme

Zbritja për pagesë të hershme është një ofertë: paguani brenda kaq ditësh dhe paguani më pak.

### Ofrojeni

Në faturë, shënoni `Early payment discount`. Shkruani zbritjen si përqindje ose si shumë, dhe numrin e ditëve te `If paid within`.

Oferta shtypet në faturë. Në llogaritë tuaja nuk ndryshon ende asgjë, sepse nuk e dini nëse klienti do ta shfrytëzojë.

Ditët numërohen nga data e lëshimit të faturës. Përqindja llogaritet mbi totalin e faturës, me tatimin e përfshirë.

Kjo nuk është e njëjta gjë me kolonën `Discount` në rreshta. Zbritja në rresht e ul çmimin për të gjithë, menjëherë. Zbritja për pagesë të hershme është me kusht dhe vlen për të gjithë faturën.

### Kur klienti e shfrytëzon

Klienti e paguan shumën e zvogëluar brenda afatit. Regjistroni arkëtimin për shumën që keni marrë në të vërtetë.

Faturës i mbetet tani një detyrim i vogël: zbritja. Manager vëren se fatura është paguar brenda periudhës së zbritjes dhe e liston si zbritje në pritje në skedën `Credit Notes`. Hapni listën e atyre në pritje, shënoni faturën dhe klikoni `New Credit Note`. Nota e kreditimit e mbyll detyrimin e mbetur dhe i zvogëlon të ardhurat tuaja me shumën e zbritjes.

Për ta fituar zbritjen, klienti duhet të ketë paguar gjithçka përveç zbritjes deri në afatin e caktuar. Një pagesë e pjesshme më e vogël nuk e fiton.

::: example
Një faturë prej 300.00 plus 10% tatim arrin në 330.00 dhe ofron 5% nëse paguhet brenda 10 ditësh. Zbritja është 16.50.

Klienti paguan 313.50 në ditën e 8-të. Ju regjistroni një arkëtim prej 313.50 për faturën, gjë që lë 16.50 për t'u paguar. Manager e liston faturën si zbritje në pritje. `New Credit Note` krijon këtë:

| Llogaria kontabël | Debitim | Kreditim |
|---|--:|--:|
| Shitjet | 15.00 | |
| Detyrime tatimore të pagueshme | 1.50 | |
| Llogaritë e arkëtueshme (klienti, në atë faturë) | | 16.50 |

Fatura tani është `Paid in full`.
:::

Nota e kreditimit mban datën e ditës kur e krijoni. Ajo përdor të njëjtat llogari dhe kode tatimi si rreshtat e faturës dhe e shpërndan zbritjen mes tyre në përpjesëtim, kështu që ulen si të ardhurat, ashtu edhe tatimi.

::: warning Tatimi mbi zbritjen
Në shumicën e vendeve, zbritja për pagesë të hershme e zvogëlon çmimin e tatueshëm, dhe pikërisht këtë bën nota e kreditimit. Në disa vende, tatimi mbetet i detyrueshëm mbi çmimin e plotë. Nëse kjo vlen për ju, ndryshoni notën e kreditimit dhe hiqni kodin e tatimit nga rreshtat e saj, që e gjithë zbritja të hiqet nga të ardhurat. Pyesni kontabilistin tuaj se cili rregull zbatohet.
:::

### Kur klienti paguan me vonesë

Ai detyrohet shumën e plotë. Nëse megjithatë ka paguar shumën e zvogëluar, fatura mbetet pjesërisht e papaguar. Kërkoni diferencën ose lëshoni me dorë një notë kreditimi për të.
