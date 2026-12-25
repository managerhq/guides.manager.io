---
title: "Sijoitukset"
description: "Kirjaa yrityksen omistamat osakkeet ja muut arvopaperit ja esitä ne markkina-arvoon."
sourceHash: "7a347889c95d"
---
Välilehti `Investments` on yrityksen omistamia arvopapereita varten: osakkeita, rahasto-osuuksia, joukkovelkakirjoja. Manager seuraa kunkin määrää ja esittää ne taseessa markkina-arvoonsa.

Se ei ole tarkoitettu määräaikaistalletuksille tai säästötileille, jotka ovat [pankkitilejä](/banking/bank-accounts/), eikä yrityksen omille laitteille, jotka ovat [käyttöomaisuutta](/assets/fixed-assets/).

## Käyttöönotto

1. Ota `Investments` käyttöön kohdasta `Customize`.
2. Napsauta `New Investment`. Täytä `Name` ja halutessasi `Code`, esimerkiksi kaupankäyntitunnus.

Näkyviin tulee kaksi tiliä: `Investments` (varat) ja `Investment gains (losses)` (tulot).

## Ostaminen

Kirjaa maksu.

1. Ota määräsarake käyttöön: valitse `Column` → `Qty`.
2. Valitse rivillä tili `Investments` ja sitten sijoitus.
3. Kirjoita ostettu `Qty` ja hinta.

## Myyminen

Kirjaa kuitti samalla tavalla: tili `Investments`, sijoitus, myyty `Qty` ja hinta. Kirjoita määrä positiivisena lukuna. Maksu lisää omistamiesi osuuksien määrää ja kuitti vähentää sitä.

## Välityspalkkiot ja muut maksut

Myynnistä peritty palkkio pienentää saamaasi rahamäärää. Lisää se kuitille toisena rivinä kulutilille, esimerkiksi ”Välityspalkkiot”, **negatiivisena** summana.

::: example
Myyt 10 osaketta hintaan 75.00, ja välittäjä pidättää 15.00. Kuitilla on rivi, jolla on 10 osaketta hintaan 75.00 tilille `Investments`, ja rivi −15.00 tilille ”Välityspalkkiot”. Loppusumma 735.00 on se, mikä saapuu pankkitilillesi.
:::

Ostosta peritty palkkio on maksun toinen, positiivinen rivi. Se, kirjataanko se kulutilille vai lisätäänkö se sijoituksen hankintamenoon kirjaamalla se tilille `Investments` → sijoitus, riippuu vero- ja kirjanpitosäännöistäsi. Kysy kirjanpitäjältäsi.

## Markkinahinnat

Siirry kohtaan `Settings` → `Investment Market Prices` ja napsauta `New Investment Market Price`. Täytä `Date`, `Investment` ja yksikköhinta. Jos hinta on noteerattu ulkomaan valuutassa, valitse valuutta.

Lisää hinta aina, kun haluat arvostuksen päivittyvän: esimerkiksi jokaisen kuukauden tai vuoden lopussa.

## Miten sijoitukset arvostetaan

Tase näyttää kunkin sijoituksen arvona **määrä × viimeisin markkinahinta** raportin päivänä tai sitä ennen.

Tämän arvon ja maksamasi hinnan erotus kirjautuu tuloslaskelman riville `Investment gains (losses)`. Kuten ulkomaan valuuttojen kohdalla, Manager laskee tämän aina, kun raportti ajetaan. Arvonmuutosta ei koskaan kirjata käsin.

Välilehti `Investments` näyttää kullekin sijoitukselle sarakkeet `Qty`, `Market price` ja `Market value`.

::: example
Ostat 100 osaketta hintaan 20.00: hankintameno 2,000. Vuoden lopussa markkinahinta on 23.00.

- Tase: `Investments` 2,300.
- Tuloslaskelma: `Investment gains (losses)` 300.

Seuraavana vuonna myyt kaikki 100 hintaan 22.00 ja saat 2,200. Tuo vuosi näyttää 100:n tappion. Kahden vuoden aikana voittoa on 200, ja sen verran todella ansaitsit.
:::

`Reports` → `Realized investment gains (losses)` näyttää sen osan voitoista, joka syntyi todellisista myynneistä.

Kunnes sijoitukselle on olemassa markkinahinta, jonka päivämäärä on raportin päivä tai sitä aiempi, sijoitus esitetään siitä maksamallasi hinnalla.

## Osingot ja korot

Kirjaa kuitti tulotilille, esimerkiksi ”Osinkotuotot”. Se ei muuta sijoituksen määrää eikä arvoa.
