---
title: "Tiliotteiden tuonti"
description: "Lataa tiliotetiedosto pankistasi, tuo se ja tee riveistä luokiteltuja kuitteja ja maksuja."
sourceHash: "620e975c6a2b"
---
Sen sijaan että kirjoittaisit jokaisen kuitin ja maksun käsin, voit ladata tiedoston pankistasi ja antaa Managerin luoda ne. Sen jälkeen kerrot Managerille, mihin kukin tapahtuma liittyi.

## 1. Lataa tiedosto pankistasi

Etsi verkkopankistasi toiminto, jonka nimi on esimerkiksi ”vie” tai ”lataa tapahtumat”. Valitse jokin näistä muodoista, jos se on tarjolla:

| Muoto | Tiedostopääte | Huomautukset |
|---|---|---|
| OFX, QFX, QBO | `.ofx`, `.qfx`, `.qbo` | Luotettava |
| QIF | `.qif` | Luotettava |
| MT940 | `.sta`, `.swi`, `.940` | Luotettava |
| CAMT.052, CAMT.053 | `.camt052`, `.camt053`, `.xml` | Luotettava |
| IIF | `.iif` | Luotettava |
| CSV | `.csv` | Toimii, jos tiedostossa on otsikkorivi. Katso alla |

PDF-muotoisia tiliotteita ei voi tuoda.

### Jos käytät CSV-tiedostoa

CSV-tiedosto on pelkkä taulukko, ja jokainen pankki asettelee omansa eri tavalla. Manager tarvitsee:

- Ensimmäiseksi riviksi sarakeotsikot.
- Päivämääräsarakkeen, jonka otsikko on esimerkiksi ``Date`` tai ``Transaction Date``.
- Summasarakkeen, jonka otsikko on esimerkiksi ``Amount``. Tai kaksi saraketta, ``Debit`` ja ``Credit``.
- Haluttaessa sarakkeet ``Description``, ``Payee`` ja ``Reference``.

Jos pankkisi tiedostossa on eri otsikot, avaa se taulukkolaskentaohjelmassa, nimeä otsikot uudelleen ja tallenna tiedosto taas CSV-muodossa.

CSV-tiedosto ei kerro, onko 03/04 3. huhtikuuta vai 4. maaliskuuta. Manager päättelee sen tiedoston kaikista päivämääristä. Jos tiedosto kattaa vain kuukauden kaksitoista ensimmäistä päivää, päättelylle ei ole mitään pohjaa, joten tarkista päivämäärät sellaisen tiedoston tuonnin jälkeen. Käytä CSV-muotoa vain, jos pankkisi ei tarjoa mitään muista muodoista.

## 2. Tuo

1. Avaa `Bank and Cash Accounts`.
2. Napsauta `Import bank statement`.
3. Valitse pankkitili ja tiedosto. Napsauta `Next`.
4. Manager näyttää yhteenvedon: saldon ennen tuontia ja sen jälkeen, tuotavien tapahtumien määrän ja sen, kuinka monta tapahtumaa se tunnisti jo tuoduiksi.
5. Napsauta `Import`.

Voit aloittaa myös tilin sisältä: napsauta tilin kohtaa `Cleared balance` ja sitten `Import bank statement`. Tili on silloin valmiiksi valittuna.

Tilille tulleesta rahasta syntyy kuitti. Tililtä lähteneestä rahasta syntyy maksu. Kumpikin luodaan ilman tiliä, joten se on **luokittelematon**.

Jokainen tapahtuma saa tiliotteelta päivämäärän, kuvauksen ja viitteen, ja se on selvitetty omana päivänään. Maksaja tai maksunsaaja jää tyhjäksi, koska tiliote ei kerro, onko nimi asiakas, toimittaja vai ei kumpikaan. Täytä kenttä `Paid by` tai `Payee` pankkisäännöllä tai muokkaamalla tapahtumaa.

### Päällekkäiset tiliotteet ovat turvallisia

Jos tiedoston rivillä on sama päivämäärä ja summa kuin jollakin kyseisellä pankkitilillä jo olevalla selvitetyllä tapahtumalla, Manager pitää riviä jo tuotuna ja ohittaa sen. Voit siis ladata ”viimeiset 30 päivää” joka viikko ilman, että syntyy kaksoiskappaleita.

Sama testi voi harvoin ohittaa myös rivin, joka ei ole kaksoiskappale. Jos kaksi eri tapahtumaa, joilla on sama summa, selvitettiin samana päivänä ja olit jo kirjannut niistä toisen käsin, Manager ei pysty päättelemään, kumpaa näistä kahdesta tiedoston rivit tarkoittavat. Tarkista jo tuoduiksi tunnistettujen tapahtumien määrä, ennen kuin napsautat `Import`, ja vertaa jälkeenpäin kohtaa `Cleared balance` tiliotteeseen.

### Lukituspäivämäärä

Rivit, joiden päivämäärä on [lukituspäivämäärä](/accountants/lock-date/) tai sitä aiempi, ohitetaan.

## 3. Luokittele

Tuonnin jälkeen välilehdellä `Bank and Cash Accounts` näkyy lukumäärät sarakkeissa `Uncategorized Receipts` ja `Uncategorized Payments`. Niiden summat ovat tilillä `Suspense`, kunnes käsittelet ne.

Napsauta lukumäärää. Manager luettelee kyseisen tilin luokittelemattomat tapahtumat.

Jokaisella rivillä on kolme mahdollisuutta:

| Tilanne | Mitä tehdä |
|---|---|
| Jokin pankkisääntö osuu | Manager näyttää säännön ehdottaman tilin. Rastita rivi |
| Mikään sääntö ei osu, ja tällaisia tapahtumia tulee lisää | Luo riviltä sääntö. Rivin kuvaus on täytetty siihen valmiiksi. Katso [Pankkisäännöt](/banking/bank-rules/) |
| Kertaluonteinen tapahtuma | Avaa tapahtuma painikkeella `Edit` ja valitse tili |

Kun olet rastittanut rivit, joiden ehdotukset ovat oikein, napsauta `Batch Update`. Manager kirjaa ehdotetut tilit niille kaikille kerralla.

Toista sama maksuille.

## 4. Käsittele erikoisrivit

Jotkin rivit eivät ole tavallisia tuloja tai kuluja.

| Rivi tiliotteella | Miten se luokitellaan |
|---|---|
| Asiakas maksaa laskun | `Accounts receivable` → asiakas. Jätä laskun valinta automaattiseksi tai valitse lasku itse |
| Sinä maksat toimittajan laskun | `Accounts payable` → toimittaja |
| Siirto omalle toiselle tilillesi tai sieltä | `Inter Account Transfers`. Katso [Siirrot omien tilien välillä](/banking/transfers/) |
| Maksetut palkat | `Employee clearing account` → työntekijä |
| Omistajan yksityisotot tai sijoitukset | `Capital Accounts` → omistaja |
| Yksi talletus, joka kattaa useita laskuja | Muokkaa kuittia ja lisää rivi jokaista laskua kohti |

::: warning Älä kirjaa samaa kahdesti
Jos kirjasit asiakkaan maksusta jo kuitin käsin ja sama maksu saapuu sitten tuonnissa eri päivämäärällä, se on kirjanpidossasi kahdesti. Kirjaa tietyn tilin maksut joko käsin tai luota tuonteihin. Jos teet molempia, varmista, että käsin kirjatun tapahtuman selvityspäivä ja summa vastaavat tiliotetta, jotta Manager tunnistaa rivin jo tuoduksi.
:::

::: tip Tuonti säästää kirjoittamiselta, ei tarkistamiselta
Lue läpi, mitä tuotiin ja miten se luokiteltiin. Sääntö voi osua tapahtumaan, jota et ajatellut sääntöä kirjoittaessasi.
:::

## 5. Tarkista saldo

Kun olet luokitellut tapahtumat, vertaa tilin kohtaa `Cleared balance` tiliotteesi loppusaldoon. Niiden pitäisi olla yhtä suuret. Vahvista asia sitten virallisesti [pankkitilin täsmäytyksellä](/banking/reconciliation/).

## Kumoa tuonti

Jos toit väärän tiedoston tai toit sen väärälle tilille, avaa yrityksen oikeasta yläkulmasta `History` ja kumoa tuonti sieltä. Voit myös poistaa tuonnin luomat tapahtumat toiminnolla `Batch Delete` välilehdillä `Receipts` ja `Payments`.
