---
title: "Yrityksen siirtäminen ja tietojesi sijainti"
navTitle: "Yrityksen siirtäminen"
description: "Mihin Manager tallentaa tietosi, miten yritys siirretään toiselle tietokoneelle tai toiseen versioon ja miten se jaetaan tilitoimistosi kanssa."
sourceHash: "5a6219c20207"
---
## Missä tietosi ovat

Jokainen yritys on yksi tiedosto, jonka tiedostopääte on `.manager` ja joka on nimetty yrityksen mukaan. Kaikki versiot käyttävät samaa tiedostomuotoa.

Työpöytä- ja palvelinversiossa tiedostot ovat **tietokansiossa**. Oletuksena se on Tiedostot-kansiossa oleva kansio nimeltä `Manager.io`.

| Tietokansion sisällä | Sisältää |
|---|---|
| ``Businesses`` | Yksi `.manager`-tiedosto kutakin yritystä kohti |
| ``Blobs``, ``Packs`` | Liitteiden sisältö |
| ``Trash`` | Poistamasi yritykset |
| ``Users`` | Käyttäjätilit (palvelinversio) |

Näyttö `Businesses` luettelee ne `.manager`-tiedostot, jotka se löytää kansiosta ``Businesses`` aina avautuessaan. Itse ohjelmaan ei tallenneta mitään kirjanpidostasi.

Aiemmista versioista peräisin olevat asennukset saattavat säilyttää tietonsa sen sijaan järjestelmäsi sovellustietokansiossa. Manager käyttää tätä kansiota edelleen, jos se löytää yrityksesi sieltä.

### Vaihda tietokansio (työpöytäversio)

Käytä valikkoa: `File` → `Change Data Folder...`. Valitse kansio ja käynnistä Manager uudelleen. `File` → `Reset Data Folder` palauttaa oletuskansion.

Kansion vaihtaminen ei siirrä tiedostojasi. Kopioi vanhan kansion sisältö uuteen itse, kun Manager on suljettuna.

Syitä vaihtaa kansio: haluat tietosi toiselle levylle tai pilvitallennuspalvelun synkronoimaan kansioon.

::: warning Yksi tietokone kerrallaan
Tietokansion synkronointi antaa sinulle kopion toisessa paikassa. Se ei tee Managerista monen käyttäjän ohjelmaa. Älä koskaan avaa samaa yritystä kahdella tietokoneella yhtä aikaa: saat ristiriitaisia kopioita. Jos usean henkilön pitää työskennellä samanaikaisesti, käytä palvelin- tai pilviversiota.
:::

## Siirrä yritys toiselle tietokoneelle

1. Vanhalla tietokoneella: avaa yritys, napsauta `Backup`, valitse `Attachments`, jos käytät liitteitä, ja tallenna tiedosto.
2. Siirrä tiedosto uudelle tietokoneelle.
3. Uudella tietokoneella: asenna Manager, valitse sitten `Add Business` → `Import Business` ja valitse tiedosto.

Tämä toimii Windowsin, macOS:n ja Linuxin välillä.

Uuden tietokoneen Managerin on oltava sama tai uudempi versio. Jos et ole varma, asenna sinne ensin uusin versio.

## Siirrä versioiden välillä

Samat kaksi vaihetta siirtävät yrityksen työpöytä-, palvelin- ja pilviversion välillä mihin suuntaan tahansa:

1. `Backup` siellä, missä yritys on nyt.
2. `Add Business` → `Import Business` siellä, minne sen pitää mennä.

| Mistä → mihin | Huomioitavaa |
|---|---|
| Työpöytä → pilvi tai palvelin | Lisää sen jälkeen käyttäjät tiimillesi. Lopeta työpöytäkopion käyttö tai poista se, jottei kukaan syötä tietoja väärään paikkaan |
| Pilvi tai palvelin → työpöytä | Käyttäjätilit eivät ole osa yrityksen tiedostoa, eikä työpöytäversiossa ole sisäänkirjautumista |
| Palvelin → pilvi tai palvelimelta toiselle | Käyttäjätilit eivät siirry mukana: luo ne uudelleen. Kullekin käyttäjänimelle määritetyt oikeudet on tallennettu yritykseen, joten ne ovat taas voimassa, kun samalla käyttäjänimellä olevalle käyttäjälle annetaan yritys |

## Työskentele tilitoimistosi kanssa

| Järjestely | Miten |
|---|---|
| Käytätte molemmat työpöytäversiota | Lähetä varmuuskopio. Kirjanpitäjäsi tuo sen, tekee työnsä ja lähettää takaisin varmuuskopion, jonka sinä tuot. **Vain toinen teistä saa syöttää tietoja sinä aikana**, koska kahta kopiota ei voi yhdistää |
| Käytät pilvi- tai palvelinversiota | Lisää kirjanpitäjäsi käyttäjäksi. Työskentelette molemmat samassa yrityksessä, halutessanne yhtä aikaa |
| Kirjanpitäjäsi tarvitsee vain katsoa | Lähetä varmuuskopio. Hän tuo sen tarkastettavaksi ja lähettää sinulle luettelon tehtävistä muutoksista |

Jos etsit kirjanpitäjää, joka tuntee Managerin, katso hakemisto osoitteessa [www.manager.io](https://www.manager.io/accountants/).

## Kopioi yritys

Kun haluat kokeilla jotain riskialtista tai perustaa uuden yrityksen samoilla asetuksilla kuin olemassa oleva:

1. Tee varmuuskopio.
2. Tuo se. Se tulee toiseksi yritykseksi, jonka nimen perässä on numero.
3. Nimeä se uudelleen: avaa se ja napsauta ylhäällä nimen vieressä `Rename`.

Kohdassa `Extensions` on myös työkalu, jolla asetukset voi kopioida yrityksestä toiseen ilman tapahtumia.

## Nimeä yritys uudelleen

Avaa yritys ja napsauta sen nimen vieressä `Rename`. Myös levyllä oleva tiedosto nimetään uudelleen.

Tämä muuttaa nimen vain luettelossa `Businesses`. Laskuihin ja raportteihin tulostuva nimi on `Business Name` kohdassa `Settings` → `Business Details`, ja se muutetaan siellä. Kumpikaan muutos ei koske kirjanpitotietoihisi eikä aiemmin tekemiisi varmuuskopioihin.

## Tiedosto, joka ei aukea

| Ilmoitus | Merkitys | Mitä tehdä |
|---|---|---|
| Tarvitaan uudempi versio | Tiedosto on viimeksi tallennettu uudemmalla Managerilla kuin se, jota käytät | Päivitä Manager |
| Tietokanta on vioittunut | Tiedosto on vaurioitunut, yleensä levyongelman tai keskeytyneen synkronoinnin takia | Palauta uusin varmuuskopiosi. Ilmoituksessa kuvataan myös palautusmenettely teknisille käyttäjille |
