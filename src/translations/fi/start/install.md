---
title: "Asenna Manager ja luo yritys"
navTitle: "Asenna ja luo yritys"
description: "Lataa työpöytäversio, asenna se, luo ensimmäinen yrityksesi ja syötä sen tiedot."
sourceHash: "33e4dbfb909d"
---
Tässä oppaassa käytetään ilmaista työpöytäversiota. Jos käytät pilvi- tai palvelinversiota, siirry kohtaan [Luo yritys](#create-a-business): siitä eteenpäin kaikki on samanlaista.

## Lataa ja asenna

1. Siirry osoitteeseen [www.manager.io/download](https://www.manager.io/download/).
2. Lataa tietokoneellesi sopiva tiedosto ja avaa se.

| Järjestelmä | Vaatimus | Tiedosto |
|---|---|---|
| Windows | Windows 10 (64-bittinen) tai uudempi | `Manager-x64.appx` |
| macOS | macOS 12 tai uudempi | `Manager-arm64.dmg` Apple Silicon -koneille, `Manager-x64.dmg` Intel-koneille |
| Linux | Ubuntu 20.04, Fedora 38 tai uudempi (64-bittinen) | `Manager-x86_64.AppImage` |

Käyttöön ei tarvita tiliä, lisenssiavainta eikä internetyhteyttä.

## Luo yritys

Kun Manager avautuu, näet näkymän `Businesses`. Siinä luetellaan kaikki yritykset, joiden kirjanpitoa pidät Managerissa. Ensimmäisellä kerralla se on tyhjä.

1. Napsauta `Add Business` ja sitten `Create New Business`.
2. Kirjoita nimi kenttään `Business Name`.
3. Napsauta `Create New Business`.

Manager avaa uuden yrityksen. Sen vasemmassa reunassa on neljä välilehteä: `Summary`, `Journal Entries`, `Reports` ja `Settings`.

::: tip Yksi yritys vai useita?
”Yritys” tarkoittaa Managerissa yhtä kirjanpitoa. Jos sinulla on kaksi erillistä oikeushenkilöä, luo kaksi yritystä. Jos sinulla on yksi oikeushenkilö, jolla on useita toimipisteitä tai toimintoja, luo yksi yritys ja käytä [osastoja](/accountants/divisions-and-projects/).
:::

## Syötä yrityksesi tiedot

1. Siirry välilehdelle `Settings`.
2. Napsauta `Business Details`.
3. Syötä nimi ja osoite. Ne tulostuvat laskujesi ja muiden asiakirjojesi yläreunaan.
4. Jos haluat lisätä logon, käytä kenttää `Image`.
5. Napsauta `Update`.

`Address` on yksi tekstiruutu, joka tulostuu sellaisena kuin sen kirjoitat. Kirjoita siihen kaikki, mitä asiakkaat sinusta tarvitsevat: postiosoite, puhelinnumero ja sähköpostiosoite. Siihen voi kirjoittaa myös verotunnisteen tai yritystunnuksen, tai niille voi tehdä [mukautetun kentän](/customize/custom-fields/), joka sijoitetaan kohtaan `Business Details`.

::: note Kaksi nimeä
Yrityksellä on kaksi nimeä. Nimi, jonka kirjoitit yritystä luodessasi, on sen tiedoston nimi, ja se näkyy näkymässä `Businesses`. Kohdan `Business Details` kenttä `Business Name` on se nimi, joka tulostuu laskuihin ja raportteihin. Nimet voivat olla eri: luettelossa lyhyt nimi ja asiakirjoissa täydellinen toiminimi. Jos jätät kentän `Business Name` tyhjäksi, asiakirjoissa näkyy ensimmäinen nimi.
:::

## Aseta valuutta ja muotoilut

Edelleen välilehdellä `Settings`:

- `Currencies` → `Base Currency`: syötä koodi (esimerkiksi USD), nimi ja symboli. Perusvaluutta on se valuutta, jossa raporttisi esitetään. Aseta se ennen kuin kirjaat tapahtumia.
- `Date & Number Format`: valitse, miten päivämäärät, kellonajat ja numerot näytetään ja mistä päivästä viikko alkaa kalenterissa, josta päivämäärät valitaan. Nämä muotoilut koskevat tätä yritystä. Toisessa yrityksessä voi käyttää toisia.

Jos käytät useampaa kuin yhtä valuuttaa, lue myöhemmin [Miten useat valuutat toimivat](/currencies/how-it-works/). Vielä et tarvitse sitä.

## Tietosi tallentuvat työskennellessäsi

Koko yritykselle ei ole Tallenna-painiketta. Aina kun napsautat lomakkeessa `Create` tai `Update`, muutos kirjoitetaan levylle.

Jokainen yritys on yksi tiedosto, joka on nimetty yrityksen mukaan ja jonka tiedostopääte on `.manager`. Työpöytäversiossa nämä tiedostot ovat Tiedostot-kansiossasi olevassa kansiossa `Manager.io`. Pidä ne turvassa tekemällä varmuuskopioita: katso [Varmuuskopiointi ja palautus](/admin/backup/).

## Seuraavaksi

- [Opi liikkumaan ohjelmassa](/start/tour/)
- [Valitse välilehtesi](/start/tabs/)
- [Ensimmäiset tapahtumasi](/start/first-transactions/)
- [Harjoittele testiyrityksessä](/start/practice-business/)
