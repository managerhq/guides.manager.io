---
title: "Pankki- ja käteistilit"
description: "Lisää pankkitilisi, kassasi ja luottokorttisi ja opi, mitä Managerin kustakin tilistä näyttämät saldot tarkoittavat."
sourceHash: "cf1b30d7cb99"
---
Pankki- tai käteistili on Managerissa mikä tahansa paikka, jossa yritys säilyttää rahaa: käyttötili, säästötili, kassa, käsikassa, maksupalvelu kuten PayPal tai luottokortti. Manager käsittelee niitä kaikkia samalla tavalla.

Ota välilehti `Bank and Cash Accounts` käyttöön kohdasta `Customize`, jos et ole vielä tehnyt sitä.

## Lisää tili

1. Avaa `Bank and Cash Accounts` ja napsauta `New Bank or Cash Account`.
2. Täytä lomake ja napsauta `Create`.

| Kenttä | Mitä kirjoitetaan |
|---|---|
| `Name` | Nimi, jolla kutsut tiliä, esimerkiksi ”ANZ-yritystili” tai ”Myymälän kassa” |
| `Code` | Valinnainen lyhyt koodi |
| `Currency` | Näkyy vain, jos käytössäsi on ulkomaan valuuttoja. Jätä tyhjäksi, jos tili on perusvaluutassa |
| `Division` | Näkyy vain, jos käytät osastoja |
| `Control account` | Näkyy vain, jos olet luonut pankkitileille omia kontrollitilejä. Sen avulla voit esittää luottokortin velkana: katso [Kontrollitilit](/accountants/control-accounts/) |
| `International Bank Account Number (IBAN)` | Rastita, jos haluat tallentaa IBAN-tilinumeron |
| `Can have pending transactions` | Rastita tileillä, joilla maksu voidaan kirjata ennen kuin pankki on käsitellyt sen. Selitetään alempana |
| `Credit limit` | Rastita, jos haluat tallentaa tilin tai kortin luottorajan |
| `Inactive` | Piilottaa lopetetun tilin luetteloista |

Uuden tilin saldo on nolla. Tilillä jo olevat rahat kirjataan kohdassa `Settings` → `Starting Balances` → `Bank and Cash Accounts`. Katso [Alkusaldot](/accountants/starting-balances/).

::: note Lisää vain yritykselle kuuluvia tilejä
Älä lisää henkilökohtaista pankkitiliä tai korttia, jota käytetään yrityksen asioihin vain silloin tällöin. Kirjaa sillä tehdyt ostot sen sijaan [kululaskelmana](/purchases/expense-claims/).
:::

Kun lisäät ensimmäisen tilin, tilikarttaan syntyy kaksi tiliä: `Cash & cash equivalents`, joka kokoaa kaikki pankki- ja käteistilisi yhdeksi summaksi taseeseen, ja `Inter Account Transfers`, josta kerrotaan oppaassa [Siirrot omien tilien välillä](/banking/transfers/).

## Rahaa sisään, rahaa ulos

Pankki- tai käteistilin rahaliikenne kirjataan kolmella välilehdellä:

| Välilehti | Mitä sillä kirjataan |
|---|---|
| `Receipts` | Saadut rahat |
| `Payments` | Maksetut rahat |
| `Inter Account Transfers` | Rahat, jotka on siirretty omalta tililtäsi toiselle |

Katso [Kuitit ja maksut](/banking/receipts-and-payments/).

## Sarakkeet

| Sarake | Merkitys |
|---|---|
| `Uncategorized Receipts`, `Uncategorized Payments` | Tuodut tapahtumat, joilta puuttuu vielä tili. Käsittele ne napsauttamalla lukua |
| `Cleared balance` | Pankin käsittelemien tapahtumien summa. Sen pitäisi täsmätä tiliotteeseen |
| `Pending deposits` | Rahat, jotka olet kirjannut saaduiksi mutta joita pankki ei ole vielä käsitellyt |
| `Pending withdrawals` | Maksut, jotka olet kirjannut mutta joita pankki ei ole vielä käsitellyt |
| `Actual balance` | `Cleared balance` + `Pending deposits` − `Pending withdrawals`. Summa, joka tilillä on, kun kaikki tapahtumat ovat menneet läpi. Tämä on kirjanpitosi mukainen saldo |
| `Last Bank Reconciliation` | Tilin viimeisimmän täsmäytyksen päivämäärä |

Näytettävät sarakkeet valitaan painikkeella `Edit columns`.

## Odottavat ja selvitetyt tapahtumat

Jotkin tapahtumat vievät aikaa. Kirjoitat sekin 28. päivänä, ja toimittaja lunastaa sen 4. päivänä. Otat vastaan korttimaksuja perjantaina, ja rahat tulevat tilillesi maanantaina.

Jos tilillä on rastitettu `Can have pending transactions`, jokaisella sen kuitilla, maksulla ja tilisiirrolla on kenttä `Cleared`:

| Valinta | Merkitys |
|---|---|
| `On the same date` | Pankki käsitteli tapahtuman tapahtumapäivänä |
| `On a later date` | Anna päivä, jona tapahtuma näkyi tiliotteella. Jätä päivämäärä tyhjäksi niin kauan kuin vielä odotat: tapahtuman tila on silloin `Pending` |

Kirjanpidossasi tapahtuma lasketaan mukaan sen omasta päivämäärästä alkaen. Tiliotteeseen täsmäytettäessä se lasketaan mukaan selvityspäivästä alkaen. Juuri tämän eron ansiosta [pankkitilin täsmäytys](/banking/reconciliation/) toimii.

Jätä `Can have pending transactions` rastittamatta kassalla. Käteinen ei ole koskaan odottavassa tilassa. Voit jättää sen rastittamatta myös pankkitilillä, jonka tapahtumat kirjaat ainoastaan tuomalla tiliotteita: tuodut tapahtumat on aina selvitetty omana päivänään.

### Kun odottava tapahtuma selviää

Napsauta välilehdellä `Bank and Cash Accounts` tilin lukua sarakkeessa `Pending deposits` tai `Pending withdrawals`. Manager luettelee tapahtumat, jotka vielä odottavat. Napsauta pankkiin ehtineen tapahtuman kohdalla `Edit` ja anna tiliotteen mukainen päivämäärä.

## Käteistilit

Luo käteistili jokaiselle paikalle, jossa säilytät käteistä rahaa: ”Myymälän kassa”, ”Käsikassa”. Kirjaa käteismyynnit kuitteina kassaan ja kassan tilitys pankkiin tilisiirtona kassasta pankkitilille.

Laske käteinen säännöllisesti ja vertaa sitä Managerin saldoon. Jos ne poikkeavat toisistaan, kirjaa maksu (kassavaje) tai kuitti (kassaylijäämä) esimerkiksi tilille ”Kassaerot”.

## Luottokortit

Yritykselle kuuluva luottokortti on pankkitili, jonka saldo on negatiivinen. Ostot ovat maksuja kortilta, joten saldo pienenee. Hyvitykset ja korttilaskun maksaminen nostavat sitä takaisin.

1. Lisää kortti pankkitilinä. Rastita `Credit limit`, jos haluat tallentaa kortin luottorajan.
2. Kirjaa jokainen ostos maksuna kortilta.
3. Kirjaa korttilaskun maksaminen tilisiirtona pankkitililtäsi kortille.

Jos kortilla oli jo velkaa, kun aloitit Managerin käytön, anna sen alkusaldo negatiivisena summana.

Kortin voi esittää taseessa kahdella tavalla. Molemmat ovat oikein.

| Missä kortti näkyy | Miten | Mihin sopii |
|---|---|---|
| Tilin `Cash & cash equivalents` sisällä sitä pienentäen | Älä tee mitään. Tämä on oletus | Näet yhdellä silmäyksellä, paljonko rahaa jää, kun kortti on maksettu |
| Velkana | Luo velkojen alle pankkitileille oma kontrollitili, esimerkiksi ”Luottokortit”, ja valitse se kortin kentässä `Control account`. Katso [Kontrollitilit](/accountants/control-accounts/) | Näet erikseen, mitä sinulla on ja mitä olet velkaa. Parempi vaihtoehto, jos et maksa korttia tyhjäksi joka kuukausi |

Välilehdellä `Bank and Cash Accounts` kortin saldo on kummassakin tapauksessa negatiivinen. Välilehdellä `Summary` sama saldo näkyy velkojen alla positiivisena velan määränä.

## Tuo tiliotteet käsin kirjaamisen sijaan

Jos pankkisi antaa ladata tiliotteita, voit tuoda ne ja luokitella rivit sen sijaan, että kirjaisit jokaisen kuitin ja maksun käsin. Katso [Tiliotteiden tuonti](/banking/import-bank-statements/).
