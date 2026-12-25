---
title: "Pankkitilin täsmäytys"
description: "Osoita, että kirjanpitosi vastaa tiliotetta, ja löydä ero silloin, kun ne eivät täsmää."
sourceHash: "27eb22e19144"
---
Täsmäytys tarkoittaa sen tarkistamista, että saldo Managerissa on sama kuin saldo tiliotteellasi samana päivänä. Näin paljastuvat puuttuvat tapahtumat, kaksoiskappaleet, väärät summat ja väärälle tilille kirjatut tapahtumat. Tee täsmäytys jokaiselle tilille aina, kun tiliote saapuu.

## Perusajatus

Kirjanpitosi ja pankin tiedot kuvaavat samaa tiliä yhdellä erolla: **ajoitus**. Sinä kirjaat maksun sinä päivänä, jona teet sen. Pankki kirjaa sen sinä päivänä, jona se käsitellään.

Manager hoitaa tämän kunkin tapahtuman selvityspäivällä (katso [Pankki- ja käteistilit](/banking/bank-accounts/)):

- **Selvitetty saldo tiettynä päivänä** = kaikki, minkä pankki oli käsitellyt siihen päivään mennessä. Tämän luvun on oltava sama kuin tiliotteella.
- **Odottavat** tapahtumat ovat kirjanpidossasi mutta eivät vielä tiliotteella.

Harjoittele alla olevalla esimerkillä. Sen kirjanpidossa on aluksi yksi virhe. Kun olet korjannut sen, kokeile yläreunan painikkeella ”+ Lisää” väärin kirjoitettua summaa ja sen jälkeen sekkiä, jota pankki ei ole vielä käsitellyt.

<div data-widget="reconciliation"></div>

## Täsmäytä tili

Ota välilehti `Bank Reconciliations` käyttöön kohdasta `Customize`.

1. Avaa `Bank Reconciliations` ja napsauta `New Bank Reconciliation`.
2. Anna:
   - `Date`: tiliotteen päättymispäivä.
   - `Bank account`: tili.
   - `Statement balance`: tiliotteelle painettu loppusaldo.
3. Napsauta `Create`.

Manager vertaa tiliotteen saldoa kaikkien niiden tilin tapahtumien summaan, jotka oli selvitetty viimeistään kyseisenä päivänä.

| `Status` | Merkitys |
|---|---|
| `Reconciled` | Luvut täsmäävät. Olet valmis |
| `Not reconciled` | Luvut poikkeavat toisistaan. Sarake `Discrepancy` näyttää, kuinka paljon |

Yksittäisiä rivejä ei merkitä tarkistetuiksi. Jos summat täsmäävät tiliotteen päivänä, tili on täsmäytetty.

Napsauta täsmäytyksen kohdalla `View`, niin näet laskelman, jonka voit tulostaa arkistoosi:

| Rivi | Merkitys |
|---|---|
| `Closing balance as per bank statement` | Antamasi luku |
| `Pending deposit`, `Pending withdrawal` | Yksi rivi jokaisesta tapahtumasta, joka oli kirjanpidossasi kyseiseen päivään mennessä mutta jota pankki ei ollut vielä käsitellyt |
| `Adjusted closing balance as per bank statement` | Tiliotteen saldo näiden odottavien erien jälkeen |
| `Closing balance as per balance sheet` | Tilin saldo kirjanpidossasi kyseisenä päivänä |
| `Discrepancy` | Kahden edellisen erotus. Nolla, kun tili on täsmäytetty |

## Etsi ero

Napsauta sarakkeen `Discrepancy` summaa. Manager ohjaa sinut tarkistuksen läpi:

1. Se näyttää antamasi loppusaldon ja sitä edeltävän täsmäytyksen loppusaldon, jos sellainen on. Varmista, että kirjoitit ne oikein.
2. Se luettelee tapahtumat, jotka odottavat yhä. Tarkista, oliko jokin niistä todellisuudessa ehtinyt pankkiin tiliotteen päivään mennessä. Jos oli, napsauta `Edit` ja anna selvityspäivä.
3. Se luettelee edellisen täsmäytyksen jälkeen selvitetyt tapahtumat sekä painikkeet `New Receipt` ja `New Payment` puuttuvia rivejä varten. Näiden tapahtumien nettomuutoksen on oltava sama kuin kahden loppusaldon erotus.

Vertaa luetteloa tiliotteeseen.

| Mitä löydät | Korjaus |
|---|---|
| Tiliotteella on rivi, jota ei ole Managerissa | Kirjaa puuttuva kuitti tai maksu. Pankin palvelumaksut ja korot ovat tavallisimmat syylliset |
| Managerissa on tapahtuma, jota ei ole tiliotteella | Jos se ei ole vielä ehtinyt pankkiin, muokkaa sitä ja aseta kenttään `Cleared` arvo `On a later date` ilman päivämäärää, jolloin se jää odottamaan. Jos sitä ei pitäisi olla olemassa, poista se |
| Sama tapahtuma kahdesti | Poista toinen |
| Eri summa | Korjaa summa Managerissa |
| Oikea summa, väärä tili | Muokkaa tapahtumaa ja valitse oikea pankkitili |
| Selvityspäivä on tiliotteen päivän jälkeen tai sitä ennen, vaikka tiliote kertoo muuta | Korjaa selvityspäivä |

Hyödyllisiä niksejä:

- **Ero on yhtä suuri kuin yhden tapahtuman summa:** kyseinen tapahtuma puuttuu tai on kirjattu kahdesti.
- **Ero on kaksi kertaa jonkin tapahtuman summa:** kuitti on kirjattu maksuna tai päinvastoin.
- **Ero on jaollinen 9:llä:** kaksi numeroa on vaihtanut paikkaa, esimerkiksi 540 on kirjoitettu muotoon 450.
- **Luettelo on pitkä:** Manager tarjoaa mahdollisuuden antaa loppusaldo jakson puolivälissä olevalle päivälle. Katso kyseisen päivän saldo tiliotteeltasi ja anna se. Täsmäävä puolikas on nyt täsmäytetty, ja sinun tarvitsee tarkistaa vain toinen puolikas. Toista sama, niin tutkittavana on pian muutama päivä kokonaisen kuukauden sijaan.
- **Ero on ollut olemassa jo aiemmasta tiliotteesta lähtien:** täsmäytä ensin aiempi päivä. Etene eteenpäin viimeisestä päivästä, joka täsmäsi.

Kun olet korjannut syyn, tilaksi vaihtuu itsestään `Reconciled`. Täsmäytystä ei tarvitse muokata.

## Matkalla olevat sekit ja talletukset

Sekki, joka on kirjoitettu 28. kesäkuuta ja jonka pankki käsittelee 3. heinäkuuta, on oikein molemmissa paikoissa:

- Kirjanpidossasi raha lähti 28. kesäkuuta. Kesäkuun tuloslaskelma ja 30. kesäkuuta päivätty tase sisältävät sen.
- Tiliotteella 30. kesäkuuta sitä ei näy. Sen selvityspäivä on 3. heinäkuuta, joten 30. kesäkuuta tehty täsmäytys jättää sen pois.

Siksi tilillä on oltava rastitettuna `Can have pending transactions`: se antaa jokaiselle tapahtumalle selvityspäivän, joka on erillään tapahtuman omasta päivämäärästä.

## Kuinka usein

Vähintään kuukausittain jokaiselle pankkitilille ja luottokortille. Jos tuot tiliotteet viikoittain, kohdan `Cleared balance` vertaaminen pankin saldoon vie joka kerta vain sekunteja.

## Täsmäytyksen jälkeen

Välilehdellä `Bank and Cash Accounts` päivämäärä näkyy sarakkeessa `Last Bank Reconciliation`. Kun koko jakso on täsmäytetty ja tarkistettu, harkitse [lukituspäivämäärän](/accountants/lock-date/) asettamista.
