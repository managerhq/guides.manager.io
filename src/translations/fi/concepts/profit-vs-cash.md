---
title: "Voitto ei ole rahaa"
description: "Miksi kannattavalta yritykseltä voivat loppua rahat, mitä suoriteperuste ja maksuperuste tarkoittavat ja miten Manager näyttää sinulle molemmat."
sourceHash: "eaab2c916b02"
---
Uudet yrittäjät arvioivat usein yrityksen menestystä pankkitilin saldosta. Se on siihen väärä luku. Yritys voi olla kannattava ja silti rahapulassa, tai se voi tehdä tappiota, vaikka pankkitilillä on hyvin rahaa.

## Miksi nämä kaksi eroavat

Neljä asiaa muuttaa rahatilannetta vaikuttamatta voittoon tai voittoa vaikuttamatta rahatilanteeseen:

| Tapahtuma | Rahat | Voitto |
|---|---|---|
| Laskutat asiakasta, joka maksaa ensi kuussa | Ei vielä muutosta | Kasvaa nyt |
| Toimittaja laskuttaa sinua, ja maksat ensi kuussa | Ei vielä muutosta | Pienenee nyt |
| Ostat laitteita tai varastoa | Vähenevät nyt | Ei vielä muutosta (siitä tulee kulua myöhemmin, poistoina tai kun varasto myydään) |
| Otat lainan, lyhennät lainaa tai omistaja sijoittaa tai nostaa rahaa | Muuttuvat | Ei muutu koskaan |

## Kaksi tapaa laskea

**Suoriteperuste** laskee tulot silloin, kun ansaitset ne (laskun päivämäärä), ja kulut silloin, kun ne syntyvät (ostolaskun päivämäärä). Näin kirjanpitäjät mittaavat tulosta, ja näin Manager pitää kirjanpitoasi.

**Maksuperuste** laskee tulot silloin, kun raha saapuu, ja kulut silloin, kun raha lähtee. Jotkin veroviranomaiset sallivat pienyritysten raportoida näin.

Alla olevassa esimerkissä sama yritys lasketaan molemmilla tavoilla. Aluksi siinä on yksi lasku: muuta kuukautta, jona se laaditaan, ja kuukautta, jona se maksetaan. Lisää sitten yläreunan painikkeella ”+ Lisää” osamaksuja ja sen jälkeen toimittajan lasku ja vuokra.

<div data-widget="cash-accrual"></div>

## Sama esimerkki taulukkona

Asiakasta laskutetaan tammikuussa 4,000. Hän maksaa puolet helmikuussa ja loput maaliskuussa. Toimittajan 1,500:n lasku on päivätty tammikuulle ja maksetaan helmikuussa. Vuokra on 500 kuukaudessa.

| Kuukausi | Suoriteperuste: tulot | Suoriteperuste: kulut | Suoriteperuste: voitto | Maksuperuste: tulot | Maksuperuste: kulut | Maksuperuste: voitto |
|---|--:|--:|--:|--:|--:|--:|
| Tammikuu | 4,000 | 2,000 | 2,000 | 0 | 500 | (500) |
| Helmikuu | 0 | 500 | (500) | 2,000 | 2,000 | 0 |
| Maaliskuu | 0 | 500 | (500) | 2,000 | 500 | 1,500 |
| Huhtikuu | 0 | 500 | (500) | 0 | 500 | (500) |
| **Yhteensä** | **4,000** | **3,500** | **500** | **4,000** | **3,500** | **500** |

Loppusummat ovat samat. Vain ajoitus on eri.

## Managerissa valitset raporttikohtaisesti

Et koskaan kerro Managerille, että ”tämä yritys on maksuperusteinen”. Syötät laskut aina sille päivälle, jona ne laadittiin, ja kuitit sille päivälle, jona raha saapui. Sitten valitset kussakin raportissa kohdan `Accounting method` arvoksi `Accrual basis` tai `Cash basis`.

- Tämä valinta on raporteissa `Profit and Loss Statement`, `Balance Sheet` ja `Trial Balance` sekä kaikissa veroraporteissa.
- Välilehden `Summary` lomakkeessa `Edit` on valintaruutu `Show balances on cash basis`.

Maksuperusteella Manager laskee jokaisen laskun mukaan siinä suhteessa, kuinka suuri osa siitä on maksettu. Puoliksi maksetusta laskusta näkyy puolet sen tulosta ja puolet sen verosta. Maksamattomat laskut jäävät pois tileiltä `Accounts receivable` ja `Accounts payable`.

::: tip Kumpaa käytän?
Käytä suoriteperustetta yrityksen johtamiseen: se kertoo, teetkö todella voittoa. Käytä maksuperustetta vain siinä, missä verosääntösi sitä edellyttävät. Jos et ole varma, kumpi koskee sinua, kysy kirjanpitäjältäsi tai verottajalta.
:::

## Rahatilanteen seuranta

Näistä näet, mihin rahat menivät:

- Välilehti `Bank and Cash Accounts` näyttää kunkin tilin saldon.
- Raportti `Cash Flow Statement` selittää rahavarojen muutoksen kauden aikana jaettuna liiketoiminnan, investointien ja rahoituksen rahavirtoihin.
- Raportti `Aged Receivables` näyttää, kuka on sinulle velkaa ja kuinka kauan velka on ollut auki. Maksamattomat laskut ovat voittoa, jota et voi vielä käyttää.

Lisää oppaassa [Tilinpäätöslaskelmat](/reports/financial-statements/).
