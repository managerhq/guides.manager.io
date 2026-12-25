---
title: "Konfiguroni një biznes shërbimesh me një person"
navTitle: "Një biznes shërbimesh me një person"
description: "Një konfigurim për profesionistët e lirë, konsulentët, zejtarët dhe të vetëpunësuarit e tjerë që shesin kohën e tyre. Cilat skeda të aktivizoni, cilat llogari të krijoni dhe çfarë të lini jashtë."
sourceHash: "dbb04d141310"
---
Ky konfigurim ju përshtatet nëse punoni për vete dhe shisni shërbime: kontabilist, avokat, konsulent, hidraulik, marangoz, teknik riparimesh, dizajner, programues. Nuk mbani stok, nuk keni punonjës, zakonisht paguani në çastin e blerjes dhe nuk keni ortakë.

Ju doni të bëni oferta, të faturoni, të regjistroni kohën dhe kostot për çdo punë, të aplikoni tatim nëse jeni të detyruar dhe të shihni sa keni fituar. Gjithçka më poshtë kërkon rreth gjysmë ore.

## 1. Krijoni biznesin

Krijojeni dhe vendosni të dhënat dhe logon tuaj: shihni [Instalimi dhe krijimi i një biznesi](/start/install/).

## 2. Aktivizoni skedat

Klikoni `Customize` dhe shënoni këto.

| Skeda | Pse |
|---|---|
| `Bank and Cash Accounts` | Çdo biznesi i duhet të paktën një vend ku ndodhen paratë, edhe sikur të jetë xhepi juaj |
| `Receipts`, `Payments` | Paratë që hyjnë dhe paratë që dalin |
| `Customers`, `Sales Invoices` | Për të faturuar klientët dhe për të parë kush ju ka ende borxh |
| `Capital Accounts` | Për të regjistruar paratë që futni në biznes dhe ato që tërhiqni prej tij |

Këto shtojini vetëm nëse ju duhen.

| Skeda ose konfigurimi | Shtojeni nëse |
|---|---|
| `Sales Quotes` | Klientët presin një ofertë, një preventiv ose një propozim përpara se të filloni |
| `Billable Time` | Faturoni me orë. Shihni [Orët e faturueshme dhe shpenzimet e faturueshme](/sales/billable-time/) |
| `Settings` → `Billable Expenses` | Paguani materiale ose kosto të tjera për llogari të një klienti dhe ia faturoni atij |
| `Expense Claims` | Shpesh i paguani shpenzimet e biznesit me para personale. Shihni [Rimbursimi i shpenzimeve](/purchases/expense-claims/) |
| `Inter Account Transfers` | Keni më shumë se një llogari bankare ose arkë dhe lëvizni para ndërmjet tyre |
| `Fixed Assets` | Zotëroni pajisje, vegla pune ose një automjet që e zhvlerësoni. Shihni [Asetet fikse](/assets/fixed-assets/) |
| `Suppliers`, `Purchase Invoices` | Blini me afat pagese dhe i paguani faturat e furnitorëve më vonë |

Nëse nuk jeni të sigurt për një skedë, lëreni të çaktivizuar. Mund ta shtoni ditën që do t'ju duhet.

## 3. Shtoni llogarinë tuaj bankare

Shtoni çdo llogari që përdor biznesi: shihni [Llogaritë bankare dhe arkat](/banking/bank-accounts/). Një kartë krediti e biznesit dhe një arkë e vogël shtohen në të njëjtën mënyrë.

## 4. Krijoni llogaritë tuaja

Shkoni te `Settings` → `Chart of Accounts` dhe krijoni llogaritë e të ardhurave dhe të shpenzimeve që ju duhen. Mbajeni listën të shkurtër.

| Lloji | Shembuj |
|---|---|
| Të ardhurat | „Honorarë“, ose „Punë me orë“ dhe „Punë me çmim fiks“, nëse doni t'i shihni veçmas. „Të ardhura të tjera“ për ndonjë rast të rrallë |
| Shpenzimet | „Qira“, „Telefon dhe internet“, „Udhëtime“, „Vegla dhe pajisje“, „Sigurime“, „Shërbime profesionale“, „Komisione bankare“ |

::: tip Përputhuni me deklaratën tatimore
Shikoni kategoritë e shpenzimeve në deklaratën tatimore që dorëzoni si i vetëpunësuar dhe emërtojini llogaritë tuaja të shpenzimeve sipas tyre. Në fund të vitit shifrat kalojnë drejtpërdrejt në deklaratë.
:::

Llogaritë që u duhen skedave i shton Manager kur e përdorni skedën për herë të parë: `Accounts receivable` me faturën tuaj të parë, `Billable time` me regjistrimin e parë të kohës. Mund t'i riemërtoni, por nuk mund t'i fshini për sa kohë janë në përdorim. Për një pronar të vetëm, `Retained earnings` do të thotë thjesht fitimi që keni lënë në biznes. Mund ta riemërtoni, për shembull, „Kapitali i pronarit“. Shihni [Plani i llogarive](/accountants/chart-of-accounts/).

## 5. Shtoni veten si pronar

Hapni `Capital Accounts` dhe shtoni një llogari kapitali në emrin tuaj. Paratë që futni janë një arkëtim në atë llogari. Paratë që tërhiqni për vete janë një pagesë nga ajo. Asnjëra nuk është e ardhur apo shpenzim. Shihni [Llogaritë e kapitalit](/assets/capital-accounts/).

## 6. Tatimi, nëse e aplikoni

Nëse jeni të detyruar të aplikoni tatim mbi shitjet, TVSH ose GST për shërbimet tuaja, krijoni kodet tatimore te `Settings` → `Tax Codes` përpara faturës së parë: shihni [Kodet tatimore](/tax/tax-codes/). Kontrolloni më parë `Extensions` në shiritin e sipërm, në rast se ekziston një konfigurim për vendin tuaj. Nëse shërbimet tuaja nuk tatohen, kapërcejeni këtë hap dhe fushat e tatimit nuk do t'ju dalin përpara.

## 7. Bëjini faturat të duken siç duhet

- Caktoni numërimin automatik të faturave dhe kushtet tuaja të zakonshme të pagesës me `Form Defaults` në skedën `Sales Invoices`.
- Vendosni të dhënat tuaja bankare dhe udhëzimet e pagesës në një fund faqeje: shihni [Pamjet dhe fundet e faqes](/customize/themes-and-footers/).
- Konfiguroni [emailin](/customize/email/) që të mund t'i dërgoni faturat nga Manager.

## Puna e përditshme

| Çfarë ndodh | Çfarë regjistroni |
|---|---|
| Një klient kërkon një çmim | Një ofertë shitjeje. Kur e pranon, përdorni `Copy to` për të bërë faturën |
| Punoni me orë | Orë të faturueshme, ndërsa punoni. Faturojini kur t'i dërgoni faturën klientit |
| Përfundoni një punë | Një faturë shitjeje |
| Klienti paguan | Një arkëtim kundrejt faturës. Shihni [Arkëtimi i pagesave](/sales/getting-paid/) |
| Blini diçka për biznesin nga llogaria e biznesit | Një pagesë, në llogarinë e shpenzimit |
| Blini diçka për biznesin me paratë tuaja | Një kërkesë për rimbursim shpenzimesh, me veten te `Paid by` |
| Blini materiale për punën e një klienti | Një pagesë në llogarinë `Billable expenses`, me klientin të zgjedhur |
| Merrni para për vete | Një pagesë në llogarinë tuaj të kapitalit |

## Mbajeni të thjeshtë

- Nëse çdo klient paguan në çast dhe askujt nuk i duhet faturë, mund t'i lini jashtë `Customers` dhe `Sales Invoices` dhe ta regjistroni çdo shitje si arkëtim.
- Nëse po filloni në mes të një viti, ose po kaloni nga një program tjetër, vendosni gjendjen tuaj fillestare: shihni [Konfigurimi për punë të vërtetë](/start/setup-checklist/).
- Nuk jeni të sigurt si do të sillet diçka? Provojeni më parë në një [biznes prove](/start/practice-business/).
