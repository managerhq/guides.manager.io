---
title: "Varasto-ongelmat ja niiden korjaaminen"
navTitle: "Varasto-ongelmat"
description: "Negatiiviset määrät, nollan suuruiset myynnin kustannukset, saldo tilillä Negatiivinen varastotasaus ja määrät, jotka eivät koskaan pienene."
sourceHash: "2d39c5898243"
---
Useimmat varasto-ongelmat johtuvat yhdestä kolmesta syystä: asiakirjat on syötetty väärässä järjestyksessä, ”toimii myös” -valintaruutu tai yksikkökustannukset, jotka eivät ole ajan tasalla. Tällä sivulla luetellaan oireet ja kunkin korjaus.

## Varastossa oleva määrä ei koskaan pienene (tai ei koskaan kasva)

**Oire.** Olet myynyt kuukausia, ja `Qty on hand` on ennallaan. `Qty to deliver` on suuri.

**Syy.** Myyntilaskuillasi ei ole valittu ruutua `Also acts as delivery note`, etkä syötä lähetysluetteloita. Sama ostopuolella: `Qty to receive` on suuri, koska ostolaskuilla ei ole valittu ruutua `Also acts as goods receipt`.

**Korjaus.**

1. Valitse vastaisuuden varalle ruutu kohdassa `Form Defaults` välilehdillä `Sales Invoices` ja `Purchase Invoices`.
2. Käytä olemassa oleville laskuille näiden välilehtien toimintoa `Batch Update`, jolla valitset ruudun kaikilla kerralla. Katso [Luettelot ja massatyökalut](/customize/lists-and-bulk-tools/).

Katso [Managerin seuraamat määrät](/inventory/quantities/).

## Myynnin kustannukset ovat nolla, tai tulos näyttää liian suurelta

**Oire.** `Inventory - cost` on nolla tai aivan liian pieni. `Inventory Profit Margin` näyttää lähes 100 %:n kateprosenttia.

**Syy.** Nimikkeillä ei ole yksikkökustannusta, tai yksikkökustannukset eivät ole ajan tasalla.

**Korjaus.** Aja `Inventory Cost Correction`: `Settings` → `Inventory Unit Costs` → `Inventory Cost Correction` ja sitten `Apply Changes`. Katso [Varaston kustannuslaskenta](/inventory/costing/).

## Omistettu määrä tai Varastossa oleva määrä on negatiivinen

**Oire.** Määrä on alle nollan, ja se näkyy punaisella.

**Syy.** Kirjanpitosi mukaan olet myynyt tai toimittanut enemmän kuin olet koskaan ostanut tai vastaanottanut. Manager sallii tämän, koska käytännössä myynti syötetään usein ennen ostoa. Tavallisia syitä:

| Syy | Korjaus |
|---|---|
| Ostoa ei ole vielä syötetty | Syötä se |
| Osto on päivätty myynnin jälkeen | Korjaa päivämäärä |
| Osto on syötetty toiselle nimikkeelle | Muokkaa ostoa ja valitse oikea nimike |
| Myynti on syötetty kahdesti | Poista kaksoiskappale |
| Varastoa oli jo ennen kuin aloit käyttää Manageria | Syötä nimikkeelle alkusaldo |
| Yksiköt eivät täsmää: ostettu laatikoittain, myyty kappaleittain | Käytä johdonmukaisesti yhtä yksikköä tai muunna tuotantotilauksella |

Napsauta määrää, niin näet tapahtumat päivämääräjärjestyksessä ja löydät kohdan, jossa määrä meni ensimmäisen kerran negatiiviseksi.

::: note Sellaisten tavaroiden käteismyynti, joita sinulla ei vielä ole
Kuitti ottaa tavarat hyllyltä aina heti. Jos otat maksun vastaan jostakin, mikä on loppunut varastosta, nimike menee negatiiviseksi, eikä sarakkeeseen `Qty to deliver` tule mitään muistuttamaan, että asiakas odottaa yhä. Pidä itse kirjaa siitä, mitä olet velkaa. Tai kirjaa myynti myyntilaskuna ilman valintaa `Also acts as delivery note` ja kuitti tätä laskua vastaan: tavarat näkyvät silloin sarakkeessa `Qty to deliver`, kunnes luovutat ne.
:::

## Saldo tilillä Negatiivinen varastotasaus

**Oire.** Tilillä nimeltä `Negative inventory clearing` näkyy saldo `Summary`-välilehdellä.

**Mikä se on.** Kun nimikkeen omistettu määrä on nolla tai negatiivinen, hyllyllä ei ole mitään, mitä `Inventory on hand` voisi arvostaa. Nimikkeeseen yhä liittyvä kustannussumma näytetään sen sijaan tilillä `Negative inventory clearing`, jotta `Inventory on hand` näyttää aina vain todella omistamasi varaston arvon.

Saldo siellä tarkoittaa: näiden nimikkeiden määrä on nolla tai vähemmän, eikä niiden kustannuksia ole tasattu.

**Korjaus.**

1. Napsauta saldoa. Manager luettelee nimikkeet, joita asia koskee.
2. Hoida syy: yleensä puuttuva tai myöhässä kirjattu osto, kuten yllä olevassa taulukossa.
3. Napsauta `Recalculate`, niin `Inventory Cost Correction` ajetaan.

Kun nimikkeellä on taas varastoa ja sen kustannukset on laskettu uudelleen, saldo nollautuu itsestään.

Jos nimikkeelle, jota et enää pidä varastossa, jää pieni summa, samassa näkymässä on painike `New Journal Entry`. Se valmistelee viennin, joka siirtää valitut saldot tilille `Inventory - cost`.

## Varastonimikkeet-välilehden Kokonaiskustannukset eivät täsmää taseeseen

**Tarkista.**

- `Negative inventory clearing`: siellä olevat summat eivät ole tilillä `Inventory on hand`.
- Omat kontrollitilit: toiselle kontrollitilille määritetyt nimikkeet ovat taseen eri rivillä.
- Päivämäärät: välilehti näyttää tämän päivän tilanteen; taseesi voi olla toiselta päivältä.

`Reports` → `Inventory Value Summary` täsmäyttää kunkin nimikkeen alkuarvon, muutokset ja loppuarvon.

## Nimikkeen keskihinta näyttää väärältä

Napsauta nimikkeen saraketta `Total cost` tai `Qty owned`, niin saat luettelon jokaisesta tapahtumasta summineen.

| Mitä näet | Merkitys |
|---|---|
| Osto, jossa on määrä mutta ei summaa, tai summa mutta ei määrää | Väärin syötetty rivi. Muokkaa asiakirjaa |
| Ulkomaan valuutan määräinen osto, jonka arvo on outo | Laskun valuuttakurssi on väärä |
| Ostolasku, jossa on verolliset hinnat mutta ei verokoodia | Vero on sisällytetty kustannukseen |
| Myynnit, joiden kustannus on laskettu hyvin erilaisilla yksikkökustannuksilla lähekkäisinä päivinä | Yksikkökustannukset on syötetty käsin, tai korjaus on ajamatta. Aja `Inventory Cost Correction` |

## Muutin vanhaa ostoa, eikä myynnin kustannuksille tapahtunut mitään

Yksikkökustannukset päivittyvät vain, kun ajat toiminnon `Inventory Cost Correction`. Aja se.

Jos jakso on lukittu, sen yksikkökustannuksia ei muuteta. Katso [Lukituspäivämäärä](/accountants/lock-date/).

## En voi poistaa varastonimikettä

Sitä käytetään vähintään yhdessä asiakirjassa. Manager luettelee ne. Valitse nimikkeellä sen sijaan `Inactive`: se katoaa luetteloista, ja sen historia säilyy.
