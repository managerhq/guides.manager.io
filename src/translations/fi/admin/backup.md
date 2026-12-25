---
title: "Varmuuskopiointi ja palautus"
description: "Tee yrityksestä kopio, jonka voit palauttaa virheen, tietokoneen rikkoutumisen tai varkauden jälkeen. Kuinka usein, missä kopioita säilytetään ja miten tiedot saa takaisin."
sourceHash: "2274e2bbb696"
---
Varmuuskopio on yhden yrityksen kopio yhdessä tiedostossa. Sen avulla saat kirjanpitosi takaisin levyrikon, kannettavan varastamisen tai sellaisen virheen jälkeen, jota et voi perua. Ilman sitä voit menettää kaiken.

Työpöytä- ja palvelinversiossa **varmuuskopiot ovat sinun vastuullasi**. Mikään ei tee niitä puolestasi.

## Tee varmuuskopio

1. Avaa yritys.
2. Napsauta oikeassa yläkulmassa `Backup`.
3. Valitse asetukset:

| Asetus | Mitä se tekee |
|---|---|
| `Timestamp` | Lisää tiedoston nimeen kuluvan päivän päivämäärän, esimerkiksi `Northwind (2026-03-31).manager`. Valitse se, jotta varmuuskopiot eivät korvaa toisiaan |
| `Attachments` | Ottaa mukaan tiedostot, jotka olet liittänyt tietueisiin. Varmuuskopio on silloin `.tar`-tiedosto, joka sisältää yrityksen ja sen liitteet |

4. Tallenna tiedosto.

Varmuuskopiossa on yksi yritys. Jos sinulla on useita yrityksiä, varmuuskopioi jokainen erikseen.

::: warning Liitteet ovat erillään
`.manager`-tiedostossa on kaikki kirjanpitotietosi: tapahtumat, asetukset, historia ja lähetettyjen sähköpostien loki. Siinä **ei** ole liitettyjä tiedostoja, kuten skannattuja ostolaskuja. Jos käytät liitteitä, valitse `Attachments`, tai ne jäävät pois varmuuskopiosta.
:::

## Missä varmuuskopioita säilytetään

Samalla levyllä alkuperäisen kanssa oleva varmuuskopio suojaa virheiltä mutta ei tietokoneen menettämiseltä. Säilytä kopioita jossain muualla:

- ulkoisella levyllä, jonka irrotat kopioinnin jälkeen,
- pilvitallennuspalvelussa,
- toisella tietokoneella.

Säilytä useampi kuin yksi. Jos jokin meni vikaan kolme viikkoa sitten ja huomasit sen vasta tänään, eilisessä varmuuskopiossa on sama vika.

## Kuinka usein

Testi on yksinkertainen: varmuuskopioi niin usein, että olisit valmis ja pystyisit syöttämään uudelleen kaiken, mitä edellisen varmuuskopion jälkeen on kirjattu.

| Tilanne | Varmuuskopioi |
|---|---|
| Päivittäinen käyttö | Jokaisena päivänä, jona syötät tietoja, tai vähintään viikoittain |
| Ennen erätoimintoa tai pankkitapahtumien tuontia | Joka kerta |
| Ennen Managerin päivittämistä | Joka kerta |
| Kuukauden tai vuoden valmistuttua | Säilytä tämä varmuuskopio pysyvästi |

Yksinkertainen rutiini: valitse `Timestamp` ja tee varmuuskopio jokaisen työpäivän päätteeksi kansioon, jonka pilvitallennuspalvelusi synkronoi.

## Palauta varmuuskopio

Palauttaminen tarkoittaa varmuuskopion tuomista yritykseksi.

1. Siirry näytölle `Businesses`.
2. Napsauta `Add Business` → `Import Business`.
3. Valitse varmuuskopiotiedosto: `.manager`-tiedosto tai `.tar`-tiedosto, jos mukana on liitteitä.
4. Napsauta `Import Business`.

Tuonti **ei koskaan korvaa** olemassa olevaa yritystä. Jos samanniminen yritys on jo olemassa, tuotu yritys lisätään niin, että sen nimen perässä on numero, esimerkiksi ”Northwind(1)”. Tarkista, että se on se, jonka haluat, poista sitten vanha ja nimeä uusi uudelleen.

Tuotu yritys saa nimensä tiedostosta. Kun varmuuskopio on tehty valinnalla `Timestamp`, yrityksen nimessä on siksi päivämäärä, esimerkiksi ”Northwind (2026-03-31)”, ja näet siitä, mitä kopiota katsot. Jos haluat päivämäärän pois, nimeä tiedosto uudelleen ennen tuontia tai käytä tuonnin jälkeen toimintoa `Rename`. Tositteisiin tulostuvaan nimeen tämä ei vaikuta: se on `Business Name` kohdassa `Settings` → `Business Details`.

Avaa tuotu yritys ja katso `Summary`, ennen kuin luotat siihen. Varmista sitten, että käytössä on vain yksi kopio. Kaksi lähes samannimistä yritystä johtaa helposti kirjauksiin väärässä yrityksessä.

Harjoittele palautusta kerran ennen kuin tarvitset sitä.

Managerin uudemmalla versiolla tehtyä varmuuskopiota ei voi avata vanhemmalla versiolla. Päivitä ensin Manager.

## Peruminen ilman varmuuskopiota

Yksittäisen virheen takia et välttämättä tarvitse varmuuskopiota lainkaan:

- **Muokkaa tai poista** virheellinen tapahtuma. Raportit korjautuvat itsestään.
- **Historia**, joka löytyy yrityksen oikeasta yläkulmasta, luettelee jokaisen muutoksen sekä sen tekijän ja ajankohdan ja näyttää, miltä tietue näytti aiemmin. Katso [Historia, päivitykset ja ylläpito](/admin/history-and-updates/).
- **Poistettua yritystä** ei hävitetä. Se siirtyy roskakoriin, josta voit palauttaa sen.

## Yrityksen poistaminen

Napsauta näytöllä `Businesses` painiketta `Remove Business`, valitse yritys ja vahvista. Yritys siirtyy roskakoriin.

Näet poistetut yritykset napsauttamalla roskakorin kuvaketta. Siellä voit palauttaa yrityksen toiminnolla `Restore Business`. Pysyvä poistaminen on mahdollista vasta, kun yritys on ollut roskakorissa yli 30 päivää.

## Pilviversio

Pilviversiossa palvelu huolehtii varmuuskopioista puolestasi. Voit silti ladata oman kopion toiminnolla `Backup`, ja se kannattaa tehdä jokaisen tilikauden päättyessä.

## Työpöytäversio: automaattinen kopio toiseen paikkaan

Työpöytäversio säilyttää kaikki yritykset yhdessä tietokansiossa. Jos siirrät tämän kansion pilvitallennuspalvelun synkronoimaan kansioon, jokainen muutos kopioituu automaattisesti pois tietokoneeltasi: katso [Yrityksen siirtäminen](/admin/moving-data/). Tämä on hyödyllinen lisäturva, mutta se ei korvaa päivättyjä varmuuskopioita, koska myös virhe synkronoituu.
