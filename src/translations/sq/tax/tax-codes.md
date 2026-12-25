---
title: "Kodet tatimore"
description: "Konfiguroni tatimin mbi shitjet, TVSH-në ose GST-në. Normat, tatimet e përbëra, autongarkesa dhe llogaria ku mblidhet tatimi."
sourceHash: "c373a0837853"
---
Nëse aplikoni tatim mbi shitjet, TVSH ose GST, ose mund ta kërkoni mbrapsht tatimin mbi atë që blini, këtë ia tregoni Manager me kodet tatimore. Një kod tatimor është një normë me emër që e vendosni në një rresht të transaksionit. Manager pastaj e llogarit tatimin dhe mban një total të përditësuar të asaj që i detyroheni administratës tatimore.

Nëse nuk jeni të regjistruar për asnjë tatim të tillë, kapërcejeni këtë pjesë. Pa kode tatimore, fushat e tatimit nuk shfaqen.

::: tip Shikoni më parë nëse ka një konfigurim të gatshëm
Hapni `Extensions` në shiritin e sipërm. Për shumë vende ka një paketë që i krijon për ju kodet tatimore të duhura dhe, ndonjëherë, edhe raportet e deklaratës tatimore. Shihni [Shtesat](/customize/extensions/).
:::

## Si funksionon tatimi në librat tuaj

Tatimi që u ngarkoni klientëve nuk është e ardhura juaj. Ju e mblidhni për shtetin. Tatimi që u paguani furnitorëve, nëse mund ta kërkoni mbrapsht, nuk është shpenzimi juaj. Të dyja shkojnë në një llogari të bilancit, `Tax payable`:

- Tatimi mbi shitjet e rrit atë që detyroheni.
- Tatimi mbi blerjet e zvogëlon.
- Gjendja është ajo që duhet t'i paguani administratës tatimore, ose ajo që administrata duhet t'ju kthejë.

## Krijimi i një kodi tatimor

Shkoni te `Settings` → `Tax Codes` dhe klikoni `New Tax Code`.

| Fusha | Çfarë të shkruani |
|---|---|
| `Name` | Ajo që do të shihni kur e zgjidhni, për shembull „GST 10%“ ose „TVSH 20% standarde“ |
| `Label` | Opsionale. Ajo që printohet në dokumente në vend të emrit |
| Norma e tatimit | `Zero (0%)`, `Pass-through (100%)` ose `Custom %` |
| `Rate` | Për `Custom %`: përqindja |
| `Account` | Ku shkon tatimi. Lëreni `Tax payable`, përveç nëse ju duhen llogari të veçanta |
| `Reverse charged` | Shihni më poshtë |
| `Custom sales invoice title`, `Custom credit note title` | Nëse faturat që përdorin këtë kod duhet të mbajnë, për shembull, titullin „Faturë tatimore“ |
| `Inactive` | E fsheh një kod që nuk e përdorni më |

### Cilat kode më duhen?

Krijoni nga një për çdo trajtim që deklarata juaj tatimore kërkon ta raportoni veçmas. Një grup tipik:

| Kodi | Norma | Për |
|---|---|---|
| Norma standarde | Norma e vendit tuaj | Shumicën e shitjeve dhe blerjeve |
| Norma e reduktuar | Një normë më e ulët | Mallrat dhe shërbimet që tatohen me normë të reduktuar |
| Normë zero | `Zero (0%)` | Të tatueshme me 0%, si eksportet. Raportohen gjithsesi |
| Të përjashtuara | `Zero (0%)` | Furnizimet e përjashtuara, nëse deklarata juaj kërkon totalin e tyre |

Një kod me normë zero nuk llogarit tatim, por transaksioni shfaqet në raportet tatimore. Një rresht pa asnjë kod tatimor lihet jashtë raporteve tatimore. Ky është dallimi midis „i tatueshëm me 0%“ dhe „nuk ka të bëjë fare me tatimin“.

## Disa norma në një kod

Në disa vende aplikohen dy tatime mbi të njëjtën shitje, si një tatim federal dhe një tatim shtetëror. Zgjidhni `Custom %`, pastaj `Multiple rates`, dhe shtoni një rresht për çdo përbërës, me `Name`, `Rate` dhe `Account` të tij. Normat mblidhen dhe raportet e tregojnë secilin përbërës.

Çdo përbërës llogaritet më vete mbi shumën e rreshtit. Nëse një tatim aplikohet mbi një tatim tjetër, shkruani normën efektive për atë përbërës.

Nëse përbërësit u paguhen autoriteteve të ndryshme, ose në data të ndryshme, jepini secilit përbërës llogarinë e vet të detyrimeve. `Summary` atëherë tregon sa i detyroheni secilit autoritet dhe secilin e paguani me një pagesë në llogarinë e tij.

::: example Tatimi i shtetit, i qarkut dhe i transportit publik
Një shitje tatohet 4% nga shteti, 1.5% nga qarku dhe 0.75% nga një zonë e transportit publik. Një kod i vetëm, „Tatimi mbi shitjet 6.25%“, ka tre përbërës, që regjistrohen te „Tatimi shtetëror mbi shitjet i pagueshëm“, „Tatimi i qarkut mbi shitjet i pagueshëm“ dhe „Tatimi i transportit publik i pagueshëm“.

Shitjet e dorëzuara jashtë qarkut nuk e mbajnë tatimin e qarkut. Për to krijoni një kod të dytë, „Tatimi mbi shitjet 4.75%“, vetëm me përbërësit e shtetit dhe të transportit publik, që regjistrohen në të njëjtat dy llogari.
:::

Krijoni nga një kod për çdo kombinim përbërësish që mund të aplikohet. Kur ndryshon norma e një përbërësi, krijoni kode të reja me normën e re dhe mbani të njëjtat llogari.

## Kalimi i plotë (100%)

Me `Pass-through (100%)` e gjithë shuma e rreshtit është tatim. Përdoreni kur e paguani tatimin më vete, pa shumë neto, si TVSH-në e importit që i paguhet doganës ose një agjenti transporti.

## Autongarkesa

Me autongarkesën blini diçka pa ju ngarkuar tatimi dhe tatimin duhet ta llogaritni e ta deklaroni vetë, sikur të ishit njëkohësisht shitës dhe blerës. Është e zakonshme për shërbimet e blera nga jashtë vendit.

Shënoni `Reverse charged` në një kod `Custom %`. Manager atëherë e llogarit tatimin dhe e regjistron dy herë, një herë si tatim të detyruar dhe një herë si tatim të zbritshëm. Të dyja anulojnë njëra-tjetrën te `Tax payable`, shuma që i paguani furnitorit nuk ndryshon dhe të dyja shifrat shfaqen në raportet tuaja tatimore.

::: example Program kompjuterik i blerë nga jashtë për 1,000, me autongarkesë 5%
| Llogaria kontabël | Debitim | Kreditim |
|---|--:|--:|
| Shpenzime kompjuterike | 1,000.00 | |
| Detyrime tatimore të pagueshme | 50.00 | |
| Detyrime tatimore të pagueshme | | 50.00 |
| Llogaritë e pagueshme | | 1,000.00 |

Furnitorit i paguani 1,000. Shuma prej 50 raportohet për këtë kod si tatim mbi shitjet dhe njëkohësisht si tatim mbi blerjet.
:::

Një kod me normë zero do të linte të njëjtën gjendje, por deklaratat tatimore zakonisht i kërkojnë të dyja shifrat. Për këtë shërben një kod me autongarkesë.

## Skemat me normë fikse

Në një skemë me normë fikse, klientëve u ngarkoni normën standarde, por administratës tatimore i paguani një përqindje më të ulët dhe nuk e zbritni tatimin mbi blerjet. Diferenca ju mbetet juve si e ardhur.

Konfigurojeni si një kod `Multiple rates` me dy përbërës:

| Përbërësi | `Name` | `Rate` | `Account` |
|---|---|--:|---|
| Tatimi që sheh klienti | Për shembull „GST“ | 10 | Llogaria juaj e tatimit |
| Pjesa që mbani ju | Lëreni bosh | -3 | E njëjta llogari tatimi |

Klientit i ngarkohet 10%. Në llogarinë e tatimit mbetet vetëm 7%. 3% e tjera i shtohen llogarisë së të ardhurave në rresht.

::: example Një shitje prej 100 me këtë kod
| Llogaria kontabël | Debitim | Kreditim |
|---|--:|--:|
| Llogaritë e arkëtueshme | 110.00 | |
| Shitjet | | 103.00 |
| Detyrime tatimore të pagueshme | | 7.00 |
:::

Të dy përbërësit llogariten mbi shumën para tatimit. Nëse skema juaj e shpreh përqindjen si pjesë të totalit me tatim të përfshirë, konvertojeni më parë. Në një skemë të tillë, mos përdorni kod tatimor në blerje: regjistrojini me tatimin të përfshirë në kosto.

## Llogari tatimore të veçanta

Si parazgjedhje, çdo kod regjistron te `Tax payable`. Nëse ju duhen gjendje të veçanta, për shembull për dy tatime të ndryshme që u paguhen dy autoriteteve, krijoni llogari detyrimesh në [planin tuaj të llogarive](/accountants/chart-of-accounts/) dhe zgjidhini te `Account` në kodin tatimor.

## Plotësimi automatik i kodeve tatimore

Rrallë doni ta zgjidhni kodin tatimor me dorë në çdo rresht.

| Caktoni parazgjedhjen te | Ku | Efekti |
|---|---|---|
| Një llogari | `Settings` → `Chart of Accounts` → llogaria → `Autofill` → `Tax Code` | Kur zgjidhni llogarinë në një rresht, kodi plotësohet vetë |
| Një artikull stoku ose jo-stok | Artikulli → `Autofill` → `Tax Code` | Kur zgjidhni artikullin, kodi plotësohet vetë |

## Ndryshimi i një norme

Kur shteti e ndryshon një normë, **krijoni një kod tatimor të ri** për normën e re dhe të vjetrin shënojeni si `Inactive`. Mos e ndryshoni normën në kodin ekzistues: kjo do ta rillogariste tatimin në çdo transaksion të kaluar që e ka përdorur.

Një kod joaktiv nuk ofrohet më kur zgjidhni një kod tatimor në një rresht. Transaksionet e kaluara e ruajnë atë, dhe mund ta hiqni shenjën nga `Inactive` nëse kodi hyn përsëri në përdorim. Një kod që është përdorur nuk mund të fshihet. Riemërtimi i kodit të vjetër, për shembull në „GST 10% (deri në 2025)“, i bën raportet e vjetra më të lehta për t'u lexuar.

## Më tej

- [Tatimi në transaksione](/tax/tax-on-transactions/): shumat me tatim të përfshirë dhe pa tatim.
- [Raportet tatimore](/tax/tax-reports/): shifrat për deklaratën tuaj dhe pagesa e tatimit.
