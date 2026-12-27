---
title: "Tarjoukset ja myyntitilaukset"
navTitle: "Tarjoukset ja tilaukset"
description: "Lähetä tarjous, muuta se tilaukseksi ja sitten laskuksi. Mihin kutakin asiakirjaa käytetään ja mitä sen tila tarkoittaa."
sourceHash: "543675053929"
---
Tarjoukset ja tilaukset edeltävät laskua. Kumpikaan ei vaikuta kirjanpitoosi: ne kirjaavat aikomuksia, eivät myyntejä.

| Asiakirja | Kertoo | Vaikuttaa kirjanpitoon | Vaikuttaa varastomääriin |
|---|---|---|---|
| Tarjous | ”Tämän verran se maksaisi” | Ei | Ei |
| Myyntitilaus | ”Asiakas on sitoutunut ostamaan” | Ei | Varaa varastoa |
| Myyntilasku | ”Asiakas on meille velkaa” | Kyllä | Kyllä |
| Lähetysluettelo | ”Tavarat on luovutettu” | Ei | Kyllä |

Käytä vain niitä, joita tarvitset. Moni yritys tekee suoraan laskun.

## Ketju

Jokaisen asiakirjan voi muuttaa seuraavaksi sen näkymän toiminnolla `Copy to`. Manager kopioi asiakkaan ja rivit ja linkittää uuden asiakirjan vanhaan.

1. Luo tarjous. Lähetä se.
2. Asiakas hyväksyy: avaa tarjous ja valitse `Copy to` → `New Sales Order`.
3. Olet valmis laskuttamaan: avaa tilaus ja valitse `Copy to` → `New Sales Invoice`.
4. Lähetät tavarat: avaa lasku tai tilaus ja valitse `Copy to` → `New Delivery Note`.

Päivämääriä ja viitenumeroita ei kopioida, joten jokainen asiakirja saa omansa. Voit myös ohittaa vaiheita: tarjouksen voi kopioida suoraan laskuksi.

## Tarjoukset

Ota `Sales Quotes` käyttöön. Napsauta `New Sales Quote`.

Lomake on kuin laskun lomake näillä eroilla:

| Kenttä | Merkitys |
|---|---|
| `Valid for` … `Days` | Kuinka kauan tarjous on voimassa. Sen jälkeen tarjous näkyy vanhentuneena |
| `Cancelled` | Rastita merkitäksesi tarjouksen, jonka asiakas hylkäsi tai jonka itse peruit |
| `Hide total amount` | Tarjouksille, joissa luetellaan yksikköhintoja ilman loppusummaa |

Muuta käyttöä kuin pelkkä hintatarjous:

- **Tarjous jollekulle, joka ei ole vielä asiakas.** Jätä `Customer` tyhjäksi ja kirjoita nimi ja osoite kenttään `Billing address`. Ne tulostuvat tavalliseen paikkaan. Jos tarjouksesta syntyy kauppa, luo asiakas silloin. Sitä ennen nimi ei siirry mukana, kun kopioit tarjouksen tilaukseksi tai laskuksi.
- **Useita vaihtoehtoja.** Kirjoita jokainen vaihtoehto omalle rivilleen ja valitse `Hide total amount`, jottei tarjous laske yhteen vaihtoehtoja, joista asiakas valitsee vain yhden.
- **Proformalasku, ehdotus tai hinnasto.** Valitse `Custom title` ja kirjoita nimi, jonka haluat asiakirjalle.
- **Päivitetyt hinnat uusintatilaukseen.** Avaa aiempi lasku ja valitse `Copy to` → `New Sales Quote`.

### Tarjouksen tila

Manager päättelee tilan. Et aseta sitä itse.

| Tila | Milloin |
|---|---|
| `Active` | Tarjous on avoin ja voimassa |
| `Accepted` | Siitä on luotu myyntitilaus tai myyntilasku |
| `Expired` | Voimassaoloaika on päättynyt ilman tilausta tai laskua |
| `Cancelled` | Valitsit `Cancelled` |

Tarjouksen tilaksi tulee `Accepted` vain tilaukseen tai laskuun johtavan linkin kautta. `Copy to` luo linkin. Jos kirjoitat tilauksen tai laskun itse, valitse tarjous sen kentässä `Sales Quote`.

Tilassa `Active` tai `Expired` olevat tarjoukset odottavat päätöstä. Pidä luettelo todenmukaisena: kun asiakas kieltäytyy, valitse `Cancelled` äläkä poista tarjousta, niin sinulle jää tieto siitä, mitä tarjosit.

## Myyntitilaukset

Ota `Sales Orders` käyttöön. Napsauta `New Sales Order` tai kopioi tarjouksesta.

Myyntitilaus kirjaa, että asiakas on sitoutunut. Siitä on eniten hyötyä, kun tilauksen ja laskun välillä kuluu aikaa: tavarat on valmistettava tai hankittava, tai toimitus tapahtuu erissä.

### Tilauksen sarakkeet

| Sarake | Merkitys |
|---|---|
| `Order Amount` | Tilauksen arvo |
| `Invoice Amount` | Tilaukseen linkitettyjen laskujen yhteissumma |
| `Invoice Status` | `Uninvoiced`, `Partially Invoiced` tai `Invoiced` |
| `Qty reserved` | Varastonimikkeille: mitä ei ole vielä laskutettu eikä toimitettu |
| `Status` | `Pending`, `Completed` tai `Cancelled` |

`Status` kertoo, vaatiiko tilaus vielä huomiota:

- `Pending`, kun jotakin tilauksen varastonimikettä ei ole laskutettu eikä toimitettu.
- `Completed`, kun jokainen tilauksen varastonimike on joko laskutettu tai toimitettu, kumpi sitten tapahtuukin ensin.
- `Cancelled`, jos valitsit `Cancelled`.

Kumpi tahansa riittää, koska siitä lähtien Manager seuraa tavaroita asiakkaan eikä tilauksen kohdalla. Laskutetut tavarat, joita ei ole vielä toimitettu, näkyvät sarakkeessa `Qty to deliver`. Toimitetut tavarat, joita ei ole vielä laskutettu, näkyvät sarakkeessa `Qty to invoice`. Molemmat ovat sarakkeita välilehdillä `Customers` ja `Inventory Items`. Tilauksella, jonka tila on `Completed`, voi siis yhä olla toimitus tai lasku tulossa, ja se löytyy näistä sarakkeista. Syyt tähän selitetään kohdassa [Miksi se toimii näin](/inventory/quantities/#why-it-works-this-way).

Tilaus, jolla ei ole varastonimikkeitä, on `Completed`, kun siihen linkitettyjen laskujen yhteissumma on `Order Amount`. Jos tilauksella on sekä varastonimikkeitä että muita rivejä, `Status` seuraa vain varastonimikkeitä, joten tarkista myös `Invoice Status`.

Tilauksen tilat eivät kerro mitään maksusta: sitä seurataan laskulla.

Valitse `Cancelled` tilaukselle, joka ei toteudu.

### Tilaukset ja varasto

Varastonimikkeitä sisältävä myyntitilaus varaa ne. Nimikkeen `Qty reserved` kasvaa ja `Qty available` pienenee, joten näet, että hyllyssä oleva tavara on jo luvattu. Kun laskutat tai toimitat tilauksen perusteella, varaus vapautuu, ja tavarat siirtyvät sarakkeeseen `Qty to deliver` tai `Qty to invoice`. Katso [Managerin seuraamat määrät](/inventory/quantities/).

### Tilauksen laskuttaminen osittain

Kopioi tilaus laskuksi ja poista tai pienennä rivit, joita et vielä laskuta. Tilauksen tilana näkyy `Partially Invoiced`. Laskuta loput myöhemmin samalla tavalla. Jokaisen laskun on säilytettävä linkkinsä tilaukseen: laskun kenttä `Sales Order`.

`Invoice Status` vertaa summia, ei rivejä. Tilauksen tila on `Invoiced`, kun siihen linkitettyjen laskujen summa on vähintään `Order Amount`. Jos laskutatkin vähemmän kuin tilauksessa luki, esimerkiksi hinnanmuutoksen jälkeen, tilauksen tilana pysyy `Partially Invoiced`, kunnes muokkaat tilauksen vastaamaan laskutusta. Alusta alkaen itse kirjoitettua laskua, jota ei ole linkitetty tilaukseen, ei lasketa mukaan lainkaan.

### Toimittaminen erissä

Kopioi tilaus lähetysluetteloksi siltä osin kuin lähetät nyt. Kopioi myöhemmin jokainen lähetysluettelo laskuksi tai laskuta koko tilaus kerralla lopuksi. Siihen asti toimittamasi tavarat näkyvät asiakkaan sarakkeessa `Qty to invoice`.

## Vinkkejä

- Anna tarjouksille, tilauksille ja laskuille omat numerosarjansa. Ota `Automatic reference` käyttöön kunkin välilehden kohdassa `Form Defaults`.
- Tarjous, jota haluat muuttaa: valitse `Clone`, muuta kopiota ja valitse alkuperäiselle `Cancelled`.
- Tarjoukset ja tilaukset voivat toistua. Katso [Toistuvat tapahtumat](/customize/recurring-transactions/).
