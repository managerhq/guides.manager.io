---
title: "Sisäänrakennetut tilit"
description: "Hakuopas: jokainen tili, jonka Manager luo itse, missä se sijaitsee, mikä saa sen ilmestymään ja mihin sitä käytetään."
sourceHash: "1efad2ad0ded"
---
Manager lisää tilejä [tilikarttaasi](/accountants/chart-of-accounts/) sitä mukaa kuin otat toimintoja käyttöön. Voit nimetä ne uudelleen, antaa niille koodin ja siirtää ne toiseen ryhmään. Et voi poistaa niitä niin kauan kuin niitä tarvitseva toiminto on käytössä. Ne katoavat, kun toiminto ei enää ole käytössä.

## Tase: varat

| Tili | Ilmestyy, kun | Sisältää |
|---|---|---|
| `Cash & cash equivalents` | Lisäät pankki- tai käteistilin | Kaikkien pankki- ja käteistilien yhteissumman |
| `Accounts receivable` | Lisäät asiakkaan | Sen, mitä asiakkaat ovat sinulle velkaa |
| `Inventory on hand` | Lisäät varastonimikkeen | Omistamasi varaston hankintamenon |
| `Negative inventory clearing` | Lisäät varastonimikkeen | Hankintamenon, joka kohdistuu nimikkeisiin, joiden omistettu määrä on nolla tai negatiivinen. Yleensä tyhjä |
| `Fixed assets, at cost` | Lisäät käyttöomaisuushyödykkeen | Sen, mitä olet maksanut käyttöomaisuudesta |
| `Fixed assets, accumulated depreciation` | Lisäät käyttöomaisuushyödykkeen | Tähän mennessä kirjatut poistot (negatiivinen summa) |
| `Intangible assets, at cost` | Lisäät aineettoman hyödykkeen | Sen, mitä olet maksanut aineettomista hyödykkeistä |
| `Intangible assets, accumulated amortization` | Lisäät aineettoman hyödykkeen | Tähän mennessä kirjatut poistot |
| `Investments` | Lisäät sijoituksen | Sijoitukset markkina-arvoon |
| `Special Accounts` | Lisäät erityistilin | Oletuskontrollitilillä olevien erityistilien yhteissumman |
| `Billable time` | Kirjaat laskutettavaa työaikaa | Tehdyn työn, jota ei ole vielä laskutettu |
| `Billable expenses` | Otat laskutettavat kulut käyttöön | Kulut, jotka veloitetaan edelleen asiakkailta |
| `Withholding tax receivable` | Otat sen käyttöön kohdassa `Settings` → `Withholding tax` | Asiakkaiden pidättämän veron, josta odotetaan vielä todistuksia |
| `Withholding tax` | Kirjaat ennakonpidätysveron kuitin | Todistuksella vahvistetun ennakonpidätyksen, jonka voit hyvittää veroistasi |

## Tase: velat

| Tili | Ilmestyy, kun | Sisältää |
|---|---|---|
| `Accounts payable` | Lisäät toimittajan | Sen, mitä olet velkaa toimittajille |
| `Tax payable` | Lisäät verokoodin, jolla on verokanta, oletustilille | Perityn veron vähennettynä maksetulla verolla: sen, mitä olet velkaa veroviranomaiselle |
| `Employee clearing account` | Lisäät työntekijän | Sen, mitä olet velkaa työntekijöille tai he sinulle |
| `Expense claims` | Lisäät kulukorvauksen maksajan | Sen, mitä olet velkaa henkilöille, jotka ovat maksaneet yrityksen kuluja |
| `Withholding tax payable` | Otat sen käyttöön kohdassa `Settings` → `Withholding tax` | Veron, jonka olet pidättänyt toimittajilta ja jonka olet velkaa veroviranomaiselle |
| `Interdivisional loan` | Lisäät osaston | Sen, mitä osastot ovat toisilleen velkaa. Koko yrityksen tasolla summa on nolla |

## Tase: oma pääoma

| Tili | Ilmestyy, kun | Sisältää |
|---|---|---|
| `Retained earnings` | Aina | Kaikki tähänastiset voitot ja tappiot sekä alkusaldojen vastakirjaukset ja suoraan tilille tehdyt kirjaukset |
| `Capital Accounts` | Lisäät pääomatilin | Omistajien osuudet |
| `Inter Account Transfers` | Lisäät pankki- tai käteistilin | Selvitystili siirroille, jotka on kirjattu erillisinä maksuina ja kuitteina. Saldon pitäisi olla nolla |
| `Suspense` | Aina, mutta näkyy vain, kun sillä on saldoa | Summat, joita Manager ei pystynyt kohdistamaan. Saldon pitäisi olla nolla |

## Tuloslaskelma: tulot

| Tili | Ilmestyy, kun | Sisältää |
|---|---|---|
| `Inventory - sales` | Lisäät varastonimikkeen | Varastonimikkeiden myynnin |
| `Billable time - invoiced` | Kirjaat laskutettavaa työaikaa | Laskutetun työajan |
| `Billable time - movement` | Kirjaat laskutettavaa työaikaa | Kirjatun työajan vähennettynä laskutetulla tai alaskirjatulla työajalla |
| `Billable expenses - invoiced` | Otat laskutettavat kulut käyttöön | Edelleen veloitetut kulut |
| `Late payment fees` | Kirjaat myöhästymismaksun | Asiakkailta veloitetut maksut |
| `Investment gains (losses)` | Lisäät sijoituksen | Sijoitusten markkina-arvon muutoksen |

## Tuloslaskelma: kulut

| Tili | Ilmestyy, kun | Sisältää |
|---|---|---|
| `Inventory - cost` | Lisäät varastonimikkeen | Myytyjen varastonimikkeiden hankintamenon |
| Varasto Alaskirjaukset | Kirjaat varaston alaskirjauksen | Alaskirjatun varaston hankintamenon |
| `Billable expenses - cost` | Otat laskutettavat kulut käyttöön | Edelleen veloitettujen kulujen kustannuksen |
| `Fixed assets - depreciation` | Lisäät käyttöomaisuushyödykkeen | Kauden poistot |
| `Fixed assets - loss on disposal` | Luovut käyttöomaisuushyödykkeestä | Luovutettujen hyödykkeiden kirjanpitoarvon vähennettynä luovutushinnalla |
| `Intangible assets - amortization` | Lisäät aineettoman hyödykkeen | Kauden poistot |
| `Intangible assets - loss on disposal` | Luovut aineettomasta hyödykkeestä | Luovutettujen aineettomien hyödykkeiden kirjanpitoarvon vähennettynä luovutushinnalla |
| `Foreign exchange gains (losses)` | Lisäät ulkomaan valuutan | Kurssivoitot ja -tappiot, sekä toteutuneet että toteutumattomat |
| `Rounding expense` | Käytät laskulla valintaa `Rounding` | Pyöristyserot |

## Kontrollitilit ja niiden omat versiot

Monet yllä olevista tasetileistä ovat kontrollitilejä: yksi rivi, joka kokoaa yhteen osakirjanpidon. Voit luoda kutakin lajia lisää kohdassa `Settings` → `Control Accounts` ja liittää tietueita niihin. Kun mikään ei enää käytä oletustiliä, se katoaa. Katso [Kontrollitilit](/accountants/control-accounts/).

## Itse luomasi tilit

Kaikki muu: palvelujen myyntitilit, kaikki tavalliset kulut, lainat, osakepääoma, siirtovelat ja ennakkomaksut. Katso [Tilikartta](/accountants/chart-of-accounts/).
