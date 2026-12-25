---
title: "Ensimmäiset tapahtumasi"
description: "Puolen tunnin läpikäynti. Lisää pankkitili, kirjaa maksu ja kuitti, laskuta asiakasta, vastaanota maksu ja lue tulos Tiivistelmä-välilehdeltä."
sourceHash: "a1d2e2c4a81c"
---
Tässä läpikäynnissä tehdään uudessa, tyhjässä yrityksessä ne asiat, joita useimmat yritykset tekevät joka viikko. Käytä halutessasi testiyritystä: luo näkymässä `Businesses` yritys nimeltä ”Harjoitus” ja poista se jälkeenpäin. Katso [Harjoittele testiyrityksessä](/start/practice-business/).

## 1. Ota välilehdet käyttöön

Napsauta `Customize` ja valitse `Bank and Cash Accounts`, `Receipts`, `Payments`, `Customers` ja `Sales Invoices`. Napsauta `Update`.

## 2. Lisää pankkitili

1. Avaa `Bank and Cash Accounts` ja napsauta `New Bank or Cash Account`.
2. Kirjoita kenttään `Name` nimi, jolla kutsut tiliä, esimerkiksi ”Yrityksen käyttötili”.
3. Napsauta `Create`.

Tilin saldo on aluksi nolla. Jos oikealla tililläsi on jo rahaa, kerrot sen Managerille kohdassa `Settings` → `Starting Balances`. Katso [Alkusaldot](/accountants/starting-balances/). Jätä saldo tässä läpikäynnissä nollaksi.

Katso nyt välilehteä `Summary`. Otsikon `Assets` alle on ilmestynyt uusi rivi: `Cash & cash equivalents`. Manager lisäsi tämän tilin puolestasi.

## 3. Kirjaa omistajan sijoittama raha

Tyhjältä tililtä ei voi maksaa, joten kirjaa ensin omistajan rahat.

1. Ota välilehti `Capital Accounts` käyttöön kohdasta `Customize`, avaa se, napsauta `New Capital Account`, syötä omistajan nimi ja napsauta `Create`.
2. Avaa `Receipts` ja napsauta `New Receipt`.
3. Aseta `Date`. Valitse pankkitilisi kentässä `Received in`.
4. Valitse ensimmäisellä rivillä kentässä `Account` vaihtoehto `Capital Accounts` ja valitse sitten omistaja.
5. Syötä summaksi 5,000. Napsauta `Create`.

Välilehdellä `Summary` rivin `Cash & cash equivalents` saldo on 5,000.00, ja sama summa on otsikon `Equity` alla rivillä `Capital Accounts`. Voitto on yhä nolla: omistajan raha ei ole tuloa.

## 4. Luo kulutili ja maksa lasku

Managerissa ei ole valmista tulo- ja kulutilien luetteloa. Luot itse ne tilit, joita yrityksesi tarvitsee.

1. Siirry kohtaan `Settings` → `Chart of Accounts`.
2. Napsauta puolella `Profit and Loss Statement` painiketta `New Account`.
3. Anna tilille nimi ”Vuokra” ja napsauta `Create`. Luo samalla tavalla tilit ”Myyntilaskut” ja ”Toimistotarvikkeet”.

Maksa nyt vuokra:

1. Avaa `Payments` ja napsauta `New Payment`.
2. Aseta `Date` ja valitse pankkitili kentässä `Paid from`.
3. Valitse kentässä `Payee` vaihtoehto `Other` ja kirjoita vuokranantajan nimi.
4. Valitse rivillä kentässä `Account` tili `Rent` ja syötä 800.
5. Napsauta `Create`.

`Summary` näyttää nyt kuluissa rivin `Rent` 800.00, tilikauden tappion 800.00 ja pankissa 4,200.00.

## 5. Laskuta asiakasta

1. Avaa `Customers`, napsauta `New Customer`, syötä nimi ja napsauta `Create`.
2. Avaa `Sales Invoices` ja napsauta `New Sales Invoice`.
3. Aseta `Issue date` ja valitse `Customer`.
4. Kirjoita riville `Description`, valitse kentässä `Account` tili `Sales` ja syötä kenttään `Qty` 1 ja kenttään `Unit price` 1,500.
5. Napsauta `Create`.

Näet nyt laskun sellaisena kuin asiakas sen näkee. Lähetä se painikkeella `Print`, `PDF` tai `Email`.

Tarkista `Summary`: `Accounts receivable` on 1,500.00 ja `Sales` on 1,500.00. Sinulla on voittoa 700.00, eikä pankkitilin saldo ole muuttunut. Myynti lasketaan mukaan laskun päivämäärästä alkaen riippumatta siitä, onko sinulle maksettu.

Luettelossa `Sales Invoices` laskun sarakkeessa `Balance due` on 1,500.00.

## 6. Vastaanota maksu

1. Avaa lasku painikkeella `View`.
2. Napsauta `Copy to` ja sitten `New Receipt`.
3. Manager täyttää asiakkaan, tilin `Accounts receivable`, laskun ja vielä maksamatta olevan summan. Valitse pankkitili kentässä `Received in` ja aseta `Date`.
4. Napsauta `Create`.

Laskun tila on nyt `Paid in full`. Välilehdellä `Summary` `Accounts receivable` on taas nolla ja pankissa on 5,700.00. Voitto on yhä 700.00, koska maksu vain muutti yhden omaisuuserän (saamisen asiakkaalta) toiseksi (rahaksi).

## 7. Lue tulos

Välilehden `Summary` pitäisi näyttää tältä:

| Tase | | Tuloslaskelma | |
|---|--:|---|--:|
| Käteinen ja käteisen vastineet | 5,700.00 | Myyntilaskut | 1,500.00 |
| Pääomatilit | 5,000.00 | Vuokra | 800.00 |
| Kertyneet voittovarat | 700.00 | Tilikauden voitto (tappio) | 700.00 |

`Retained earnings` on Managerin nimi voitolle, jonka yritys on pitänyt itsellään. Se on aina yhtä suuri kuin koko tähän mennessä kertynyt voitto, joten tase täsmää: varoja on 5,700, joista 5,000 on omistajalta ja 700 on ansaittu.

Napsauta mitä tahansa lukua. Jokainen niistä avaa sen takana olevat tapahtumat.

## Mitä olet oppinut

- Saatu raha on **kuitti**. Maksettu raha on **maksu**. Kumpikin tarvitsee pankki- tai käteistilin ja tilin, joka kertoo, mihin raha liittyi.
- **Myyntilasku** kirjaa tulon laskutuspäivälle ja saamisen asiakkaalta. Tilille `Accounts receivable` kohdistettu **kuitti** kuittaa saamisen maksetuksi.
- Jotkin tilit luo Manager. Tulo- ja kulutilit luot sinä.
- `Summary` näyttää aina ajantasaisen tilanteen. Mitään ei tarvitse viedä erikseen kirjanpitoon eikä päättää.

## Mihin seuraavaksi

- [Ota Manager oikeaan käyttöön](/start/setup-checklist/)
- [Pankki- ja käteistilit](/banking/bank-accounts/)
- [Myyntilaskut](/sales/sales-invoices/)
- [Kirjanpito kymmenessä minuutissa](/concepts/the-big-picture/), jos edellä käytetyt sanat olivat sinulle uusia
