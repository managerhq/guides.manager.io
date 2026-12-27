---
title: "Lähetysluettelot"
description: "Kirjaa tavaroiden lähtö tiloistasi erillään niiden laskuttamisesta."
sourceHash: "e7ca13e9f2eb"
---
Lähetysluettelossa luetellaan asiakkaalle luovutetut tavarat. Siinä on määrät mutta ei hintoja. Se kulkee tavaroiden mukana, ja asiakas allekirjoittaa sen.

Managerissa lähetysluettelo muuttaa vain varastomääriä. Kirjanpitoosi se ei vaikuta koskaan.

## Tarvitsenko lähetysluetteloita?

| Tilanteesi | Käytätkö lähetysluetteloita? |
|---|---|
| Myyt palveluja | Et |
| Tavarat lähtevät laskutuksen yhteydessä tai lähes samaan aikaan | Et. Valitse sen sijaan laskuillasi `Also acts as delivery note` |
| Lähetät tavarat ennen laskutusta tai sen jälkeen ja sinun on tiedettävä, mitä on vielä toimittamatta | Kyllä |
| Sinulla on useita varastoja ja sinun on kirjattava, mistä varastosta tavarat lähtivät | Kyllä |

::: warning Jos myyt varastonimikkeitä, valitse jompikumpi tapa
Varastonimikkeitä sisältävä lasku ei Managerissa yksinään ota tavaroita hyllystäsi. Se kirjaa, että olet asiakkaalle velkaa tavaroita (`Qty to deliver`). Tavarat poistuvat määrästä `Qty on hand`, kun syötät lähetysluettelon tai kun laskulla on valittuna `Also acts as delivery note`.

Jos et tee kumpaakaan, `Qty on hand` ei koskaan pienene. Jos et halua käyttää lähetysluetteloita, valitse myyntilaskujen kohdassa `Form Defaults` asetus `Also acts as delivery note`, jolloin se on päällä jokaisessa uudessa laskussa.
:::

## Luo lähetysluettelo

Ota `Delivery Notes` käyttöön. Tavallisesti lähetysluettelo tehdään laskulta tai myyntitilaukselta: avaa se ja valitse `Copy to` → `New Delivery Note`.

| Kenttä | Mitä syötetään |
|---|---|
| `Delivery date` | Milloin tavarat lähtivät |
| `Reference` | Lähetysluettelon numero |
| `From` | Varaston sijainti, josta tavarat lähtivät |
| `To` | Asiakas |
| `Order number`, `Invoice number` | Linkit myyntitilaukseen ja myyntilaskuun |
| `Delivery address` | Asiakkaan tiedoista |
| Rivit | `Item`, `Description`, `Qty` |

Hyvä tietää lomakkeesta:

- `Delivery address` täytetään vain, jos asiakkaan tiedoissa on `Delivery address`. Manager ei käytä sen puuttuessa laskutusosoitetta, joten kirjoita osoite, jos kenttä on tyhjä.
- Lähetysluettelo ottaa tavarat yhdestä varaston sijainnista. Jos tavaraa lähtee kahdesta sijainnista, tarvitaan kaksi lähetysluetteloa.
- Myyntitilaukseen johtavan linkin avulla Manager vapauttaa tilauksen määrän `Qty reserved` ja päättelee sen kohdan `Status`. `Copy to` täyttää linkit puolestasi. Jos kirjoitat lähetysluettelon alusta alkaen itse, valitse myös tilaus ja lasku itse.
- `Custom title` antaa asiakirjalle toisen nimen, esimerkiksi ”Pakkausluettelo”.
- Asiakkaalta palaavat tavarat: syötä [hyvityslaskun](/sales/credit-notes/) pariksi lähetysluettelo, jossa `Qty` on negatiivinen, ellei hyvityslaskulla ole valittuna `Also acts as delivery note`.

## Mitä se tekee

Jokaiselle lähetysluettelon varastonimikkeelle:

- `Qty on hand` pienenee.
- `Qty to deliver` pienenee, jos asiakasta on jo laskutettu tavaroista.
- `Qty to invoice` kasvaa, jos ei ole. Se pienenee jälleen, kun laskutat asiakasta.

`Qty owned` ei muutu: omistusoikeus siirtyy asiakkaalle laskun myötä, ei toimituksen myötä. Tämä selitetään itse kokeiltavan esimerkin avulla oppaassa [Managerin seuraamat määrät](/inventory/quantities/).

## Katso, mitä on vielä toimittamatta

- `Customers`-välilehti, sarake `Qty to deliver`: napsauta lukua nähdäksesi nimikkeet.
- `Inventory Items`-välilehti, sarake `Qty to deliver`: napsauta lukua nähdäksesi asiakkaat.
- `Sales Orders`-välilehti, sarake `Qty reserved`: tilauksilla olevat tavarat, joita ei ole laskutettu eikä toimitettu.

## Katso, mitä on vielä laskuttamatta

Tavarat, jotka toimitit ennen laskutusta, unohtuvat helposti. Manager pitää ne näkyvissä:

- `Customers`-välilehti, sarake `Qty to invoice`: napsauta lukua nähdäksesi nimikkeet.
- `Inventory Items`-välilehti, sarake `Qty to invoice`: napsauta lukua nähdäksesi asiakkaat.
