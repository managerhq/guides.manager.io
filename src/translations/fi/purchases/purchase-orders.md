---
title: "Ostotarjoukset, ostotilaukset ja tavaroiden vastaanotot"
description: "Pyydä toimittajilta hintoja, tee tilauksia ja kirjaa tavaroiden saapuminen erillään laskusta."
navTitle: "Tilaukset ja tavaroiden vastaanotot"
sourceHash: "a1ae255f2e3c"
---
Nämä kolme asiakirjaa ympäröivät ostolaskua. Mikään niistä ei vaikuta tileihisi.

| Asiakirja | Sanoo | Vaikuttaa tileihin | Vaikuttaa varastomääriin |
|---|---|---|---|
| Ostotarjous | ”Mitä tämä maksaisi?” tai ”Tätä toimittaja tarjosi” | Ei | Ei |
| Ostotilaus | ”Tilaamme tämän” | Ei | `Qty on order` |
| Ostolasku | ”Olemme toimittajalle velkaa” | Kyllä | Kyllä |
| Tavaroiden vastaanotto | ”Tavarat ovat saapuneet” | Ei | Kyllä |

Käytä vain sitä, mitä tarvitset. Yritys, joka ostaa suoraan tiskiltä, ei tarvitse niistä yhtäkään.

## Ketju

Jokaisen voi kopioida seuraavaksi toiminnolla `Copy to`:

1. Ostotarjous → `New Purchase Order`
2. Ostotilaus → `New Goods Receipt`, kun tavarat saapuvat
3. Ostotilaus → `New Purchase Invoice`, kun lasku saapuu

Uusi asiakirja linkitetään siihen, josta se luotiin.

`Copy to` toimii myös myynnistä ostoihin. Jos ostat tavarat vasta, kun asiakas on tilannut ne, avaa myyntitarjous, myyntitilaus tai myyntilasku ja valitse `Copy to` → `New Purchase Order`. Rivit siirtyvät mukana, ja sinä valitset toimittajan. Kun rivit tulevat usealta toimittajalta, kopioi kerran kutakin toimittajaa kohti ja poista rivit, jotka eivät koske häntä.

## Ostotarjoukset

Ota `Purchase Quotes` käyttöön. Käytä niitä toimittajien tarjousten kirjaamiseen tai tarjouspyynnön lähettämiseen.

Valitse `Request for quotation`, niin saat asiakirjan, jossa luetellaan haluamasi ilman hintoja ja jonka voit lähettää toimittajille.

Kun toimittaja vastaa, voit joko muokata pyyntöä, poistaa valinnan `Request for quotation` ja täyttää toimittajan hinnat, tai jättää pyynnön ennalleen ja kirjata toimittajan tarjouksen toisena ostotarjouksena. Jälkimmäisellä tavalla molemmat jäävät talteen.

| Tila | Milloin |
|---|---|
| `Active` | Avoin |
| `Accepted` | Siitä on luotu ostotilaus tai ostolasku |
| `Cancelled` | Valitsit kohdan `Cancelled` |

## Ostotilaukset

Ota `Purchase Orders` käyttöön. Napsauta `New Purchase Order`, kirjoita toimittaja ja rivit ja lähetä tilaus toimittajalle painikkeella `Email`, `PDF` tai `Print`.

| Sarake | Merkitys |
|---|---|
| `Order Amount` | Tilauksen arvo |
| `Invoice Amount` | Tilaukseen linkitettyjen ostolaskujen yhteissumma |
| `Invoice Status` | `Uninvoiced`, `Partially Invoiced` tai `Invoiced` |
| `Qty on order` | Varastonimikkeille: mitä on vielä tulossa |
| `Delivery Status` | `Pending`, kun `Qty on order` ei ole nolla, sen jälkeen `Delivered` |

Varastonimikkeitä koskeva ostotilaus kasvattaa näiden nimikkeiden arvoa `Qty on order`. Siitä näet, että tavaraa on tulossa, etkä tilaa vahingossa uudelleen.

Ostotilauksen riveille voi valita kentän `Project`. Välilehti [Projektit](/accountants/divisions-and-projects/) näyttää laskuttamattomat ostotilaukset sitoutuneina kustannuksina.

Valitse `Cancelled` tilaukselle, jota ei toimiteta.

## Tavaroiden vastaanotot

Tavaroiden vastaanotto kirjaa sen, että tavarat ovat fyysisesti saapuneet. Siinä on määrät mutta ei hintoja.

### Tarvitsenko tavaroiden vastaanottoja?

| Tilanteesi | Käytätkö tavaroiden vastaanottoja? |
|---|---|
| Sinulla ei ole varastoa | Et |
| Tavarat ja lasku saapuvat yhdessä tai lähes yhtä aikaa | Et. Valitse ostolaskuilla `Also acts as goods receipt` |
| Tavarat saapuvat ennen laskua tai sen jälkeen, ja sinun on tiedettävä, mitä ei ole saapunut | Kyllä |
| Sinulla on useita varaston sijainteja ja sinun on kirjattava, minne tavarat menivät | Kyllä |

::: warning Jos ostat varastonimikkeitä, valitse toinen näistä kahdesta
Varastonimikkeitä koskeva ostolasku tekee tavaroista Managerissa sinun omaisuuttasi mutta ei siirrä niitä hyllyysi. Ne odottavat kohdassa `Qty to receive`, kunnes kirjataan tavaroiden vastaanotto tai laskulla valitaan `Also acts as goods receipt`.

Jos et halua käyttää tavaroiden vastaanottoja, valitse ostolaskujen kohdassa `Form Defaults` valinta `Also acts as goods receipt`.
:::

### Tavaroiden vastaanoton luominen

Ota `Goods Receipts` käyttöön. Kopioi ostotilauksesta tai laskusta tai napsauta `New Goods Receipt`.

| Kenttä | Mitä kirjoitetaan |
|---|---|
| `Date` | Milloin tavarat saapuivat |
| `Reference` | Oma numerosi tai toimittajan lähetteen numero |
| `From` | Toimittaja |
| `To` | Varaston sijainti, johon tavarat menivät |
| Tilauksen ja laskun linkit | Ostotilaus ja ostolasku |
| Rivit | `Item`, `Qty` |

Se kasvattaa arvoa `Qty on hand` ja pienentää arvoa `Qty to receive`. Katso [Managerin seuraamat määrät](/inventory/quantities/).

## Vajaat toimitukset

Toimittaja lähettää 80 kappaletta tilatuista 100:sta.

1. Tavaroiden vastaanotto 80 kappaleelle. `Qty on hand` kasvaa 80:llä.
2. Jos toimittaja laskuttaa kaikki 100, `Qty to receive` näyttää 20, kunnes loput saapuvat.
3. Jos toimittaja laskuttaa vain 80, tilauksen tilana on `Partially Invoiced` ja `Qty on order` näyttää 20.
