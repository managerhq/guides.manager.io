---
title: "Mukautetut raportit ja edistyneet kyselyt"
navTitle: "Mukautetut raportit"
description: "Rakenna oma raportti pääkirjasta tai oma näkymä mistä tahansa luettelosta valitsemalla sarakkeet, suodattimet, järjestyksen ja ryhmittelyn."
sourceHash: "1ab2f21e90d6"
---
Kun mikään valmis raportti ei vastaa kysymykseesi, Managerissa on kaksi työkalua, joilla voit suunnitella oman. Niissä on samat neljä rakennuspalikkaa:

| Palikka | Määrää |
|---|---|
| `Select` | Mitkä sarakkeet näytetään |
| `Where` | Mitkä rivit otetaan mukaan |
| `Order by` | Miten rivit järjestetään |
| `Group by` | Minkä mukaan lasketaan yhteissummat |

`Select` on aina mukana. Kolme muuta ovat valintaruutuja: rastita ruutu, niin sen rivit tulevat näkyviin.

| | Mukautetut raportit | Edistyneet kyselyt |
|---|---|---|
| Kohde | Pääkirjatapahtumat: yrityksen jokainen kirjaus | Yhden välilehden rivit, esimerkiksi myyntilaskut tai asiakkaat |
| Sijainti | `Reports` → `Custom Reports` | Pudotusvalikko `Search`-kentän vieressä missä tahansa luettelossa |
| Sopii esimerkiksi | ”Kulut toimittajittain”, ”myynti projektin ja kuukauden mukaan” | ”Maksamattomat laskut yli 1,000”, ”yhden kaupungin asiakkaat” |

## Edistyneet kyselyt

Edistynyt kysely on luettelon tallennettu näkymä.

### Kyselyn luominen

1. Avaa välilehti, esimerkiksi `Sales Invoices`.
2. Avaa `Search`-kentän vieressä oleva pudotusvalikko ja napsauta `New Advanced Query`.
3. Täytä kenttä `Name`.
4. Valitse sarakkeet kohdassa `Select`.
5. Lisää halutessasi ehtoja, järjestys ja ryhmittely.
6. Napsauta `Create`.

Kysely tallentuu kyseiselle välilehdelle. Valitse se samasta pudotusvalikosta aina, kun tarvitset sitä.

### Ehdot

Jokainen ehto vertaa saraketta arvoon: on yhtä suuri kuin, sisältää, on suurempi kuin, on tyhjä ja niin edelleen. Kaikkien ehtojen on täytyttävä, jotta rivi näytetään.

### Ryhmittely

Kun ryhmittelet sarakkeen mukaan, saat yhden rivin kutakin arvoa kohti. Numeeriset sarakkeet lasketaan yhteen.

### Esimerkkejä

| Välilehti | Kysely | Määritys |
|---|---|---|
| `Sales Invoices` | Erääntyneet asiakkaittain | Ehto: `Status` on `Overdue`. Ryhmittely: `Customer`. Sarakkeet: `Customer`, `Balance due` |
| `Sales Invoices` | Tämän kuun laskut | Ehto: `Issue date` on kuluvan kuukauden sisällä. Järjestys: `Issue date` |
| `Payments` | Maksut yhdelle saajalle | Ehto: `Payee` sisältää nimen |
| `Inventory Items` | Nimikkeet, joita pitää tilata lisää | Ehto: `Qty to order` on suurempi kuin 0. Sarakkeet: `Item name`, `Qty to be available`, `Qty desired`, `Qty to order` |
| `Customers` | Luottorajansa ylittäneet asiakkaat | Ehto: `Available credit` on pienempi kuin 0 |

Mukautettuja kenttiä voi käyttää sarakkeina, ehtoina ja ryhminä. Se on tärkein syy lisätä niitä: katso [Mukautetut kentät](/customize/custom-fields/).

Toiminnolla `Copy to clipboard` saat tuloksen taulukkolaskentaohjelmaan.

## Mukautetut raportit

Mukautettu raportti tekee kyselyn pääkirjaan: jokaiseen debet- ja kredit-kirjaukseen, jonka Manager johtaa asiakirjoistasi.

### Raportin luominen

1. `Reports` → `Custom Reports` → `New Custom Report`.
2. Täytä `Name` ja anna jakso kenttiin `From` ja `To`.
3. Valitse `Accounting method`.
4. Rakenna kysely kohdassa `Select` ja lisää halutessasi ehtoja, järjestys ja ryhmittely.
5. Napsauta `Create`.

Jokaisesta `Select`-rivistä tulee sarake. Jos kentän nimi on pitkä, kirjoita sille lyhyempi otsikko kenttään `Alias`. Kun `Group by` on rastitettu, voit rastittaa myös kohdan `Groups to collapse`, jolloin kukin ryhmä näkyy yhtenä yhteissummarivinä.

### Mitä voit kysyä

Jokainen pääkirjan kirjaus tuntee päivämääränsä, tilinsä, summansa, asiakirjan, josta se on peräisin, ja tarvittaessa asiakkaan, toimittajan, varastonimikkeen, projektin, osaston ja verokoodin. Voit siis kysyä esimerkiksi:

| Kysymys | Ryhmittely | Ehto |
|---|---|---|
| Kulut toimittajittain | Toimittaja | Tili kuuluu kuluryhmiisi |
| Myynti projekteittain | Projekti | Tili on myyntitilisi |
| Menot osaston ja tilin mukaan | Osasto, tili | – |

Aloita pienellä valinnalla ja lyhyellä jaksolla, katso tulosta ja tarkenna sitten.

Kaksi asiaa yllättää monet:

- **Rivit ovat kirjauksia, eivät asiakirjoja.** Yksi varastonimikkeen myyntilasku kirjataan myyntisaamisiin, myyntiin, veroon, varastoon ja myynnin hankintamenoon, joten ilman ehtoa se näkyy monta kertaa. Lisää tiliä koskeva `Where`-ehto, niin jäljelle jäävät haluamasi kirjaukset.
- **Ehdot yhdistetään sanalla ”ja”.** Kirjauksen on läpäistävä niistä jokainen. Vaihtoehtoa ”tai” ei ole: jos haluat ”tämä tai tuo”, sulje sen sijaan pois kaikki muu.

Kun haluat tehdä raportista muunnelman, avaa se painikkeella `View`, napsauta `Clone` ja muuta kopiota.

## Milloin mitäkin käytetään

| Haluat | Käytä |
|---|---|
| Luetteloon eri sarakkeet | `Edit columns`: katso [Luettelot ja massatyökalut](/customize/lists-and-bulk-tools/) |
| Suodatetun tai yhteen lasketun luettelon asiakirjoista | Edistynyttä kyselyä |
| Tilien muutosten yhteissummat jonkin ulottuvuuden mukaan | Mukautettua raporttia |
| Vakiolaskelmat | [Kaikki raportit](/reports/all-reports/) |
