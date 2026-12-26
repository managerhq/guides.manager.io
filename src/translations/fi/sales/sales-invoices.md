---
title: "Myyntilaskut"
description: "Luo lasku, ymmärrä lomakkeen jokainen valinta ja opi lukemaan laskujen tiloja."
sourceHash: "dc61139d94e2"
---
Myyntilasku kertoo asiakkaalle, paljonko hän on sinulle velkaa ja mihin mennessä. Kirjanpidossasi se tekee laskun päivämääränä kaksi asiaa: se kirjaa tulon, ja se kirjaa, että asiakas on sinulle velkaa.

::: note Maksettiinko heti? Et tarvitse laskua
Lasku on asiakkaalle, joka maksaa myöhemmin. Jos asiakas maksaa myyntihetkellä, kirjaa sen sijaan kuitti ja valitse sen rivillä myyntitilisi tai nimike: katso [Käteismyynti](/banking/receipts-and-payments/#a-cash-sale). Poikkeus on myynti, johon liittyy ennakonpidätys: sen on oltava lasku, vaikka se maksettaisiin heti.
:::

Ota `Customers` ja `Sales Invoices` käyttöön kohdasta `Customize`.

## Luo lasku

Avaa `Sales Invoices` ja napsauta `New Sales Invoice`.

### Lomakkeen yläosa

| Kenttä | Mitä syötetään |
|---|---|
| `Issue date` | Laskun päivämäärä. Tulo lasketaan tästä päivästä |
| `Due date` | `Immediate`, `Net` ja päivien määrä laskun päivämäärästä, tai `By` ja kiinteä päivämäärä |
| `Reference` | Laskun numero. Valitse `Automatic reference`, niin Manager käyttää suurinta jo käytettyä numeroa seuraavaa numeroa. Olemassa olevista viitteistä luetaan vain numerot, joten vältä automaattisen numeroinnin kanssa etuliitteitä, kuten INV-: katso [Luettelot ja massatyökalut](/customize/lists-and-bulk-tools/#reference-numbers) |
| `Customer` | Ketä laskutat. Asiakkaan maksuehto ja laskutusosoite täytetään |
| `Sales Quote`, `Sales Order` | Valinnaiset linkit tarjoukseen tai tilaukseen, josta tämä lasku syntyi. Näkyvät, kun olet valinnut asiakkaan |
| `Billing address` | Asiakkaan tiedoista. Voit muuttaa sitä tälle laskulle |
| `Exchange rate` | Vain asiakkaille, joilla on ulkomaan valuutta |
| `Description` | Valinnainen otsikko koko laskulle |

### Rivit

| Sarake | Mitä syötetään |
|---|---|
| `Item` | Varastonimike, ei-varastotuote tai tuotepaketti. Valinta täyttää kuvauksen, hinnan, tilin ja verokoodin |
| `Account` | Rivin tulotili. Täytetään, jos valitsit nimikkeen |
| `Description` | Mistä veloitat |
| `Qty` | Määrä |
| `Unit price` | Yhden kappaleen hinta |
| `Discount` | Näkyy, jos otat alennussarakkeen käyttöön. Prosentti tai summa |
| `Tax Code` | Näkyy, kun sinulla on alv-koodeja |
| `Project`, `Division` | Näkyvät, jos käytät niitä |

Rivin summa = `Qty` × `Unit price` − `Discount`. Lisää rivejä napsauttamalla `Add line`.

Sarakkeeseen `Discount` syötettyä alennusta ei kirjata omalle tililleen. Se pienentää riviä, joten tuloa kirjataan vähemmän, aivan kuin olisit kirjoittanut alemman hinnan. Jos haluat nähdä annetut alennukset omana lukunaan kirjanpidossasi, lisää sen sijaan erillinen rivi: valitse tili, esimerkiksi ”Annetut alennukset”, kuvaa alennus ja syötä se negatiivisena kenttään `Unit price`.

Nimikkeitä ei tarvita. Yksinkertaisessa yrityksessä riittää, että kirjoitat kuvauksen, valitset myyntitilisi ja syötät hinnan. Nimikkeet säästävät kirjoittamista, kun myyt samoja asioita toistuvasti: katso [Ei-varastotuotteet](#non-inventory-items) jäljempänä.

### Valinnat

Rivien alla on luettelo valintaruutuja. Kukin ottaa jonkin ominaisuuden käyttöön tälle laskulle.

| Valinta | Mitä se tekee |
|---|---|
| `Column` → `Line number`, `Description`, `Discount` | Näyttää nämä sarakkeet |
| `Amounts are tax inclusive` | Kirjoittamasi hinnat sisältävät jo veron. Jos valintaa ei ole, vero lisätään hintojen päälle |
| `Rounding` | Pyöristää laskun loppusumman. Erotus kirjataan tilille `Rounding expense` |
| `Withholding tax` | Asiakkaille, joiden on pidätettävä veroa maksaessaan sinulle. Katso [Ennakonpidätys](/tax/withholding-tax/) |
| `Early payment discount` | Tarjoaa alennuksen, jos lasku maksetaan tietyn päivien määrän kuluessa |
| `Late payment fees` | Veloittaa kuukausittaisen prosentin, jos lasku maksetaan myöhässä. Katso [Myöhästymismaksut ja käteisalennukset](/sales/late-fees-and-discounts/) |
| `Total amount in base currency` | Tulostaa valuuttamääräisiin laskuihin loppusumman myös omassa valuutassasi |
| `Custom title` | Korvaa yläreunan sanan ”Lasku” esimerkiksi sanalla ”Verolasku” |
| `Custom theme` | Käyttää eri asettelua. Katso [Teemat ja alatunnisteet](/customize/themes-and-footers/) |
| `Hide` → `Due date`, `Balance due` | Jättää ne pois tulostetusta laskusta |
| `Show item images`, `Show tax amount column` | Lisää ne tulostettuun laskuun |
| `Also acts as delivery note` | Laskuille, joissa on varastonimikkeitä: tavarat lähtevät varastostasi tällä laskulla. Katso [Managerin seuraamat määrät](/inventory/quantities/) |
| `Footers` | Alareunan teksti, esimerkiksi pankkiyhteystiedot |
| `Closed invoice` | Olemassa olevilla laskuilla. Piilottaa laskun luetteloista, joista valitaan lasku |

Napsauta `Create`. Näet valmiin laskun.

::: tip Aseta kerran
Jos teet samat valinnat jokaiselle laskulle, aseta ne oletuksiksi. Napsauta `Sales Invoices`-luettelossa `Form Defaults`, täytä lomake sellaiseksi, jollaisena uuden laskun pitää alkaa, ja napsauta `Update`. Tavallisimpia ovat automaattinen numerointi, maksuehto ja alatunnisteet. Katso [Luettelot ja massatyökalut](/customize/lists-and-bulk-tools/).
:::

## Aloita olemassa olevasta asiakirjasta

Laskua tarvitsee harvoin kirjoittaa alusta alkaen.

| Lähtökohta | Miten |
|---|---|
| Aiempi lasku samasta asiasta | Avaa se ja napsauta `Clone` |
| Tarjous, tilaus tai lähetysluettelo | Avaa se ja valitse `Copy to` → `New Sales Invoice`. Katso [Tarjoukset ja tilaukset](/sales/quotes-and-orders/) |
| Ostolasku tavaroista, jotka myyt edelleen | Avaa se ja valitse `Copy to` → `New Sales Invoice`. Rivit siirtyvät myyntihinnoillasi. Valitse asiakas |
| Laskutettava työaika ja kulut | `Customers`-välilehden sarakkeesta `Uninvoiced`. Katso [Laskutettava työaika ja kulut](/sales/billable-time/) |

::: tip Päivitä vanha hinta
Kloonatussa tai kopioidussa laskussa on sen asiakirjan hinnat, josta se on tehty. Jos olet sen jälkeen muuttanut nimikkeen hintaa, tyhjennä rivin kenttä `Item` ja valitse sama nimike uudelleen. Manager täyttää nimikkeen nykyisen hinnan sekä sen tavanomaisen kuvauksen, määrän ja verokoodin, joten tarkista ne sen jälkeen. Tämä toimii jokaisella lomakkeella, jolla on nimikkeitä.
:::

## Lähetä lasku

Laskun näkymässä:

- `Print` tulostaa sen.
- `PDF` lataa sen.
- `Email` lähettää sen PDF-liitteenä, kun [sähköposti](/customize/email/) on määritetty.

## Laskun vaikutus kirjanpitoosi

Lasku, jonka summa on 1,000 ja vero 10 %:

| Tili | Debet | Kredit |
|---|--:|--:|
| Myyntisaamiset (asiakas) | 1,100.00 | |
| Myyntilaskut | | 1,000.00 |
| Maksettava vero | | 100.00 |

Jos riveillä on varastonimikkeitä, näiden tavaroiden hankintameno siirtyy samana päivänä tililtä `Inventory on hand` tilille `Inventory - cost`. Katso [Varaston kustannuslaskenta](/inventory/costing/).

## Tilat

Sarake `Status` kertoo, missä vaiheessa kukin lasku on.

| Tila | Merkitys |
|---|---|
| `Coming due` | Maksamatta, eikä eräpäivä ole vielä mennyt |
| `Overdue` | Maksamatta, ja eräpäivä on mennyt |
| `Paid in full` | Maksettavaa ei ole jäljellä |
| `Overpaid` | Laskulle on saatu enemmän kuin sen loppusumma |

`Balance due` näyttää, paljonko on vielä maksamatta. Napsauttamalla sitä näet laskulle kohdistetut maksut ja hyvitykset. `Days to Due Date` ja `Days overdue` auttavat lajittelemaan kiireellisyyden mukaan.

Maksun kirjaaminen käsitellään oppaassa [Maksujen vastaanottaminen](/sales/getting-paid/).

## Laskun muuttaminen tai peruminen

- **Virhe, ennen kuin asiakas on toiminut laskun perusteella:** valitse `Edit` ja korjaa lasku.
- **Asiakas on jo saanut laskun:** jätä lasku ennalleen ja tee [hyvityslasku](/sales/credit-notes/), jotta sinun ja asiakkaan kirjanpidossa näkyvät samat asiakirjat.
- **Luotu vahingossa:** `Edit` ja sitten `Delete`. Laskua, jolle on kohdistettu maksu, ei voi poistaa ennen kuin maksua muutetaan.

Jos laskun päivämäärä on lukitulla kaudella, katso [Lukituspäivämäärä](/accountants/lock-date/).

## Ei-varastotuotteet

Jos laskutat samoja palveluja toistuvasti, luo ne kerran kohdassa `Settings` → `Non-inventory Items`. Kullakin on nimi, oletuskuvaus, myyntihinta, tulotili ja verokoodi. Kun valitset tuotteen riville, ne kaikki täytetään.

Ei-varastotuotteella ei ole varastomäärää eikä hankintamenoa. Varastossa pitämillesi tavaroille käytä [varastonimikkeitä](/inventory/basics/).

## Toistuvat laskut

Asiakkaalle, jolta laskutat saman summan joka kuukausi, perusta toistuva myyntilasku kohdassa `Settings` → `Recurring Transactions`, tai avaa olemassa oleva lasku ja valitse `Copy to` → `New Recurring Sales Invoice`. Katso [Toistuvat tapahtumat](/customize/recurring-transactions/).

## Hyödyllisiä raportteja

| Raportti | Näyttää |
|---|---|
| `Aged Receivables` | Maksamattomat laskut iän mukaan |
| `Sales Invoice Totals by Customer` | Kenelle myit jaksolla eniten |
| `Sales Invoice Totals by Item` | Mitä myit eniten |
| `Sales Invoice Totals by Custom Field` | Myynnit ryhmiteltyinä oman kenttäsi, esimerkiksi myyjän, mukaan |

Nämä kolme yhteismääräraporttia laskevat vain myyntilaskut. Kuittina ilman laskua kirjattu myynti ei ole niissä mukana, joten niiden summat voivat olla pienempiä kuin myyntitiliesi.

`Sales Invoice Totals by Custom Field` voi ryhmitellä laskun, laskurivin, asiakkaan, varastonimikkeen tai ei-varastotuotteen mukautetun kentän mukaan. Se kattaa useimmat kysymykset: myynti myyjittäin (kenttä laskulla), maittain (kenttä asiakkaalla), tuotemerkeittäin (kenttä nimikkeellä). Myynnit, joissa kenttä on tyhjä, jäävät pois raportista. Katso [Mukautetut kentät](/customize/custom-fields/).
