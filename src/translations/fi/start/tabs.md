---
title: "Valitse välilehtesi"
description: "Uudessa yrityksessä on neljä välilehteä. Ota muut käyttöön sitä mukaa kuin tarvitset niitä. Mitkä välilehdet sopivat tavallisimmille yritystyypeille."
sourceHash: "6e2cf40a48ff"
---
Manager osaa paljon, ja useimmat yritykset tarvitsevat siitä vain osan. Siksi uudessa yrityksessä näkyy neljä välilehteä, jotka ovat aina käytössä:

- `Summary`: taloudellinen asemasi ja voittosi yhdellä silmäyksellä.
- `Journal Entries`: kirjanpidon oikaisuja varten.
- `Reports`: kaikki raportit.
- `Settings`: yrityksen määritykset.

Kaikki muu otetaan käyttöön kohdasta `Customize`.

## Ota välilehtiä käyttöön ja pois käytöstä

1. Napsauta vasemmalla välilehtien alla olevaa kohtaa `Customize`.
2. Valitse haluamasi välilehdet.
3. Napsauta `Update`.

Jotkin välilehdet ilmestyvät luetteloon vasta, kun olet valinnut sen välilehden, josta ne riippuvat. `Receipts` ja `Payments` edellyttävät välilehteä `Bank and Cash Accounts`. `Sales Invoices` edellyttää välilehteä `Customers`. `Credit Notes` edellyttää välilehteä `Sales Invoices`.

Välilehden poistaminen käytöstä ei koskaan poista mitään tietoja. Välilehti, jossa on tietueita, pysyy näkyvissä, vaikka poistaisit sen valinnan.

## Ehdotuksia yritystyypin mukaan

| Olet | Aloita näillä välilehdillä |
|---|---|
| Freelancer tai konsultti | `Bank and Cash Accounts`, `Receipts`, `Payments`, `Customers`, `Sales Invoices`. Katso [Yhden hengen palveluyritys](/start/service-business/) |
| Kauppa, joka myy käteisellä | `Bank and Cash Accounts`, `Receipts`, `Payments`, `Inventory Items`, `Suppliers`, `Purchase Invoices` |
| Kauppa- tai tukkuliike | Edellä mainitut sekä `Customers`, `Sales Invoices`, `Sales Orders`, `Purchase Orders`, `Delivery Notes`, `Goods Receipts` |
| Yritys, jolla on henkilöstöä | Lisää `Employees` ja `Payslips` |
| Yritys, jolla on laitteita tai ajoneuvoja | Lisää `Fixed Assets` ja `Depreciation Entries` |
| Henkilöyhtiö tai yksin omistava yrittäjä, joka sijoittaa ja nostaa rahaa | Lisää `Capital Accounts` |

Aloita pienestä. Voit lisätä välilehden milloin tahansa, eikä se vaikuta aiempiin tietueisiin.

Kun välilehtiä on vähemmän, ohjelma on yksinkertaisempi myös kaikkialla muualla. Välilehteen kuuluvat tilit, raportit, asetukset ja lomakkeiden kentät tulevat näkyviin vasta, kun välilehti on käytössä.

## Välilehdet, joita et ehkä tarvitse

| Välilehti | Pärjäät ilman sitä, jos |
|---|---|
| `Customers`, `Sales Invoices` | Kaikki maksavat sinulle heti. Kirjaa kuitti ja kirjoita ostajan nimi |
| `Suppliers`, `Purchase Invoices` | Maksat kaiken ostaessasi, vaikka myyjä antaisikin sinulle laskun. Kirjaa maksu |
| `Sales Quotes`, `Sales Orders`, `Purchase Quotes`, `Purchase Orders` | Et tarvitse näitä asiakirjoja. Mikään niistä ei muuta tilejäsi |
| `Inter Account Transfers` | Sinulla on vain yksi pankki- tai käteistili |
| `Inventory Transfers` | Koko varasto on yhdessä paikassa |
| `Production Orders` | Ostat kaiken myymäsi valmiina |
| `Employees`, `Payslips` | Joku muu hoitaa palkanlaskentasi ja kirjaat vain loppusummat |
| `Capital Accounts` | Yritys on osakeyhtiö, jolla on osakkeenomistajia. Katso [Pääomatilit](/assets/capital-accounts/) |

## Kaikki välilehdet

| Välilehti | Mihin se on tarkoitettu | Edellyttää |
|---|---|---|
| `Summary` | Tase ja tuloslaskelma yhdessä näkymässä | Aina käytössä |
| `Bank and Cash Accounts` | Pankkitilisi, käteiskassasi ja luottokorttisi | |
| `Receipts` | Saadut rahat | `Bank and Cash Accounts` |
| `Payments` | Maksetut rahat | `Bank and Cash Accounts` |
| `Inter Account Transfers` | Omien tiliesi välillä siirretyt rahat | `Bank and Cash Accounts` |
| `Bank Reconciliations` | Kirjanpitosi tarkistaminen tiliotteita vasten | `Bank and Cash Accounts` |
| `Expense Claims` | Yrityksen kulut, jotka joku maksoi omasta pussistaan | |
| `Customers` | Henkilöt ja yritykset, joille myyt laskulla | |
| `Sales Quotes` | Asiakkaille lähettämäsi tarjoukset | `Customers` |
| `Sales Orders` | Asiakkaiden tekemät tilaukset | `Customers` |
| `Sales Invoices` | Asiakkaille lähettämäsi laskut | `Customers` |
| `Credit Notes` | Asiakkaan velan pienennykset | `Sales Invoices` |
| `Late Payment Fees` | Erääntyneistä laskuista perittävät maksut | `Sales Invoices` |
| `Delivery Notes` | Asiakkaille luovutetut tavarat | `Customers` |
| `Billable Time` | Asiakkaille tehdyt työtunnit, jotka laskutetaan myöhemmin | `Sales Invoices` |
| `Withholding Tax Receipts` | Todistukset verosta, jonka asiakkaat ovat pidättäneet maksuista | `Sales Invoices` |
| `Suppliers` | Henkilöt ja yritykset, joilta ostat laskulla | |
| `Purchase Quotes` | Toimittajilta saamasi tai pyytämäsi tarjoukset | `Suppliers` |
| `Purchase Orders` | Toimittajille tekemäsi tilaukset | `Suppliers` |
| `Purchase Invoices` | Toimittajilta saamasi laskut | `Suppliers` |
| `Debit Notes` | Toimittajalle olevan velkasi pienennykset | `Purchase Invoices` |
| `Goods Receipts` | Toimittajilta saapuneet tavarat | `Suppliers` |
| `Inventory Items` | Tavarat, joita ostat, valmistat ja myyt | |
| `Inventory Transfers` | Sijaintien välillä siirretty varasto | `Inventory Items` |
| `Inventory Write-offs` | Kadonnut, vahingoittunut tai käytetty varasto | `Inventory Items` |
| `Production Orders` | Materiaalien muuttaminen valmiiksi tuotteiksi | `Inventory Items` |
| `Projects` | Yksittäisten töiden tulot ja kulut | |
| `Employees` | Henkilöt, joille maksat palkkaa | |
| `Payslips` | Mitä kukin työntekijä ansaitsi palkkakaudella | `Employees` |
| `Investments` | Yrityksen omistamat osakkeet ja muut arvopaperit | |
| `Fixed Assets` | Laitteet, ajoneuvot ja rakennukset | |
| `Depreciation Entries` | Käyttöomaisuuden vuotuinen kuluminen | `Fixed Assets` |
| `Intangible Assets` | Ohjelmistot, lisenssit ja patentit | |
| `Amortization Entries` | Aineettomien hyödykkeiden vuotuinen kuluminen | `Intangible Assets` |
| `Capital Accounts` | Kunkin omistajan osuus yrityksestä | |
| `Special Accounts` | Lainat, vakuusmaksut ja muut tilit, joita tarvitset monta | |
| `Journal Entries` | Käsin tehtävät debet- ja kredit-kirjaukset | Aina käytössä |
| `Folders` | Yhteen kuuluvien tietueiden ryhmittely | |
| `Reports` | Kaikki raportit | Aina käytössä |
| `Settings` | Määritykset | Aina käytössä |

Jokainen välilehti selitetään omassa oppaassaan. Linkit löydät sivulta [Kaikki välilehdet](/reference/tabs/).
