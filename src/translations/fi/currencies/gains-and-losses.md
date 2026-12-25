---
title: "Kurssivoitot ja -tappiot"
description: "Mistä tilin Valuuttavoitot ja -tappiot luku syntyy, mikä on toteutuneen ja toteutumattoman ero ja miten luvun voi tarkistaa."
sourceHash: "4ab156596423"
---
Jos sinulla on valuuttamääräisiä saldoja, tuloslaskelmassasi on rivi nimeltä `Foreign exchange gains (losses)`. Sinä et koskaan kirjaa sille mitään. Tällä sivulla kerrotaan, miten Manager päätyy sen lukuun.

## Laskenta

Aina kun raportti laaditaan jollekin päivälle, Manager tekee jokaiselle valuuttamääräiselle pankkitilille, asiakkaalle, toimittajalle, työntekijälle ja erityistilille seuraavaa:

1. Laskee yhteen saldon **ulkomaan valuutassa** raportin päivään asti.
2. Laskee yhteen, missä arvossa tämä saldo on kirjattu **perusvaluutassa**, käyttäen kurssia, jolla kukin tapahtuma kirjattiin.
3. Muuntaa valuuttamääräisen saldon **päätöskurssilla**: viimeisimmällä valuuttakurssilla, joka on raportin päivältä tai sitä ennen.
4. Vaiheiden 3 ja 2 erotus on kurssivoitto tai -tappio.

Tase näyttää saldon päätöskurssin mukaisessa arvossa. Kurssivoitto tai -tappio menee tilille `Foreign exchange gains (losses)`.

Jakson tuloslaskelma näyttää tämän luvun **muutoksen** jakson alkua edeltävän päivän ja jakson päättymispäivän välillä.

::: example
Eurotilillä on 5,000 EUR. Eurot saapuivat, kun kurssi oli 1.08, joten ne ovat kirjanpidossa arvossa 5,400 USD.

| Raportin päivä | Päätöskurssi | Arvo taseessa | Voitto (tappio) tähän mennessä |
|---|--:|--:|--:|
| 31. maaliskuuta | 1.10 | 5,500 | 100 |
| 30. huhtikuuta | 1.07 | 5,350 | (50) |

Huhtikuun tuloslaskelma näyttää 150:n tappion: muutoksen arvosta +100 arvoon −50.
:::

## Toteutunut ja toteutumaton

| | Merkitys |
|---|---|
| **Toteutumaton** | Saldo on yhä avoin. Voitto on olemassa paperilla, ja se muuttuu seuraavan kurssin myötä |
| **Toteutunut** | Saldo on maksettu tai vaihdettu toiseen valuuttaan. Voitto on lopullinen |

Tuloslaskelma **ei** erota näitä kahta toisistaan. `Foreign exchange gains (losses)` on niiden yhteissumma.

Toteutuneen osan näet kohdasta `Reports` → `Realized Currency Gains and Losses`. Raportti luettelee suoritukset ja niiden sarakkeet `Acquisition cost`, `Settlement amount` ja `Realized Gain`. Toteutumaton osa on tuloslaskelman luku vähennettynä tämän raportin loppusummalla.

::: accountant
Toteutuneiden erien raportti yhdistää kaikki saldot yhdeksi kokonaisuudeksi **valuuttakohtaisesti**, ei tilikohtaisesti, ja arvostaa jokaisen tämän yhteissaldon vähennyksen sen keskikurssiin. Siirto kahden samassa ulkomaan valuutassa olevan tilin välillä ei siksi toteuta kurssivoittoa eikä -tappiota. Jos verosäännöksesi edellyttävät muuta menetelmää, esimerkiksi laskukohtaista FIFO-menetelmää (ensin sisään, ensin ulos), laske se Managerin ulkopuolella.
:::

## Tärkein kurssi: päätöskurssi

Jokaisen valuuttamääräisen saldon tasearvo riippuu viimeisimmästä valuuttakurssista, joka on raportin päivältä tai sitä ennen. Jos viimeisin eurokurssisi on tammikuulta ja ajat kesäkuun taseen, eurot arvostetaan tammikuun kurssiin.

Syötä kauden päättymispäivän kurssi ennen kuin laadit kauden lopun raportit. Katso [Valuuttojen määrittäminen](/currencies/setup/).

Jos kurssia ei ole lainkaan, Manager käyttää alkusaldojen valuuttakurssia, ja jos sitäkään ei ole, arvoa 1.

## Miksi luku muuttuu, vaikka en muuta mitään

Koska se lasketaan joka kerta uudelleen. Uuden valuuttakurssin lisääminen muuttaa päätöskurssia jokaisessa raportissa, joka on päivätty kurssin päivälle tai sen jälkeen. Se on tarkoituskin: näin saldot pysyvät nykyarvossaan.

Menneen jakson raportit eivät muutu, ellet lisää tai muokkaa kurssia, joka on päivätty kyseiselle jaksolle tai sitä ennen, tai muokkaa jakson tapahtumia. Estä se [lukituspäivämäärällä](/accountants/lock-date/).

## Saldon tarkistaminen

1. Napsauta välilehdellä `Summary` kontrollitiliä, esimerkiksi `Accounts receivable`.
2. Napsauta ulkomaisen asiakkaan saldoa.
3. Tapahtumaluettelo näyttää jokaisen summan asiakkaan valuutassa ja perusvaluutassa sekä uudelleenarvostuksen omana rivinään.

On normaalia, että valuuttamääräinen saldo on nolla mutta perusvaluutan määräinen saldo ei ole: tuo perusvaluutan määräinen summa on maksettujen tapahtumien toteutunut kurssivoitto tai -tappio.

## Yleisiä ongelmia

| Oire | Todennäköinen syy |
|---|---|
| Valtava voitto tai tappio | Valuutalla ei ole valuuttakurssia (jolloin käytettiin arvoa 1), kurssi on syötetty väärin päin tai asiakirja on tallennettu väärällä kurssilla |
| Kokonaan maksetulla laskulla näkyy yhä pieni saldo | Kuitilla ei ollut valuuttamäärää, joten käytettiin taulukon kurssia. Muokkaa kuittia ja anna valuuttamääräinen summa |
| Valuuttatilin saldo Managerissa poikkeaa pankin saldosta | Vertaa **ulkomaan valuutassa**. Perusvaluutan määräinen arvo ei koskaan vastaa mitään, mitä pankki näyttää |
| Kurssivoittoja syntyy tilille, jonka luulet olevan perusvaluutassa | Sen kenttään `Currency` on asetettu arvo. Tarkista tietue |

## Kirjaanko koskaan uudelleenarvostusvientiä?

Et. Äläkä kirjaa sellaista ”varmuuden vuoksi”: Manager tekisi silti oman uudelleenarvostuksensa, ja kurssivoitto laskettaisiin kahteen kertaan.
