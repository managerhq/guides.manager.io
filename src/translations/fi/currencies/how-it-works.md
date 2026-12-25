---
title: "Miten useat valuutat toimivat"
description: "Ulkomaan valuuttojen perusajatukset Managerissa ja euromääräinen lasku, jolla voit kokeilla."
sourceHash: "e65e509fb28f"
---
Jos toimit aina vain yhdessä valuutassa, ohita tämä osio. Jos sinulla on pankkitili toisessa valuutassa tai asiakkaita tai toimittajia, jotka laskuttavat ja maksavat toisessa valuutassa, jatka lukemista.

## Kolme perusajatusta

### 1. Yksi perusvaluutta

Kirjanpitoasi pidetään yhdessä valuutassa, **perusvaluutassasi**. Jokainen raportti on siinä. Kaikki muun valuutan määräiset summat muunnetaan kirjanpitoa varten perusvaluuttaan.

### 2. Saldot, jotka ovat ulkomaan valuutassa

Joidenkin asioiden saldo on todellisuudessa toisessa valuutassa: eurotilillä on euroja, ja asiakas, jota laskutat euroissa, on sinulle velkaa euroja. Manager säilyttää **valuuttamääräisen summan** ja sen **perusvaluutan määräisen arvon** rinnakkain.

Nämä voivat olla ulkomaan valuutassa:

- pankki- ja käteistilit
- asiakkaat
- toimittajat
- työntekijät
- erityistilit

Kaikki muu on aina perusvaluutassa: tulo- ja kulutilit, varasto, käyttöomaisuus, pääomatilit ja muut tasetilit.

### 3. Valuuttakurssit muuttuvat, joten arvot muuttuvat

Saatavana oleva euro on joka päivä eri dollarimäärän arvoinen. Siksi:

- Kun tapahtuma syntyy, se muunnetaan **sen päivän kurssilla**, ja sen perusvaluutan määräinen arvo lukitaan.
- Kun katsot raporttia, jokainen yhä avoin valuuttamääräinen saldo esitetään **viimeisimmällä kurssilla, joka on raportin päivältä tai sitä ennen**.
- Erotus on **kurssivoitto tai -tappio**.

Manager tekee tämän uudelleenarvostuksen itse aina, kun raportti avataan. Sinä et kirjaa sitä koskaan.

## Kokeile

Kirjanpitosi on Yhdysvaltain dollareissa. Laskutat asiakkaalta 1,000 euroa. Esimerkissä on aluksi kaksi valuuttakurssia: laskutuspäivän kurssi ja maksupäivän kurssi. Muuta niitä.

Lisää sitten esimerkin yläreunan painikkeella ”+ Lisää” niiden väliin kuukauden lopun raportti ja sen jälkeen lasku, joka jää maksamatta.

<div data-widget="currency"></div>

Kokeiltavaa:

- Aseta kurssit yhtä suuriksi. Ei voittoa eikä tappiota.
- Nosta maksupäivän kurssia. Euroista tulee enemmän dollareita kuin kirjasit myynniksi: kurssivoitto.
- Kun kuukauden lopun raportti on lisätty, nosta tammikuun lopun kurssia. Saatava on useamman dollarin arvoinen: tammikuulle syntyy kurssivoitto, vaikka mitään ei ole maksettu. Se on **toteutumaton** kurssivoitto.
- Muuta maksupäivän kurssia uudelleen. Kun asiakas maksaa, voitto määräytyy lopullisesti sen mukaan, mitä todella saapui. Se on **toteutunut** kurssivoitto.
- Kun maksamaton lasku on lisätty, poista rasti kohdasta `The customer pays in February`. Saatava jää avoimeksi, ja sen uudelleenarvostus jatkuu.

## Sama esimerkki lukuina

| Päivämäärä | Tapahtuma | Kurssi (1 EUR =) | Kirjanpidossa |
|---|---|--:|---|
| 10. tammikuuta | Lasku 1,000 EUR | 1.10 USD | Saatava ja myynti 1,100 USD |
| 31. tammikuuta | Kuukauden loppu | 1.12 USD | Saatava esitetään arvossa 1,120 USD. Tammikuun kurssivoitto: 20 |
| 15. helmikuuta | Asiakas maksaa; pankkisi muuntaa summan 1,150 USD:ksi | 1.15 USD | Pankkitili kasvaa 1,150 USD. Saatava kuittaantuu. Helmikuun kurssivoitto: 30 |

Kurssivoitto yhteensä: 50, eli saadut 1,150 vähennettynä myynniksi kirjatulla 1,100:lla.

## Mikä määrää asiakirjan valuutan

Useimmilla asiakirjoilla valuuttaa ei valita. Se määräytyy sen mukaan, kenelle tai mille asiakirja on tehty.

| Asiakirja | Sen valuutta on sama kuin |
|---|---|
| Tarjous, myyntitilaus, myyntilasku; hyvityslasku | Asiakkaan |
| Ostotarjous, ostotilaus, ostolasku; veloitusilmoitus | Toimittajan |
| Kuitti, maksu | Pankki- tai käteistilin |
| Palkkalaskelma | Työntekijän |
| Kirjanpitovienti, kululaskelma | Valitset sen lomakkeella |

Jos siis haluat laskuttaa jotakuta euroissa, tee hänestä euroasiakas.

## Minne kurssivoitot ja -tappiot kirjautuvat

Yhdelle tuloslaskelman tilille: `Foreign exchange gains (losses)`. Manager lisää sen, kun luot ensimmäisen ulkomaan valuutan.

## Mitä sinun on tehtävä

1. Aseta perusvaluuttasi ja lisää ulkomaan valuutat. Katso [Valuuttojen määrittäminen](/currencies/setup/).
2. Syötä valuuttakurssit säännöllisesti: vähintään jokaisen kuukauden ja tilikauden lopussa.
3. Merkitse pankkitileille, asiakkaille ja toimittajille niiden valuutta.
4. Kirjaa tapahtumat tavalliseen tapaan. Katso [Valuuttamääräiset tapahtumat](/currencies/transactions/).

Kurssivoittojen ja -tappioiden lukujen tulkinta käsitellään oppaassa [Kurssivoitot ja -tappiot](/currencies/gains-and-losses/).
