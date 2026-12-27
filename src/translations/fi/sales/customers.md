---
title: "Asiakkaat"
description: "Lisää henkilöt ja yritykset, joille myyt laskulla, katso, paljonko kukin on velkaa, ja lähetä tiliotteita."
sourceHash: "810b109ce1fd"
---
Asiakas on Managerissa taho, jolle lähetät laskuja ja joka maksaa myöhemmin. Heti maksavalle ostajalle et tarvitse asiakastietuetta: kirjaa [kuitti](/banking/receipts-and-payments/) ja kirjoita ostajan nimi.

Ota `Customers`-välilehti käyttöön kohdasta `Customize`.

## Lisää asiakas

Avaa `Customers`, napsauta `New Customer`, täytä lomake ja napsauta `Create`.

| Kenttä | Mitä se tekee |
|---|---|
| `Name` | Asiakkaan nimi, joka tulostuu asiakirjoihin |
| `Code` | Valinnainen. Asiakasta valitessasi voit kirjoittaa nimen sijasta koodin |
| `Credit limit` | Suurin summa, jonka annat asiakkaan olla sinulle velkaa. Manager näyttää, paljonko luottoa on jäljellä. Se ei estä laskuttamasta rajan yli |
| `Currency` | Näkyy, jos käytössäsi on ulkomaan valuuttoja. Asiakkaan kaikki tarjoukset, tilaukset, laskut ja hyvityslaskut ovat silloin tässä valuutassa |
| `Billing address` | Täytetään automaattisesti tarjouksiin, tilauksiin, laskuihin ja hyvityslaskuihin |
| `Delivery address` | Täytetään lähetysluetteloihin. Näkyy, jos käytät `Delivery Notes`-välilehteä |
| `Email` | Käytetään, kun lähetät asiakirjan asiakkaalle sähköpostitse |
| `Division` | Näkyy, jos käytät osastoja |
| `Control account` | Näkyy, jos olet luonut asiakkaille omia kontrollitilejä |
| `Autofill` → `Sales Invoice` → `Due date` | Tämän asiakkaan maksuehto, esimerkiksi `Net` 30 `Days`. Asiakkaan uusissa laskuissa on valmiina tämä ehto |
| `Autofill` → `Billable Time` → `Hourly rate` | Näkyy, jos käytät laskutettavaa työaikaa |
| `Inactive` | Piilottaa asiakkaan luetteloista. Historia säilyy |

::: tip Mihin koodeja tarvitaan
`Code` erottaa toisistaan kaksi samannimistä asiakasta. Sen avulla voit myös perustaa yhden suuren asiakkaan jokaisen osaston tai toimipisteen omaksi asiakkaakseen, jolla on omat laskunsa ja oma saldonsa.
:::

Muut asiakasta koskevat tiedot, kuten jakelureitin tai myyntialueen, voit tallentaa lisäämällä [mukautetun kentän](/customize/custom-fields/).

Uusi asiakas ei ole velkaa mitään. Jos asiakas oli sinulle velkaa jo silloin, kun aloit käyttää Manageria, syötä asiakkaan maksamattomat laskut: katso [Alkusaldot](/accountants/starting-balances/).

## Poista asiakas

Voit poistaa asiakkaan vain niin kauan kuin mikään ei viittaa siihen: `Edit` ja sitten `Delete`. Kun asiakkaalla on laskuja tai muita tapahtumia, Manager kieltäytyy ja luettelee, mikä asiakkaaseen viittaa. Valitse sen sijaan `Inactive`. Poista valinta, jos asiakas palaa.

## Luettelon tulkinta

Valitse sarakkeet toiminnolla `Edit columns`. Hyödyllisimmät:

| Sarake | Merkitys |
|---|---|
| `Accounts receivable` | Paljonko asiakas on sinulle nyt velkaa, asiakkaan valuutassa. Napsauttamalla näet summan takana olevat tapahtumat |
| `Status` | `Paid`, kun saldo on nolla, `Unpaid`, kun asiakas on sinulle velkaa, `Overpaid`, kun sinä olet velkaa asiakkaalle |
| `Available credit` | `Credit limit` miinus `Accounts receivable`. Tyhjä, jos rajaa ei ole asetettu |
| `Uninvoiced` | Asiakkaan laskutettava työaika ja laskutettavat kulut, joita et ole vielä laskuttanut. Napsauta laskuttaaksesi ne |
| `Qty to deliver` | Tavarat, jotka olet laskuttanut asiakkaalta mutta et ole vielä toimittanut |
| `Qty to invoice` | Tavarat, jotka olet toimittanut asiakkaalle mutta et ole vielä laskuttanut |
| `Withholding tax receivable` | Vero, jonka asiakas on pidättänyt maksuista ja josta odotat todistusta |
| `Sales Invoices`, `Sales Orders`, `Sales Quotes`, `Credit Notes`, `Delivery Notes`, `Receipts` | Montako kutakin asiakkaalla on. Napsauta lukua nähdäksesi ne |

`Accounts receivable`-sarakkeen loppusumma on taseesi rivi `Accounts receivable`.

## Asiakas, jolla on saatavaa sinulta

`Overpaid` ja negatiivinen `Accounts receivable` tarkoittavat, että olet asiakkaalle velkaa. Näin käy, kun

- asiakas maksoi ennakkomaksun ennen kuin laskutit,
- asiakas maksoi kahdesti tai liikaa tai
- teit hyvityslaskun sen jälkeen, kun asiakas oli jo maksanut.

Hyvitys käytetään automaattisesti asiakkaan seuraavaan laskuun. Jos haluat sen sijaan palauttaa rahat, katso [Hyvityslaskut ja rahanpalautukset](/sales/credit-notes/).

## Tiliotteet

Tiliote on yhteenveto, jonka lähetät asiakkaalle muistuttaaksesi, paljonko hän on velkaa. Niitä on kahta lajia, ja molemmat ovat kohdassa `Reports`:

| Raportti | Näyttää | Käyttö |
|---|---|---|
| `Customer Statements (Unpaid Invoices)` | Jokaisen maksamattoman laskun eräpäivineen ja avoimine saldoineen | Maksujen karhuamiseen |
| `Customer Statements (Transactions)` | Jakson jokaisen laskun, hyvityslaskun ja maksun sekä kertyvän saldon | Kun asiakas haluaa täsmäyttää omat kirjauksensa sinun kirjauksiisi |

Napsauta raporttia, sitten `New Report`, valitse asiakas ja päivämäärät ja napsauta `Create`. Tiliotteen voit tulostaa valitsemalla `Print`, tallentaa PDF-tiedostoksi valitsemalla `PDF` tai lähettää sähköpostitse valitsemalla `Email`.

Tiliote ei vaikuta kirjanpitoosi. Tapahtumatiliotteessa laskut ovat debet-kirjauksia (asiakas on enemmän velkaa) ja maksut kredit-kirjauksia (asiakas on vähemmän velkaa).

::: note Käteismyynnit eivät näy tiliotteissa
Tiliote näyttää sen, mikä on kulkenut asiakkaan `Accounts receivable`-saldon kautta. Myynti, joka on kirjattu pelkkänä kuittina tulotilille, ei ole koskaan koskenut tähän saldoon, joten se ei näy, vaikka olisit valinnut asiakkaan kenttään `Paid by`.
:::

## Kuka on sinulle velkaa ja kuinka pahasti myöhässä

`Reports` → `Aged Receivables` luettelee maksamattomat laskut sen mukaan, kuinka paljon ne ovat myöhässä. Käy se läpi viikoittain. Katso [Kaikki raportit](/reports/all-reports/).

## Asiakasportaali

Palvelin- ja pilviversiossa voit antaa asiakkaan katsella omia asiakirjojaan verkossa.

### Perusta portaali

Siirry kohtaan `Settings` → `Customer Portals`, napsauta `New Customer Portal`, valitse asiakas ja rastita, mitä asiakas saa nähdä: tarjoukset, myyntitilaukset, myyntilaskut, hyvityslaskut, lähetysluettelot.

### Anna asiakkaalle pääsy

Käyttäjätunnusta tai salasanaa ei ole. Portaali on verkko-osoite, joka sisältää pitkän satunnaisen tunnisteen, ja kuka tahansa, jolla on osoite, voi avata sen.

1. Napsauta kohdassa `Settings` → `Customer Portals` portaalin kohdalla `View`.
2. Kentässä `Customer Portal` näkyy linkki `Go to Customer Portal`. Kopioi linkin osoite.
3. Lähetä osoite asiakkaalle.

### Mitä asiakas näkee

- `Summary`-sivun, jolla ovat asiakkaan nimi, laskutusosoite, toimitusosoite ja sähköpostiosoite sellaisina kuin ne ovat tiedoissasi.
- Luettelon jokaisesta rastittamastasi asiakirjalajista. Laskuluettelossa näkyy kunkin laskun loppusumma, avoin saldo ja se, onko lasku maksettu.
- Jokaisen asiakirjan voi avata ja tulostaa.

Portaalia voi vain lukea. Asiakas ei voi muuttaa mitään eikä näe kuitteja, tiliotteita tai raportteja. Portaali lukee ajantasaisia tietojasi, joten uusi tai muokattu lasku näkyy, kun asiakas katsoo seuraavan kerran.

### Hyvä tietää

- Asiakkaan selaimen on saatava yhteys Manageriisi. Pilviversiossa näin on aina. Palvelinversiossa palvelimesi on oltava tavoitettavissa internetistä. Työpöytäversiossa linkki aukeaa vain omalla tietokoneellasi.
- Jos haluat muuttaa, mitä asiakas näkee, muokkaa portaalia ja lisää tai poista asiakirjalajien valintoja.
- Jos haluat sulkea portaalin, muokkaa sitä ja napsauta `Delete`. Osoite lakkaa toimimasta heti.

::: warning Kohtele linkkiä kuin avainta
Jokainen, joka saa osoitteen käsiinsä, näkee samat asiakirjat hintoinesi. Osoitetta ei voi arvata, mutta sen voi välittää eteenpäin. Rastita vain ne asiakirjalajit, joita asiakas tarvitsee, ja poista portaali, jos osoite päätyy vääriin käsiin.
:::

## Toimittaja, joka on myös asiakas

Luo taho kerran kummallekin välilehdelle. Asiakkaan `View`-näkymässä `Copy to` → `New Supplier` kopioi tiedot toimittajalle. Kumpaakin saldoa pidetään erikseen. Jos haluat kuitata ne keskenään, katso [Toimittajille maksaminen](/purchases/paying-suppliers/).
