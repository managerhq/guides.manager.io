---
title: "Tatimi në burim"
description: "Kur klientët duhet të mbajnë një pjesë të asaj që ju detyrohen dhe t'ia paguajnë shtetit, ose kur ju duhet të bëni të njëjtën gjë me furnitorët."
sourceHash: "342a3184fd9f"
---
Në disa vende, paguesi i një fature duhet të mbajë një përqindje dhe t'ia paguajë administratës tatimore në emër të furnitorit. Furnitori merr më pak para dhe i jepet një vërtetim, me të cilin e kërkon tatimin si kredi tatimore.

Ky ndryshon nga tatimi mbi shitjet, TVSH-ja ose GST-ja, të cilat trajtohen me [kodet tatimore](/tax/tax-codes/). Nëse tatimi në burim nuk ekziston në vendin tuaj, kapërcejeni këtë faqe.

Ndryshon edhe nga tatimi që mbahet nga pagat e punonjësve, i cili është një ndalesë në [listëpagesë](/payroll/payslips/).

Manager i trajton të dy drejtimet.

| Drejtimi | Kush e mban tatimin | Konfigurimi |
|---|---|---|
| I arkëtueshëm | Klientët tuaj mbajnë tatim nga ajo që ju paguajnë | `Withholding tax receivable` |
| I pagueshëm | Ju mbani tatim nga ajo që u paguani furnitorëve | `Withholding tax payable` |

## Aktivizimi

Shkoni te `Settings` → `Withholding tax` dhe shënoni njërën ose të dyja. Secila shton llogarinë e vet të bilancit dhe një kuti zgjedhjeje `Withholding tax` në fatura.

Tatimi në burim regjistrohet vetëm në fatura. Një arkëtim ose pagesë nuk e ka këtë kuti, prandaj një shitje me tatim në burim duhet të regjistrohet si faturë shitjeje, edhe nëse paguhet në vend.

## Kur klientët ju mbajnë tatim

### Në faturë

Në një faturë shitjeje shënoni `Withholding tax` dhe shkruani një `Rate` në përqindje, ose një `Amount`.

`Rate` aplikohet mbi totalin e faturës, bashkë me çdo tatim mbi shitjet, TVSH ose GST që ka në të. Nëse rregulli juaj është tjetër, për shembull një përqindje e shumës para tatimit, ose norma të ndryshme për rreshta të ndryshëm, llogariteni shifrën vetë dhe shkruajeni te `Amount`.

Totali i faturës nuk ndryshon. Pjesa e mbajtur hiqet nga ajo që ju detyrohet klienti dhe kalon në një gjendje të veçantë, po ashtu për çdo klient: `Withholding tax receivable`.

::: example
Faturë për 1,000. Klienti duhet të mbajë 10%.

| Llogaria kontabël | Debitim | Kreditim |
|---|--:|--:|
| Llogaritë e arkëtueshme (klienti) | 900.00 | |
| Tatim në burim i arkëtueshëm (klienti) | 100.00 | |
| Shitjet | | 1,000.00 |

Klienti ju paguan 900 dhe fatura është paguar plotësisht.
:::

Skeda `Customers` ka një kolonë `Withholding tax receivable`, që tregon sa ka mbajtur secili klient pa e vërtetuar ende.

Edhe një [notë kreditimi](/sales/credit-notes/) ka të njëjtën kuti zgjedhjeje `Withholding tax`. Përdoreni kur kreditoni një faturë nga e cila është mbajtur tatim, që të zvogëlohet edhe shuma e mbajtur.

### Kur mbërrin vërtetimi

Klienti ju jep një vërtetim që dëshmon se ia ka paguar 100 administratës tatimore.

Mënyra më e shpejtë është nga skeda `Customers`: klikoni shifrën e klientit në kolonën `Withholding tax receivable`, pastaj `New Receipt`. Klienti është i plotësuar. Shkruani `Date`, `Amount` dhe një `Description`, si për shembull numrin e vërtetimit.

Ose aktivizoni skedën `Withholding Tax Receipts` me `Customize` dhe klikoni `New Withholding Tax Receipt`. Skeda liston të gjitha vërtetimet që keni regjistruar.

| Llogaria kontabël | Debitim | Kreditim |
|---|--:|--:|
| Tatimi në burim | 100.00 | |
| Tatim në burim i arkëtueshëm (klienti) | | 100.00 |

`Withholding tax` është një aset: tatim i paguar tashmë në emrin tuaj, të cilin mund ta kompensoni me detyrimin tuaj tatimor. Llogaria shfaqet pasi të keni regjistruar arkëtimin e parë të tatimit në burim.

### Kur e përdorni kredinë tatimore në deklaratën tuaj

Kredia tatimore kërkohet në deklaratën tatimore, jo në Manager. Pas kësaj, mbylleni shumën që keni kërkuar me një [regjistrim kontabël](/accountants/journal-entries/) që krediton `Withholding tax`. Çfarë debitohet varet nga ajo se tatimin e kujt ka paguar:

| Tatimi është | Debitoni |
|---|---|
| Një tatim i biznesit, si tatimi mbi fitimin e shoqërisë | Llogarinë e shpenzimit tatimor ose të detyrimit tatimor që ai zvogëlon |
| Tatimi mbi të ardhurat personale të pronarit, si te një tregtar individual ose një ortakëri | Llogarinë e kapitalit të pronarit, si tërheqje |

| Llogaria kontabël | Debitim | Kreditim |
|---|--:|--:|
| Shpenzimi i tatimit mbi fitimin | 100.00 | |
| Tatimi në burim | | 100.00 |

Kontabilisti juaj do t'ju tregojë se cili rast vlen për ju.

## Kur ju u mbani tatim furnitorëve

### Në faturën e blerjes

Regjistrojeni faturën e blerjes me koston e saj të plotë, me llogaritë dhe kodet tatimore të zakonshme. Pastaj shënoni `Withholding tax` dhe shkruani normën ose shumën. Tatimi i mbajtur nuk është shpenzim i juaji: shpenzimi mbetet në shumën e plotë dhe ulet vetëm ajo që i detyroheni furnitorit.

::: example
Fatura e një furnitori për 2,000. Duhet të mbani 5%.

| Llogaria kontabël | Debitim | Kreditim |
|---|--:|--:|
| Tarifa konsulence | 2,000.00 | |
| Llogaritë e pagueshme (furnitori) | | 1,900.00 |
| Tatimi në burim i pagueshëm (furnitori) | | 100.00 |

Furnitorit i paguani 1,900.
:::

Skeda `Suppliers` ka një kolonë `Withholding tax payable`.

### Pagesa ndaj administratës tatimore

Në skedën `Suppliers`, klikoni shifrën e furnitorit në kolonën `Withholding tax payable`, pastaj `New Payment`. Pagesa hapet me një rresht ku `Withholding tax payable`, furnitori dhe shuma e detyruar janë tashmë të plotësuara. Zgjidhni llogarinë bankare dhe ruajeni.

Mund të nisni edhe nga `Payments`: në rresht zgjidhni llogarinë `Withholding tax payable`, pastaj furnitorin.

| Llogaria kontabël | Debitim | Kreditim |
|---|--:|--:|
| Tatimi në burim i pagueshëm (furnitori) | 100.00 | |
| Mjetet monetare dhe ekuivalentët e tyre | | 100.00 |

Kjo nuk e ndryshon atë që i detyroheni furnitorit. Paguajini 1,900 të mbetura si zakonisht.

Nëse duhet t'u jepni furnitorëve një vërtetim, ose t'i listoni në një deklaratë, ekrani pas secilës shifër në kolonën `Withholding tax payable` liston çdo shumë të mbajtur dhe të paguar për atë furnitor.

## Çfarë duhet kontrolluar në vendin tuaj

Normat, cilat pagesa përfshihen, nëse përqindja aplikohet para apo pas tatimit mbi shitjet, dhe si duken vërtetimet, të gjitha varen nga vendi juaj. Pyetni kontabilistin tuaj ose administratën tatimore dhe shkruani një `Amount` në vend të një `Rate` kur llogaritja nuk është një përqindje e thjeshtë e faturës.
