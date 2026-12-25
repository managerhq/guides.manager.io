---
title: "Pääomatilit"
description: "Seuraa, mitä kukin omistaja on sijoittanut yritykseen, nostanut siitä ja ansainnut."
sourceHash: "7187821dab87"
---
Pääomatili kirjaa yhden omistajan osuuden yrityksestä. Käytä sitä yksityisille elinkeinonharjoittajille, henkilöyhtiön yhtiömiehille ja muiden vastaavien omistajavetoisten yritysten jäsenille.

::: owner
Yritys ja sen omistaja ovat kirjanpidossa erillisiä, vaikka laki pitäisi niitä yhtenä. Kun siirrät omaa rahaasi yrityksen pankkitilille, yritys ei ole ansainnut sitä: se on sen sinulle velkaa. Kun nostat rahaa itsellesi, yritys ei ole kuluttanut sitä: se on palauttanut osan osuudestasi. Molemmat kirjataan pääomatilille.
:::

## Käyttöönotto

1. Ota `Capital Accounts` käyttöön kohdasta `Customize`.
2. Napsauta `New Capital Account` ja kirjoita omistajan nimi. Lisää yksi jokaiselle omistajalle.

Kaikki pääomatilit lasketaan yhteen taseen oman pääoman riville `Capital Accounts`. Kunkin tilin saldo näkyy välilehdellä `Capital Accounts`.

Tarvittava määrä riippuu yrityksestä: yksi yksityiselle elinkeinonharjoittajalle, yksi kullekin henkilöyhtiön yhtiömiehelle, yksi kullekin trustin edunsaajalle, yksi kullekin rahaston jäsenelle.

Voit nimetä taserivin uudelleen, esimerkiksi yksityisellä elinkeinonharjoittajalla nimelle ”Omistajan oma pääoma”. Muokkaa tiliä kohdassa `Settings` → `Chart of Accounts`.

Kun omistaja lähtee, hänen pääomatiliään ei voi poistaa, koska tapahtumat viittaavat siihen. Muokkaa tiliä ja valitse `Inactive`.

## Omistajan tapahtumien kirjaaminen

| Mitä tapahtui | Kirjaa | Rivi |
|---|---|---|
| Omistaja sijoittaa rahaa yritykseen | Kuitti | `Capital Accounts` → omistaja |
| Omistaja nostaa rahaa | Maksu | `Capital Accounts` → omistaja |
| Yritys maksaa omistajan yksityisen laskun | Maksu | `Capital Accounts` → omistaja |
| Omistaja maksaa yrityksen kulun omasta pussistaan | [Kululaskelma](/purchases/expense-claims/), jossa kentän `Paid by` arvona on omistaja | Kulutili |
| Omistaja ottaa varastosta tavaraa itselleen | [Varaston alaskirjaus](/inventory/locations-and-write-offs/) | Tili: `Capital Accounts` → omistaja |
| Maksu on osittain yksityinen, kuten puhelinlasku | Maksu, jossa on kaksi riviä | Kulutili yrityksen osuudelle, `Capital Accounts` → omistaja lopulle |

Mikään näistä ei ole tuloa tai kulua, joten mikään niistä ei muuta tulosta.

## Alatilit: mistä saldo koostuu

Pääomatilin saldo on yksi luku. Jos haluat nähdä, mistä se koostuu, käytä alatilejä. Siirry kohtaan `Settings` → `Capital subaccounts` ja luo esimerkiksi:

- Sijoitettu pääoma
- Yksityisotot
- Voitonjako

Samat alatilit koskevat jokaista pääomatiliä. Kun kirjaat tilille `Capital Accounts`, valitset omistajan ja alatilin.

`Reports` → `Capital Accounts Summary` näyttää kunkin omistajan alkusaldon, muutokset alatileittäin ja loppusaldon.

## Voitto

Voittoa ei lisätä pääomatileille automaattisesti. Se kertyy tilille `Retained earnings`.

- **Yksityinen elinkeinonharjoittaja:** voit jättää sen sinne. Oma pääoma on `Capital Accounts` plus `Retained earnings`, ja molemmat kuuluvat sinulle.
- **Henkilöyhtiö:** jaa voitto tilikauden lopussa yhtiömiesten kesken kirjanpitoviennillä. Näin voitto ei kasaudu tilille `Retained earnings` vuodesta toiseen, ja näet, kuinka suuri osa siitä kuuluu nyt kullekin yhtiömiehelle.

| Tili | Debet | Kredit |
|---|--:|--:|
| Kertyneet voittovarat | 60,000.00 | |
| Pääomatilit → Yhtiömies A → Voitonjako | | 36,000.00 |
| Pääomatilit → Yhtiömies B → Voitonjako | | 24,000.00 |

Katso [Tilikauden vaihde](/accountants/year-end/).

## Omistajan palkka

Monissa maissa yksityinen elinkeinonharjoittaja tai yhtiömies ei voi olla oman yrityksensä työntekijä, ja hänen nostamansa raha on yksityisottoa, ei palkkaa. Kirjaa se hänen pääomatililleen. Osakeyhtiön johtaja, joka on palkkalistoilla, on [työntekijä](/payroll/employees/). Kysy kirjanpitäjältäsi, kumpi koskee sinua.

## Osakeyhtiöt

Osakeyhtiön oma pääoma koostuu yleensä osakepääomasta ja kertyneistä voittovaroista, ei pääomatileistä. Luo tilikarttaan tili ”Osakepääoma” ryhmään `Equity`. Johtajan tai osakkaan lainatiliä varten käytä [erityistiliä](/assets/special-accounts/) tai velkatiliä.
