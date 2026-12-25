---
title: "Siirrot omien tilien välillä"
description: "Siirrä rahaa omien pankki- ja käteistiliesi välillä niin, ettei siirto näytä tulolta tai kululta."
sourceHash: "5e8de1d3eefe"
---
Rahan siirtäminen omalta tililtäsi toiselle ei tee yrityksestä rikkaampaa eikä köyhempää. Se ei saa näkyä tulona toisella tilillä ja kuluna toisella. Managerissa on tätä varten oma asiakirjansa: tilisiirto.

Tyypillisiä siirtoja:

- Kassan käteisen tilittäminen pankkiin
- Käsikassan täydentäminen
- Rahan siirtäminen säästötilille
- Luottokortin maksaminen
- Varojen siirtäminen valuuttatilin ja päätilisi välillä

## Kirjaa siirto

Ota `Inter Account Transfers` käyttöön kohdasta `Customize`. Avaa se ja napsauta `New Inter Account Transfer`.

| Kenttä | Mitä kirjoitetaan |
|---|---|
| `Date` | Päivä, jona raha siirtyi |
| `Reference` | Valinnainen |
| `Description` | Valinnainen |
| `Paid from` | Tili, jolta raha lähti |
| `Amount` | Kuinka paljon |
| `Received in` | Tili, jolle raha meni |

Jos jommallakummalla tilillä voi olla odottavia tapahtumia, kummallakin puolella on oma kenttänsä `Cleared`, koska raha voi lähteä yhdestä pankista maanantaina ja saapua toiseen keskiviikkona.

Napsauta `Create`. Toisen tilin saldo pienenee ja toisen kasvaa saman verran.

Siirto ei näy välilehdellä `Receipts` eikä välilehdellä `Payments`. Näet sen välilehdellä `Inter Account Transfers` ja kummankin tilin tapahtumissa.

Siirron kirjaaminen ei siirrä rahaa. Sinun on yhä tehtävä siirto pankissa tai kannettava käteinen perille.

## Siirrot valuuttojen välillä

Jos tilit ovat eri valuutoissa, kentän `Received in` viereen ilmestyy toinen `Amount`. Anna summa, joka lähti ensimmäiseltä tililtä, ja summa, joka saapui toiselle. Pankin käyttämä valuuttakurssi seuraa näistä kahdesta summasta.

Jos molemmat tilit ovat ulkomaan valuutoissa, jotka poikkeavat toisistaan, näkyviin tulee myös kenttä `Exchange rate`, jotta Manager voi arvostaa siirron perusvaluutassasi. Katso [Valuuttamääräiset tapahtumat](/currencies/transactions/).

## Siirrot ja tuodut tiliotteet

Kun tuot tiliotteet molemmille tileille, siirto näkyy kahdesti: maksuna toisen tilin tiliotteella ja kuittina toisen. Jos luokittelisit toisen kuluksi ja toisen tuloksi, molemmat olisivat väärin.

Luokittele molemmat tilille `Inter Account Transfers` ja valitse kummallakin toinen pankkitili:

| Tuotu rivi | Tili | Valitse sitten |
|---|---|---|
| 2,000:n maksu päätililtä | `Inter Account Transfers` | Säästötili |
| 2,000:n kuitti säästötilille | `Inter Account Transfers` | Päätili |

Nämä kaksi kumoavat toisensa. `Inter Account Transfers` on selvitystili: raha kulkee sen läpi, ja sen saldon pitäisi päätyä nollaan.

Jos tuot tiliotteet vain toiselle näistä kahdesta tilistä, kirjaa siirto sen sijaan käsin tilisiirtona ja ohita tuotu rivi, muuten toinen tili ei koskaan saa omaa puoltaan.

::: warning Saldo tilillä Tilisiirrot
Jos tilillä `Inter Account Transfers` näkyy saldo välilehdellä `Summary`, siirron toinen puoli puuttuu: maksu luokiteltiin sinne mutta sitä vastaavaa kuittia ei, tai summat poikkeavat toisistaan. Napsauta saldoa, niin näet tapahtumat ja löydät sen, jolta vastapari puuttuu.
:::

[Pankkisääntö](/banking/bank-rules/) voi tehdä tämän puolestasi. Esimerkiksi: kuvaus sisältää `TRANSFER TO SAVINGS`, tili `Inter Account Transfers`.
