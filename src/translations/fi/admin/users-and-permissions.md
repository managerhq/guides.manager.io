---
title: "Käyttäjät ja käyttöoikeudet"
description: "Anna palvelin- ja pilviversiossa jokaiselle henkilölle oma käyttäjätunnus ja päätä, mitä hän saa nähdä ja tehdä."
sourceHash: "51271923cc98"
---
Työpöytäversiossa on yksi käyttäjä, joka voi tehdä kaiken, eikä sisäänkirjautumista ole. Välilehti `Users` kertoo siinä vain, että usean käyttäjän käyttö edellyttää palvelin- tai pilviversiota.

**Palvelin- ja pilviversiossa** jokaisella henkilöllä on oma käyttäjänimi ja salasana, ja sinä päätät, mitä kukin saa nähdä.

## Kaksi roolia

| Rooli | Voi |
|---|---|
| `Administrator` | Nähdä kaikki yritykset. Lisätä ja poistaa yrityksiä. Lisätä, muuttaa ja poistaa käyttäjiä |
| `Restricted user` | Nähdä vain ne yritykset, jotka hänelle osoitat, ja kussakin vain sen, minkä sallit |

Pidä ylläpitäjien määrä pienenä.

Käyttäjä, jonka käyttäjänimi on ”administrator”, on sisäänrakennettu. Se on aina olemassa ja se on aina ylläpitäjä. Muilla ylläpitäjillä, jotka lisäät itse, on samat valtuudet.

::: warning Ylläpitäjät näkevät kaikki yritykset
Jos hoidat samalla palvelimella tai pilvitilillä usean toisistaan riippumattoman asiakkaan kirjanpitoa, älä tee asiakkaan henkilökunnasta ylläpitäjiä: he näkisivät muut asiakkaasi. Tee yrityksestä vastaavalle henkilölle rooli `Restricted user`, osoita hänelle vain kyseinen yritys ja anna siihen `Full access`.
:::

## Lisää käyttäjä

1. Napsauta yläpalkissa `Users`.
2. Napsauta `New User`.

| Kenttä | Mitä siihen kirjoitetaan |
|---|---|
| `Name` | Henkilön nimi |
| `Email address` | Tarvitaan salasanan palauttamiseen sähköpostilla |
| `Username` | Se, minkä käyttäjä kirjoittaa kirjautuessaan. Tallennetaan pienin kirjaimin |
| `Password` | Käyttäjän ensimmäinen salasana. Hän voi vaihtaa sen |
| `Role` | `Administrator` tai `Restricted user` |
| `Businesses` | Rajoitetulle käyttäjälle: mitkä yritykset hän voi avata |
| `Enforce multi-factor authentication` | Vaatii kirjautuessa koodin todennussovelluksesta |

3. Napsauta `Create`.

Rajoitettu käyttäjä, jolle on osoitettu yritys, voi avata sen, mutta ei näe sen sisällä mitään ennen kuin määrität hänen oikeutensa.

Käyttäjän ei tarvitse olla yksi henkilö. Tiimi, joka jakaa tehtävät, voi jakaa myös käyttäjätunnuksen, mutta silloin `History` ei pysty kertomaan, kuka heistä teki muutoksen.

## Määritä oikeudet

Napsauta näytöllä `Users` yritystä käyttäjän nimen alla. Tai valitse yrityksen sisällä `Settings` → `User Permissions`.

Valitse `Access type`:

| Pääsyn tyyppi | Antaa |
|---|---|
| `Full access` | Kaiken kyseisessä yrityksessä, myös toiminnot `Backup`, `History`, `Rename` ja `Customize` |
| `Custom access` | Vain sen, minkä valitset |

Kun valittuna on `Custom access`, valitset yksittäisiä **välilehtiä**, yksittäisiä **raportteja** ja yksittäisiä **asetuksia**. Jokaiselle välilehdelle valitset tason:

| Taso | Käyttäjä voi |
|---|---|
| `View` | Katsoa |
| `View, Create` | Katsoa ja lisätä |
| `View, Create, Update` | Katsoa, lisätä ja muuttaa |
| `View, Create, Update, Delete` | Tehdä kaiken kyseisellä välilehdellä |

Jos annat pääsyn välilehdelle `Bank and Cash Accounts`, voit lisäksi rajata käyttäjän tiettyihin tileihin.

### Kuka voi määrittää oikeuksia

Ylläpitäjät sekä jokainen rajoitettu käyttäjä, jolla on yritykseen `Full access`. Tällainen käyttäjä hallitsee yritystä kokonaan, myös sen muiden käyttäjien oikeuksia, kohdassa `Settings` → `User Permissions`: napsauta `New User Permissions` ja kirjoita henkilön `Username` täsmälleen oikein. Käyttäjiä hän ei kuitenkaan voi luoda eikä osoittaa heille yrityksiä. Sen voi tehdä vain ylläpitäjä.

Oikeudet tallennetaan yrityksen sisään käyttäjänimen kohdalle. Voit valmistella ne jo ennen kuin käyttäjälle on annettu yritys. Ne tulevat voimaan, kun ylläpitäjä osoittaa yrityksen käyttäjälle.

Käyttäjä, jolla on `Custom access`, ei voi avata kohtaa `User Permissions`. Jos täydet oikeudet omaava käyttäjä vaihtaa oman pääsynsä tyypiksi `Custom access`, hän ei voi vaihtaa sitä takaisin. Sen joutuu tekemään ylläpitäjä.

### Esimerkkejä

| Henkilö | Oikeudet |
|---|---|
| Myyntiassistentti, joka laatii laskuja | `Customers`: Näytä, Luo, Päivitä. `Sales Invoices` ja `Sales Quotes`: Näytä, Luo, Päivitä. Ei mitään muuta |
| Varastotyöntekijä | `Inventory Items`: Näytä. `Delivery Notes`, `Goods Receipts`, `Inventory Transfers`: Näytä, Luo |
| Tuotantopäällikkö | `Inventory Items`: Näytä. `Production Orders`: Näytä, Luo |
| Saatavien valvoja, joka perii maksuja | `Customers` ja `Sales Invoices`: Näytä. `Receipts`: Näytä, Luo. `Credit Notes` ja `Late Payment Fees`: Näytä, Luo, Päivitä. Myyntisaamisten ikäjakaumaraportti. Ei välilehteä `Summary` |
| Henkilöstötiedoista huolehtiva henkilö | Vain `Employees` |
| Kirjanpitäjä | Useimmat välilehdet tasolla Näytä, Luo, Päivitä, Poista. Raportit. Ei kohtaa `Settings` → `Lock Date` |
| Tilitoimistosi | `Full access` |
| Omistaja, joka haluaa vain katsoa | `Summary` ja raportit: Näytä |

`View, Create` ilman oikeutta `Update` sopii tietueille, joita ei pidä muuttaa syöttämisen jälkeen, kuten kuiteille: henkilö voi lisätä kuitin, mutta hänen on pyydettävä jotakuta toista korjaamaan se. Arkaluonteiset välilehdet, kuten `Capital Accounts` ja `Payslips`, voi jättää omistajille.

Henkilö, jolla ei ole pääsyä välilehdelle, ei näe välilehteä. Henkilö, jolla ei ole pääsyä välilehdelle `Summary` eikä raportteihin, ei näe yrityksesi tulosta.

## Tarkista, mitä käyttäjä näkee

Näytöllä `Users` toiminto `Impersonate` kirjaa sinut sisään kyseisenä käyttäjänä, joten näet täsmälleen sen, mitä hän näkee. Palaa omalle tilillesi kirjautumalla ulos.

## Sisäänkirjautuminen

Käyttäjät menevät palvelimesi tai pilvitilisi osoitteeseen, kirjoittavat käyttäjänimensä, napsauttavat `Next`, kirjoittavat sitten salasanansa ja napsauttavat `Login`.

### Monivaiheinen tunnistautuminen

Kun `Enforce multi-factor authentication` on valittuna, käyttäjälle näytetään seuraavalla kirjautumiskerralla QR-koodi. Hän skannaa sen puhelimensa todennussovelluksella. Siitä lähtien kirjautumiseen tarvitaan myös sovelluksen antama kuusinumeroinen koodi.

Ota se käyttöön ainakin ylläpitäjille.

### Salasanat

- Käyttäjät vaihtavat oman salasanansa napsauttamalla nimeään yläpalkissa.
- Ylläpitäjä voi asettaa kenelle tahansa uuden salasanan näytöllä `Users`.
- Palvelinversiossa kirjautumisnäytölle tulee linkki `Forgot password?`, jos palvelin on määritetty lähettämään sähköpostia. Katso [Palvelinversio](/admin/server-edition/).

## Kun joku lähtee

Poista hänen käyttäjänsä näytöllä `Users` tai vaihda hänen salasanansa. Hänen syöttämänsä tiedot säilyvät, ja `History` näyttää edelleen hänen nimensä niiden kohdalla.

## Kuka teki mitä

`History`, joka löytyy jokaisen yrityksen oikeasta yläkulmasta, tallentaa jokaisen luonnin, muutoksen ja poiston sekä käyttäjän nimen ja ajankohdan. Katso [Historia, päivitykset ja ylläpito](/admin/history-and-updates/).

## Oma logosi kirjautumisnäytöllä

Näytöllä `Users` painikkeen `New User` vieressä olevalla kuvapainikkeella voit lähettää logon, joka näytetään kirjautumissivulla. Tiedoston on oltava PNG-kuva ja kooltaan alle 1 Mt.

Koko asennuksella on yksi kirjautumislogo. Jokaisen yrityksen jokainen käyttäjä näkee sen, joten tilitoimisto, joka ylläpitää asiakkaidensa kirjanpitoa palvelimellaan, voi näyttää siinä oman logonsa. Sillä ei ole mitään tekemistä yrityksen tositteisiin tulostuvan logon kanssa. Se asetetaan kohdassa `Settings` → `Business Details`.

## Asiakkaat katsomassa omia laskujaan

Se on eri ominaisuus: asiakasportaali. Katso [Asiakkaat](/sales/customers/).
