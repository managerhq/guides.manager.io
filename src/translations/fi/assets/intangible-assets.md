---
title: "Aineettomat hyödykkeet ja niiden poistot"
description: "Ohjelmistot, lisenssit, patentit ja liikearvo. Sama ajatus kuin käyttöomaisuudessa, mutta asioille, joita ei voi koskettaa."
navTitle: "Aineettomat hyödykkeet"
sourceHash: "d767ff305c8a"
---
Aineeton hyödyke on jotakin arvokasta, jolla ei ole fyysistä muotoa ja joka kestää yli vuoden: ostettu ohjelmisto, lisenssi, patentti, tavaramerkki, franchising-maksu tai yrityksen ostosta syntynyt liikearvo.

Käyttöomaisuushyödykkeen tavoin sen hankintameno jaetaan taloudelliselle käyttöajalle. Aineettomien hyödykkeiden kohdalla tästä jaksottamisesta käytetään poistojen sijaan myös nimitystä **amortisointi**. Kaikki muu toimii samalla tavalla.

| Käyttöomaisuus | Aineettomat hyödykkeet |
|---|---|
| Välilehti `Fixed Assets` | Välilehti `Intangible Assets` |
| Välilehti `Depreciation Entries` | Välilehti `Amortization Entries` |
| `Fixed assets, at cost` | `Intangible assets, at cost` |
| `Fixed assets, accumulated depreciation` | `Intangible assets, accumulated amortization` |
| `Fixed assets - depreciation` | `Intangible assets - amortization` |
| `Fixed assets - loss on disposal` | `Intangible assets - loss on disposal` |
| `Depreciation rate` | `Amortization rate` |
| `Depreciation Calculation Worksheet` | `Amortization Calculation Worksheet` |
| `Fixed Asset Summary` | `Intangible Asset Summary` |

## Vaiheet

1. Ota `Intangible Assets` ja `Amortization Entries` käyttöön kohdasta `Customize`.
2. Luo hyödyke: `New Intangible Asset`, ja täytä `Item name` ja `Amortization rate`.
3. Kirjaa hankinta maksulla tai ostolaskulla. Valitse rivillä `Intangible assets, at cost` ja sitten hyödyke.
4. Kirjaa poisto kunkin kauden lopussa toiminnolla `New Amortization Entry`, tai anna raportin `Reports` → `Amortization Calculation Worksheet` laskea se ja napsauta raportissa `New Amortization Entry`.
5. Kun hyödyke myydään tai sillä ei ole enää arvoa, muokkaa sitä, valitse `Disposed intangible asset` ja kirjoita päivämäärä. Jos myit sen, kirjaa ensin kuitti tilille `Intangible assets, at cost` → hyödyke, täsmälleen kuten käyttöomaisuushyödykkeellä.

Kunkin vaiheen yksityiskohdat löydät oppaasta [Käyttöomaisuus ja poistot](/assets/fixed-assets/), kun vaihdat nimet yllä olevan taulukon mukaan.

Jos omistit hyödykkeen jo ennen Managerin käyttöönottoa, kirjoita sen hankintameno ja siihen mennessä kertyneet poistot kohtaan `Settings` → `Starting Balances` → `Intangible Assets`.

::: note Hyödyke, joka ei syntynyt ostosta
Kaikkia aineettomia hyödykkeitä ei osteta yhdellä tapahtumalla. Osa ostamasi yrityksen hinnasta voi olla liikearvoa tai asiakasluettelo. Kehittämismenot, jotka kirjasit ensin kuluiksi, voidaan myöhemmin joutua aktivoimaan hyödykkeeksi, esimerkiksi patentiksi. Näissä tapauksissa summa siirretään [kirjanpitoviennillä](/accountants/journal-entries/): debet `Intangible assets, at cost` → hyödyke, kredit tili, jolla meno on nyt. Noudattamasi kirjanpitosäännökset ratkaisevat, milloin tämä on sallittua.
:::

## Mikä lasketaan aineettomaksi hyödykkeeksi

| Yleensä aineeton hyödyke | Yleensä kulu |
|---|---|
| Kertamaksulla ostettu ohjelmisto, jolla on monivuotinen lisenssi | Ohjelmistojen kuukausitilaukset |
| Patentti tai tavaramerkki, jonka hankkimisesta maksoit | Uusimismaksut |
| Useita vuosia kattava franchising- tai lisenssimaksu | Vuotuiset lisenssimaksut |
| Yrityksen oston yhteydessä maksettu liikearvo | Mainonta, koulutus |

Aineettomia hyödykkeitä koskevat kirjanpito- ja verosäännöt vaihtelevat. Kysy kirjanpitäjältäsi, mitkä menoistasi täyttävät ehdot.
