---
title: "Kontabiliteti në dhjetë minuta"
navTitle: "Kontabiliteti në dhjetë minuta"
description: "E gjithë ideja e mbajtjes së kontabilitetit në një faqe, për ata që nuk e kanë studiuar kurrë. Me një furrë të vogël buke që mund ta drejtoni vetë."
sourceHash: "d15c51860822"
---
Nuk keni nevojë të jeni kontabilist për të përdorur Manager. Por ju duhet një ide e përgjithshme se çfarë tregojnë numrat në ekran, sepse Manager jua shfaq ata që ditën e parë. Kjo faqe jua jep atë ide.

## Cilave pyetje u përgjigjet kontabiliteti

Mbajtja e librave u përgjigjet dy pyetjeve:

1. **Ku ndodhet biznesi tani?** Çfarë ka dhe kush ka të drejta mbi të?
2. **Si ka ecur gjatë një periudhe?** A ka fituar më shumë sesa ka harxhuar?

Çdo pyetje ka raportin e vet. I pari është **bilanci**. I dyti është **pasqyra e të ardhurave**, që tregon fitimin ose humbjen. Në Manager të dy gjenden në ekranin e parë që shihni, në skedën `Summary`, krah për krah.

## Pesë lloje llogarish

Gjithçka që regjistroni ndahet në **llogari**. Një llogari është thjesht një grumbull me emër, si „paratë në bankë“ ose „qiraja“. Çdo llogari i përket njërit nga pesë llojet:

| Lloji | Çfarë përmban | Shembuj | Raporti |
|---|---|---|---|
| **Asetet** | Çfarë ka biznesi | Paratë në bankë, paratë që ju kanë borxh klientët, stoku, pajisjet | Bilanci |
| **Detyrimet** | Çfarë u ka borxh biznesi të tjerëve | Faturat e papaguara të furnitorëve, huatë, tatimi i mbledhur për shtetin | Bilanci |
| **Kapitali** | Çfarë mbetet për pronarët | Paratë që kanë futur pronarët, plus fitimi i mbajtur në biznes | Bilanci |
| **Të ardhurat** | Çfarë ka fituar biznesi | Shitjet, interesi i arkëtuar | Pasqyra e të ardhurave |
| **Shpenzimet** | Çfarë ka harxhuar biznesi për t'i fituar | Qiraja, pagat, kostoja e mallrave që ka shitur | Pasqyra e të ardhurave |

## Rregulli i vetëm

Gjithçka që ka biznesi ka ardhur nga diku. Ose ia ka dhënë dikush hua, ose e kanë sjellë pronarët, ose e ka fituar vetë biznesi. Prandaj kjo është gjithmonë e vërtetë:

**Asetet = Detyrimet + Kapitali**

Kjo fjali quhet ekuacioni kontabël. Ajo është arsyeja pse bilanci „barazohet“. Nuk është diçka që duhet ta bëni ju të vërtetë: nëse çdo ngjarje regjistrohet siç duhet, ajo nuk mund të jetë e gabuar.

Fitimi u përket pronarëve, prandaj **fitimi është pjesë e kapitalit**. Kur biznesi fiton 100, asetet e tij rriten me 100 dhe po aq rritet edhe kapitali. Kjo është lidhja ndërmjet dy raporteve.

## Çdo ngjarje prek dy llogari

Meqenëse ekuacioni duhet të mbetet i vërtetë, asgjë nuk mund të ndryshojë vetëm në një vend. Nëse në bankë mbërrijnë para, ka gjithmonë një arsye: ka paguar një klient, është marrë një hua, pronari ka shtuar fonde. Regjistrimi i të dyja anëve të çdo ngjarjeje quhet **kontabilitet me regjistrim të dyfishtë**.

Të dyja anët kanë emra të çuditshëm, **debi** dhe **kredi**. Tani për tani merrini si „ana e majtë“ dhe „ana e djathtë“. Udhëzuesi tjetër, [Debia dhe kredia](/concepts/debits-and-credits/), i shpjegon siç duhet.

## Provojeni: drejtoni një furrë buke

Klikoni ngjarjet më poshtë në çfarëdo radhe. Vëzhgoni dy gjëra: regjistrimin që bëhet dhe dy shiritat që mbeten gjithmonë me të njëjtën gjatësi.

Shembulli fillon i vogël, me pesë ngjarje. Kur kjo të jetë e qartë, përdorni butonin „+ Shto“ në krye të tij për të sjellë dy raportet, pastaj shitjen me afat pagese dhe huamarrjen, pastaj stokun.

<div data-widget="ledger"></div>

Çfarë ia vlen të provoni:

Në versionin e thjeshtë:

- Klikoni `Owner puts in 10,000`. Paraja është 10,000 dhe asgjë nuk është fituar. **Paratë që hyjnë nuk janë e njëjta gjë me të ardhurat.**
- Klikoni `Buy an oven for 3,000`. Shiritat nuk e ndryshojnë gjatësinë. **Blerja e diçkaje që zgjat nuk është shpenzim.** Ajo këmben një aset me një tjetër.
- Klikoni `Sell 400 of bread for cash`, pastaj `Pay 600 rent`. Të ardhurat e rritin anën e pronarëve, shpenzimi e zvogëlon.

Pasi të shtoni dy raportet, përsëritini ato klikime dhe vëzhgoni në cilin raport përfundon çdo ngjarje.

Pasi të shtoni shitjen me afat pagese dhe huatë:

- Klikoni `Borrow 5,000 from the bank`. Paraja rritet, fitimi jo. As huamarrja nuk është e ardhur.
- Klikoni `Invoice a café 1,200 for cakes`. Fitimi rritet, megjithëse nuk ka mbërritur asnjë para. **Të ardhurat i fitoni kur bëni shitjen, jo kur paguheni.**
- Klikoni `The café pays 1,200`. Paraja rritet. Fitimi nuk ndryshon.
- Klikoni `Owner takes out 500`. Paraja zvogëlohet. Fitimi nuk ndryshon. **Paratë që merr pronari nuk janë shpenzim.**

Pasi të shtoni stokun:

- Klikoni `Buy 800 of flour on credit`. Ende nuk ka shpenzim: mielli është një aset në raftin tuaj.
- Klikoni `Invoice a café 1,200 for cakes`. Këtë herë shitja kalon edhe 500 përbërës nga rafti në shpenzim, prandaj fitimi rritet me 700, jo me 1,200.

::: manager Si duket kjo në Manager
Regjistrime si ato më sipër nuk i shkruani kurrë vetë. Ju plotësoni një arkëtim, një pagesë, një faturë shitjeje ose një faturë blerjeje, dhe Manager e bën regjistrimin. `Cash & cash equivalents`, `Accounts receivable` dhe `Accounts payable` të furrës janë llogari që Manager i krijon për ju. Shihni [Si e mban Manager kontabilitetin për ju](/concepts/documents-not-journals/).
:::

## I njëjti shembull në një tabelë

Nëse parapëlqeni të lexoni sesa të klikoni, ja një rrugë e mundshme nëpër muajin e furrës.

| Ngjarja | Asetet | Detyrimet | Kapitali | Fitimi deri më tani |
|---|--:|--:|--:|--:|
| Pronari fut 10,000 | 10,000 | 0 | 10,000 | 0 |
| Merret hua 5,000 nga banka | 15,000 | 5,000 | 10,000 | 0 |
| Blihet një furrë për 3,000 | 15,000 | 5,000 | 10,000 | 0 |
| Blihet miell për 800 me afat pagese | 15,800 | 5,800 | 10,000 | 0 |
| Faturohet një kafene 1,200 (ëmbëlsirat kushtuan 500) | 16,500 | 5,800 | 10,700 | 700 |
| Kafeneja paguan 1,200 | 16,500 | 5,800 | 10,700 | 700 |
| Paguhet qiraja 600 | 15,900 | 5,800 | 10,100 | 100 |

Në çdo rresht, asetet janë të barabarta me detyrimet plus kapitalin.

## Çfarë të mbani mend

- **Bilanci** është një fotografi në një datë të caktuar. **Pasqyra e të ardhurave** është një film i një periudhe.
- Asetet = Detyrimet + Kapitali, gjithmonë.
- Fitimi është rritja e kapitalit që biznesi e ka fituar vetë.
- Paraja dhe fitimi janë gjëra të ndryshme. [Fitimi nuk është para](/concepts/profit-vs-cash/) shpjegon pse.
