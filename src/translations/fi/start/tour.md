---
title: "Opi liikkumaan ohjelmassa"
description: "Näytön osat ja painikkeet, jotka toimivat samalla tavalla jokaisella välilehdellä."
sourceHash: "026399421cb0"
---
Manager näyttää samalta jokaisessa näkymässä. Kun tiedät, miten yksi välilehti toimii, osaat ne kaikki.

## Yritykset-näkymä

Tämä on ensimmäinen näkymä. Siinä luetellaan yrityksesi. Avaa yritys napsauttamalla sen nimeä.

Yläreunassa:

| Kohta | Mihin se on tarkoitettu |
|---|---|
| `Businesses` | Takaisin yritysluetteloon |
| `Users` | Henkilöt, jotka voivat kirjautua sisään (palvelin- ja pilviversio) |
| `Extensions` | Lisäosat, muun muassa maakohtaiset veromääritykset |
| `Support` | Mistä saat apua |

Yläpalkissa on myös kielen vaihto ja tumman tilan kytkin. Palvelin- ja pilviversiossa siinä näkyvät nimesi ja `Logout`.

## Yrityksen sisällä

| Näytön osa | Mitä siinä on |
|---|---|
| Ylhäällä vasemmalla | Yrityksen nimi ja `Rename` |
| Ylhäällä oikealla | `Backup`, `History`, `Emails` ja `Attachments`, kun sinulla on liitteitä |
| Vasen reuna | Välilehdet. Välilehden vieressä oleva numero kertoo, montako tietuetta siinä on |
| Välilehtien alla | `Customize`, jolla välilehdet otetaan käyttöön ja pois käytöstä |
| Oikea puoli | Välilehti, jossa työskentelet |
| Jokaisen näkymän alareuna | Käyttämäsi Managerin versio harmaalla |

Sen välilehden yläpuolella olevalla rivillä, jossa työskentelet, on kaksi pientä kuvaketta:

| Kuvake | Mitä se tekee |
|---|---|
| Kolme viivaa | Kutistaa vasemman reunan välilehdet kuvakkeiksi, jotta pienellä näytöllä jää enemmän tilaa. Näet välilehden nimen viemällä osoittimen kuvakkeen päälle. Napsauta viivoja uudelleen, niin nimet palaavat |
| Naamio | Sumentaa välilehden `Summary` ja luetteloiden luvut tilanteisiin, joissa joku näkee näyttösi: asiakas tiskillä tai vieras työpöytäsi ääressä. Palkissa lukee `Obscure mode is on. Financial figures are concealed.` Vie osoitin luvun päälle, niin näet vain sen. Lomakkeita, asiakirjanäkymiä ja raportteja ei sumenneta |

Kumpikin valinta tallentuu selaimeesi, ei yritykseen.

## Välilehti on luettelo

Napsauta jotakin välilehteä, esimerkiksi `Customers`, niin saat luettelon. Jokainen luettelo toimii samalla tavalla.

| Toiminto | Missä | Mitä se tekee |
|---|---|---|
| `New Customer`, `New Receipt`, … | Ylhäällä oikealla, sininen | Avaa tyhjän lomakkeen tietueen lisäämistä varten |
| `Search` | Ylhäällä oikealla | Piilottaa rivit, joissa ei ole kirjoittamaasi tekstiä |
| `Edit` | Jokaisen rivin alussa | Avaa lomakkeen tietueen muuttamista varten |
| `View` | Jokaisen rivin alussa | Näyttää valmiin asiakirjan, jonka voi tulostaa tai lähettää sähköpostilla |
| Sarakeotsikot | Luettelon yläreunassa | Lajittele napsauttamalla |
| Siniset luvut | Luettelon sisällä | Napsauta, niin näet, mistä ne koostuvat |
| `Edit columns` | Alhaalla oikealla | Valitse, mitkä sarakkeet luettelossa näkyvät ja missä järjestyksessä |
| `Form Defaults` | Alhaalla oikealla | Aseta arvot, joilla uudet tietueet alkavat |
| `Batch Operations` | Alhaalla oikealla | Luo, muuta tai poista monta tietuetta kerralla |
| `Copy to clipboard` | Alhaalla oikealla | Kopioi luettelo, jotta voit liittää sen taulukkolaskentaohjelmaan |

Neljä viimeistä käsitellään oppaassa [Luettelot ja massatyökalut](/customize/lists-and-bulk-tools/).

## Lomakkeella luodaan tietue tai muutetaan sitä

Lomakkeissa on kenttiä ylhäältä alas ja painikkeet alareunassa.

| Painike | Mitä se tekee |
|---|---|
| `Create` | Tallentaa uuden tietueen |
| `Create & add another` | Tallentaa sen ja avaa tyhjän lomakkeen seuraavaa varten |
| `Update` | Tallentaa olemassa olevaan tietueeseen tehdyt muutokset |
| `Delete` | Poistaa tietueen. Manager kysyy ensin `Are you sure?` |

Lomakkeista on hyvä tietää:

- **Valintaruudut tuovat esiin lisää kenttiä.** Monet valinnaiset ominaisuudet ovat valintaruutuja. Valitse ruutu, niin ominaisuuden kentät tulevat näkyviin. Jos et löydä oppaassa kuvattua kenttää, etsi samanniminen valintaruutu.
- **Kentät näkyvät vain silloin, kun niitä voi käyttää.** `Tax Code` näkyy vasta, kun olet luonut verokoodin. `Currency` näkyy vasta, kun olet lisännyt ulkomaan valuutan. `Division` näkyy vasta, kun olet luonut osaston.
- **Rivit.** Laskujen kaltaisissa asiakirjoissa on rivejä. Lisää uusi rivi napsauttamalla `Add line`.
- **Et voi poistaa mitään, mikä on käytössä.** Jos yrität poistaa asiakkaan, jolla on laskuja, Manager kieltäytyy ja luettelee laskut.

## Asiakirjanäkymä näyttää valmiin asiakirjan

Napsauta rivillä `View`, niin näet asiakirjan sellaisena kuin asiakkaasi sen näkisi. Yläreunan painikkeet:

| Painike | Mitä se tekee |
|---|---|
| `Edit` | Takaisin lomakkeeseen |
| `Clone` | Aloittaa uuden samanlajisen asiakirjan samalla sisällöllä |
| `Copy to` | Aloittaa tästä asiakirjasta toisenlajisen asiakirjan. Esimerkiksi tarjouksesta tulee myyntitilaus ja sitten myyntilasku |
| `Print` | Tulostaa sen |
| `PDF` | Lataa sen PDF-tiedostona |
| `Email` | Lähettää sen sähköpostilla PDF-tiedostona. Näkyy, kun olet määrittänyt [sähköpostin](/customize/email/) |

Manager pitää asiakirjan yhtä yksinkertaisena kuin syöttämäsi tiedot. Sarake, jota mikään rivi ei käytä, jätetään pois: lasku, jonka riveillä ei ole kenttää `Qty`, tulostuu ilman määrän ja yksikköhinnan sarakkeita.

Voit liittää mihin tahansa tietueeseen tiedostoja, esimerkiksi skannatun toimittajan laskun, sen asiakirjanäkymästä. Näkymän alareunassa oleva pieni painike `History` luettelee kaikki tietueeseen tehdyt muutokset. Katso [Historia ja päivitykset](/admin/history-and-updates/).

## Siniset luvut ovat linkkejä

Lähes jokaista Managerin loppusummaa voi napsauttaa. Napsauta välilehdellä `Summary` saldoa, niin näet siihen sisältyvät tapahtumat. Napsauta välilehdellä `Customers` asiakkaan lukua sarakkeessa `Accounts receivable`, niin näet asiakkaan laskut ja maksut. Tätä kutsutaan porautumiseksi, ja se on nopein tapa vastata kysymykseen ”mistä tämä luku tulee?”.

## Asetukset

Välilehti `Settings` on joukko ruutuja aakkosjärjestyksessä. Ne, joita jo käytät, ovat ylimpänä. Ne, joita et ole vielä käyttänyt, näkyvät himmennettyinä viivan alla. Jotkin ruudut ilmestyvät vasta, kun otat käyttöön välilehden, johon ne kuuluvat: esimerkiksi `Inventory Kits` edellyttää välilehteä `Inventory Items`. Koko luettelo on sivulla [Kaikki asetukset](/reference/settings/).

## Mistä saat apua

- Hae näistä oppaista tämän sivun yläreunassa olevalla hakukentällä.
- Kysy [keskustelupalstalla](https://forum.manager.io).
