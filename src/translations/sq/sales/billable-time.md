---
title: "Orët e faturueshme dhe shpenzimet e faturueshme"
navTitle: "Orët dhe shpenzimet e faturueshme"
description: "Regjistroni hap pas hapi orët e punuara dhe kostot e paguara për llogari të një klienti, dhe faturojini më vonë me një hap të vetëm."
sourceHash: "ae06c467bf8b"
---
Nëse faturoni me orë, ose paguani kosto për një klient dhe ia faturoni më pas, ju duhet një vend ku t'i mblidhni këto shuma derisa të faturoni. Manager ka nga një për secilën.

## Orët e faturueshme

### Konfigurimi

Aktivizoni `Billable Time` me `Customize`. Nëse një klient ka një tarifë të zakonshme për orë, shkruajeni te klienti, nën `Autofill` → `Billable Time` → `Hourly rate`.

### Regjistroni kohën

Hapni `Billable Time` dhe klikoni `New Billable Time`.

| Fusha | Çfarë të shkruani |
|---|---|
| `Date` | Dita kur është kryer puna |
| `Customer` | Për kë është kryer |
| `Description` | Çfarë është bërë. Ky bëhet teksti në rreshtin e faturës |
| `Hourly rate` | Plotësohet nga të dhënat e klientit |
| `Hours`, `Minutes` | Koha e shpenzuar |
| `Status` | Fillon si `Uninvoiced`. Mos e prekni: faturimi e ndryshon për ju |

Orët e faturueshme janë një regjistrim i punës që do të faturohet. Nuk janë orëmatës i kohës së punës: nuk kanë orë fillimi dhe mbarimi dhe nuk ushqejnë listëpagesat.

Për të regjistruar kush e ka kryer punën ose çfarë lloj pune ka qenë, shtojuni orëve të faturueshme [fusha të përshtatura](/customize/custom-fields/), për shembull emrin e një punonjësi ose një listë llojesh shërbimi. Ato mund të shfaqen si kolona në skedë, ku mund të kërkoni dhe të renditni sipas tyre.

### Faturojini

1. Hapni skedën `Customers`. Kolona `Uninvoiced` tregon për çdo klient vlerën e kohës që nuk është faturuar ende.
2. Klikoni shumën. Manager liston regjistrimet.
3. Shënoni ato që doni të faturoni dhe klikoni `New Sales Invoice`.

Manager krijon një faturë me një rresht për çdo regjistrim dhe ua ndryshon statusin atyre regjistrimeve në `Invoiced`. Çdo regjistrim tregon tani faturën ku është përfshirë.

Fatura është një faturë e zakonshme. Përdorni `Edit` për të shtuar rreshta të tjerë, për të ndryshuar një çmim ose për të bërë një zbritje përpara se ta dërgoni. Nisuni nga lista `Uninvoiced` dhe shtojini rreshtat e tjerë më pas: në faturë nuk ka buton për të tërhequr orët në të.

### Kur faturoni më pak sesa keni regjistruar

| Kur | Çfarë të bëni |
|---|---|
| Përpara faturimit, nuk do ta faturoni kurrë | Ndryshoni regjistrimin dhe vendosni `Status` në `Written-off` |
| Përpara faturimit, do të faturoni një pjesë | Ndryshoni regjistrimin dhe zvogëloni kohën ose tarifën |
| Gjatë faturimit | Ndryshoni faturën e re dhe ulni çmimin ose shkruani një `Discount` në rresht |
| Pas faturimit | Një [notë kreditimi](/sales/credit-notes/) me një rresht te `Billable time - invoiced`, me faturën të zgjedhur. Nëse klienti thjesht nuk mund të paguajë, në vend të kësaj fshijeni borxhin: shihni [Regjistrimet kontabël](/accountants/journal-entries/) |

### Statuset

| Statusi | Kuptimi |
|---|---|
| `Uninvoiced` | E regjistruar dhe në pritje për t'u faturuar |
| `Invoiced` | Në një faturë shitjeje |
| `Written-off` | E fshirë: nuk do të faturohet. Ndryshoni regjistrimin, vendosni statusin dhe datën kur hoqët dorë prej tij |

### Çfarë bën në llogaritë tuaja

::: accountant
Orët e faturueshme njihen si të ardhura kur kryhet puna, jo kur faturohen.

Kur regjistrohet një zë prej 300:

| Llogaria kontabël | Debitim | Kreditim |
|---|--:|--:|
| Ora e Faturueshme (aset) | 300.00 | |
| Ora e Faturueshme - lëvizjet (të ardhura) | | 300.00 |

Kur faturohet, ai regjistrim stornohet në datën e faturës dhe rreshti i faturës krediton `Billable time - invoiced`:

| Llogaria kontabël | Debitim | Kreditim |
|---|--:|--:|
| Llogaritë e arkëtueshme | 300.00 | |
| Ora e Faturueshme - E Faturuar (të ardhura) | | 300.00 |
| Ora e Faturueshme - lëvizjet (të ardhura) | 300.00 | |
| Ora e Faturueshme (aset) | | 300.00 |

Të ardhurat neto gjatë dy hapave janë 300, të njohura kur është kryer puna. `Billable time` në bilanc është puna juaj në proces ende e pafaturuar. Një fshirje e stornon regjistrimin e parë në datën e fshirjes.

Nëse e ndryshoni çmimin në faturë, ndryshon vetëm rreshti `Billable time - invoiced`. Stornimi është gjithmonë për 300-shin e regjistruar. Faturojeni kohën me 250 dhe të ardhurat përfundojnë në 250: 300 të njohura më parë, minus 300 të stornuara, plus 250 të faturuara.
:::

Me fjalë të thjeshta: koha e pafaturuar shfaqet si aset në skedën tuaj `Summary` dhe llogaritet tashmë si e ardhur.

`Reports` → `Billable Time Summary` jep totalet sipas klientit.

## Shpenzimet e faturueshme

Shpenzim i faturueshëm është një kosto që e paguani për një klient dhe që do t'ia faturoni atij: një korrier, një tarifë regjistrimi, materiale për punën e tij.

### Konfigurimi

Shkoni te `Settings` → `Billable Expenses` dhe shënoni `Enabled`. Manager shton llogarinë `Billable expenses`.

### Regjistroni një shpenzim

Kur regjistroni pagesën, faturën e blerjes ose kërkesën për rimbursim shpenzimesh (në Manager: „Buxheti i shpenzimeve“) për koston, zgjidhni `Billable expenses` si llogari në rresht dhe pastaj zgjidhni vlerën te `Customer`.

Në këtë çast kostoja nuk është shpenzim i juaji. Ajo qëndron në bilanc si diçka për t'u rikuperuar.

Të njëjtën gjë mund ta bëni në një rresht të një regjistrimi kontabël. Edhe një [notë debitimi](/purchases/debit-notes/) nga furnitori për një kosto që e kishit bërë të faturueshme shkon te `Billable expenses` dhe te i njëjti klient. Ajo shfaqet si shumë negative për t'ia kaluar klientit.

::: note Tatimi mbi koston
- **Tatim që mund ta rimerrni** (TVSH ose GST mbi blerjet tuaja): përdorni kodin e tatimit në rreshtin e blerjes si zakonisht. Tatimi shkon në llogarinë tuaj të tatimit dhe vetëm kostoja neto bëhet e faturueshme.
- **Tatim që nuk mund ta rimerrni**: mos përdorni kod tatimi dhe shkruani çmimin e plotë. Tatimi është pjesë e kostos që ia kaloni klientit.
:::

### Faturojini

Shpenzimi shfaqet në të njëjtën kolonë `Uninvoiced` në skedën `Customers`, krahas orëve të faturueshme. Klikoni shumën, shënoni shpenzimet dhe klikoni `New Sales Invoice`.

::: accountant
Me faturimin, rreshti i faturës krediton `Billable expenses - invoiced` (të ardhura), ndërsa kostoja fillestare kalon nga aseti `Billable expenses` te `Billable expenses - cost` (shpenzim). Pasqyra e të ardhurave tregon atëherë rifaturimin dhe koston e tij në rreshta të veçantë.
:::

Nëse lista përfshin një shumë negative nga një notë debitimi, shënojeni bashkë me koston me të cilën lidhet. Përndryshe i faturoni klientit koston e plotë dhe e mbani për vete kreditin e furnitorit.

### Shtesa dhe ulja e çmimit

Rreshti i faturës fillon me koston. Ndryshojeni çmimin në faturë nëse shtoni një marzh ose vendosni ta përballoni vetë një pjesë të kostos. Ndryshon vetëm shuma që shkon te `Billable expenses - invoiced`. Shuma që kalon te `Billable expenses - cost` është gjithmonë ajo që keni paguar, prandaj diferenca mes dy llogarive është fitimi ose humbja juaj nga rifaturimet.

::: example
Keni paguar 350 për materiale për një klient dhe ia faturoni me 400. `Billable expenses - invoiced` tregon 400, `Billable expenses - cost` tregon 350 dhe fitimi është 50.
:::

### Një kosto që nuk do ta rikuperoni

| Kur | Çfarë të bëni |
|---|---|
| Përpara faturimit | Ndryshoni pagesën ose faturën e blerjes dhe ndërroni llogarinë në rresht nga `Billable expenses` në një llogari të zakonshme shpenzimesh. Ajo bëhet shpenzim i juaji |
| Gjatë faturimit | Ulni çmimin ose shkruani një `Discount` në rreshtin e faturës. Një zbritje 100% e fal koston |
| Pas faturimit | Një [notë kreditimi](/sales/credit-notes/) me një rresht te `Billable expenses - invoiced`. Kjo zvogëlon shumën që detyrohet klienti dhe e lë koston siç ishte. Në një notë kreditimi nuk mund të zgjidhni vetë llogarinë `Billable expenses` |

### Vendosja e një kostoje në faturë me dorë

Lista `Uninvoiced` është rruga e sigurt. Nëse e shkruani vetë rifaturimin në një faturë, zgjidhni `Billable expenses - invoiced` si llogari në rresht. Pastaj tregojini Manager-it se cilës kosto i përket:

- **Kostoja ishte regjistruar tashmë.** Ndryshoni pagesën ose faturën e blerjes. Në rreshtin `Billable expenses`, ndryshoni `Invoice` nga `Uninvoiced` në atë faturë shitjeje.
- **Kostoja vjen më vonë.** Kur ta regjistroni, zgjidhni `Billable expenses`, klientin dhe atë faturë shitjeje te `Invoice`.

::: warning
Nëse e kapërceni këtë hap, kostoja mbetet te `Billable expenses` sikur të ishte ende për t'u faturuar. Si asetet, ashtu edhe fitimi juaj janë të mbivlerësuar derisa ta lidhni.
:::
