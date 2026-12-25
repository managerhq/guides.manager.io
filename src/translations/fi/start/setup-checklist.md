---
title: "Ota Manager oikeaan käyttöön"
navTitle: "Käyttöönoton tarkistuslista"
description: "Tarkistuslista oikean yrityksen käyttöönottoon Managerissa siinä järjestyksessä, josta seuraa vähiten uudelleen tekemistä."
sourceHash: "f716d3b98d47"
---
Käy tämä luettelo läpi kerran. Useimmat vaiheet vievät minuutin. Jokaisesta on linkki oppaaseen, jossa vaihe selitetään.

## Ennen kuin syötät mitään

| Vaihe | Missä | Opas |
|---|---|---|
| Syötä yrityksen nimi, osoite ja logo | `Settings` → `Business Details` | [Asenna ja luo yritys](/start/install/) |
| Aseta perusvaluutta | `Settings` → `Currencies` → `Base Currency` | [Valuuttojen määrittäminen](/currencies/setup/) |
| Aseta päivämäärien ja numeroiden muotoilu | `Settings` → `Date & Number Format` | |
| Ota käyttöön tarvitsemasi välilehdet | `Customize` | [Valitse välilehtesi](/start/tabs/) |
| Asenna maasi veromääritys, jos sellainen on olemassa | `Extensions` yläpalkissa | [Laajennukset](/customize/extensions/) |

## Rakenna runko

| Vaihe | Missä | Opas |
|---|---|---|
| Luo tulo- ja kulutilit | `Settings` → `Chart of Accounts` | [Tilikartta](/accountants/chart-of-accounts/) |
| Luo verokoodit, jos veloitat tai vähennät veroa | `Settings` → `Tax Codes` | [Verokoodit](/tax/tax-codes/) |
| Lisää pankki- ja käteistilit | `Bank and Cash Accounts` | [Pankki- ja käteistilit](/banking/bank-accounts/) |
| Lisää omistajat | `Capital Accounts` | [Pääomatilit](/assets/capital-accounts/) |
| Lisää asiakkaat ja toimittajat | `Customers`, `Suppliers` | [Asiakkaat](/sales/customers/), [Toimittajat](/purchases/suppliers/) |
| Lisää varastonimikkeet, jos pidät varastoa | `Inventory Items` | [Varaston perusteet](/inventory/basics/) |
| Lisää työntekijät ja palkkalaskelman kohteet, jos sinulla on henkilöstöä | `Employees`, `Settings` → `Payslip Items` | [Työntekijät](/payroll/employees/) |
| Lisää käyttöomaisuus | `Fixed Assets` | [Käyttöomaisuus ja poistot](/assets/fixed-assets/) |

## Tuo alkutilanteesi

Ohita tämä, jos yritys on aivan uusi.

Valitse aloituspäivä, yleensä tilikauden tai kuukauden ensimmäinen päivä. Syötä sitten, mitä yrityksellä oli ja mitä se oli velkaa sitä edeltävänä päivänä.

| Vaihe | Missä |
|---|---|
| Pankkitilien saldot | `Settings` → `Starting Balances` → `Bank and Cash Accounts` |
| Maksamattomat asiakaslaskut | Syötä jokainen välilehdelle `Sales Invoices` alkuperäisellä päivämäärällään |
| Maksamattomat toimittajien laskut | Syötä jokainen välilehdelle `Purchase Invoices` alkuperäisellä päivämäärällään |
| Varaston määrät ja hankintameno | `Settings` → `Starting Balances` → `Inventory Items` |
| Käyttöomaisuus: hankintameno ja tähänastiset poistot | `Settings` → `Starting Balances` → `Fixed Assets` |
| Lainat, omistajien saldot ja muut taseen tilit | `Settings` → `Starting Balances` |

Täydelliset ohjeet ovat oppaassa [Alkusaldot](/accountants/starting-balances/).

## Laita asiakirjat kuntoon

| Vaihe | Missä | Opas |
|---|---|---|
| Ota käyttöön automaattiset laskunumerot ja oletusmaksuehdot | `Form Defaults` välilehdellä `Sales Invoices` | [Luettelot ja massatyökalut](/customize/lists-and-bulk-tools/) |
| Lisää laskuihin maksuohjeet | `Settings` → `Footers` | [Teemat ja alatunnisteet](/customize/themes-and-footers/) |
| Määritä sähköposti | `Settings` → `Email Settings` | [Sähköposti](/customize/email/) |

## Suojaa työsi

| Vaihe | Opas |
|---|---|
| Tee varmuuskopio ja päätä, kuinka usein teet sellaisen | [Varmuuskopiointi ja palautus](/admin/backup/) |
| Lisää palvelin- tai pilviversiossa käyttäjät ja määritä, mitä kukin saa tehdä | [Käyttäjät ja käyttöoikeudet](/admin/users-and-permissions/) |

## Tarkista

Avaa välilehti `Summary`.

- Onko `Cash & cash equivalents` yhtä suuri kuin oikeiden pankkitiliesi saldojen summa aloituspäivänä, lisättynä tai vähennettynä sillä, mitä olet sen jälkeen kirjannut?
- Vastaavatko `Accounts receivable` ja `Accounts payable` sitä, mitä asiakkaat ovat sinulle velkaa ja mitä sinä olet velkaa toimittajille?
- Onko näkyvissä rivi `Suspense`? Jos on, napsauta sitä ja korjaa sen sisältö. Katso [Aputili](/accountants/suspense/).
