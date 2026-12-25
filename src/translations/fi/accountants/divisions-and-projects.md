---
title: "Osastot ja projektit"
description: "Kaksi tapaa nähdä yrityksen jonkin osan voitto. Osastot pysyville osille, kuten toimipisteille, ja projektit töille, joilla on alku ja loppu."
sourceHash: "bb71ad9292a0"
---
Yksikin kirjanpito pystyy vastaamaan kysymyksiin ”miten Sydneyn toimipisteellä menee?” tai ”jäikö Smithin remontista voittoa?”. Managerissa on tähän kaksi työkalua.

| | Osastot | Projektit |
|---|---|---|
| Mihin | Yrityksen pysyvät osat: toimipisteet, osastot, rahastot, tuotelinjat | Työt, joilla on alku ja loppu: rakennusurakka, tapahtuma, asiakastoimeksianto |
| Seuraa | Tuloja, kuluja sekä myös varoja ja velkoja | Vain tuloja ja kuluja |
| Määritetään | `Settings` → `Divisions` | Välilehti `Projects` |
| Antaa sinulle | Tuloslaskelman ja taseen osastoittain, rinnakkain | Voittoluvun projektia kohden |

Voit käyttää molempia yhtä aikaa.

## Osastot

### Luo ne

`Settings` → `Divisions` → `New Division`. Anna `Name` ja halutessasi `Code`.

Kun osasto lakkautetaan, muokkaa sitä ja rastita `Inactive`. Sitä ei enää tarjota uusiin tapahtumiin, ja se säilyy aiempien kausien raporteissa.

### Merkitse tapahtumat

Kun osasto on olemassa, kenttä `Division` ilmestyy kahdenlaisiin paikkoihin.

**Tapahtumien riveille**, kun rivin tili on tulo- tai kulutili, itse luomasi tasetili tai `Retained earnings`. Valitset osaston kyseiselle riville.

**Tietueisiin**, kun jokin kuuluu kokonaisuudessaan yhdelle osastolle. Asetat osaston tietueelle kerran, ja kaikki sen tapahtumat seuraavat perässä:

- pankki- ja käteistilit
- asiakkaat ja toimittajat
- työntekijät
- käyttöomaisuus ja aineettomat hyödykkeet
- varastonimikkeet
- pääomatilit ja erityistilit
- kulukorvauksen maksajat

Tietue, jolla ei ole osastoa, kuuluu koko yritykselle. Sen saldo näkyy koko yrityksen laskelmissa eikä minkään osaston sarakkeessa.

Jos haluat jakaa yhden kulun osastojen kesken, syötä se usealle riville, yksi osastoa kohden, kullekin osaston osuus summasta.

::: tip Osastojen lisääminen olemassa olevaan yritykseen
Sinun ei tarvitse aloittaa alusta. Luo osastot, muokkaa sitten jokaista pankkitiliä, asiakasta, toimittajaa, omaisuuserää ja muuta tietuetta ja valitse sille osasto. Niiden aiemmat tapahtumat seuraavat perässä.
:::

### Kun osastot asioivat keskenään

Jos yhden osaston pankkitililtä maksetaan toisen osaston kulu, ensimmäinen osasto on lainannut toiselle rahaa. Manager pitää jokaisen osaston tasapainossa kirjaamalla erotuksen tilille nimeltä `Interdivisional loan`. Se näkyy osaston taseessa ja on koko yrityksen tasolla yhteensä nolla.

### Raportoi osastoittain

Raporteissa `Profit and Loss Statement`, `Balance Sheet` ja `Trial Balance` jokaiselle sarakkeelle voi asettaa osaston. Lisää sarake osastoa kohden vertaillaksesi niitä rinnakkain, ja jätä `Division` tyhjäksi vielä yhdessä sarakkeessa näyttääksesi koko yrityksen. Katso [Tilinpäätöslaskelmat](/reports/financial-statements/).

Osaston sarakkeessa on vain se, mikä on merkitty kyseiselle osastolle. Merkitsemättömät tulot ja kulut näkyvät ainoastaan koko yrityksen sarakkeessa, joten osastosarakkeiden summa ei välttämättä vastaa sitä.

`Reports` → `Division Exception Report` löytää sen, minkä unohdit merkitä. Se luettelee valitulta kaudelta tulo- ja kulutilit, joilla on summia ilman osastoa. Napsauta summaa nähdäksesi tapahtumat, ja avaa kukin painikkeella `Edit` lisätäksesi osaston. Raportti pystyy kertomaan vain sen, että osasto puuttuu, ei sitä, onko valittu osasto oikea.

## Projektit

### Luo ne

Ota `Projects`-välilehti käyttöön painikkeella `Customize`. Napsauta `New Project` ja anna `Name`.

### Merkitse tapahtumat

Kenttä `Project` ilmestyy kuittien, maksujen, myynti- ja ostolaskujen, hyvityslaskujen ja veloitusilmoitusten, kirjanpitovientien, kululaskelmien, palkkalaskelmien, varaston alaskirjausten ja ostotilausten riveille. Sitä tarjotaan, kun rivi on tuloa tai kulua. Rivejä, jotka vain siirtävät rahaa tasetilien välillä, kuten laskun maksua, ei merkitä. Tulo tai kulu merkittiin jo laskulla, ja jos maksukin merkittäisiin, se laskettaisiin kahteen kertaan.

Älä lisää tilikarttaasi tilejä projektia varten. Projektit päättyvät, mutta tilit jäävät laskelmiisi pysyvästi.

### Lue Projektit-välilehteä

| Sarake | Merkitys |
|---|---|
| `Income` | Projektille merkityt tulot |
| `Expenses` | Projektille merkityt kulut |
| `Profit` | Tulot vähennettynä kuluilla. Napsauta sitä, niin saat projektin tuloslaskelman |
| `Purchase Orders` | Projektin ostotilaukset, joita ei ole vielä laskutettu: kulut, joihin olet sitoutunut |
| `Revised profit` | Voitto vähennettynä näillä sitoumuksilla |

Kun projekti on valmis, rastita sille `Inactive`. Se katoaa luetteloista, ja sen historia säilyy.

## Kumpaa käyttäisin?

- Jos haluaisit sille joskus **taseen** tai jos se on olemassa yhtä kauan kuin yritys: osasto.
- Jos se päättyy ja haluat vain tietää, tuottiko se voittoa: projekti.
- Jos haluat vain luokitella asioita, esimerkiksi sen, kuka myyjä teki kaupan, käytä sen sijaan [mukautettua kenttää](/customize/custom-fields/).
