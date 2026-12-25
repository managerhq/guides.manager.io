---
title: "Kontrollitilit"
description: "Taseen rivit, joille asiakkaasi, toimittajasi, pankkitilisi ja muut osakirjanpidot summautuvat, ja niiden jakaminen useammaksi."
sourceHash: "9ddcd3f29660"
---
Kontrollitili on yksi taseen rivi, joka edustaa monta yksittäistä saldoa.

::: owner
Taseesi rivi `Accounts receivable` kertoo, että asiakkaat ovat sinulle velkaa yhteensä 12,400. Se ei kerro, ketkä. `Customers`-välilehti kertoo: jokaisella asiakkaalla on oma saldonsa, ja saldojen summa on 12,400. Taseen rivi on kontrollitili. Sen takana olevaa asiakasluetteloa kutsutaan osakirjanpidoksi.
:::

## Kontrollitilit, jotka Manager luo

| Osakirjanpito (välilehti) | Oletuskontrollitili | Sijainti |
|---|---|---|
| `Bank and Cash Accounts` | `Cash & cash equivalents` | Varat |
| `Customers` | `Accounts receivable` | Varat |
| `Suppliers` | `Accounts payable` | Velat |
| `Inventory Items` | `Inventory on hand` | Varat |
| `Fixed Assets` | `Fixed assets, at cost` ja `Fixed assets, accumulated depreciation` | Varat |
| `Intangible Assets` | `Intangible assets, at cost` ja `Intangible assets, accumulated amortization` | Varat |
| `Investments` | `Investments` | Varat |
| `Employees` | `Employee clearing account` | Velat |
| `Capital Accounts` | `Capital Accounts` | Oma pääoma |
| `Special Accounts` | `Special Accounts` | Varat |

Kukin ilmestyy, kun lisäät välilehdelle ensimmäisen tietueen.

## Kontrollitilin käyttäminen tapahtumassa

Kun valitset riville kontrollitilin, Manager kysyy, mitä alatiliä tarkoitat:

- `Accounts receivable` pyytää tiedon `Customer` ja valinnaisesti tiedon `Invoice`.
- `Accounts payable` pyytää tiedon `Supplier` ja valinnaisesti tiedon `Invoice`.
- `Fixed assets, at cost` pyytää tiedon `Fixed asset`.
- `Capital Accounts` pyytää pääomatilin.
- `Employee clearing account` pyytää tiedon `Employee`.

Jos jätät alatilin tyhjäksi, Manager ei tiedä, kenen saldoa muuttaa, ja kirjaa summan tilille `Suspense`.

## Miksi saatat haluta useamman kuin yhden

Oletuksena saat yhden rivin osakirjanpitoa kohden. Joskus se ei riitä:

| Tilanne | Luotavat omat kontrollitilit |
|---|---|
| Luottokortti on velkaa, ei varoja | Pankkitileille tarkoitettu velkapuolen kontrollitili ”Luottokortit” |
| Haluat jokaisen pankin omalle rivilleen | Yksi kontrollitili pankkia kohden |
| Lähipiirille annetut ja lähipiiriltä saadut lainat, joita pidetään erityistileinä | ”Lainasaamiset” varoihin ja ”Lainavelat” velkoihin |
| Ajoneuvot ja koneet erikseen | ”Ajoneuvot, hankintameno”, ”Koneet, hankintameno” ja vastaavat poistokertymätilit |
| Raaka-aineet ja valmiit tuotteet erikseen | Kaksi varaston kontrollitiliä |
| Myyntisaamiset ja muut saamiset | Kaksi asiakkaiden kontrollitiliä |
| Palkkavelat ja henkilöstölainat | Kaksi työntekijöiden kontrollitiliä |

## Luo oma kontrollitili

1. Siirry kohtaan `Settings` → `Control Accounts`.
2. Valitse, minkä lajin osakirjanpitoa varten tili on.
3. Napsauta `New Control Account`.
4. Anna `Name`, halutessasi `Code`, ja valitse kentässä `Group` taseen ryhmä, johon tili kuuluu. Napsauta `Create`.

## Liitä tietueita siihen

Kun osakirjanpidolle on olemassa vähintään yksi oma kontrollitili, jokaisen kyseisen osakirjanpidon tietueen lomakkeella on kenttä `Control account`.

1. Avaa tietue painikkeella `Edit`: pankkitili, asiakas, käyttöomaisuushyödyke ja niin edelleen.
2. Valitse kontrollitili kentässä `Control account`.
3. Napsauta `Update`.

Jos jätät kentän tyhjäksi, tietue pysyy oletuskontrollitilillä. Käyttöomaisuudella on kaksi kenttää, yksi hankintamenolle ja toinen poistokertymälle.

Kaikki tietueen tapahtumat, menneet ja tulevat, siirtyvät uudelle kontrollitilille kerralla. Jos yksikään tietue ei enää käytä oletuskontrollitiliä, se katoaa tilikartasta. Se on silti edelleen oletus: uusi tietue, jonka kenttä `Control account` on tyhjä, tuo sen takaisin.

::: example Käyttöomaisuus luokittain
Yritys haluaa maa-alueet ja rakennukset, ajoneuvot ja kalusteet omille riveilleen, kullekin oman poistokertymänsä.

1. Luo kohdassa `Settings` → `Control Accounts` kolme kontrollitiliä käyttöomaisuuden hankintamenolle: ”Maa-alueet ja rakennukset”, ”Ajoneuvot” ja ”Kalusteet”.
2. Luo kolme lisää poistokertymälle: ”Maa-alueet ja rakennukset, poistokertymä” ja samalla tavalla kahdelle muulle.
3. Sijoita kaikki kuusi samaan taseen ryhmään, jotta kukin hankintamenorivi on poistorivinsä vieressä.
4. Muokkaa jokaista hyödykettä `Fixed Assets`-välilehdellä ja valitse sen kaksi kontrollitiliä.
:::

::: example Luottokortti
1. `Settings` → `Control Accounts`, lajina pankkitilit, `New Control Account`, nimi ”Luottokortit”, ryhmä `Liabilities`.
2. `Bank and Cash Accounts` → `New Bank or Cash Account`, nimi ”Yrityksen Visa”, `Control account` ”Luottokortit”.
3. Kirjaa korttiostot maksuina tililtä ”Yrityksen Visa”. Kirjaa kortin velan maksu tilisiirtona pankkitililtäsi tilille ”Yrityksen Visa”.

Kortin saldo näkyy nyt veloissa.
:::

## Kun et enää tarvitse sitä

Avaa kontrollitili painikkeella `Edit` ja valitse `Inactive`. Tili piilotetaan valintaluetteloista, ja sen historia säilyy. Vain itse luomasi kontrollitilit voi merkitä ei-aktiivisiksi, valmiita ei.
