---
title: "Palkkalaskelmat"
description: "Määritä palkkalaskelman kohteet, luo palkkalaskelma, maksa työntekijälle ja tilitä pidättämäsi summat. Mukana vaiheittainen esimerkki."
sourceHash: "594e5123bd7a"
---
Palkkalaskelma kertoo, mitä työntekijä ansaitsi palkkakaudella, mitä siitä vähennettiin ja mitä hän saa. Kirjanpidossasi se kirjaa palkkakustannuksen ja sen, mitä olet velkaa työntekijälle, verottajalle ja muille.

Palkkalaskelma ei siirrä rahaa. Työntekijälle maksaminen on erillinen vaihe.

::: note Manager ei laske veroja
Manager ei tunne maasi tuloverotaulukoita eikä sosiaaliturvamaksujen prosentteja. Lasket vähennykset itse tai käytät verottajasi laskuria ja syötät summat. Katso yläpalkin kohta `Extensions`: joillekin maille on palkanlaskennan lisäosa.
:::

## 1. Määritä palkkalaskelman kohteet

Palkkalaskelman kohteet eli palkkalajit ovat rakennuspalikoita: ansioiden, vähennysten ja työnantajan maksujen lajeja, jotka näkyvät palkkalaskelmissasi. Määritä ne kerran kohdassa `Settings` → `Payslip Items`.

| Laji | Mikä se on | Esimerkkejä | Sinä valitset |
|---|---|---|---|
| Ansiot (lomakkeella ”Tulot”) | Mitä työntekijä ansaitsee | Kuukausipalkka, tuntipalkka, ylityö, bonus, provisio | Kulutilin, esimerkiksi ”Palkat” |
| Vähennykset | Vähennetään työntekijän palkasta | Ennakonpidätys, työntekijän eläkemaksu, lainan lyhennys | Yleensä velkatilin, esimerkiksi ”Ennakonpidätysvelka” |
| Työnantajan maksut (lomakkeella ”Osallistumiset”) | Maksat ne työntekijän palkan päälle | Työnantajan eläkemaksu, työnantajan sosiaaliturvamaksu | Kulutilin ja velkatilin |

Luo tilit ensin [tilikarttaasi](/accountants/chart-of-accounts/). Tyypillisiä tilejä:

- Kulut: ”Palkat ja palkkiot”, ”Työnantajan eläkemaksut”
- Velat: ”Ennakonpidätysvelka”, ”Eläkemaksuvelka”

Kohde, jolla ei ole tiliä, vie summansa tilille `Suspense`.

Muutama asia, joista on apua, kun päätät kohteista ja tileistä:

- **Kohteet ovat sitä, mitä työntekijä näkee. Tilit ovat sitä, mitä sinä näet.** Useat kohteet voivat käyttää samaa tiliä. ”Säännöllinen palkka”, ”Lomapalkka” ja ”Ylityö” voivat kaikki mennä tilille ”Palkat ja palkkiot” tai kukin omalle tililleen, jos haluat ne erilleen tuloslaskelmassa. Tarkista, vaatiiko verottajasi ilmoittamaan jotkin palkkalajit erikseen.
- **Valitse vähennyksen tili kysymällä, kuka rahat saa.** Vero menee verottajalle ja ammattiliiton jäsenmaksut liitolle, joten ne ovat velkatilejä. Vähennys, jonka yritys pitää itse, kuten henkilöstölainan lyhennys, menee varojen tilille, jolla laina on. Katso [Ennakot ja lainat henkilöstölle](/payroll/employees/#advances-and-loans-to-staff).
- **Työnantajan maksu on sekä kulu että velka.** Maksat sen työntekijän palkan päälle, joten se on kulu. Et ole vielä tilittänyt sitä, joten se on myös velka. Siksi työnantajan maksun kohteella on kaksi tiliä. Työnantajan ja työntekijän eläkemaksut voivat käyttää samaa velkatiliä, koska molemmat menevät samalle eläkelaitokselle.
- **Vanhat kohteet.** Valitse `Inactive` kohteelle, jota et enää käytä. Se säilyy aiemmissa palkkalaskelmissa.

## 2. Luo palkkalaskelma

Ota `Payslips` käyttöön kohdasta `Customize`. Napsauta `New Payslip`.

| Kenttä | Mitä syötetään |
|---|---|
| `Date` | Palkanmaksupäivä tai palkkakauden viimeinen päivä |
| `Reference` | Valinnainen |
| `Employee` | Kenelle laskelma on |
| `Description` | Esimerkiksi ”Maaliskuun palkka” |
| `Earnings`-rivit | `Item`, valinnainen `Description`, `Units` ja yksikköhinta (esimerkiksi tunnit × tuntipalkka; kuukausipalkassa 1 × summa) |
| `Deductions`-rivit | `Item`, `Amount` |
| `Contributions`-rivit | `Item`, `Amount` |
| `Show totals for the period` | Tulostaa palkkalaskelmaan vuoden alusta kertyneet yhteissummat. Syötä päivämäärä, josta yhteissummat alkavat |

Napsauta `Create`. Palkkalaskelmassa näkyvät `Gross pay`, `Deduction`, `Net pay` ja `Contribution`.

- **Bruttopalkka** = ansiot yhteensä
- **Nettopalkka** = bruttopalkka − vähennykset. Tämän työntekijä saa.
- **Työnantajan maksut** eivät muuta nettopalkkaa.

## 3. Vaiheittainen esimerkki

Maria ansaitsee 3,000 kuukaudessa. Pidätät 450 tuloveroa ja 150 hänen eläkettään varten. Maksat lisäksi 240 hänen eläkkeeseensä.

| | Summa |
|---|--:|
| Ansiot: Kuukausipalkka | 3,000.00 |
| Vähennys: Tulovero | 450.00 |
| Vähennys: Eläke (työntekijä) | 150.00 |
| **Nettopalkka** | **2,400.00** |
| Työnantajan maksu: Eläke (työnantaja) | 240.00 |

Mitä palkkalaskelma tekee tileillesi:

| Tili | Debet | Kredit |
|---|--:|--:|
| Palkat ja palkkiot | 3,000.00 | |
| Työnantajan eläkemaksut | 240.00 | |
| Ennakonpidätysvelka | | 450.00 |
| Eläkemaksuvelka | | 390.00 |
| Palkkojen selvitystili (Maria) | | 2,400.00 |

Kuukauden palkkakustannuksesi on 3,240. Olet velkaa Marialle 2,400, verottajalle 450 ja eläkelaitokselle 390.

## 4. Maksa työntekijälle

Maksun voi aloittaa kolmella tavalla. Kaikki päätyvät samaan kirjaukseen.

| Tilanne | Tee näin |
|---|---|
| Yksi palkkalaskelma yhdelle työntekijälle | Avaa palkkalaskelma ja napsauta `Copy to` → `New Payment`. Rivillä on valmiina `Employee clearing account`, työntekijä ja nettopalkka. Valitse pankkitili kentässä `Paid from` |
| Kaikki kerralla palkkapäivänä | Avaa `Employees`-välilehdellä `Amount to pay` ja napsauta `New Payment`. Maksussa on yksi rivi jokaiselle työntekijälle, jolle olet velkaa, ja rivillä velan määrä. Kirjoita kenttään `Payee` esimerkiksi ”Palkanmaksu” |
| Käsin | `Payments` → `New Payment`. `Paid from`: pankkitilisi. Rivi: `Account` `Employee clearing account` ja sitten työntekijä. Summa: se, mitä maksat |

Jos olet työntekijälle velkaa useammasta kuin yhdestä palkkalaskelmasta tai lisäksi kululaskelmista, maksa hänen koko saldonsa yhdellä rivillä. Napsauta saldoa `Employees`-välilehdellä, niin näet, mistä se koostuu.

Maksun kirjaaminen ei lähetä rahaa. Tee lisäksi tilisiirrot, kirjoita sekit tai täytä palkkapussit.

| Tili | Debet | Kredit |
|---|--:|--:|
| Palkkojen selvitystili (Maria) | 2,400.00 | |
| Käteinen ja käteisen vastineet | | 2,400.00 |

Marian saldo on taas nolla.

::: warning Älä kirjaa maksettuja palkkoja kuluksi
Kulun kirjasi jo palkkalaskelma. Jos myös maksu menee tilille ”Palkat”, palkkakustannuksesi kaksinkertaistuu ja `Employee clearing account` jatkaa kasvuaan. Henkilöstölle suoritetut maksut kirjataan tilille `Employee clearing account`.
:::

## 5. Tilitä vähennykset

Kun maksat verottajalle, kirjaa maksu tilille ”Ennakonpidätysvelka”. Kun maksat eläkelaitokselle, kirjaa maksu tilille ”Eläkemaksuvelka”. Näiden tilien pitäisi palata nollaan jokaisen maksun jälkeen.

## Toistuvat palkkalaskelmat

Määritä kuukausipalkkaisille työntekijöille, joiden palkkalaskelma on joka kuukausi sama, toistuva palkkalaskelma kohdassa `Settings` → `Recurring Transactions`. Katso [Toistuvat tapahtumat](/customize/recurring-transactions/).

## Palkkalaskelmien lähettäminen

Käytä palkkalaskelman katselunäkymässä painiketta `Print`, `PDF` tai `Email`. Kun haluat tulostaa koko palkka-ajon kerralla, käytä `Payslips`-välilehden toimintoa `Batch View`.

## Projektit ja osastot

Ansioriveille voi antaa kentät `Project` ja `Division`, jolloin palkkakustannus voidaan kohdistaa työlle tai osastolle.

## Usein kysyttyä

**Työntekijälle maksettiin väärä summa.** Muokkaa palkkalaskelmaa. Hänen saldonsa näyttää erotuksen, jonka tasaat seuraavalla maksulla.

**Lomapalkka, sairausajan palkka, lisät.** Luo ansiokohde jokaiselle lajille, jonka haluat nähdä erikseen palkkalaskelmissa ja raportissa `Payslip Summary`.

**Edut, joita verotetaan mutta joita ei makseta rahana.** Lisää ne ansiokohteena ja vähennä sama summa vähennyskohteella, jolloin nettopalkka ei muutu mutta veron perusteena olevat yhteissummat ovat oikein.

**Alihankkijat.** Alihankkija, joka laskuttaa sinua, on toimittaja eikä työntekijä.
