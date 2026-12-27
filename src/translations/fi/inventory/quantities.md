---
title: "Managerin seuraamat määrät"
navTitle: "Määrätyypit"
description: "Varastossa oleva määrä, Omistettu määrä, Toimitettava määrä, Laskutettava määrä, Vastaanotettava määrä, Varattu määrä ja muut. Mitä kukin tarkoittaa, mikä sitä muuttaa, ja simulaattori, jolla voit kokeilla."
sourceHash: "41f0388ef16c"
---
Useimmat varastojärjestelmät pitävät nimikettä kohden yhtä lukua: kuinka monta niitä on. Manager pitää useita, koska kysymykseen ”kuinka monta meillä on?” on enemmän kuin yksi rehellinen vastaus.

Oletetaan, että laskutit eilen asiakkaalta 10 tuolia ja tuolit ovat yhä varastossasi odottamassa kuriiria. Kuinka monta tuolia sinulla on? Kymmenen seisoo varastossa. Yksikään niistä ei ole sinun. Manager näyttää molemmat tosiasiat.

## Kaksi kysymystä

**Kuka sen omistaa?** Omistus vaihtuu **laskuilla**. Ostolasku tekee tavaroista sinun. Myyntilasku tekee niistä asiakkaan. Kirjanpitosi kannalta merkitystä on omistuksella: taseesi varaston arvo on sen arvo, mitä omistat.

**Missä se on?** Paikka vaihtuu **tavaroiden vastaanotoilla ja lähetysluetteloilla**. Tavaroiden vastaanotto tuo tavarat hyllyllesi. Lähetysluettelo vie ne sieltä pois. Näissä asiakirjoissa ei ole rahaa, eivätkä ne koskaan vaikuta kirjanpitosi tileihin.

Näiden kahden kysymyksen välinen ero antaa vielä kaksi lukua: omistamasi tavarat, jotka eivät ole saapuneet, ja hyllylläsi olevat tavarat, jotka eivät enää ole sinun.

Ero voi syntyä myös toiseen suuntaan, kun tavarat liikkuvat ennen laskua: hyllylläsi olevat tavarat, jotka eivät vielä ole sinun, ja lähteneet tavarat, jotka ovat yhä sinun. Tästä saadaan vielä kaksi lukua.

## Määräsarakkeet

Napsauta `Inventory Items`-välilehdellä `Edit columns`, niin saat ne näkyviin.

| Sarake | Merkitys | Miten se lasketaan |
|---|---|---|
| `Qty on hand` | Fyysisesti hallussasi | Vastaanotetut tavarat miinus toimitetut tavarat |
| `Qty to receive` | Sinua on laskutettu, mutta tavarat eivät ole saapuneet | Ostolaskut miinus tavaroiden vastaanotot |
| `Qty awaiting invoice` | Tavarat ovat saapuneet, mutta toimittaja ei ole laskuttanut sinua | Tavaroiden vastaanotot miinus ostolaskut |
| `Qty to deliver` | Olet laskuttanut, mutta et ole luovuttanut tavaroita | Myyntilaskut miinus lähetysluettelot |
| `Qty to invoice` | Olet luovuttanut tavarat, mutta et ole laskuttanut | Lähetysluettelot miinus myyntilaskut |
| `Qty owned` | Mikä kuuluu sinulle | `Qty on hand` + `Qty to receive` − `Qty awaiting invoice` − `Qty to deliver` + `Qty to invoice` |
| `Qty reserved` | Luvattu myyntitilauksilla, joita ei ole vielä laskutettu eikä toimitettu | Myyntitilauksista |
| `Qty available` | Minkä voisit vielä luvata uudelle asiakkaalle | `Qty on hand` − `Qty to deliver` − `Qty reserved` |
| `Qty on order` | Ostotilauksilla, joita ei ole vielä laskutettu eikä vastaanotettu | Ostotilauksista |
| `Qty to be available` | Minkä pystyt myymään, kun kaikki tulossa oleva on saapunut | `Qty available` + `Qty to receive` + `Qty on order` |
| `Qty desired` | Varastotaso, jonka haluat pitää | Nimikkeelle asetettu tilauspiste (näytöllä ”Uudelleenjärjestyspiste”) |
| `Qty to order` | Kuinka monta pitää ostaa, jotta pääset takaisin haluttuun tasoon | `Qty desired` − `Qty to be available`, kun tulos on suurempi kuin nolla |

`Qty to deliver` ja `Qty to invoice` ovat saman saldon kaksi puolta. Saldoa pidetään jokaiselle asiakkaalle erikseen: myyntilaskut miinus lähetysluettelot. Kun asiakasta on laskutettu enemmän kuin olet toimittanut, erotus on `Qty to deliver`. Kun olet toimittanut enemmän kuin olet laskuttanut, se on `Qty to invoice`. Asiakkaalla ei koskaan ole molempia samasta nimikkeestä.

`Qty to receive` ja `Qty awaiting invoice` toimivat samalla tavalla jokaisen toimittajan kohdalla.

Koska saldoa pidetään jokaiselle asiakkaalle ja jokaiselle toimittajalle erikseen, yksi ei kumoa toista. Jos olet yhdelle asiakkaalle velkaa 10 tuolia ja olet toimittanut toiselle 4 tuolia laskuttamatta, nimikkeellä näkyy `Qty to deliver` 10 ja `Qty to invoice` 4.

Muista tämä, kun lasku tulee aina ensin:

**Omistettu määrä = Varastossa oleva määrä + Vastaanotettava määrä − Toimitettava määrä**

Täydellinen versio tilanteisiin, joissa tavarat liikkuvat myös ennen laskua:

**Omistettu määrä = Varastossa oleva määrä + Vastaanotettava määrä − Laskua odottava määrä − Toimitettava määrä + Laskutettava määrä**

## Kokeile

Kirjaa asiakirjoja yhdelle nimikkeelle ja seuraa lukuja.

Esimerkki alkaa neljällä tärkeimmällä asiakirjalla ja neljällä tärkeimmällä määrällä. Napsauta ostolaskua, tavaroiden vastaanottoa, myyntilaskua ja lähetysluetteloa ja kokeile niitä sitten eri järjestyksessä: toimita ennen kuin laskutat, tai vastaanota tavarat ennen kuin toimittaja laskuttaa sinua. `Qty to invoice` ja `Qty awaiting invoice` tulevat esimerkkiin näkyviin, kun tarvitset niitä ensimmäisen kerran.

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

### Kun tavarat liikkuvat ennen laskua

Yllä oleva taulukko olettaa, että lasku tulee ensin. Kun tavarat liikkuvat ensin, muuttuu parin toinen määrä:

| Asiakirja | Mikä muuttuu |
|---|---|
| Lähetysluettelo tavaroista, joita ei ole vielä laskutettu | `Qty to invoice` +q, eikä `Qty to deliver` muutu |
| Myyntilasku jo toimitetuista tavaroista | `Qty to invoice` −q, eikä `Qty to deliver` muutu |
| Tavaroiden vastaanotto tavaroista, joita ei ole vielä laskutettu | `Qty awaiting invoice` +q, eikä `Qty to receive` muutu |
| Ostolasku jo vastaanotetuista tavaroista | `Qty awaiting invoice` −q, eikä `Qty to receive` muutu |

Omistettu ja varastossa oleva määrä muuttuvat kuten yllä olevassa taulukossa.

Manager kohdistaa laskut ja tavaraliikkeet toisiinsa asiakkaan ja nimikkeen tai toimittajan ja nimikkeen mukaan, ei asiakirja kerrallaan. Myyntilaskulla ei tarvitse mainita lähetysluetteloa, eikä kumpaakaan tarvitse linkittää myyntitilaukseen.

Yksi asiakirja voi tehdä osan kumpaakin. Jos asiakasta on laskutettu 6 tuolista, jotka ovat yhä sinulla, ja toimitat 10, `Qty to deliver` pienenee 6:lla ja `Qty to invoice` kasvaa 4:llä.

### Miten tilaukset vapautuvat

Tilausrivi lakkaa olemasta varattu tai tilauksessa heti, kun se **joko** laskutetaan **tai** toimitetaan, kumpi sitten tapahtuukin ensin. Siitä lähtien määrää seurataan asiakkaan tai toimittajan eikä tilauksen kohdalla, tai se on yksinkertaisesti poissa:

| Mikä tapahtui ensin | Minne määrä siirtyy |
|---|---|
| Myyntilasku | `Qty to deliver`, kunnes toimitat |
| Lähetysluettelo | `Qty to invoice`, kunnes laskutat |
| Ostolasku | `Qty to receive`, kunnes tavarat saapuvat |
| Tavaroiden vastaanotto | `Qty awaiting invoice`, kunnes toimittaja laskuttaa sinua |

Siksi kumpi tahansa riittää tilauksen päättämiseen. Kumpi puolisko onkin vielä tulossa, jokin määrä muistuttaa sinua siitä.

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

Sama myynti niin, että tavarat lähtevät ensin. Vaiheet 1–4 ovat kuten yllä.

| Vaihe | Asiakirja | Varastossa | Toimitettava | Laskutettava | Omistettu | Varattu |
|---|---|--:|--:|--:|--:|--:|
| 4 | Myyntitilaus, 8 kpl | 20 | 0 | 0 | 20 | 8 |
| 5 | Lähetysluettelo, 8 kpl, linkitetty tilaukseen | 12 | 0 | 8 | 20 | 0 |
| 6 | Myyntilasku, 8 kpl | 12 | 0 | 0 | 12 | 0 |

Vaiheen 5 jälkeen tuolit ovat lähteneet, tilaus ei enää varaa mitään ja omistat yhä 20: sarakkeen `Qty to invoice` kahdeksan tuolia ovat sinun, kunnes laskutat ne.

## Poraudu tietoihin

Jokainen määrä on linkki.

| Napsauta | Näet |
|---|---|
| `Qty on hand` | Määrän kussakin varaston sijainnissa ja sitten tapahtumat |
| `Qty owned` | Nimikkeen jokaisen tapahtuman ja kertyvän summan |
| `Qty to deliver` | Mitkä asiakkaat odottavat |
| `Qty to invoice` | Millä asiakkailla on tavaroita, joita et ole laskuttanut |
| `Qty to receive` | Miltä toimittajilta toimitus on vielä tulematta |
| `Qty awaiting invoice` | Mitkä toimittajat eivät ole vielä laskuttaneet sinua |
| `Qty reserved` | Myyntitilaukset |
| `Qty on order` | Ostotilaukset |

## Täydennystilaukset

Valitse nimikkeellä `Reorder point` ja syötä `Qty desired`. Lisää luetteloon sarake `Qty to order`. Lajittele sen mukaan, niin sinulla on ostoslista, jossa on jo otettu huomioon tulossa oleva ja jo luvattu varasto.

## Miksi se toimii näin

Managerin laskentatavassa on kolme valintaa, joiden syyt kannattaa tuntea.

### Tilaukselle riittää toinen kahdesta

Voi tuntua siltä, että tilauksen pitäisi pysyä avoimena, kunnes se on sekä laskutettu että toimitettu. Manager päästää siitä irti jo ensimmäisen jälkeen näistä syistä:

- **Kaikki eivät käytä molempia asiakirjoja.** Jos valitset `Also acts as delivery note` tai et seuraa toimituksia lainkaan, molempia odottava sääntö jättäisi jokaisen tilauksen avoimeksi ikuisesti.
- **Vain yksi asiakirja on linkitettävä tilaukseen.** Toinen puolisko löydetään asiakkaan ja nimikkeen perusteella, joten se lasketaan mukaan, vaikka kukaan ei olisi valinnut tilausta sillä.
- **Mitään ei katoa.** Vielä tulossa olevaa puoliskoa ei unohdeta, vaan se siirretään: myynnissä sarakkeeseen `Qty to deliver` tai `Qty to invoice`, ostossa sarakkeeseen `Qty to receive` tai `Qty awaiting invoice`. Nämä luvut pysyvät, kunnes toinen asiakirja syötetään.

Tilaus vastaa siis yhteen kysymykseen: onko sillä jotain, minkä eteen kukaan ei ole vielä tehnyt mitään? Se, mitä olet asiakkaalle vielä velkaa tai asiakas sinulle, on asiakasta koskeva kysymys, ja Manager vastaa siihen asiakkaan kohdalla.

### Laskut ja toimitukset kohdistetaan nimikkeittäin, ei yksitellen

Kymmenen samanlaista tuolia ovat keskenään vaihdettavissa. Jos toimitit asiakkaalle 10 tuolia kolmella kerralla ja laskutat ne kerralla kuun lopussa, ei ole väliä, mikä laskurivi kattaa minkä toimituskerran: kun 10 on toimitettu ja 10 laskutettu, mitään ei jää avoimeksi.

Siksi myyntilaskulla ei tarvitse mainita lähetysluetteloitaan, ja siksi monen pienen toimituksen laskuttaminen kerralla onnistuu ilman lisävaiheita.

### Jokainen asiakas ja jokainen toimittaja lasketaan erikseen

Tavarat, jotka olet velkaa yhdelle asiakkaalle, eivät kuittaannu tavaroilla, jotka toimitit jollekulle toiselle. Jos nämä kaksi laskettaisiin yhteen, 10 yhdelle asiakkaalle yhä toimittamatta olevaa tuolia ja 10 toiselle ilman laskua toimitettua tuolia näyttäisivät siltä, ettei tehtävää ole, vaikka tehtävää on kaksi. Sama koskee toimittajia.

## Negatiivinen Varastossa oleva määrä

Manager sallii sarakkeen `Qty on hand` mennä alle nollan ja näyttää sen punaisella. Se tarkoittaa, että syöttämiesi tietojen mukaan tavaraa on lähtenyt enemmän kuin saapunut. Tavallisia syitä: tavaroiden vastaanotto on jäänyt syöttämättä, osto on syötetty myynnin jälkeen, tai ostolaskulla ei ole valittu `Also acts as goods receipt`. Katso [Varasto-ongelmat](/inventory/troubleshooting/).
