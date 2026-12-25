---
title: "API-rajapinta ja pääsytunnisteet"
navTitle: "API-rajapinta"
description: "Anna muiden ohjelmien lukea ja kirjoittaa Managerin tietoja. Mitä rajapinnalla voi tehdä, miten saat pääsytunnisteen ja mistä rajapinnan kuvaus löytyy."
sourceHash: "c3dd9efe36f1"
---
Managerissa on ohjelmointirajapinta eli API, jonka kautta muut ohjelmat voivat käsitellä tietojasi: verkkokauppa voi luoda laskuja, komentosarja tuoda tapahtumia ja raportointityökalu lukea saldoja.

Tarvitset rajapintaa vain, jos sinä tai sinulle työskentelevä kehittäjä liitätte Managerin johonkin toiseen järjestelmään. Eniten hyötyä siitä on palvelin- ja pilviversiossa, joihin muut ohjelmat pääsevät verkon kautta.

## Mitä sillä voi tehdä

Lähes kaiken, minkä lomakkeillakin:

- **Lukea** luetteloita ja yksittäisiä tietueita: asiakkaita, laskuja, kuitteja, varastonimikkeitä, asetuksia.
- **Luoda, päivittää ja poistaa** niitä.
- **Lukea raportteja** ja näkymiä.
- **Lähettää liitteitä.**

Rajapinta noudattaa samoja sääntöjä kuin näytöt. Se ottaa huomioon lukituspäivämäärän ja käyttäjän oikeudet, ja tietue, joka hylättäisiin näytöllä, hylätään myös rajapinnan kautta.

## Pääsytunnisteet

Ohjelma tunnistautuu pääsytunnisteella. Se on salaisuus, joka korvaa käyttäjänimen ja salasanan.

1. Avaa yritys ja valitse `Settings` → `Access Tokens`.
2. Napsauta `New Access Token` ja anna tunnisteelle nimi, joka kertoo sen käyttötarkoituksen, esimerkiksi ”Verkkokauppa”.
3. Avaa tunniste. Näytöllä näkyvät osoite, johon pyynnöt lähetetään, ja salaisuus. Salaisuus näytetään vain kerran: kopioi se heti ja säilytä sitä turvallisessa paikassa.

Anna jokaiselle ohjelmalle oma tunniste, niin voit perua yhden ohjelman pääsyn vaikuttamatta muihin. Pääsy perutaan poistamalla tunniste.

::: warning Käsittele tunnistetta kuin salasanaa
Jokainen, jolla on salaisuus, voi lukea ja muuttaa kirjanpitoasi. Älä lähetä sitä sähköpostilla, älä laita sitä verkkosivulle äläkä tallenna sitä koodivarastoon.
:::

## Rajapinnan kuvaus

Näytöllä `Access Tokens` painike `API` avaa oman asennuksesi rajapintakuvauksen. Siinä luetellaan kaikki toiminnot ja jokaisen tietueen kentät OpenAPI-muodossa, jota useimmat kehitystyökalut osaavat lukea.

Määrittelyt on julkaistu myös osoitteessa [www.manager.io](https://www.manager.io/extend/).

## Miltä pyynnöt näyttävät

Pyynnöt ovat tavallisia HTTPS-pyyntöjä, joissa lähetetään ja vastaanotetaan JSON-muotoista tietoa. Pääsytunnisteen salaisuus lähetetään jokaisen pyynnön mukana otsakkeessa `X-API-KEY`. Tietueet tunnistetaan avaimella, ja kentissä, jotka viittaavat toisiin tietueisiin, kuten laskun asiakas, on kyseisen tietueen avain.

Pääpiirteissään:

```
GET https://your-server/api2/<path from the reference>
X-API-KEY: <your access token secret>
```

Katso oman versiosi tarkat polut ja kenttien nimet rajapintakuvauksesta: ne tuotetaan suoraan ohjelmistosta, joten ne ovat aina ajan tasalla.

Jos lähetät pyyntöjä nopeammin kuin palvelin ottaa niitä vastaan, se vastaa tilakoodilla 429 ja pyytää yrittämään uudelleen sekunnin kuluttua.

## Vinkkejä kehittäjille

- **Kehitä kopiota vasten.** Tuo varmuuskopio toiseksi yritykseksi ja ohjaa ohjelmasi käyttämään sitä kehitystyön ajan.
- **Katso ensin oikeaa tietuetta.** Luo tietue näytöllä, lue se rajapinnan kautta ja käytä tulosta mallina sille, mitä lähetät.
- **Nimet ja koodit.** Anna asiakkaille, nimikkeille ja tileille `Code`, jos tarvitset oman pysyvän tunnisteen, jolla haet niitä.
- **Älä tee kirjauksia suoraan pääkirjaan.** Luo tositteita: myyntilasku, kuitti. Manager johtaa kirjaukset niistä täsmälleen samoin kuin käsin syötetyistä tositteista. Katso [Mitä kukin tapahtuma kirjaa](/reference/postings/).
- **Erätuonti ilman koodia.** Jos kyse on kertaluonteisesta tuonnista, laskentataulukosta tehtävä `Batch Create` voi riittää: katso [Luettelot ja massatyökalut](/customize/lists-and-bulk-tools/).

## Laajennukset käyttävät samaa rajapintaa

[Laajennus](/customize/extensions/) on Managerin sisällä näytettävä verkkosivu, joka kutsuu tätä rajapintaa sisäänkirjautuneena käyttäjänä. Jos haluat tehdä työkalun Managerin käyttäjille etkä yhteyttä toiseen järjestelmään, kirjoita laajennus.

## Nämä oppaat ovat tekoälyagenttien käytettävissä

Jokainen tämän sivuston opas julkaistaan myös pelkkänä Markdown-tekstinä. Hakemisto on osoitteessa [/llms.txt](/llms.txt) ja kaikki oppaat yhtenä tiedostona osoitteessa [/llms-full.txt](/llms-full.txt). Tekoälyavustaja, joka auttaa sinua Managerin käytössä tai kirjoittaa integraatiota, voi lukea ne.
