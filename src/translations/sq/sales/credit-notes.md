---
title: "Notat e kreditimit dhe kthimi i parave"
description: "Zvogëloni shumën që ju detyrohet një klient për kthime malli, gabime ose zbritje, dhe kthejini paratë."
sourceHash: "d6652e82c708"
---
Nota e kreditimit është e kundërta e faturës. Ajo zvogëlon shumën që ju detyrohet klienti dhe zvogëlon të ardhurat tuaja me të njëjtën shumë. Përdoreni kur:

- klienti kthen mallra,
- keni faturuar më shumë sesa duhej,
- bini dakord për një zbritje pas faturimit, ose
- një faturë nuk duhej lëshuar dhe klienti e ka marrë tashmë.

Aktivizoni `Credit Notes` me `Customize`.

## Krijoni një notë kreditimi

Mënyra më e shpejtë është nga fatura: hapeni, `Copy to` → `New Credit Note`. Manager kopjon klientin dhe rreshtat dhe e lidh notën e kreditimit me faturën. Hiqni rreshtat që nuk kreditohen dhe rregulloni sasitë ose çmimet.

Ose klikoni `New Credit Note` në skedën `Credit Notes`.

| Fusha | Çfarë të shkruani |
|---|---|
| `Issue date` | Data e kreditimit |
| `Reference` | Numri i notës së kreditimit |
| `Customer` | Kush kreditohet |
| `Sales Invoice` | Fatura me të cilën lidhet. Lëreni te `Automatic` që Manager ta zbatojë kreditin te faturat më të vjetra të klientit |
| Rreshtat | Çfarë kreditohet: i njëjti artikull ose e njëjta llogari, sasi dhe çmim si në faturë |
| `Amounts are tax inclusive` | Si në faturë |
| `Also acts as delivery note` | Për artikujt e stokut të kthyer: mallrat kthehen në stok me këtë notë kreditimi |

Shkruani sasitë dhe shumat si numra pozitivë. Nota e kreditimit e ka tashmë kuptimin „minus“.

::: tip Ulje çmimi pa u kthyer asgjë
Nëse i bëni zbritje një artikulli stoku dhe klienti i mban mallrat, lëreni bosh fushën `Qty` në atë rresht dhe shkruani shumën e uljes te `Unit price`. Pa sasi, nota e kreditimit zvogëlon të ardhurat dhe nuk e prek stokun.
:::

Nëse përdorni fletëdërgesa dhe nuk e shënoni `Also acts as delivery note`, regjistrojeni kthimin e mallrave me një [fletëdërgesë](/sales/delivery-notes/) që ka `Qty` negative.

## Çfarë bën

Një notë kreditimi për 200 plus 10% tatim:

| Llogaria kontabël | Debitim | Kreditim |
|---|--:|--:|
| Shitjet | 200.00 | |
| Detyrime tatimore të pagueshme | 20.00 | |
| Llogaritë e arkëtueshme (klienti) | | 220.00 |

- Nëse fatura është e papaguar, detyrimi i saj i mbetur ulet me 220.
- Nëse fatura ishte paguar tashmë, klienti ka tani një kredit prej 220 në llogarinë e tij. Statusi i tij bëhet `Overpaid`.

Për artikujt e stokut, mallrat e kthyera hyjnë sërish te `Inventory on hand` dhe kostoja e mallrave të shitura stornohet.

## Kthejini paratë

Nëse klienti ka një kredit dhe do t'i kthehen paratë në vend që ta mbajë për herën tjetër, regjistroni një pagesë:

1. `Payments` → `New Payment`.
2. `Payee`: `Customer`, dhe zgjidhni klientin.
3. Rreshti: `Account` `Accounts receivable`, pastaj klienti. Shuma: paratë që kthehen.
4. `Create`.

Gjendja e klientit kthehet në zero. Shkruajeni shumën si numër pozitiv. Nëse kthimi i përket një fature të vetme, zgjidheni te `Invoice`; përndryshe lëreni te `Automatic`.

::: warning Pagesa vetëm lëviz para
Një pagesë kthimi te `Accounts receivable` nuk i zvogëlon të ardhurat tuaja, as tatimin, dhe nuk i kthen mallrat në stok. Këtë e bën nota e kreditimit. Nëse klientit i takon kthimi i parave për shkak të një kthimi malli ose të një faturimi të tepërt, lëshoni më parë notën e kreditimit, pastaj paguani kreditin që krijon ajo.
:::

## Kthimi i parave për një shitje me para në dorë

Një shitje e regjistruar me arkëtim dhe pa faturë nuk ka kaluar kurrë nëpër `Accounts receivable`, prandaj një notë kreditimi nuk ka çfarë të zvogëlojë. Stornojeni shitjen ashtu siç është regjistruar: me një arkëtim, duke përdorur numra negativë.

1. Hapni arkëtimin fillestar dhe klikoni `Clone`, ose filloni me `New Receipt`.
2. Mbani nga një rresht për çdo gjë që kthehet, me të njëjtën vlerë te `Item` ose `Account` dhe të njëjtën vlerë te `Tax Code` si në shitje.
3. Bëjeni negative fushën `Qty` për mallrat që kthehen. Nëse nuk ka kolonë `Qty`, shënoni `Column` → `Qty`. Për një ulje çmimi pa kthim malli, lëreni `Qty` bosh dhe shkruajeni shumën si numër negativ.
4. `Create`. Arkëtimi ka total negativ: paratë dalin nga llogaria bankare, ndërsa të ardhurat dhe tatimi ulen.

::: warning Mos i ktheni paratë e shitjeve të artikujve me një pagesë
Në një pagesë, një artikull stoku do të thotë se po e blini. Një kthim parash i regjistruar në këtë mënyrë trajtohet si blerje: nuk e stornon as shitjen, as koston e saj, dhe ndryshon koston mesatare të artikullit. Një arkëtim me sasi negative trajtohet si shitje e kthyer mbrapsht. Mallrat kthehen te `Inventory on hand` dhe kostoja e mallrave të shitura merret mbrapsht.
:::

Nëse blerësi me para në dorë është regjistruar edhe si klient dhe parapëlqen një kredit në llogarinë e tij në vend të parave, mund të lëshoni një notë kreditimi.

## Cilën të përdorni

| Situata | Veproni kështu |
|---|---|
| Fatura ka një gabim dhe nuk është dërguar | Ndryshoni faturën |
| Fatura është dërguar dhe një pjesë e saj duhet stornuar | Notë kreditimi për atë pjesë |
| Fatura është dërguar dhe është krejtësisht e gabuar | Notë kreditimi për të gjithë shumën, pastaj një faturë e re e saktë |
| Kthehen paratë e një shitjeje me para në dorë pa faturë | Një arkëtim negativ. Shihni [Kthimi i parave për një shitje me para në dorë](#refunding-a-cash-sale) |
| Klienti ka paguar më tepër pa dashje | Pa notë kreditimi. Teprica e paguar është tashmë kredit. Kthejeni me një pagesë ose lëreni për faturën e ardhshme |
| Një klient nuk do të paguajë kurrë | Notë kreditimi nëse rregullat tuaja tatimore ju lejojnë ta rimerrni tatimin; përndryshe një [regjistrim kontabël](/accountants/journal-entries/) për borxhin e keq |
