---
title: "Yleiset kysymykset ja ongelmat"
navTitle: "Yleiset kysymykset"
description: "Lyhyet vastaukset useimmin kysyttyihin kysymyksiin, kussakin linkki varsinaiseen oppaaseen."
sourceHash: "2faf14128f93"
---
## Alkuun pääseminen

**Onko työpöytäversio todella ilmainen?** On. Siinä ovat kaikki ominaisuudet, eikä siinä ole aikarajaa tai rekisteröitymistä. Katso [Mikä Manager on?](/start/what-is-manager/).

**Missä tietoni ovat?** Kullakin yrityksellä on oma tiedostonsa, joka on Tiedostot-kansiosi sisällä kansiossa `Manager.io`. Katso [Yrityksen siirtäminen](/admin/moving-data/).

**Missä on Tallenna-painike?** Yritykselle sellaista ei ole. Jokainen lomake tallentuu, kun napsautat `Create` tai `Update`.

**Näen vain neljä välilehteä.** Napsauta välilehtien alla olevaa `Customize`-painiketta ja rastita tarvitsemasi välilehdet. Katso [Valitse välilehtesi](/start/tabs/).

**En löydä kenttää, joka mainitaan oppaassa.** Kentät tulevat näkyviin, kun niitä voi käyttää. `Tax Code` edellyttää, että olemassa on verokoodi, `Currency` edellyttää ulkomaan valuuttaa, `Division` osastoa ja `Control account` omaa kontrollitiliä. Toiset kentät ovat lomakkeella valintaruudun takana.

**Voiko kaksi ihmistä käyttää työpöytäversiota yhtä aikaa?** Ei. Käytä palvelin- tai pilviversiota. Katso [Käyttäjät ja käyttöoikeudet](/admin/users-and-permissions/).

## Tiivistelmä-välilehti

**Näkyvissä on tili nimeltä Aputili.** Jokin on kesken. Napsauta saldoa ja korjaa jokainen tapahtuma. Katso [Aputili](/accountants/suspense/).

**Voitto näyttää aivan liian suurelta.** Tarkista järjestyksessä: Tiivistelmän jakso kattaa yli yhden vuoden ([Tiivistelmä-välilehti](/reports/summary/)); lainoja tai omistajan rahaa on kirjattu tuloksi ([Ei tuloa, ei kulua](/concepts/not-income-not-expense/)); asiakkaiden maksut on kirjattu myynniksi laskun lisäksi ([Maksujen vastaanottaminen](/sales/getting-paid/)); varastonimikkeiltä puuttuu yksikkökustannus ([Varaston kustannuslaskenta](/inventory/costing/)).

**Voitto näyttää aivan liian pieneltä.** Laitteita tai varastoa on kirjattu kuluksi; toimittajille suoritetut maksut on kirjattu kuluksi ostolaskun lisäksi; palkanmaksut on kirjattu kuluksi palkkalaskelman lisäksi.

**Pankkisaldoni on oikein, mutta voitto ei vastaa sitä, mitä minulla on pankissa.** Ne ovat eri asioita. Katso [Voitto ei ole rahaa](/concepts/profit-vs-cash/).

**Miten aloitan uuden tilikauden?** Muuta `Summary`-välilehden päivämäärää `From`. Muuta ei tarvita. Katso [Tilikauden vaihde](/accountants/year-end/).

**Kertyneet voittovarat muuttuu joka päivä.** Se sisältää tähänastisen voiton. Näin Manager toimii. Katso [Tilikauden vaihde](/accountants/year-end/).

**Tilillä Tilisiirrot on saldoa.** Siirron toinen puoli puuttuu. Katso [Siirrot omien tilien välillä](/banking/transfers/).

## Pankki

**Managerin saldo ei täsmää pankkini kanssa.** Vertaa tiliotteeseen saldoa `Cleared balance`, älä saldoa `Actual balance`, ja tee sitten täsmäytys. Katso [Pankkitilin täsmäytys](/banking/reconciliation/).

**Toin tiliotteen kahteen kertaan.** Rivit, joilla on sama päivämäärä ja summa kuin jo olemassa olevilla selvitetyillä tapahtumilla, ohitetaan, joten yleensä mitään ei tule kahteen kertaan. Katso [Tiliotteiden tuonti](/banking/import-bank-statements/).

**Miten kirjaan luottokortin?** Pankkitilinä, joka on velkoihin kuuluvalla kontrollitilillä. Katso [Pankki- ja käteistilit](/banking/bank-accounts/).

**Miten kirjaan lainan?** Saatu raha kirjataan velkatilille, ei tuloksi. Katso [Erityistilit](/assets/special-accounts/).

## Myynti ja ostot

**Lasku näkyy yhä maksamattomana, vaikka kirjasin maksun.** Kuitti eli saatu maksu on luultavasti kirjattu tulotilille. Sen kuuluu mennä tilille `Accounts receivable` → asiakas. Katso [Maksujen vastaanottaminen](/sales/getting-paid/).

**Asiakas maksoi etukäteen.** Kirjaa kuitti tilille `Accounts receivable` → asiakas. Se kohdistetaan asiakkaan seuraavaan laskuun. Katso [Maksujen vastaanottaminen](/sales/getting-paid/).

**Miten palautan rahat asiakkaalle?** Laskutetusta myynnistä: hyvityslasku ja sen jälkeen maksu tilille `Accounts receivable`. Kuittina kirjatusta käteismyynnistä: negatiivinen kuitti. Katso [Hyvityslaskut ja rahanpalautukset](/sales/credit-notes/).

**Miten saan automaattiset laskunumerot?** Rastita `Automatic reference` ja aseta se kohdassa `Form Defaults`, niin se on aina päällä. Katso [Myyntilaskut](/sales/sales-invoices/).

**Automaattinen laskunumero hyppäsi valtavan suureksi.** Jonkin aiemman laskun viitteessä on kirjaimia tai välimerkkejä, esimerkiksi ”INV2018-45”. Manager lukee vain numerot, joten viite tulkitaan luvuksi 201845. Muuta se pelkäksi numeroksi. Katso [Luettelot ja massatyökalut](/customize/lists-and-bulk-tools/).

**Miten saan pankkitietoni laskuille?** Alatunnisteella. Katso [Teemat ja alatunnisteet](/customize/themes-and-footers/).

**Voinko lähettää muita tiedostoja sähköpostitse lähetettävän laskun mukana?** Voit. Liitä ne ensin laskuun ja rastita ne sitten sähköpostinäkymässä. Katso [Sähköposti](/customize/email/).

**Näenkö, onko asiakas avannut sähköpostini?** Et. `Emails` näyttää, mitä on lähetetty, kenelle ja milloin.

**Voinko lisätä asiakkaan nimen sähköpostimalliin?** Et. Ainoa paikkamerkki on `{{reference}}`, asiakirjan numero. Katso [Sähköposti](/customize/email/).

**Miten kirjaan luottotappion?** Katso [Kirjanpitoviennit](/accountants/journal-entries/).

**Miten kirjaan alennuksen?** Ota laskulla käyttöön alennussarake. Laskutuksen jälkeen tee hyvityslasku.

## Varasto

**Varastossa oleva määrä ei muutu koskaan.** Rastita myyntilaskuilla `Also acts as delivery note` ja ostolaskuilla `Also acts as goods receipt` tai käytä lähetysluetteloita ja tavaroiden vastaanottoja. Katso [Managerin seuraamat määrät](/inventory/quantities/).

**Myytyjen tavaroiden hankintameno on nolla.** Aja `Inventory Cost Correction`. Katso [Varaston kustannuslaskenta](/inventory/costing/).

**Tilillä Negatiivinen varastotasaus on saldoa.** Katso [Varasto-ongelmat](/inventory/troubleshooting/).

**Mitä eroa on kohdilla ”Varastossa oleva määrä” ja ”Omistettu määrä”?** Varastossa oleva määrä on se, mikä on fyysisesti hallussasi. Omistettu määrä on se, mikä kuuluu sinulle. Katso [Managerin seuraamat määrät](/inventory/quantities/).

## Verot

**Vero lisätään hintoihin, vaikka hintani sisältävät sen jo.** Rastita laskulla `Amounts are tax inclusive`. Katso [Vero tapahtumissa](/tax/tax-on-transactions/).

**Miten kirjaan verojeni maksun?** Maksuna tilille `Tax payable`, ilman verokoodia. Katso [Veroraportit](/tax/tax-reports/).

**Verokanta muuttui.** Luo uusi verokoodi. Älä muokkaa vanhaa. Katso [Verokoodit](/tax/tax-codes/).

**Osa kulusta on yksityistä.** Jaa se kahdelle riville: yrityksen osuus verokoodilla ja yksityinen osuus ilman verokoodia, omistajalle kirjattuna. Katso [Vero tapahtumissa](/tax/tax-on-transactions/).

**Ostan ulkomailta ja minun on itse tilitettävä vero.** Käytä verokoodia, jossa `Reverse charged` on rastitettu. Katso [Verokoodit](/tax/tax-codes/).

**Asiakas maksoi vähemmän, koska pidätti veroa.** Kirjaa ennakonpidätys myyntilaskulle, älä kuitille. Katso [Ennakonpidätys](/tax/withholding-tax/).

## Palkat

**Palkkojen selvitystili kasvaa jatkuvasti.** Palkanmaksut menevät luultavasti kulutilille. Niiden kuuluu mennä tilille `Employee clearing account` → työntekijä. Katso [Palkkalaskelmat](/payroll/payslips/).

**Laskeeko Manager palkasta perittävät verot?** Ei. Sinä syötät summat. Katso [Palkkalaskelmat](/payroll/payslips/).

## Valuutat

**Valuuttamääräinen saldo näyttää valtavaa voittoa tai tappiota.** Valuuttakurssi puuttuu tai on annettu väärin päin. Katso [Kurssivoitot ja -tappiot](/currencies/gains-and-losses/).

**Miten laskutan toisessa valuutassa?** Aseta asiakkaalle `Currency`. Katso [Valuuttojen määrittäminen](/currencies/setup/).

## Tiedot

**Miten teen varmuuskopion?** Valitse `Backup` yrityksen oikeasta yläkulmasta. Katso [Varmuuskopiointi ja palautus](/admin/backup/).

**Poistin jotakin vahingossa.** Katso kohdasta `History`. Katso [Historia ja päivitykset](/admin/history-and-updates/).

**Miten lähetän kirjanpitoni tilitoimistolleni?** Varmuuskopiotiedostona, tai lisää kirjanpitäjäsi käyttäjäksi. Katso [Yrityksen siirtäminen](/admin/moving-data/).

**Voinko tuoda tietoja taulukkolaskentaohjelmasta?** Voit, toiminnolla `Batch Create`. Katso [Luettelot ja massatyökalut](/customize/lists-and-bulk-tools/).

**Voinko viedä tietoja taulukkolaskentaohjelmaan?** Voit: `Copy to clipboard` missä tahansa luettelossa tai raportissa.

**Voinko kirjoittaa summakenttään laskutoimituksen?** Voit. Kirjoita `1200/12` tai `(40+25)*2`, niin Manager käyttää tulosta. Katso [Luettelot ja massatyökalut](/customize/lists-and-bulk-tools/).

**Haku ei löydä mitään, vaikka tiedän, että tietue on olemassa.** Haku etsii vain näkyvissä olevista sarakkeista. Lisää sarake toiminnolla `Edit columns`. Katso [Luettelot ja massatyökalut](/customize/lists-and-bulk-tools/).


**Manager ilmoittaa, että tarvitaan uudempi versio.** Tiedosto on tallennettu uudemmalla versiolla. Päivitä ohjelma. Katso [Historia ja päivitykset](/admin/history-and-updates/).

## Etkö vieläkään päässyt eteenpäin?

Hae näistä oppaista sivun yläreunan hakukentällä tai kysy [keskustelupalstalla](https://forum.manager.io).
