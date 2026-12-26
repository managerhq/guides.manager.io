---
title: "Ostolaskut"
description: "Tallenna toimittajien lähettämät laskut, jotta kulu kirjautuu oikealle päivälle ja tiedät, paljonko olet velkaa."
sourceHash: "508da6b0f6c5"
---
Ostolasku on toimittajan lasku, jonka maksat myöhemmin. Et luo sitä itse, vaan sen laatii toimittaja. Tallennat sen Manageriin, jotta kirjanpidossasi näkyvät kulu ja velka.

::: note Maksoitko heti? Et tarvitse ostolaskua
Jos maksat ostohetkellä, kirjattavaa velkaa ei ole. Syötä sen sijaan maksu ja valitse sen rivillä kulutili tai nimike: katso [Tilin valinta](/banking/receipts-and-payments/#choosing-the-account). Poikkeus on osto, johon liittyy ennakonpidätys: sen on oltava lasku, vaikka se maksettaisiin heti.
:::

Ota `Suppliers` ja `Purchase Invoices` käyttöön kohdasta `Customize`.

## Ostolaskun tallentaminen

Avaa `Purchase Invoices` ja napsauta `New Purchase Invoice`.

| Kenttä | Mitä kirjoitetaan |
|---|---|
| `Issue date` | Toimittajan laskuun painettu päivämäärä |
| `Due date` | `Immediate`, `Net` ja päivien määrä tai `By` ja päivämäärä |
| `Reference` | Toimittajan laskun numero |
| `Supplier` | Keneltä se on |
| `Purchase Quote`, `Purchase Order` | Valinnaiset linkit |
| `Description` | Valinnainen |

Rivit:

| Sarake | Mitä kirjoitetaan |
|---|---|
| `Item` | Varastonimike tai ei-varastotuote, jos käytät niitä. Ei-varastotuotteet toimivat myös ostoissa: anna säännöllisesti ostamallesi tuotteelle ostotili ja hinta kohdassa `Settings` → `Non-inventory Items`, niin sen valitseminen täyttää rivin |
| `Account` | Mitä osto oli: kulutili tai omaisuuserä, kuten `Fixed assets, at cost` |
| `Description` | Valinnainen lisätieto |
| `Qty`, `Unit price` | Määrä ja kappalehinta |
| `Discount` | Jos alennussarake on käytössä |
| `Tax Code` | Rivin vero, jos voit vähentää sen |
| `Project`, `Division` | Jos käytät niitä |

Rivien alla olevat valinnat:

| Valinta | Mitä se tekee |
|---|---|
| `Amounts are tax inclusive` | Kirjoittamasi hinnat sisältävät veron |
| `Freight-in` | Lisää rahdin ja vastaavat kulut laskulla olevien varastonimikkeiden hankintamenoon. Katso [Varaston kustannuslaskenta](/inventory/costing/). Jos rahdin laskuttaa joku muu kuin tavaroiden toimittaja, katso [Rahti, jonka laskuttaa joku muu](/inventory/costing/#freight-billed-by-someone-else) |
| `Withholding tax` | Jos sinun on pidätettävä veroa, kun maksat tälle toimittajalle |
| `Also acts as goods receipt` | Varastonimikkeille: tavarat saapuivat tämän laskun mukana. Katso [Managerin seuraamat määrät](/inventory/quantities/) |
| `Closed invoice` | Piilottaa laskun luetteloista, joista valitaan lasku |

Napsauta `Create`.

::: warning Toimittajan numerot tai omasi, ei molempia
Kenttään `Reference` voi kirjoittaa toimittajan laskun numeron, tai voit valita kohdan `Automatic reference` ja antaa Managerin numeroida laskut. Automaattinen numerointi ottaa suurimman jo käytetyn numeron ja lisää siihen yhden, joten yksikin toimittajan laskunumero, kuten 884213, tekee seuraavasta automaattisesta numerosta 884214. Valitse yksi tapa ja pysy siinä.
:::

Kun lasku on samanlainen kuin jokin aiemmin tallentamasi, avaa aiempi lasku ja napsauta `Clone`. Jos teit ostotilauksen, avaa se ja valitse `Copy to` → `New Purchase Invoice`. Katso [Ostotarjoukset, ostotilaukset ja tavaroiden vastaanotot](/purchases/purchase-orders/).

::: tip Liitä alkuperäinen
Liitä tallentamisen jälkeen toimittajan laskun skannaus tai valokuva katselunäkymässä. Löydät sen aina, ja kirjanpitäjäsi näkee sen kysymättä.
:::

## Mitä se tekee tileillesi

Lasku, jossa on korjauksia 500 ja vero 10 %:

| Tili | Debet | Kredit |
|---|--:|--:|
| Korjaus ja ylläpito | 500.00 | |
| Maksettava vero | 50.00 | |
| Ostovelat (toimittaja) | | 550.00 |

Maksamasi vero pienentää velkaasi verottajalle, ja siksi se kirjataan tilin `Tax payable` debet-puolelle.

Jos rivillä on varastonimike, summa kirjautuu kulun sijasta tilille `Inventory on hand`. Siitä tulee kulu, kun tavarat myydään.

## Mikä tili valitaan

| Lasku koskee | Tili |
|---|---|
| Juoksevaa kulua: vuokra, sähkö, puhelin, korjaukset | Kulutili |
| Jälleenmyytäviä tavaroita, joita seuraat varastona | Valitse rivillä varastonimike |
| Laitteita, ajoneuvoja, kalusteita | `Fixed assets, at cost` ja sitten hyödyke. Luo hyödyke ensin välilehdellä `Fixed Assets` |
| Jotakin, minkä laskutat edelleen asiakkaalta | `Billable expenses` ja sitten asiakas. Katso [Laskutettava työaika ja kulut](/sales/billable-time/) |
| Kulua, joka kattaa tulevia kuukausia, kuten vuosivakuutus | Varoihin kuuluva tili ”Ennakkoon maksetut kulut”, jolta kulu puretaan kuukausi kerrallaan [kirjanpitoviennillä](/accountants/journal-entries/) |

## Tilat

Samat kuin myyntilaskuilla, sinun puoleltasi katsottuna:

| Tila | Merkitys |
|---|---|
| `Coming due` | Maksamatta, ei vielä erääntynyt |
| `Overdue` | Maksamatta, eräpäivä on mennyt |
| `Paid in full` | Maksettavaa ei ole jäljellä |
| `Overpaid` | Maksoit enemmän kuin laskun loppusumma |

Maksamista käsitellään oppaassa [Toimittajille maksaminen](/purchases/paying-suppliers/).

### Lasku, jonka tilana on Ylisuoritus

`Overpaid` laskulla tarkoittaa, että siihen on kohdistettu enemmän kuin sen loppusumma. Napsauta laskun `Balance due` -summaa, niin näet kaikki siihen kohdistetut tapahtumat. Syy on yleensä jokin näistä:

| Syy | Korjaus |
|---|---|
| Maksulle kirjoitettiin väärä summa | Muokkaa maksua |
| Maksu kohdistettiin väärään laskuun | Muokkaa maksua ja valitse oikea lasku |
| Maksoit todella liikaa | Muokkaa maksua ja jaa se kahdelle riville: toiselle laskun loppusumma ja lasku valittuna, toiselle ylimenevä osa niin, että kentän `Invoice` arvoksi jää `Automatic`. Ylimenevä osa kohdistuu toimittajan muihin maksamattomiin laskuihin vanhimmasta eräpäivästä alkaen tai jää hyvitykseksi odottamaan seuraavaa laskua |
| Veloitusilmoitus saapui sen jälkeen, kun lasku oli maksettu | Pyydä rahat takaisin ja kirjaa kuitti laskua vastaan, tai muokkaa veloitusilmoitusta ja tyhjennä sen kenttä `Purchase Invoice`, jolloin hyvitys säilyy seuraavaa laskua varten |

Kerro toimittajalle, kumman haluat: rahojen palautuksen vai hyvityksen jättämisen tilillesi.

## Kun loppusummasi poikkeaa toimittajan summasta sentillä

Manager laskee alennuksen ja veron rivi kerrallaan ja pyöristää jokaisen rivin. Jotkut toimittajat laskevat ensin rivit yhteen ja soveltavat alennusta tai veroa sitten kerran. Nämä kaksi tapaa voivat poiketa toisistaan sentin tai kaksi.

::: example
Kaksi riviä, 11.55 ja 24.59, ja 3 %:n alennus.

- Rivi kerrallaan: 11.20 + 23.85 = **35.05**
- Loppusummasta: 36.14 × 0.97 = 35.0558, pyöristettynä **35.06**
:::

Laskusi on vastattava toimittajan laskua, tai toimittajan tiliote ja tilisi `Accounts payable` eivät täsmää koskaan. Älä käytä tässä tapauksessa prosenttialennusta. Tee jompikumpi:

- kirjoita alennetut hinnat kenttään `Unit price` ja lisää puuttuva sentti yhteen niistä, tai
- vaihda sarakkeen `Discount` tyypiksi `Exact amount` ja kirjoita alennukset, joiden summa vastaa toimittajan lukua.

Sillä ei ole merkitystä, mille riville sentti tulee.

Jos ero johtuu verosta, valitse `Amounts are tax inclusive` ja kirjoita toimittajan laskulta verolliset hinnat.

## Toistuvat laskut

Vuokrat, tilaukset ja leasingmaksut voidaan määrittää toistuviksi ostolaskuiksi kohdassa `Settings` → `Recurring Transactions`. Katso [Toistuvat tapahtumat](/customize/recurring-transactions/).

## Monen laskun tallentaminen nopeasti

Välilehden `Purchase Invoices` toiminnolla `Batch Create` voit liittää rivejä laskentataulukosta. Katso [Luettelot ja massatyökalut](/customize/lists-and-bulk-tools/).
