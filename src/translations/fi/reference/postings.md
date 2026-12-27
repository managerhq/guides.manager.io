---
title: "Mitä kukin tapahtuma kirjaa"
description: "Hakuopas: debet- ja kredit-kirjaukset, jotka Manager johtaa kustakin asiakirjatyypistä, mukaan lukien veron, varaston ja ulkomaan valuutan vaikutukset."
sourceHash: "68c539744401"
---
Manager tallentaa asiakirjat ja johtaa pääkirjan niistä. Tällä sivulla luetellaan, mitä kukin asiakirja kirjaa. Käytä sitä, kun haluat ennakoida asiakirjan vaikutuksen, selittää jonkin luvun tai kirjoittaa ohjelmistoa, joka luo asiakirjoja [API-rajapinta](/admin/api/)-rajapinnan kautta.

Merkintätavat:

- **D** on debet, **K** kredit.
- Kirjaukset päivätään asiakirjan päivämäärälle, ellei toisin mainita.
- ”Rivin tili” tarkoittaa rivillä valittua tiliä tai tiliä, joka seuraa rivin nimikkeestä.
- Kontrollitilit kirjataan aina yhdessä alatilinsä kanssa: asiakas, toimittaja, työntekijä, omaisuuserä ja niin edelleen.
- Summat muunnetaan perusvaluutaksi asiakirjan valuuttakurssilla.

## Asiakirjat, jotka eivät kirjaa mitään

Nämä tallentavat aikomuksia tai fyysisiä siirtoja. Ne eivät koskaan vaikuta tilin saldoon.

| Asiakirja | Vaikutus |
|---|---|
| Tarjous, ostotarjous | Ei mitään |
| Myyntitilaus | `Qty reserved` |
| Ostotilaus | `Qty on order` |
| Lähetysluettelo | `Qty on hand` pienenee. `Qty to deliver` pienenee, tai `Qty to invoice` kasvaa, jos tavaroita ei ole vielä laskutettu |
| Tavaroiden vastaanotto | `Qty on hand` kasvaa. `Qty to receive` pienenee, tai `Qty awaiting invoice` kasvaa, jos tavaroita ei ole vielä laskutettu |
| Varaston siirto | `Qty on hand` siirtyy sijaintien välillä |

Katso [Managerin seuraamat määrät](/inventory/quantities/).

## Pankki ja kassa

### Kuitti

| | Tili |
|---|---|
| D | Pankki- tai käteistili (tilin `Cash & cash equivalents` sisällä), kokonaissummalla |
| K | Rivin tili, kunkin rivin nettosummalla |
| K | Verokoodin tili (yleensä `Tax payable`), kunkin rivin verolla |

Lisävaikutukset:

- Rivi, jolla on varastonimike, on käteismyynti: se kirjaa myös kohdassa Myyntilasku esitetyn myynnin hankintamenon kirjausparin ja pienentää määriä `Qty on hand` ja `Qty owned`.
- Rivi, jolla ei ole tiliä, kirjataan tilille `Suspense`.
- Kun `Fixed total` on käytössä, kokonaissumman ja rivien välinen ero kirjataan tilille `Suspense`.

### Maksu

| | Tili |
|---|---|
| D | Rivin tili, kunkin rivin nettosummalla |
| D | Verokoodin tili, kunkin rivin verolla |
| K | Pankki- tai käteistili, kokonaissummalla |

Rivi, jolla on varastonimike, kirjataan tilin `Inventory on hand` debetiin, ja se kasvattaa määriä `Qty on hand` ja `Qty owned`.

### Tilisiirto

| | Tili |
|---|---|
| D | Pankkitili, jolle raha saapuu |
| K | Pankkitili, jolta raha maksetaan |

Kirjaukset tehdään suoraan näille kahdelle pankkitilille. Tiliä `Inter Account Transfers` käytetään vain, kun siirto kirjataan erillisenä maksuna ja kuittina, jotka kumpikin kohdistetaan sille: katso [Siirrot omien tilien välillä](/banking/transfers/).

### Pankkitäsmäytys

Ei kirjaa mitään. Se vertaa tiliotteen saldoa selvitettyihin tapahtumiin.

## Myynti

### Myyntilasku

| | Tili |
|---|---|
| D | `Accounts receivable` (asiakas, tämä lasku), kokonaissummalla |
| K | Rivin tili, kunkin rivin nettosummalla. Varastonimikkeellä: `Inventory - sales` tai nimikkeen oma tulotili |
| K | Verokoodin tili, verolla |

Lisäksi jokaisesta rivistä, jolla on varastonimike:

| | Tili | Summa |
|---|---|---|
| D | `Inventory - cost` tai nimikkeen oma kulutili | Määrä × nimikkeen yksikkökustannus laskun päivänä |
| K | `Inventory on hand` | Sama |

Valinnat:

| Valinta | Kirjaus |
|---|---|
| `Rounding` | Pyöristysero tilille `Rounding expense` |
| `Withholding tax` | D `Withholding tax receivable` (asiakas), K `Accounts receivable`, pidätetyllä summalla |

Määrät: `Qty owned` pienenee. `Qty to deliver` kasvaa, tai `Qty on hand` pienenee, jos `Also acts as delivery note` on rastitettu. Jos tavarat toimitettiin ennen laskua, `Qty to invoice` pienenee eikä `Qty to deliver` muutu.

### Hyvityslasku

Myyntilaskun vastakohta.

| | Tili |
|---|---|
| D | Rivin tili, netto |
| D | Verokoodin tili, vero |
| K | `Accounts receivable` (asiakas; valittu lasku tai automaattisesti kohdistettu) |

Varastonimikkeistä: D `Inventory on hand`, K `Inventory - cost`, hyvityslaskun päivän yksikkökustannuksella.

### Myöhästymismaksu

| | Tili |
|---|---|
| D | `Accounts receivable` (asiakas, kyseinen lasku) |
| K | `Late payment fees` |

### Laskutettava työaika

| Milloin | D | K |
|---|---|---|
| Syötetty | `Billable time` (asiakas) | `Billable time - movement` |
| Laskutettu, laskun päivänä | `Billable time - movement` | `Billable time` (asiakas) |
| | (ja laskurivi kirjataan tilin `Billable time - invoiced` kreditiin) | |
| Alaskirjattu, alaskirjauksen päivänä | `Billable time - movement` | `Billable time` (asiakas) |

### Ennakonpidätysveron kuitti

| | Tili |
|---|---|
| D | `Withholding tax` |
| K | `Withholding tax receivable` (asiakas) |

## Ostot

### Ostolasku

| | Tili |
|---|---|
| D | Rivin tili, netto. Varastonimikkeellä: `Inventory on hand` |
| D | Verokoodin tili, vero |
| K | `Accounts payable` (toimittaja, tämä lasku), kokonaissummalla |

Valinnat:

| Valinta | Kirjaus |
|---|---|
| `Freight-in` | Rahtisumma lisätään varastoriveille niiden arvon suhteessa |
| `Withholding tax` | D `Accounts payable`, K `Withholding tax payable` (toimittaja) |

Määrät: `Qty owned` kasvaa. `Qty to receive` kasvaa, tai `Qty on hand` kasvaa, jos `Also acts as goods receipt` on rastitettu. Jos tavarat vastaanotettiin ennen laskua, `Qty awaiting invoice` pienenee eikä `Qty to receive` muutu.

### Veloitusilmoitus

Ostolaskun vastakohta: D `Accounts payable`; K rivin tili tai `Inventory on hand`; K vero.

### Kululaskelma

| | Tili |
|---|---|
| D | Rivin tili, netto |
| D | Verokoodin tili, vero |
| K | Riippuu kentästä `Paid by`: työntekijä → `Employee clearing account`; pääomatili → `Capital Accounts`; kulukorvauksen maksaja → `Expense claims` |

## Palkat

### Palkkalaskelma

| | Tili | Summa |
|---|---|---|
| D | Kunkin ansiokohteen kulutili | Ansiot |
| K | Kunkin vähennyserän tili | Vähennykset |
| K | `Employee clearing account` (työntekijä) | Nettopalkka = ansiot − vähennykset |
| D | Kunkin työnantajan maksun kohteen kulutili | Työnantajan maksut |
| K | Kunkin työnantajan maksun kohteen velkatili | Työnantajan maksut |

## Omaisuus

### Käyttöomaisuuden poistokirjaus

| | Tili |
|---|---|
| D | `Fixed assets - depreciation` tai hyödykkeen oma kulutili |
| K | `Fixed assets, accumulated depreciation` (hyödyke) |

### Aineettomien hyödykkeiden poistokirjaus

| | Tili |
|---|---|
| D | `Intangible assets - amortization` |
| K | `Intangible assets, accumulated amortization` (hyödyke) |

### Käyttöomaisuushyödykkeen tai aineettoman hyödykkeen luovutus

Ei ole asiakirja: se seuraa siitä, että rastitat hyödykkeellä luovutusta koskevan valintaruudun. Luovutuspäivänä:

| | Tili | Summa |
|---|---|---|
| D | Poistokertymä (hyödyke) | Poistokertymä |
| D | `Fixed assets - loss on disposal` tai valittu tili | Kirjanpitoarvo |
| K | `Fixed assets, at cost` (hyödyke) | Hankintameno |

Myyntitulot, jotka on kirjattu hyödykkeen hankintamenoa vastaan ja päivätty viimeistään luovutuspäivälle, pienentävät luovutustappioksi menevää summaa. Katso [Käyttöomaisuus ja poistot](/assets/fixed-assets/).

## Varasto

### Varaston alaskirjaus

| | Tili | Summa |
|---|---|---|
| D | Valittu alaskirjaustili (oletus: varaston alaskirjausten kulutili) | Määrä × yksikkökustannus kyseisenä päivänä |
| K | `Inventory on hand` | Sama |

### Tuotantotilaus

| | Tili | Summa |
|---|---|---|
| K | `Inventory on hand`, kustakin materiaalista | Määrä × yksikkökustannus |
| K | Kukin lisätty varastoon kuulumattomien kustannusten tili | Syötetty summa |
| D | `Inventory on hand`, valmiista nimikkeestä | Edellisten yhteissumma |

### Yksikkökustannus

Jokainen yllä mainittu ”yksikkökustannus” on nimikkeen merkintä kohdassa `Settings` → `Inventory Unit Costs`, ja niistä se, jonka päivämäärä on viimeisin tapahtumapäivää edeltävä tai sama kuin tapahtumapäivä. Jos merkintää ei ole, kustannus on nolla. Katso [Varaston kustannuslaskenta](/inventory/costing/).

## Kirjanpitovienti

Täsmälleen syötetyt debet- ja kredit-kirjaukset sekä verorivit, jos käytössä on verokoodi. Jos vienti ei ole tasan, erotus kirjataan tilille `Suspense`.

## Alkusaldot

Kukin alkusaldo kirjataan omalle tililleen, ja sen vastakirjaus tulee tililtä `Retained earnings`. Alkusaldot ovat ennen kaikkia päivättyjä tapahtumia. Katso [Alkusaldot](/accountants/starting-balances/).

## Vero

| Rivillä | Kirjaus |
|---|---|
| Veroton summa | Netto rivin tilille; vero lisätään ja kirjataan verokoodin tilille |
| Verollinen summa | Vero = summa ÷ (100 + verokanta) × verokanta, joka erotetaan summasta; loput rivin tilille |
| Koodi, jossa on `Reverse charged` | Vero kirjataan kahdesti, debetiin ja kreditiin, jolloin nettovaikutus on nolla |
| Koodi, jossa on `Pass-through (100%)` | Rivin koko summa verokoodin tilille |
| Koodi, jossa on useita verokantoja | Kukin osa omalle tililleen |

## Kirjaukset, jotka Manager lisää raportoitaessa

Näitä ei tallenneta, eivätkä ne liity mihinkään asiakirjaan. Ne lasketaan joka kerta, kun raportti ajetaan.

| Kirjaus | Mitä se tekee | Katso |
|---|---|---|
| Voitto omaan pääomaan | Jokainen tulo- tai kulutilin kirjaus lasketaan mukaan myös taseen tilille `Retained earnings` | [Tilikauden vaihde](/accountants/year-end/) |
| Ulkomaan valuutan uudelleenarvostus | Muuntaa jokaisen valuuttamääräisen saldon viimeisimmällä kurssilla, joka on voimassa raportin päivänä tai sitä ennen; erotus tilille `Foreign exchange gains (losses)` | [Kurssivoitot ja -tappiot](/currencies/gains-and-losses/) |
| Sijoitusten uudelleenarvostus | Arvostaa jokaisen sijoituksen uudelleen: määrä × viimeisin markkinahinta; erotus tilille `Investment gains (losses)` | [Sijoitukset](/assets/investments/) |
| Negatiivinen varasto | Siirtää niiden nimikkeiden arvon, joiden omistettu määrä on nolla tai negatiivinen, tililtä `Inventory on hand` tilille `Negative inventory clearing` | [Varasto-ongelmat](/inventory/troubleshooting/) |
| Laskujen automaattinen kohdistus | Kohdistaa kuitit, maksut ja hyvitykset, joissa ei ole nimetty laskua, laskuihin eräpäivän mukaisessa järjestyksessä | [Maksujen vastaanottaminen](/sales/getting-paid/) |
| Maksuperuste | Kun raportissa käytetään valintaa `Cash basis`: poistaa kunkin laskun tuloista, kuluista ja verosta maksamatta olevan osuuden | [Voitto ei ole rahaa](/concepts/profit-vs-cash/) |
| Osastojenvälinen laina | Tasapainottaa kunkin osaston, kun tapahtuma ulottuu useaan osastoon | [Osastot ja projektit](/accountants/divisions-and-projects/) |
