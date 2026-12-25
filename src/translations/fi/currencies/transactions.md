---
title: "Valuuttamääräiset tapahtumat"
description: "Laskut, kuitit, maksut ja siirrot, joihin liittyy ulkomaan valuutta, mukaan lukien valuuttamääräisen laskun maksaminen perusvaluutan määräiseltä pankkitililtä."
sourceHash: "0b6732fe6993"
---
Valuuttamääräinen tapahtuma kirjataan samalla tavalla kuin mikä tahansa muu, mutta kenttiä on yksi tai kaksi enemmän. Näkyviin tulevat kentät riippuvat siitä, missä valuutoissa tapahtuman osapuolet ovat.

## Sama valuutta molemmilla puolilla

Euroasiakas maksaa eurotilillesi. Eurotoimittajalle maksetaan samalta tililtä.

Asiakirja on euroissa. Sen yläosaan ilmestyy kenttä `Exchange rate`.

- Jos jätät sen tyhjäksi, Manager täyttää siihen taulukosta `Exchange Rates` viimeisimmän kurssin, joka on asiakirjan päivältä tai sitä ennen.
- Tai kirjoita toteutunut kurssi.

Kurssi tallennetaan asiakirjalle, ja se pysyy sillä. Taulukon muuttaminen myöhemmin ei muuta tallennettuja asiakirjoja.

Sama koskee laskuja: euroasiakkaalle tehty myyntilasku on euroissa, ja sillä on `Exchange rate`.

## Eri valuutat: valuuttamäärän kenttä

Usein osapuolet ovat eri valuutoissa. Euroasiakas maksaa, ja raha päätyy dollaritilillesi dollareina.

Kun rivin tili kuuluu jollekulle, jonka valuutta poikkeaa asiakirjan valuutasta, riville ilmestyy ylimääräinen kenttä, jonka otsikkona on toisen valuutan koodi. Kutsutaan sitä **valuuttamääräksi**.

Annat silloin molemmat summat, eli juuri ne tiedot, jotka ovat tiliotteellasi ja laskulla:

| Kenttä | Mitä kirjoitetaan |
|---|---|
| Rivin summa | Pankkitilillä liikkunut summa pankkitilin valuutassa |
| Valuuttamäärä | Summa, jonka se kuittaa, asiakkaan tai toimittajan valuutassa |

Valuuttakurssi seuraa näistä kahdesta summasta. Sinun ei tarvitse koskaan laskea sitä.

Kenttä näkyy riveillä, joiden tili on `Accounts receivable`, `Accounts payable`, `Employee clearing account`, erityistili tai pankkitili.

### Esimerkki: euromääräinen lasku maksetaan dollaritilille

Laskutit euroasiakkaalta 1,000 EUR. Pankkisi hyvittää tiliäsi 1,150 USD:lla.

Kuitilla:

- `Received in`: USD-pankkitili.
- Rivi: `Accounts receivable` → asiakas → lasku.
- Summa: 1,150.00.
- Valuuttamäärä (EUR): 1,000.00.

Lasku on maksettu kokonaan, euroissa. Pankkitilisi saldo on kasvanut 1,150 dollaria.

### Esimerkki: eurotoimittajalle maksetaan dollaritililtä

Toimittajan lasku on 2,000 EUR. Pankkisi veloittaa tililtäsi 2,240 USD.

Maksulla:

- `Paid from`: USD-pankkitili.
- Rivi: `Accounts payable` → toimittaja → lasku.
- Summa: 2,240.00.
- Valuuttamäärä (EUR): 2,000.00.

### Esimerkki: perusvaluutan määräinen asiakas maksaa valuuttatilille

Dollariasiakas maksaa laskustaan 500 USD eurotilillesi, jolle hyvitetään 455 EUR.

- `Received in`: EUR-pankkitili. Summa: 455.00.
- Valuuttamäärä (USD): 500.00.

### Jos jätät valuuttamäärän tyhjäksi

Manager muuntaa summan taulukon `Exchange Rates` asiakirjan päivän kurssilla. Tulos vastaa harvoin laskua täsmälleen, joten laskulle jää pieni saldo. Anna valuuttamäärä aina, kun tiedät sen.

## Siirrot omien tiliesi välillä

Kun [tilisiirto](/banking/transfers/) tehdään eri valuutoissa olevien tilien välillä, kentän `Received in` viereen ilmestyy toinen `Amount`. Anna summa, joka lähti yhdeltä tililtä, ja summa, joka saapui toiselle.

| Tilit | Mitä annat |
|---|---|
| Perusvaluutta ↔ ulkomaan valuutta | Molemmat summat. Kurssi seuraa niistä |
| Ulkomaan valuutta ↔ toinen ulkomaan valuutta | Molemmat summat sekä lähtötilin valuutan `Exchange rate`, jotta siirto voidaan arvostaa perusvaluutassa |

## Pankin palvelumaksut ja pankin marginaali

Pankkisi kurssi on yleensä markkinakurssia huonompi, ja pankki voi periä palvelumaksun. Kirjaa se, mitä todella tapahtui: summa, joka oikeasti saapui tilillesi tai lähti sieltä. Pankin marginaali päätyy tilille `Foreign exchange gains (losses)` ilman lisätyötä. Tiliotteella erikseen näkyvä palvelumaksu on erillinen maksu, tai saman maksun toinen rivi, pankkikulujen tilille.

## Kirjanpitoviennit ja kululaskelmat

Näillä kahdella on oma kenttänsä `Currency`. Kun valitset ulkomaan valuutan, asiakirjan kaikki summat ovat siinä, ja ne muunnetaan asiakirjan kentän `Exchange rate` kurssilla.

## Ulkomaan valuutassa ostettu varasto ja käyttöomaisuus

Varasto ja käyttöomaisuus ovat kirjanpidossa aina perusvaluutassa. Valuuttamääräinen ostolasku muunnetaan sen omalla valuuttakurssilla, ja tästä perusvaluutan määräisestä arvosta tulee nimikkeen hankintameno. Sitä ei arvosteta myöhemmin uudelleen. Varmista, että tällaisen laskun valuuttakurssi on oikea, koska se määrää hankintamenosi.

## Valuuttamääräisen laskun tulostaminen perusvaluutan määräisellä loppusummalla

Rastita ulkomaiselle asiakkaalle tehdyllä myyntilaskulla `Total amount in base currency`, niin loppusumma tulostuu myös omassa valuutassasi. Jotkin veroviranomaiset vaativat tätä.
