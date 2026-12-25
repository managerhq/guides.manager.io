---
title: "Tilikartta"
description: "Näin rakennat tililuettelosi. Ryhmät, välisummat, tilit, jotka Manager lisää itse, ja se, miten rakenne ohjaa raporttejasi."
sourceHash: "ec0c81c82ef0"
---
Tilikartta on luettelo tileistä, joille tapahtumasi lajitellaan. Managerissa se on samalla `Summary`-välilehden, taseen ja tuloslaskelman rakenne: täällä määräämäsi järjestys on se järjestys, jossa ne näytetään.

Avaa se kohdasta `Settings` → `Chart of Accounts`.

## Kaksi puolta

Näytöllä on kaksi paneelia.

| Paneeli | Sisältää | Painikkeet |
|---|---|---|
| `Balance Sheet` | Kolme kiinteää otsikkoa: `Assets`, `Liabilities`, `Equity` | `New Group`, `New Account` |
| `Profit and Loss Statement` | Tulo- ja kuluryhmäsi sekä -tilisi | `New Group`, `New Account`, `New Total` |

Jokaisella rivillä on painike `Edit` ja nuolet, joilla rivin voi siirtää ylös tai alas.

Valittavaa ”tilityyppiä” ei ole. Tili on varoja, koska sijoitit sen otsikon `Assets` alle. Se on kulu, koska sijoitit sen kuluryhmään.

Otsikoita `Assets` ja `Liabilities` ei voi nimetä uudelleen. Otsikon `Equity` voi: napsauta sen vieressä `Edit` ja anna sille nimeksi esimerkiksi ”Jäsenten rahastot” kerholle tai ”Kertyneet varat” hyväntekeväisyysjärjestölle.

## Suunnittele ennen kuin rakennat

Tilikartta ratkaisee, mitä raporttisi pystyvät kertomaan, joten käytä siihen muutama minuutti ennen kuin syötät tapahtumia.

- **Lähde liikkeelle lomakkeista, jotka sinun on annettava.** Jos veroilmoituksessa kysytään ajoneuvokuluja ja matkakuluja erikseen, tee niistä erilliset tilit. On paljon helpompaa kirjata lomaketta vastaaville tileille kuin jakaa yhtä tiliä osiin määräpäivän lähestyessä.
- **Mieti, mitä haluat vertailla.** Tee yksi tili jokaiselle luvulle, jota haluat seurata kuukaudesta tai vuodesta toiseen. Älä kerää yksityiskohtia, joita et koskaan käytä.
- **Tee tilejä, jotka kestävät aikaa.** Tiliä, jolla on tapahtumia, ei voi poistaa. ”Tapahtumat” on hyvä tili. ”Hyväntekeväisyysillallinen 2026” ei ole: se näkyy laskelmissasi vielä vuosien kuluttua. Käytä kertaluonteisiin töihin [projektia](/accountants/divisions-and-projects/), äläkä koskaan tee tiliä asiakaskohtaisesti.
- **Kirjoita muistiin, mikä kuuluu minnekin.** Yksi rivi tiliä kohden siitä, mitkä tapahtumat tilille kuuluvat, auttaa sitä, joka hoitaa kirjanpitoa sinun jälkeesi.

::: tip Kokeile testiyrityksessä
Luo toinen yritys, rakenna tilikartta sinne ja syötä muutama tyypillinen tapahtuma. Katso näkymää `Summary` ja raportteja. Testiyrityksen hylkääminen on helpompaa kuin oikean kirjanpidon uudelleenjärjestely.
:::

## Lisää tulo- tai kulutili

1. Napsauta puolella `Profit and Loss Statement` painiketta `New Account`.
2. Täytä lomake ja napsauta `Create`.

| Kenttä | Mitä se tekee |
|---|---|
| `Name` | Tilin nimi näytöllä ja raporteissa |
| `Code` | Valinnainen. Jos käytät koodeja, tili näkyy luetteloissa muodossa ”Koodi - Nimi” |
| `Group` | Ryhmä, johon tili kuuluu. Tili, jolla ei ole ryhmää, näytetään otsikon `Uncategorized` alla |
| `Cash Flow Statement` | Luetaanko tilin tapahtumat liiketoiminnan, investointien vai rahoituksen rahavirtaan |
| `Autofill` → `Line description` | Teksti, joka lisätään riville, kun tämä tili valitaan |
| `Autofill` → `Tax Code` | Verokoodi, joka lisätään riville, kun tämä tili valitaan. Näkyy, kun sinulla on vähintään yksi verokoodi |
| `Inactive` | Piilottaa tilin luetteloista koskematta sen historiaan |

::: tip Aloita pienellä tilimäärällä
Luo tili silloin, kun haluaisit nähdä sen loppusumman raportissa. ”Ajoneuvokulut” on hyödyllinen tili. Erillinen tili jokaiselle ajoneuvolle on sitä harvoin: käytä siihen [projekteja tai osastoja](/accountants/divisions-and-projects/) tai mukautettua kenttää.
:::

## Ryhmät ja summarivit tuloslaskelman puolella

Ryhmät kokoavat tilit otsikon alle ja laskevat niille välisumman. Kun luot ryhmän, kerrot, onko se `Income group`, `Expense group` vai toisen ryhmän alaryhmä (`Subgroup of`).

`New Total` lisää ryhmien väliin kertyvän summarivin. Näin saat aikaan moniportaisen tuloslaskelman:

| Rivi | Laji |
|---|---|
| Myynti | Tuloryhmä |
| Myyntiä vastaavat kulut | Kuluryhmä |
| **Myyntikate** | Summarivi |
| Liiketoiminnan kulut | Kuluryhmä |
| **Liikevoitto** | Summarivi |
| Muut tulot | Tuloryhmä |
| Rahoituskulut | Kuluryhmä |
| **Tilikauden voitto (tappio)** | Viimeinen summarivi, joka on aina mukana. Voit nimetä sen uudelleen |

## Lisää tasetili

Napsauta puolella `Balance Sheet` painiketta `New Account`. Kentät ovat samat. Käytä omia tasetilejä asioihin, joille Managerissa ei ole omaa toimintoa, kuten lainaan, ennakkoon maksettuihin kuluihin, siirtovelkoihin tai maksettuun vakuuteen.

Painikkeella `New Group` teet otsikoita, kuten ”Lyhytaikaiset varat” ja ”Pitkäaikaiset varat”. Ryhmiä voi olla ryhmien sisällä.

Ennen kuin luot tasetilin, tarkista, ettei Managerissa ole asialle jo omaa toimintoa:

| Asia | Käytä tätä tavallisen tilin sijaan |
|---|---|
| Pankkitilit, käteinen, luottokortit | Välilehti `Bank and Cash Accounts` |
| Rahat, jotka asiakkaat ovat velkaa | `Customers` ja `Sales Invoices` |
| Rahat, jotka olet velkaa toimittajille | `Suppliers` ja `Purchase Invoices` |
| Laitteet ja ajoneuvot | `Fixed Assets` |
| Varasto | `Inventory Items` |
| Omistajien sijoitukset ja yksityisotot | `Capital Accounts` |
| Useat samanlaiset lainat tai vakuudet | `Special Accounts` |
| Henkilöstölle maksamattomat palkat | `Employees` ja `Payslips` |

Jokainen näistä pitää saldoa pankkitili-, asiakas-, omaisuuserä- tai henkilökohtaisesti, mihin tavallinen tili ei pysty.

::: warning Älä tee omaa ”Myyntisaamiset”-tiliä
Jos luot sillä nimellä tavallisen tilin, Manager ei pysty liittämään myyntilaskuja asiakkaisiin, erittelemään saamisia iän mukaan eikä kohdistamaan ennakkomaksua tai liikasuoritusta laskulle. Sama koskee itse tehtyä ”Ostovelat”-tiliä. Lisää asiakas tai toimittaja, niin oikea tili ilmestyy.
:::

## Tilit, jotka Manager lisää puolestasi

Kun alat käyttää jotakin toimintoa, sen tarvitsemat tilit ilmestyvät tilikarttaan. Voit nimetä ne uudelleen, antaa niille koodin ja siirtää ne toiseen ryhmään. Poistaa niitä ei voi niin kauan kuin toiminto on käytössä. Uudelleen nimetyn valmiin tilin alkuperäinen nimi näkyy tällä näytöllä yhä yliviivattuna uuden nimen vieressä, joten tunnistat aina, mikä tili on kyseessä. Esimerkkejä:

| Tili | Ilmestyy, kun |
|---|---|
| `Retained earnings` | Aina |
| `Cash & cash equivalents` | Lisäät pankki- tai käteistilin |
| `Accounts receivable` | Lisäät asiakkaan |
| `Accounts payable` | Lisäät toimittajan |
| `Inventory on hand`, `Inventory - sales`, `Inventory - cost` | Lisäät varastonimikkeen |
| `Tax payable` | Lisäät verokoodin, jolla on verokanta |
| `Employee clearing account` | Lisäät työntekijän |
| `Fixed assets, at cost`, `Fixed assets, accumulated depreciation`, `Fixed assets - depreciation` | Lisäät käyttöomaisuushyödykkeen |
| `Capital Accounts` | Lisäät pääomatilin |
| `Foreign exchange gains (losses)` | Lisäät ulkomaan valuutan |

Täydellinen luettelo on sivulla [Sisäänrakennetut tilit](/reference/built-in-accounts/).

::: tip Järjestä valmiit tilit etukäteen
Valmis tili ilmestyy vasta, kun sen toiminnossa on jokin tietue. Jos haluat sijoittaa, nimetä ja koodata tilin ennen aloittamista, lisää yksi tietue nyt: pankkitili, asiakas tai käyttöomaisuushyödyke. Tili ilmestyy, ja voit järjestää sen.
:::

## Laita asiat järjestykseen

Siirrä tilejä ja ryhmiä kunkin rivin nuolilla. Tämä järjestys on sama kuin näkymässä `Summary` ja tilinpäätöslaskelmissa. Yleinen käytäntö on esittää varat likvideimmästä vähiten likvidiin (pankki, saamiset, varasto, käyttöomaisuus) ja velat aikaisimmin erääntyvästä myöhäisimpään.

## Tilikartan muuttaminen myöhemmin

- Tilin **nimeäminen uudelleen tai siirtäminen** on turvallista milloin tahansa. Aiempien kausien raportit käyttävät uutta nimeä ja paikkaa, koska pääkirja muodostetaan joka kerta alusta.
- Kahden tilin **yhdistäminen**: yhdistämispainiketta ei ole. Siirrä tapahtumat tililtä toiselle toiminnolla `Batch Recode` niillä välilehdillä, joilla tapahtumat ovat, tai hae ja koodaa ne uudelleen, ja poista sitten tyhjä tili. Katso [Luettelot ja massatyökalut](/customize/lists-and-bulk-tools/).
- Tilin **poistaminen** onnistuu vain, kun mikään ei käytä sitä. Muussa tapauksessa merkitse tilille `Inactive`.

## Valmiit tilikartat

Jos et halua aloittaa tyhjästä, katso yläpalkin kohtaa `Extensions`. Sieltä löytyy tilikartan rakennustyökalu, ja joissakin maakohtaisissa paketeissa on mukana tilikartta. Katso [Laajennukset](/customize/extensions/).
