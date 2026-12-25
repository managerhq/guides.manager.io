---
title: "Managerin seuraamat määrät"
navTitle: "Määrätyypit"
description: "Varastossa oleva määrä, Omistettu määrä, Toimitettava määrä, Vastaanotettava määrä, Varattu määrä ja muut. Mitä kukin tarkoittaa, mikä sitä muuttaa, ja simulaattori, jolla voit kokeilla."
sourceHash: "7a78d14c9cc2"
---
Useimmat varastojärjestelmät pitävät nimikettä kohden yhtä lukua: kuinka monta niitä on. Manager pitää useita, koska kysymykseen ”kuinka monta meillä on?” on enemmän kuin yksi rehellinen vastaus.

Oletetaan, että laskutit eilen asiakkaalta 10 tuolia ja tuolit ovat yhä varastossasi odottamassa kuriiria. Kuinka monta tuolia sinulla on? Kymmenen seisoo varastossa. Yksikään niistä ei ole sinun. Manager näyttää molemmat tosiasiat.

## Kaksi kysymystä

**Kuka sen omistaa?** Omistus vaihtuu **laskuilla**. Ostolasku tekee tavaroista sinun. Myyntilasku tekee niistä asiakkaan. Kirjanpitosi kannalta merkitystä on omistuksella: taseesi varaston arvo on sen arvo, mitä omistat.

**Missä se on?** Paikka vaihtuu **tavaroiden vastaanotoilla ja lähetysluetteloilla**. Tavaroiden vastaanotto tuo tavarat hyllyllesi. Lähetysluettelo vie ne sieltä pois. Näissä asiakirjoissa ei ole rahaa, eivätkä ne koskaan vaikuta kirjanpitosi tileihin.

Näiden kahden kysymyksen välinen ero antaa vielä kaksi lukua: omistamasi tavarat, jotka eivät ole saapuneet, ja hyllylläsi olevat tavarat, jotka eivät enää ole sinun.

## Määräsarakkeet

Napsauta `Inventory Items`-välilehdellä `Edit columns`, niin saat ne näkyviin.

| Sarake | Merkitys | Miten se lasketaan |
|---|---|---|
| `Qty on hand` | Fyysisesti hallussasi | Vastaanotetut tavarat miinus toimitetut tavarat |
| `Qty to receive` | Sinua on laskutettu, mutta tavarat eivät ole saapuneet | Ostolaskut miinus tavaroiden vastaanotot |
| `Qty to deliver` | Olet laskuttanut, mutta et ole luovuttanut tavaroita | Myyntilaskut miinus lähetysluettelot |
| `Qty owned` | Mikä kuuluu sinulle | `Qty on hand` + `Qty to receive` − `Qty to deliver` |
| `Qty reserved` | Luvattu myyntitilauksilla, joita ei ole vielä laskutettu eikä toimitettu | Myyntitilauksista |
| `Qty available` | Minkä voisit vielä luvata uudelle asiakkaalle | `Qty on hand` − `Qty to deliver` − `Qty reserved` |
| `Qty on order` | Ostotilauksilla, joita ei ole vielä laskutettu eikä vastaanotettu | Ostotilauksista |
| `Qty to be available` | Minkä pystyt myymään, kun kaikki tulossa oleva on saapunut | `Qty available` + `Qty to receive` + `Qty on order` |
| `Qty desired` | Varastotaso, jonka haluat pitää | Nimikkeelle asetettu tilauspiste (näytöllä ”Uudelleenjärjestyspiste”) |
| `Qty to order` | Kuinka monta pitää ostaa, jotta pääset takaisin haluttuun tasoon | `Qty desired` − `Qty to be available`, kun tulos on suurempi kuin nolla |

Muista tämä:

**Omistettu määrä = Varastossa oleva määrä + Vastaanotettava määrä − Toimitettava määrä**

## Kokeile

Kirjaa asiakirjoja yhdelle nimikkeelle ja seuraa lukuja.

Esimerkki alkaa neljällä tärkeimmällä asiakirjalla ja neljällä tärkeimmällä määrällä. Napsauta ostolaskua, tavaroiden vastaanottoa, myyntilaskua ja lähetysluetteloa ja kokeile niitä sitten eri järjestyksessä: toimita ennen kuin laskutat, tai laskuta ennen kuin tavarat saapuvat.

Kun tämä on selvää, tuo esimerkin yläreunan ”+ Lisää” -painikkeella mukaan laskut, jotka siirtävät varastoa yhdessä vaiheessa, sitten tilaukset ja sitten täydennystilaukset.

<div data-widget="inventory-qty"></div>

## Mitä kukin asiakirja muuttaa

`q` on rivin määrä. Viiva tarkoittaa, ettei muutosta ole.

| Asiakirja | Omistettu | Varastossa | Vastaanotettava | Toimitettava | Varattu | Tilauksessa |
|---|---|---|---|---|---|---|
| Ostotilaus | – | – | – | – | – | +q |
| Ostolasku | +q | – | +q | – | – | −q, jos linkitetty tilaukseen |
| Ostolasku, jossa on valittu `Also acts as goods receipt` | +q | +q | – | – | – | −q, jos linkitetty |
| Tavaroiden vastaanotto | – | +q | −q | – | – | −q, jos linkitetty eikä vielä laskutettu |
| Veloitusilmoitus (palautus toimittajalle) | −q | – | −q | – | – | – |
| Veloitusilmoitus, jossa on valittu `Also acts as goods receipt` | −q | −q | – | – | – | – |
| Myyntitilaus | – | – | – | – | +q | – |
| Myyntilasku | −q | – | – | +q | −q, jos linkitetty tilaukseen | – |
| Myyntilasku, jossa on valittu `Also acts as delivery note` | −q | −q | – | – | −q, jos linkitetty | – |
| Lähetysluettelo | – | −q | – | −q | −q, jos linkitetty eikä vielä laskutettu | – |
| Hyvityslasku (palautus asiakkaalta) | +q | – | – | −q | – | – |
| Hyvityslasku, jossa on valittu `Also acts as delivery note` | +q | +q | – | – | – | – |
| Kuitti, jonka rivillä nimike on (käteismyynti) | −q | −q | – | – | – | – |
| Maksu tai kululaskelma, jossa nimike on (käteisosto) | +q | +q | – | – | – | – |
| Varaston alaskirjaus | −q | −q | – | – | – | – |
| Varastonsiirto | – | −q yhdessä sijainnissa, +q toisessa | – | – | – | – |
| Tuotantotilaus | Valmis nimike +, materiaalit − | Sama | – | – | – | – |

Käteismyynnit ja käteisostot siirtävät tavarat heti: ”toimitettava”-vaihetta ei ole, kun asiakas kävelee ulos tavarat mukanaan.

### Miten tilaukset vapautuvat

Tilausrivi lakkaa olemasta varattu tai tilauksessa heti, kun se **joko** laskutetaan **tai** toimitetaan, kumpi sitten tapahtuukin ensin. Siitä lähtien määrää seurataan sarakkeessa `Qty to deliver` tai `Qty to receive`, tai se on yksinkertaisesti poissa.

Jotta tämä toimisi, laskun tai lähetysluettelon on oltava linkitetty tilaukseen. Näin on, kun luot sen tilauksesta toiminnolla `Copy to` tai valitset tilauksen sen lomakkeella.

## Valintaruutu, joka ratkaisee kaiken

Myyntilaskulla: `Also acts as delivery note`.
Ostolaskulla: `Also acts as goods receipt`.

| | Ruutu valittu | Ruutu valitsematta |
|---|---|---|
| Myyntilasku | Tavarat poistuvat sarakkeesta `Qty on hand` heti | Tavarat pysyvät varastossa ja näkyvät sarakkeessa `Qty to deliver`, kunnes syötät lähetysluettelon |
| Ostolasku | Tavarat lisätään sarakkeeseen `Qty on hand` heti | Tavarat näkyvät sarakkeessa `Qty to receive`, kunnes syötät tavaroiden vastaanoton |

Tämä valitaan jokaisella asiakirjalla erikseen; se ei ole yrityksen tai nimikkeen asetus. Manager ei katso, onko `Delivery Notes`- tai `Goods Receipts` -välilehti käytössä.

::: warning Yleisin varastovirhe
Jos et koskaan valitse ruutua etkä koskaan syötä lähetysluetteloita tai tavaroiden vastaanottoja, `Qty on hand` pysyy lähtötasollaan, kun taas `Qty to deliver` ja `Qty to receive` kasvavat rajatta. `Qty owned` on silti oikein.

Päätä, kummalla tavalla työskentelet, ja aseta se sitten kohdassa `Form Defaults`:

- **Tavarat liikkuvat laskun mukana:** valitse molemmat ruudut myyntilaskujen ja ostolaskujen kohdassa `Form Defaults`.
- **Tavarat liikkuvat erikseen:** jätä ruudut valitsematta ja käytä välilehtiä `Delivery Notes` ja `Goods Receipts`.
:::

## Esimerkki vaihe vaiheelta

Myyt tuoleja. Varastossa ei ole mitään.

| Vaihe | Asiakirja | Varastossa | Vastaanotettava | Toimitettava | Omistettu | Varattu | Tilauksessa |
|---|---|--:|--:|--:|--:|--:|--:|
| 1 | Ostotilaus, 20 kpl | 0 | 0 | 0 | 0 | 0 | 20 |
| 2 | Ostolasku, 20 kpl, linkitetty tilaukseen | 0 | 20 | 0 | 20 | 0 | 0 |
| 3 | Tavaroiden vastaanotto, 20 kpl | 20 | 0 | 0 | 20 | 0 | 0 |
| 4 | Myyntitilaus, 8 kpl | 20 | 0 | 0 | 20 | 8 | 0 |
| 5 | Myyntilasku, 8 kpl, linkitetty tilaukseen | 20 | 0 | 8 | 12 | 0 | 0 |
| 6 | Lähetysluettelo, 8 kpl | 12 | 0 | 0 | 12 | 0 | 0 |

Vaiheen 4 jälkeen `Qty available` on 12: kaksikymmentä hyllyllä, kahdeksan luvattu. Vaiheen 5 jälkeen se on yhä 12: kaksikymmentä hyllyllä, joista kahdeksan kuuluu asiakkaalle.

## Poraudu tietoihin

Jokainen määrä on linkki.

| Napsauta | Näet |
|---|---|
| `Qty on hand` | Määrän kussakin varaston sijainnissa ja sitten tapahtumat |
| `Qty owned` | Nimikkeen jokaisen tapahtuman ja kertyvän summan |
| `Qty to deliver` | Mitkä asiakkaat odottavat |
| `Qty to receive` | Miltä toimittajilta toimitus on vielä tulematta |
| `Qty reserved` | Myyntitilaukset |
| `Qty on order` | Ostotilaukset |

## Täydennystilaukset

Valitse nimikkeellä `Reorder point` ja syötä `Qty desired`. Lisää luetteloon sarake `Qty to order`. Lajittele sen mukaan, niin sinulla on ostoslista, jossa on jo otettu huomioon tulossa oleva ja jo luvattu varasto.

## Negatiivinen Varastossa oleva määrä

Manager sallii sarakkeen `Qty on hand` mennä alle nollan ja näyttää sen punaisella. Se tarkoittaa, että syöttämiesi tietojen mukaan tavaraa on lähtenyt enemmän kuin saapunut. Tavallisia syitä: tavaroiden vastaanotto on jäänyt syöttämättä, osto on syötetty myynnin jälkeen, tai ostolaskulla ei ole valittu `Also acts as goods receipt`. Katso [Varasto-ongelmat](/inventory/troubleshooting/).
