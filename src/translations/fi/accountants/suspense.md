---
title: "Aputili"
description: "Mikä Aputili on, mitkä asiat vievät sille summia ja miten se tyhjennetään."
sourceHash: "a7119c5a9774"
---
`Suspense` on tili, jolle Manager vie summan, kun se ei tiedä, minne summa kuuluu. Sen ansiosta voit tallentaa keskeneräisen työn ilman, että kirjanpito menee epätasapainoon.

Se näkyy `Summary`-välilehdellä otsikon `Equity` alla vain silloin, kun sillä on saldoa. **Valmiissa kirjanpidossa ei ole Aputili-riviä.**

Tiliä `Suspense` ei voi luoda, nimetä uudelleen, siirtää eikä poistaa, eikä sitä ole tilikartassa. Aina kun lomakkeen tyhjässä tilikentässä näkyy harmaalla `Suspense`, summa menee sinne, kunnes valitset jotakin.

## Mikä vie summia Aputilille

| Syy | Miten korjataan |
|---|---|
| Kuitin, maksun tai laskun rivillä ei ole valittu kenttää `Account` eikä kenttää `Item` | Avaa tosite ja valitse tili |
| Tuodut pankkitapahtumat, joita ei ole vielä luokiteltu | Luokittele ne: katso [Tiliotteiden tuonti](/banking/import-bank-statements/) |
| Rivi käyttää kontrollitiliä, mutta alatili puuttuu, esimerkiksi `Accounts receivable` ilman asiakasta tai `Fixed assets, at cost` ilman hyödykettä | Valitse asiakas, toimittaja, hyödyke, työntekijä tai muu alatili |
| Kirjanpitovienti, jonka debet ja kredit eivät täsmää | Korjaa vienti |
| Kuitti tai maksu, jolla on rastitettu `Fixed total` ja jonka rivien summa ei vastaa loppusummaa | Korjaa rivit tai loppusumma |
| Kuitti tai maksu, jolle ei ole valittu pankkitiliä | Valitse tili |
| Ei-varastotuote, jolle ei ole asetettu tiliä | Aseta nimikkeelle tili kohdassa `Settings` → `Non-inventory Items` |
| Palkkalaskelman kohde, jolle ei ole asetettu tiliä | Aseta tili kohdassa `Settings` → `Payslip Items` |
| Kululaskelma, jonka kentässä `Paid by` ei ole valittu mitään | Avaa kululaskelma ja valitse, kuka maksoi |

## Tyhjennä se

1. Napsauta `Summary`-välilehdellä tilin `Suspense` saldoa.
2. Manager luettelee jokaisen tapahtuman, joka vaikuttaa saldoon.
3. Avaa kukin painikkeella `Edit` ja täydennä se.

Kun viimeinenkin on korjattu, rivi katoaa.

::: warning Älä tyhjennä Aputiliä kirjanpitoviennillä
Kirjanpitovienti, joka siirtää saldon muualle, saa rivin katoamaan ja jättää jokaisen virheellisen tapahtuman ennalleen. Silloin sekä tase että tuloslaskelma ovat väärin, ja ongelmia on paljon vaikeampi löytää. Korjaa itse tapahtumat.
:::

::: tip Monta kerralla
Jos Aputilillä on kymmeniä tapahtumia samasta syystä, esimerkiksi satoja tuotuja pankkirivejä, älä korjaa niitä yksi kerrallaan. Käytä tuoduille riveille [pankkisääntöjä](/banking/bank-rules/) ja kaikkeen muuhun toimintoa `Batch Update`. Katso [Luettelot ja massatyökalut](/customize/lists-and-bulk-tools/).
:::

## Pitäisikö Aputilille koskaan kirjata tarkoituksella?

Joskus, hetkeksi. Jos rahaa saapuu etkä vielä tiedä, mistä se on, sen kirjaaminen ilman tiliä on parempi kuin arvaaminen: se jää tilille `Suspense`, josta et voi unohtaa sitä. Palaa asiaan ja korjaa se, kun tiedät.

Älä käytä sitä minkään pysyvänä paikkana, ja tyhjennä se ennen kuin laadit raportteja veroilmoitusta tai kirjanpitäjääsi varten.
