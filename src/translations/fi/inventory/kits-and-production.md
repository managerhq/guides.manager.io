---
title: "Tuotepaketit ja tuotantotilaukset"
description: "Myy useita nimikkeitä yhtenä pakettina ja muuta materiaalit valmiiksi tuotteiksi."
sourceHash: "874ed90b192b"
---
Muista nimikkeistä koostuvia nimikkeitä varten on kaksi toimintoa. Ne eroavat yhdessä asiassa: **tuotepaketti** (Managerin näytöllä myös ”tuotekokoonpano” tai ”inventaariosetti”) ei itse ole koskaan varastossa, kun taas **tuotantotilaus** tekee uuden nimikkeen, joka on.

| | Tuotepaketti | Tuotantotilaus |
|---|---|---|
| Mikä se on | Paketti, joka myydään yhtenä rivinä | Kirjaus jonkin valmistamisesta |
| Onko sillä oma varastomäärä | Ei | Kyllä: valmiilla nimikkeellä |
| Milloin osat lähtevät varastosta | Myyntihetkellä | Valmistushetkellä |
| Sopii | Lahjapakkauksiin, aloituspakkauksiin ja paketteihin, jotka kootaan myytäessä | Valmistukseen, kokoonpanoon varastoon ja uudelleenpakkaamiseen |

## Tuotepaketit

### Luo tuotepaketti

Siirry kohtaan `Settings` → `Inventory Kits` ja napsauta `New Inventory Kit`.

| Kenttä | Mitä syötetään |
|---|---|
| `Item code`, `Item name` | Miten paketti näkyy asiakirjoissa |
| `Unit Name` | Valinnainen |
| `Bill of materials` | Yhteen pakettiin kuuluvat varastonimikkeet ja kunkin määrä |
| `Autofill` -kentät | Oletuskuvaus, myyntihinta ja verokoodi |
| `Custom income account` | Jos pakettien myynnit pitää ohjata muualle kuin tilille `Inventory - sales` |

### Myy tuotepaketti

Valitse paketti myyntilaskun, tilauksen tai tarjouksen kentässä `Item`. Asiakas näkee yhden rivin ja yhden hinnan.

Taustalla kunkin osan määrä pienenee sen pakettikohtaisen määrän ja myytyjen pakettien lukumäärän tulolla, ja kunkin osan kustannus siirtyy myynnin kustannuksiin.

::: example
”Kahvin aloituspakkaus” sisältää 1 kahvimyllyn ja 2 pussia papuja, ja sen myyntihinta on 90. Myyt 3 pakettia.

- Tulo: 270.
- Varasto: kahvimyllyjä 3 vähemmän, papupusseja 6 vähemmän.
- Myynnin kustannukset: 3 × kahvimyllyn yksikkökustannus + 6 × papujen yksikkökustannus.
:::

Kokoonpanovaihetta ei ole, eikä itse paketista ole mitään inventoitavaa.

## Tuotantotilaukset

Tuotantotilaus kertoo: ”tänä päivänä käytimme nämä materiaalit ja valmistimme näin monta kappaletta tuota nimikettä”.

### Käyttöönotto

1. Luo varastonimikkeet materiaaleille ja valmiille tuotteelle.
2. Ota `Production Orders` käyttöön kohdasta `Customize`.

### Kirjaa tuotanto

Napsauta `New Production Order`.

| Kenttä | Mitä syötetään |
|---|---|
| `Date` | Milloin tuotanto valmistui |
| `Reference` | Valinnainen |
| `Inventory Location` | Missä se tapahtui. Materiaalit otetaan tästä sijainnista, ja valmiit tuotteet viedään sinne |
| `Description` | Valinnainen |
| `Finished item`, `Qty` | Mitä valmistit ja kuinka monta |
| `Bill of materials` | Kukin materiaali ja koko erään käytetty **kokonaismäärä**, ei kappalekohtainen määrä |
| `Add non-inventory cost into production` | Valitse tämä, kun haluat lisätä kustannuksia, jotka eivät ole materiaaleja. Jokaisella rivillä on `Account` ja `Amount` |

### Mitä se tekee

- Kunkin materiaalin määrä pienenee.
- Valmiin nimikkeen määrä kasvaa.
- Materiaalien kustannuksesta, laskettuna niiden kyseisen päivän yksikkökustannuksilla, ja lisäämistäsi kustannuksista tulee valmiiden tuotteiden kustannus.

::: example
Valmistat 100 purkkia hilloa 40 kg:sta hedelmiä (yksikkökustannus 2.00), 30 kg:sta sokeria (yksikkökustannus 1.00) ja 100 purkista (yksikkökustannus 0.50). Lisäät työtä 60:n edestä.

| | Määrä | Yksikkökustannus | Kustannus |
|---|--:|--:|--:|
| Hedelmät | 40 | 2.00 | 80.00 |
| Sokeri | 30 | 1.00 | 30.00 |
| Purkit | 100 | 0.50 | 50.00 |
| Työ (lisätty kustannus) | | | 60.00 |
| **100 purkkia hilloa** | | | **220.00** |

Yksi hillopurkki maksaa 2.20.
:::

### Työn ja yleiskustannusten lisääminen

`Add non-inventory cost into production` siirtää summan toiselta tililtä valmiiden tuotteiden kustannukseen. Esimerkissä 60 kirjataan valitsemasi tilin kreditiin, tavallisesti palkkakulutilisi, ja siitä tulee osa tilin `Inventory on hand` saldoa. Tämä palkkakustannus päätyy tuloslaskelmaan myynnin kustannuksena silloin, kun hillo myydään, eikä palkkoina silloin, kun se maksettiin.

### Aja Varastokustannusten korjaus sen jälkeen

Valmiin nimikkeen kustannus riippuu sen materiaalien yksikkökustannuksista, ja valmiin nimikkeen oman yksikkökustannuksen asettaa `Inventory Cost Correction`. Aja se, kun olet syöttänyt tuotantotilauksia. Se käsittelee myös ketjut, joissa yhden tuotantotilauksen tuotos on toisen materiaali. Katso [Varaston kustannuslaskenta](/inventory/costing/).

### Varastossa olevan nimikkeen korjaukset ja parannukset

Tuotantotilauksella voi myös lisätä kustannusta nimikkeelle, joka sinulla jo on, valmistamatta sitä lisää. Syötä nimike kenttään `Finished item` ja kenttään `Qty` arvo 0. Luettele käytetyt osat kohdassa `Bill of materials` ja lisää työ valinnalla `Add non-inventory cost into production`.

Osat lähtevät varastosta. Niiden kustannus ja työ lisätään valmiin nimikkeen arvoon. Sen määrä pysyy samana, joten sen keskihinta nousee.

::: example
Autokauppias pitää jokaista myytävää autoa varastonimikkeenä, ja myös varaosat ovat varastonimikkeitä. Ennen käytetyn auton myyntiä korjaamo asentaa siihen kaksi uutta rengasta varastosta ja käyttää työhön 80. Tuotantotilauksessa auto on valmis nimike määrällä 0, tuoteluettelossa on kaksi rengasta ja lisättyä kustannusta on 80. Renkaat lähtevät varastosta, ja auton kustannus nousee renkaiden kustannuksen ja 80:n verran. Kun auto myydään, koko tästä kustannuksesta tulee myynnin kustannus.
:::

### Hyvä tietää

- Tuotanto kirjataan yhdessä vaiheessa. Erillistä ”keskeneräisen tuotannon” vaihetta ei ole: syötä tuotantotilaus, kun tuotteet ovat valmiit.
- Jos todellisuudessa käytetyt materiaalit poikkeavat reseptistä, syötä se, mitä todella käytettiin.
- Kun haluat pakata uudelleen, esimerkiksi jakaa 25 kg:n säkin 1 kg:n pusseihin, käytä tuotantotilausta: materiaali on 1 säkki ja valmis nimike 25 pussia.

## Kumpaa minun pitäisi käyttää?

- Pidät valmiita tuotteita hyllyssä ja haluat tietää, kuinka monta niitä on: tuotantotilaus.
- Kokoat paketin vasta, kun se tilataan: tuotepaketti.
