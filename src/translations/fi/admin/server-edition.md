---
title: "Palvelinversio"
description: "Käytä Manageria omalla tietokoneellasi niin, että koko tiimisi voi käyttää sitä selaimella. Asennus, asetukset ja ylläpito."
sourceHash: "6dc7d03bb100"
---
Palvelinversio on Manager yksityisenä verkkosivustona tietokoneella, jota sinä hallitset. Jokainen tiimisi jäsen avaa sen verkkoselaimessa ja työskentelee samoissa yrityksissä yhtä aikaa.

Jos et halua ylläpitää palvelinta itse, [pilviversio](https://www.manager.cloud) on sama asia valmiiksi ylläpidettynä.

## Mitä tarvitset

- Tietokoneen, joka on päällä aina, kun ihmiset tarvitsevat pääsyä: Windows, macOS tai Linux.
- Verkkoselaimen jokaisen henkilön laitteessa.

Tietokantaa tai muuta ohjelmistoa ei tarvita.

## Asenna ja käynnistä

1. Lataa järjestelmääsi sopiva palvelinversio osoitteesta [www.manager.io](https://www.manager.io/server-edition/) ja pura se.
2. Käynnistä se:
   - Windows: kaksoisnapsauta `ManagerServer.exe`.
   - macOS tai Linux: suorita päätteessä `./ManagerServer`.
3. Ikkuna näyttää, että palvelin on käynnissä. Jätä se auki. Sen sulkeminen pysäyttää palvelimen.
4. Avaa samalla tietokoneella selain ja siirry osoitteeseen `http://localhost:5000`.

Ensimmäisellä kerralla käyttäjänimi `administrator` on täytetty valmiiksi ja sinä valitset sille salasanan.

## Anna muiden muodostaa yhteys

Muut verkossasi olevat avaavat osoitteen, jossa on `http://`, sen perässä palvelintietokoneen nimi tai osoite ja `:5000`, esimerkiksi `http://office-pc:5000`.

- Salli palvelintietokoneen palomuurissa saapuvat yhteydet kyseiseen porttiin.
- Luo jokaiselle henkilölle käyttäjä: katso [Käyttäjät ja käyttöoikeudet](/admin/users-and-permissions/).

## Valitsimet

Käynnistä palvelin valitsimilla, kun haluat muuttaa sen toimintaa.

| Valitsin | Tekee | Esimerkki |
|---|---|---|
| `--urls` | Asettaa osoitteen ja portin, jota palvelin kuuntelee | `--urls http://*:8080` |
| `--path` | Asettaa tietokansion | `--path /srv/manager-data` |
| `--smtp` | Antaa käyttäjien palauttaa unohtuneen salasanan sähköpostilla | `--smtp smtp://user:password@mail.example.com:587?from=noreply@example.com` |

```
./ManagerServer --urls http://*:8080 --path /srv/manager-data
```

## Docker

Saatavilla on konttilevykuva.

```
docker run -d -p 5000:8080 -v manager-data:/data public.ecr.aws/manager/manager
```

Tiedot ovat kontin sisällä hakemistossa `/data`: pidä ne taltiolla, kuten yllä, niin ne säilyvät päivityksissä. Kontin sisällä palvelin kuuntelee porttia 8080.

## Käyttö toimiston ulkopuolelta

Manager ei itse salaa yhteyttä. Ennen kuin avaat sen internetiin, sijoita se HTTPS-yhteyden tarjoavan käänteisen välityspalvelimen taakse tai käytä sitä VPN-yhteyden kautta. Jos tuo virke ei sano sinulle mitään, käytä mieluummin pilviversiota: jos tämä menee pieleen, kirjanpitosi on alttiina ulkopuolisille.

Ota lisäksi monivaiheinen tunnistautuminen käyttöön jokaiselle käyttäjälle.

## Missä tiedot ovat

Tietokansiossa, jonka sijainnin palvelin tulostaa käynnistyessään. Oletuksena se on `Manager.io` palvelinta suorittavan käyttäjätilin Tiedostot-kansiossa. Kansion sisältö kuvataan oppaassa [Yrityksen siirtäminen](/admin/moving-data/).

## Varmuuskopioi

Varmuuskopioi **koko tietokansio** säännöllisesti: yritykset, liitteet ja käyttäjät. Kopioi se toiselle koneelle tai pilvitallennukseen. Yksittäiset yritykset voi varmuuskopioida myös selaimesta toiminnolla `Backup`. Katso [Varmuuskopiointi ja palautus](/admin/backup/).

## Päivitä

1. Varmuuskopioi tietokansio.
2. Pysäytä palvelin.
3. Korvaa ohjelmatiedostot uudella versiolla. Jos käytät Dockeria, hae uusi levykuva ja luo kontti uudelleen.
4. Käynnistä palvelin.

Tietokansiosi on erillään ohjelmasta, eikä siihen kosketa. Yritykset päivitetään, kun ne avataan ensimmäisen kerran. Sen jälkeen et voi palata vanhempaan versioon, ja siksi varmuuskopio tehdään ensin.

## Unohtunut ylläpitäjän salasana

1. Pysäytä palvelin.
2. Avaa tietokansiossa kansio ``Users`` ja poista tiedosto nimeltä `administrator`.
3. Käynnistä palvelin. Sinua pyydetään luomaan uusi ylläpitäjän salasana.

Palvelin tulostaa tämän ohjeen joka kerta käynnistyessään.

## Siirtyminen työpöytäversiosta palvelimelle

Jokaiselle yritykselle: `Backup` työpöytäversiossa, sitten `Add Business` → `Import Business` palvelimella. Katso [Yrityksen siirtäminen](/admin/moving-data/).
