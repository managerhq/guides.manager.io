---
title: "API-rajapinta ja pääsytunnisteet"
navTitle: "API-rajapinta"
description: "Anna muiden ohjelmien lukea ja kirjoittaa Managerin tietoja. Mitä rajapinnalla voi tehdä, miten ohjelma kirjautuu sisään ja mistä rajapinnan kuvaus löytyy."
sourceHash: "71ce3c43e84a"
---
Managerissa on ohjelmointirajapinta eli API, jonka kautta muut ohjelmat voivat käsitellä tietojasi: verkkokauppa voi luoda laskuja, komentosarja tuoda tapahtumia ja raportointityökalu lukea saldoja.

Tarvitset rajapintaa vain, jos sinä tai sinulle työskentelevä kehittäjä liitätte Managerin johonkin toiseen järjestelmään. Eniten hyötyä siitä on palvelin- ja pilviversiossa, joihin muut ohjelmat pääsevät verkon kautta.

## Mitä sillä voi tehdä

Lähes kaiken, minkä lomakkeillakin:

- **Lukea** luetteloita ja yksittäisiä tietueita: asiakkaita, laskuja, kuitteja, varastonimikkeitä, asetuksia.
- **Luoda, päivittää ja poistaa** niitä.
- **Lukea raportteja** ja näkymiä.
- **Lähettää liitteitä.**

Käyttäjänä sisäänkirjautunut ohjelma voi tehdä sen, mitä kyseinen käyttäjä saa tehdä: käyttäjä, joka ei voi poistaa kuitteja näytöllä, ei voi poistaa niitä myöskään rajapinnan kautta.

Lukituspäivämäärä on eri asia. Sen tarkistavat näytön lomakkeet, ei rajapinta, joten ohjelma voi silti kirjoittaa lukitulle kaudelle. Rakenna tarkistus omaan ohjelmaasi, jos se on sinulle tärkeää.

## Miltä pyynnöt näyttävät

Pyynnöt ovat tavallisia HTTPS-pyyntöjä, joissa lähetetään ja vastaanotetaan JSON-muotoista tietoa. Tietueet tunnistetaan avaimella, ja kentissä, jotka viittaavat toisiin tietueisiin, kuten laskun asiakas, on kyseisen tietueen avain.

Pääpiirteissään:

```
GET https://your-server/api4/<path from the reference>?business=<business name>
Authorization: Basic <username:password, Base64-encoded>
```

- **Sisäänkirjautuminen.** Lähetä palvelin- ja pilviversiossa jokaisen pyynnön mukana Managerin käyttäjän käyttäjänimi ja salasana HTTP Basic -todennuksella. Luo ohjelmalle oma käyttäjä ja anna sille vain sen tarvitsemat oikeudet. Työpöytäversiossa ei ole käyttäjiä eikä sisäänkirjautumista tarvita.
- **Yrityksen valinta.** Anna yrityksen nimi kyselyparametrissa ``business`` tai otsakkeessa ``Manager-Business``. ``GET /api4/businesses`` luettelee yritykset, eikä se tarvitse yrityksen nimeä.

Jos lähetät pyyntöjä nopeammin kuin palvelin ottaa niitä vastaan, se vastaa tilakoodilla 429 ja pyytää yrittämään uudelleen sekunnin kuluttua.

## Rajapinnan kuvaus

Jokaisella toiminnolla on oma määrittelynsä, jossa luetellaan jokaisen tietueen kentät OpenAPI-muodossa, jota useimmat kehitystyökalut osaavat lukea. Määrittelyt on julkaistu osoitteessa [www.manager.io](https://www.manager.io/extend/).

Oma asennuksesi tarjoaa samat määrittelyt käyttämällesi versiolle osoitteessa ``/openapi/<operation>.json``. Katso tarkat polut ja kenttien nimet niistä: ne tuotetaan suoraan ohjelmistosta, joten ne ovat aina ajan tasalla.

## Pääsytunnisteet

Pääsytunniste on ohjelman vanhempi tapa kirjautua sisään. Se on salaisuus, joka kuuluu yhdelle yritykselle ja korvaa käyttäjänimen ja salasanan. Nykyinen rajapinta, osoitteessa ``/api4``, ei hyväksy pääsytunnisteita. Käytä uusissa toteutuksissa käyttäjänimeä ja salasanaa.

Jos sinulla on ohjelma, joka jo käyttää tunnistetta:

1. Avaa yritys ja valitse `Settings` → `Access Tokens`.
2. Napsauta `New Access Token` ja anna tunnisteelle nimi, joka kertoo sen käyttötarkoituksen, esimerkiksi ”Verkkokauppa”.
3. Avaa tunniste. Näytöllä näkyvät osoite, johon pyynnöt lähetetään, ja salaisuus. Salaisuus näytetään vain kerran: kopioi se heti ja säilytä sitä turvallisessa paikassa.

Anna jokaiselle ohjelmalle oma tunniste, niin voit perua yhden ohjelman pääsyn vaikuttamatta muihin. Pääsy perutaan poistamalla tunniste.

::: warning Käsittele tunnistetta kuin salasanaa
Jokainen, jolla on salaisuus, voi lukea ja muuttaa kirjanpitoasi. Älä lähetä sitä sähköpostilla, älä laita sitä verkkosivulle äläkä tallenna sitä koodivarastoon. Sama koskee ohjelmaa varten luomasi käyttäjän salasanaa.
:::

## Vinkkejä kehittäjille

- **Kehitä kopiota vasten.** Tuo varmuuskopio toiseksi yritykseksi ja ohjaa ohjelmasi käyttämään sitä kehitystyön ajan.
- **Katso ensin oikeaa tietuetta.** Luo tietue näytöllä, lue se rajapinnan kautta ja käytä tulosta mallina sille, mitä lähetät.
- **Nimet ja koodit.** Anna asiakkaille, nimikkeille ja tileille `Code`, jos tarvitset oman pysyvän tunnisteen, jolla haet niitä.
- **Älä tee kirjauksia suoraan pääkirjaan.** Luo tositteita: myyntilasku, kuitti. Manager johtaa kirjaukset niistä täsmälleen samoin kuin käsin syötetyistä tositteista. Katso [Mitä kukin tapahtuma kirjaa](/reference/postings/).
- **Erätuonti ilman koodia.** Jos kyse on kertaluonteisesta tuonnista, laskentataulukosta tehtävä `Batch Create` voi riittää: katso [Luettelot ja massatyökalut](/customize/lists-and-bulk-tools/).

## Laajennukset käyttävät samaa rajapintaa

[Laajennus](/customize/extensions/) on Managerin sisällä näytettävä verkkosivu, joka kutsuu rajapintaa ``/api4`` sisäänkirjautuneena käyttäjänä. Jos haluat tehdä työkalun Managerin käyttäjille etkä yhteyttä toiseen järjestelmään, kirjoita laajennus.

## Nämä oppaat ovat tekoälyagenttien käytettävissä

Jokainen tämän sivuston opas julkaistaan myös pelkkänä Markdown-tekstinä. Hakemisto on osoitteessa [/llms.txt](/llms.txt) ja kaikki oppaat yhtenä tiedostona osoitteessa [/llms-full.txt](/llms-full.txt). Tekoälyavustaja, joka auttaa sinua Managerin käytössä tai kirjoittaa integraatiota, voi lukea ne.
