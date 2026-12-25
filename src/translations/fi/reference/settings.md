---
title: "Kaikki asetukset"
description: "Hakuopas: kaikki Asetukset-välilehden kohdat näyttöjärjestyksessä, mitä kukin tekee ja mikä opas sen selittää."
sourceHash: "6cd77df801e3"
---
`Settings`-välilehti näyttää ruudut aakkosjärjestyksessä. Käytössä olevat ovat ylimpänä; ne, joita et ole käyttänyt, näkyvät himmennettyinä viivan alla. Jotkin tulevat näkyviin vasta, kun välilehti, josta ne riippuvat, on otettu käyttöön.

| Asetus | Mitä se tekee | Edellyttää | Opas |
|---|---|---|---|
| `Access Tokens` | Salaiset tunnisteet, joilla muut ohjelmistot voivat käyttää API-rajapintaa | | [API-rajapinta](/admin/api/) |
| `Bank Rules` | Säännöt, jotka luokittelevat tuodut pankkitapahtumat | `Receipts` tai `Payments` | [Pankkisäännöt](/banking/bank-rules/) |
| `Billable Expenses` | Ottaa käyttöön asiakkailta edelleen veloitettavien kulujen seurannan | `Customers` | [Laskutettava työaika ja kulut](/sales/billable-time/) |
| `Business Details` | Asiakirjoihin tulostettava nimi, osoite ja logo | | [Asenna ja luo yritys](/start/install/) |
| `Capital subaccounts` | Kunkin pääomatilin sisäiset luokat, esimerkiksi yksityisotot | `Capital Accounts` | [Pääomatilit](/assets/capital-accounts/) |
| `Cash Flow Statement Groups` | Rahavirtalaskelman ryhmät | `Bank and Cash Accounts` | [Tilinpäätöslaskelmat](/reports/financial-statements/) |
| `Chart of Accounts` | Tilisi, ryhmäsi ja välisummasi | | [Tilikartta](/accountants/chart-of-accounts/) |
| `Control Accounts` | Lisäkontrollitilit, joilla osakirjanpito jaetaan taseessa useammalle riville | Kyseinen välilehti | [Kontrollitilit](/accountants/control-accounts/) |
| `Currencies` | Perusvaluutta, ulkomaan valuutat, valuuttakurssit | | [Valuuttojen määrittäminen](/currencies/setup/) |
| `Custom Buttons` | Painikkeet, jotka avaavat laajennuksen valitussa näkymässä | | [Laajennukset](/customize/extensions/) |
| `Custom Fields` | Omat kenttäsi lomakkeilla | | [Mukautetut kentät](/customize/custom-fields/) |
| `Customer Portals` | Asiakkaan verkkopääsy omiin asiakirjoihinsa | `Customers` | [Asiakkaat](/sales/customers/) |
| `Date & Number Format` | Miten päivämäärät, kellonajat ja luvut näytetään; viikon ensimmäinen päivä | | [Asenna ja luo yritys](/start/install/) |
| `Divisions` | Toimipisteet tai osastot erillistä raportointia varten | | [Osastot ja projektit](/accountants/divisions-and-projects/) |
| `Email Settings` | Sähköpostipalvelin ja sähköpostimallit | | [Sähköposti](/customize/email/) |
| `Expense Claim Payers` | Henkilöt, jotka maksavat kuluja omista rahoistaan mutta eivät ole työntekijöitä tai omistajia | `Expense Claims` | [Kululaskelmat](/purchases/expense-claims/) |
| `Footers` | Tekstilohkot asiakirjojen alareunaan | | [Teemat ja alatunnisteet](/customize/themes-and-footers/) |
| `Forecasts` | Ennakoidut tulot ja kulut toistovälin ja kasvuprosentin kera raporttia `Forecast Profit & Loss Statement` varten | | [Tilinpäätöslaskelmat](/reports/financial-statements/#budgets-and-forecasts) |
| `Inventory Kits` | Nimikkeiden niput, jotka myydään yhtenä rivinä | `Inventory Items` | [Tuotepaketit ja tuotantotilaukset](/inventory/kits-and-production/) |
| `Inventory Locations` | Paikat, joissa varastoa säilytetään | | [Sijainnit, siirrot ja alaskirjaukset](/inventory/locations-and-write-offs/) |
| `Inventory Unit Costs` | Päivätyt yksikkökustannukset, joilla lasketaan myynnin hankintameno; `Inventory Cost Correction` | `Inventory Items` | [Varaston kustannuslaskenta](/inventory/costing/) |
| `Investment Market Prices` | Päivätyt hinnat, joilla sijoitukset arvostetaan | | [Sijoitukset](/assets/investments/) |
| `Lock Date` | Suojaa valmiit kaudet muutoksilta | | [Lukituspäivämäärä](/accountants/lock-date/) |
| `Non-inventory Items` | Toistuvasti käytettävät rivinimikkeet palveluille ja maksuille | | [Myyntilaskut](/sales/sales-invoices/) |
| `Obsolete Features` | Ominaisuudet, jotka säilytetään vain, jotta vanhat yritykset toimivat edelleen | | – |
| `Payslip Items` | Ansiot, vähennykset ja työnantajan maksut | `Payslips` | [Palkkalaskelmat](/payroll/payslips/) |
| `Recurring Transactions` | Mallit toistuville asiakirjoille | | [Toistuvat tapahtumat](/customize/recurring-transactions/) |
| `Starting Balances` | Alkusaldot, kun siirryt toisesta järjestelmästä | | [Alkusaldot](/accountants/starting-balances/) |
| `Tax Codes` | Riveihin sovellettavat verokannat | | [Verokoodit](/tax/tax-codes/) |
| `Themes` | Tulostettavien asiakirjojen asettelut | | [Teemat ja alatunnisteet](/customize/themes-and-footers/) |
| `User Permissions` | Mitä kukin rajoitettu käyttäjä saa tehdä tässä yrityksessä | Palvelin- tai pilviversio | [Käyttäjät ja käyttöoikeudet](/admin/users-and-permissions/) |
| `Web Services` | Valuuttakurssien haku | | [Valuuttojen määrittäminen](/currencies/setup/) |
| `Withholding tax` | Ottaa käyttöön ennakonpidätyksen saamis- ja velkatilit | | [Ennakonpidätys](/tax/withholding-tax/) |

## Asetukset, jotka ovat muualla

| Mitä etsit | Missä se on |
|---|---|
| Mitkä välilehdet näytetään | `Customize`, välilehtiluettelon alla |
| Uusien tietueiden oletusarvot | `Form Defaults`, kunkin luettelon alareunassa |
| Mitkä sarakkeet luettelo näyttää | `Edit columns`, kunkin luettelon alareunassa |
| Välilehdellä `Summary` näytettävä jakso | `Edit` välilehdellä `Summary` |
| Käyttäjät ja salasanat | `Users` yläpalkissa |
| Kieli, tumma tila | Yläpalkki |
| Tietokansio (työpöytäversio) | Valikko `File` |
| Yrityksen nimeäminen uudelleen | `Rename`, yrityksen nimen vieressä |
| Varmuuskopiot | `Backup`, yrityksen oikeassa yläkulmassa |
