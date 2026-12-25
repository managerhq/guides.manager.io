---
title: "Kaikki välilehdet"
description: "Hakuopas: kaikki välilehdet näyttöjärjestyksessä, mihin kutakin käytetään, mitä se edellyttää ja mikä opas sen selittää."
sourceHash: "befda6fa3c38"
---
Välilehdet otetaan käyttöön ja pois käytöstä välilehtiluettelon alla olevalla `Customize`-painikkeella. Neljä on aina käytössä. Välilehti, jolla on tietueita, pysyy näkyvissä, vaikka sen rasti poistettaisiin. Katso [Valitse välilehtesi](/start/tabs/).

| Välilehti | Tietueet | Vaikuttaa tileihin | Edellyttää | Opas |
|---|---|---|---|---|
| `Summary` | – | – | Aina käytössä | [Tiivistelmä-välilehti](/reports/summary/) |
| `Bank and Cash Accounts` | Pankkitilit, käteiskassat, kortit | – | | [Pankki- ja käteistilit](/banking/bank-accounts/) |
| `Receipts` | Saadut rahat | Kyllä | `Bank and Cash Accounts` | [Kuitit ja maksut](/banking/receipts-and-payments/) |
| `Payments` | Maksetut rahat | Kyllä | `Bank and Cash Accounts` | [Kuitit ja maksut](/banking/receipts-and-payments/) |
| `Inter Account Transfers` | Omien tiliesi välillä siirretyt rahat | Kyllä | `Bank and Cash Accounts` | [Siirrot omien tilien välillä](/banking/transfers/) |
| `Bank Reconciliations` | Tiliotteen saldot, joihin kirjanpitoa verrataan | Ei | `Bank and Cash Accounts` | [Pankkitilin täsmäytys](/banking/reconciliation/) |
| `Expense Claims` | Kulut, jotka joku on maksanut omista rahoistaan | Kyllä | | [Kululaskelmat](/purchases/expense-claims/) |
| `Customers` | Ne, joille myyt laskulla | – | | [Asiakkaat](/sales/customers/) |
| `Sales Quotes` | Tarjoukset asiakkaille | Ei | `Customers` | [Tarjoukset ja tilaukset](/sales/quotes-and-orders/) |
| `Sales Orders` | Asiakkaiden tilaukset | Ei | `Customers` | [Tarjoukset ja tilaukset](/sales/quotes-and-orders/) |
| `Sales Invoices` | Laskut asiakkaille | Kyllä | `Customers` | [Myyntilaskut](/sales/sales-invoices/) |
| `Credit Notes` | Asiakkaiden velkojen pienennykset | Kyllä | `Sales Invoices` | [Hyvityslaskut ja rahanpalautukset](/sales/credit-notes/) |
| `Late Payment Fees` | Erääntyneistä laskuista veloitettavat maksut | Kyllä | `Sales Invoices` | [Myöhästymismaksut ja käteisalennukset](/sales/late-fees-and-discounts/) |
| `Delivery Notes` | Asiakkaille luovutetut tavarat | Ei | `Customers` | [Lähetysluettelot](/sales/delivery-notes/) |
| `Billable Time` | Laskutettavat tunnit | Kyllä | `Sales Invoices` | [Laskutettava työaika ja kulut](/sales/billable-time/) |
| `Withholding Tax Receipts` | Asiakkailta saadut verotodistukset | Kyllä | `Sales Invoices` | [Ennakonpidätys](/tax/withholding-tax/) |
| `Suppliers` | Ne, joilta ostat laskulla | – | | [Toimittajat](/purchases/suppliers/) |
| `Purchase Quotes` | Toimittajien tarjoukset | Ei | `Suppliers` | [Tilaukset ja tavaroiden vastaanotot](/purchases/purchase-orders/) |
| `Purchase Orders` | Tilauksesi toimittajille | Ei | `Suppliers` | [Tilaukset ja tavaroiden vastaanotot](/purchases/purchase-orders/) |
| `Purchase Invoices` | Laskut toimittajilta | Kyllä | `Suppliers` | [Ostolaskut](/purchases/purchase-invoices/) |
| `Debit Notes` | Velkojesi pienennykset | Kyllä | `Purchase Invoices` | [Veloitusilmoitukset](/purchases/debit-notes/) |
| `Goods Receipts` | Saapuneet tavarat | Ei | `Suppliers` | [Tilaukset ja tavaroiden vastaanotot](/purchases/purchase-orders/) |
| `Inventory Items` | Tavarat, joita pidät varastossa | – | | [Varaston perusteet](/inventory/basics/) |
| `Inventory Transfers` | Sijaintien välillä siirretty varasto | Ei | `Inventory Items` | [Sijainnit, siirrot ja alaskirjaukset](/inventory/locations-and-write-offs/) |
| `Inventory Write-offs` | Menetetty tai käytetty varasto | Kyllä | `Inventory Items` | [Sijainnit, siirrot ja alaskirjaukset](/inventory/locations-and-write-offs/) |
| `Production Orders` | Valmistetut tavarat | Kyllä | `Inventory Items` | [Tuotepaketit ja tuotantotilaukset](/inventory/kits-and-production/) |
| `Projects` | Työt, joiden kannattavuutta haluat mitata | – | | [Osastot ja projektit](/accountants/divisions-and-projects/) |
| `Employees` | Ihmiset, joille maksat palkkaa | – | | [Työntekijät](/payroll/employees/) |
| `Payslips` | Jakson palkka | Kyllä | `Employees` | [Palkkalaskelmat](/payroll/payslips/) |
| `Investments` | Omistetut arvopaperit | – | | [Sijoitukset](/assets/investments/) |
| `Fixed Assets` | Laitteet, ajoneuvot, rakennukset | – | | [Käyttöomaisuus ja poistot](/assets/fixed-assets/) |
| `Depreciation Entries` | Kirjatut poistot | Kyllä | `Fixed Assets` | [Käyttöomaisuus ja poistot](/assets/fixed-assets/) |
| `Intangible Assets` | Ohjelmistot, lisenssit, liikearvo | – | | [Aineettomat hyödykkeet](/assets/intangible-assets/) |
| `Amortization Entries` | Kirjatut aineettomien hyödykkeiden poistot | Kyllä | `Intangible Assets` | [Aineettomat hyödykkeet](/assets/intangible-assets/) |
| `Capital Accounts` | Omistajien osuudet | – | | [Pääomatilit](/assets/capital-accounts/) |
| `Special Accounts` | Lainat, talletukset ja vastaavat | – | | [Erityistilit](/assets/special-accounts/) |
| `Journal Entries` | Käsin tehdyt debet- ja kredit-kirjaukset | Kyllä | Aina käytössä | [Kirjanpitoviennit](/accountants/journal-entries/) |
| `Folders` | Paikat, joihin voit liittää tiedostoja, jotka eivät kuulu yksittäiseen tapahtumaan | Ei | | [Luettelot ja massatyökalut](/customize/lists-and-bulk-tools/) |
| `Reports` | Tallennetut raportit | – | Aina käytössä | [Kaikki raportit](/reports/all-reports/) |
| `Settings` | Määritykset | – | Aina käytössä | [Kaikki asetukset](/reference/settings/) |

”Vaikuttaa tileihin” kertoo, muuttavatko välilehden tietueet tilinpäätöslaskelmiesi saldoja. Merkinnällä ”–” merkityt välilehdet sisältävät perustietoja (asiakkaita, nimikkeitä, omaisuuseriä) tai näkymiä, eivät tapahtumia.

## Kun välilehti ei olekaan välilehti

Jotkin asiat, joita etsitään välilehtinä, ovatkin asetuksia tai tilejä:

| Mitä etsit | Mikä se on |
|---|---|
| Laskutettavat kulut | Tili, joka otetaan käyttöön kohdassa `Settings` → `Billable Expenses` |
| Ei-varastotuotteet, tuotepaketit | `Settings` |
| Toistuvat tapahtumat | `Settings` → `Recurring Transactions` |
| Verokoodit, valuutat, tilikartta | `Settings` |
| Pankkisäännöt | `Settings` → `Bank Rules` |
| Käyttäjät | Yläpalkki, palvelin- ja pilviversioissa |
