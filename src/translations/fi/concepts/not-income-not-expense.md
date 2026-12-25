---
title: "Asiat, jotka eivät ole tuloja eivätkä kuluja"
navTitle: "Ei tuloa, ei kulua"
description: "Lainat, omistajan rahat, laitteet, varasto, perimäsi vero ja tilien väliset siirrot. Minne kukin kuuluu ja miten se kirjataan Managerissa."
sourceHash: "e14ef41f7fbe"
---
Useimmat pienyrityksen kirjanpidon virheet syntyvät siitä, että tuloslaskelmaan viedään jotakin, mikä kuuluu taseeseen. Saatu raha näyttää tulolta. Maksettu raha näyttää kululta. Usein se ei ole kumpaakaan.

## Saatu raha, joka ei ole tuloa

| Mitä saatiin | Mitä se todella on | Mille tilille kuitti kirjataan |
|---|---|---|
| Laina pankilta tai yksityishenkilöltä | Velka: sinun on maksettava se takaisin | Itse luomasi velkatili, esimerkiksi ”Pankkilaina”, tai erityistili. Katso [Erityistilit](/assets/special-accounts/). |
| Omistajan omat rahat | Omaa pääomaa | Omistajan pääomatili. Katso [Pääomatilit](/assets/capital-accounts/). |
| Asiakas maksaa laskun | Tulo on jo laskettu mukaan, kun laskutit | `Accounts receivable`, asiakas ja lasku valittuina |
| Myyntiin sisältyvä myyntivero, arvonlisävero (ALV) tai GST | Rahaa, jota pidät hallussasi valtion lukuun | Hoituu rivin verokoodilla. Katso [Verokoodit](/tax/tax-codes/). |
| Palautus toimittajalta | Aiemman kulun tai toimittajan sinulle olevan velan pienennys | Sama kulutili tai `Accounts payable` ja toimittaja |
| Siirto toiselta omalta tililtäsi | Ei mitään: yritys ei ole yhtään rikkaampi | Tilisiirto. Katso [Siirrot omien tilien välillä](/banking/transfers/). |
| Asiakkaan maksama ennakkomaksu ennen kuin työ on tehty | Velka siihen asti, kun toimitat | `Accounts receivable`, asiakas valittuna. Se näkyy asiakkaan tilillä kredit-saldona, kunnes laskutat. |

## Maksettu raha, joka ei ole kulua

| Mitä maksoit | Mitä se todella on | Mille tilille maksu kirjataan |
|---|---|---|
| Laitteet, ajoneuvo, tietokone | Omaisuutta, joka kestää vuosia | `Fixed assets, at cost`, hyödyke valittuna. Siitä tulee kulua vähitellen. Katso [Käyttöomaisuus ja poistot](/assets/fixed-assets/). |
| Tavarat, jotka myyt edelleen | Omaisuutta, kunnes ne myydään | Rivin varastonimike. Katso [Varaston perusteet](/inventory/basics/). |
| Aiemmin syöttämäsi toimittajan lasku | Kulu on jo laskettu mukaan | `Accounts payable`, toimittaja ja lasku valittuina |
| Lainan lyhennys | Vähemmän velkaa. Vain koron osuus on kulua | Lainatili pääoman osalta, korkokulutili koron osalta |
| Rahat, jotka omistaja nostaa itselleen | Vähemmän omaa pääomaa | Omistajan pääomatili |
| Valtiolle maksamasi vero | Velan maksu | `Tax payable` |
| Työntekijälle maksettu nettopalkka | Palkkalaskelman synnyttämän velan maksu | `Employee clearing account`, työntekijä valittuna. Katso [Palkkalaskelmat](/payroll/payslips/). |

## Yksinkertainen testi

Kysy mistä tahansa summasta kaksi kysymystä:

1. **Täytyykö yrityksen antaa se takaisin, tai annettiinko se takaisin?** Silloin kyse on velan muutoksesta, ei tulosta eikä kulusta.
2. **Onko ostettu asia arvokas vielä ensi vuonnakin?** Silloin se on omaisuutta, ei kulua.

Jos vastaus kumpaankin on ei, kyse on tulosta tai kulusta.

## Miksi sillä on väliä

Oletetaan, että lainaat 20,000 ja kirjaat sen tuloksi. Voittosi on 20,000 liian suuri. Saatat maksaa veroa rahasta, joka sinun on palautettava, eikä taseessa näy lainaa. Kun maksat lainan takaisin ja kirjaat sen kuluksi, jokin myöhempi vuosi on väärin vastakkaiseen suuntaan.

::: tip Vanhan virheen korjaaminen
Koska Manager laskee tilit asiakirjoistasi, voit avata alkuperäisen kuitin tai maksun ja vaihtaa tilin, ja jokainen raportti korjautuu itsestään. Jos kausi on jo lukittu tai ilmoitettu verottajalle, puhu ensin kirjanpitäjäsi kanssa.
:::
