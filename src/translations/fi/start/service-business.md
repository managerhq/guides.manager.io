---
title: "Yhden hengen palveluyrityksen käyttöönotto"
navTitle: "Yhden hengen palveluyritys"
description: "Käyttöönotto freelancereille, konsulteille, käsityöläisille ja muille itsensä työllistäville, jotka myyvät aikaansa. Mitkä välilehdet otetaan käyttöön, mitkä tilit luodaan ja mitä jätetään pois."
sourceHash: "dbb04d141310"
---
Tämä käyttöönotto sopii sinulle, jos työskentelet itsellesi ja myyt palveluja: olet esimerkiksi kirjanpitäjä, juristi, konsultti, putkiasentaja, kirvesmies, korjaaja, suunnittelija tai ohjelmistokehittäjä. Sinulla ei ole varastoa eikä työntekijöitä, maksat ostoksesi yleensä heti ostaessasi, eikä sinulla ole yhtiökumppaneita.

Haluat tehdä tarjouksia, laskuttaa, kirjata kunkin työn ajan ja kulut, veloittaa veron, jos sinun täytyy, ja nähdä, paljonko ansaitsit. Kaikkeen alla olevaan menee noin puoli tuntia.

## 1. Luo yritys

Luo yritys ja syötä tietosi ja logosi: katso [Asenna ja luo yritys](/start/install/).

## 2. Ota välilehdet käyttöön

Napsauta `Customize` ja valitse nämä.

| Välilehti | Miksi |
|---|---|
| `Bank and Cash Accounts` | Jokainen yritys tarvitsee vähintään yhden paikan, jossa rahat ovat, vaikka se olisi oma taskusi |
| `Receipts`, `Payments` | Saadut ja maksetut rahat |
| `Customers`, `Sales Invoices` | Asiakkaiden laskuttamiseen ja sen näkemiseen, kuka on sinulle vielä velkaa |
| `Capital Accounts` | Yritykseen sijoittamiesi ja siitä nostamiesi rahojen kirjaamiseen |

Lisää nämä vain, jos ne koskevat sinua.

| Välilehti tai asetus | Lisää, jos |
|---|---|
| `Sales Quotes` | Asiakkaat odottavat tarjousta, kustannusarviota tai ehdotusta ennen kuin aloitat |
| `Billable Time` | Laskutat tuntien mukaan. Katso [Laskutettava työaika ja laskutettavat kulut](/sales/billable-time/) |
| `Settings` → `Billable Expenses` | Maksat materiaaleja tai muita kuluja asiakkaan puolesta ja laskutat ne edelleen |
| `Expense Claims` | Maksat usein yrityksen kuluja omilla rahoillasi. Katso [Kululaskelmat](/purchases/expense-claims/) |
| `Inter Account Transfers` | Sinulla on useampi kuin yksi pankki- tai käteistili ja siirrät rahaa niiden välillä |
| `Fixed Assets` | Omistat laitteita, työkaluja tai ajoneuvon, joista teet poistoja. Katso [Käyttöomaisuus ja poistot](/assets/fixed-assets/) |
| `Suppliers`, `Purchase Invoices` | Ostat laskulla ja maksat toimittajien laskut myöhemmin |

Jos et ole varma jostakin välilehdestä, jätä se pois. Voit lisätä sen sinä päivänä, kun tarvitset sitä.

## 3. Lisää pankkitilisi

Lisää jokainen tili, jota yritys käyttää: katso [Pankki- ja käteistilit](/banking/bank-accounts/). Yrityksen luottokortti ja käteiskassa lisätään samalla tavalla.

## 4. Luo tilisi

Siirry kohtaan `Settings` → `Chart of Accounts` ja luo tarvitsemasi tulo- ja kulutilit. Pidä luettelo lyhyenä.

| Laji | Esimerkkejä |
|---|---|
| Tulot | ”Palkkiot” tai ”Tuntityö” ja ”Kiinteähintainen työ”, jos haluat nähdä ne erikseen. ”Muut tulot” satunnaisia eriä varten |
| Kulut | ”Vuokra”, ”Puhelin ja internet”, ”Matkat”, ”Työkalut ja laitteet”, ”Vakuutukset”, ”Asiantuntijapalkkiot”, ”Pankkikulut” |

::: tip Noudata veroilmoitustasi
Katso kululuokat veroilmoituksesta, jonka annat elinkeinonharjoittajana, ja nimeä kulutilisi niiden mukaan. Vuoden lopussa luvut siirtyvät suoraan paikoilleen.
:::

Välilehtien tarvitsemat tilit Manager lisää, kun käytät välilehteä ensimmäisen kerran: `Accounts receivable` ensimmäisen laskusi myötä ja `Billable time` ensimmäisen työaikakirjauksesi myötä. Voit nimetä ne uudelleen, mutta et voi poistaa niitä, kun ne ovat käytössä. Yhdelle omistajalle `Retained earnings` tarkoittaa yksinkertaisesti voittoa, jonka olet jättänyt yritykseen. Voit antaa sille uuden nimen, esimerkiksi ”Omistajan pääoma”. Katso [Tilikartta](/accountants/chart-of-accounts/).

## 5. Lisää itsesi omistajaksi

Avaa `Capital Accounts` ja lisää yksi pääomatili omalla nimelläsi. Yritykseen sijoittamasi raha on kuitti tälle tilille. Itsellesi nostamasi raha on maksu tälle tilille. Kumpikaan ei ole tuloa eikä kulua. Katso [Pääomatilit](/assets/capital-accounts/).

## 6. Vero, jos veloitat sitä

Jos sinun täytyy veloittaa palveluistasi myyntiveroa, arvonlisäveroa (ALV) tai GST-veroa, luo verokoodit kohdassa `Settings` → `Tax Codes` ennen ensimmäistä laskuasi: katso [Verokoodit](/tax/tax-codes/). Tarkista ensin yläpalkin `Extensions` siltä varalta, että maallesi on olemassa valmis määritys. Jos palvelusi eivät ole verollisia, ohita tämä kohta, niin verokentät pysyvät poissa tieltäsi.

## 7. Laita laskut kuntoon

- Aseta automaattiset laskunumerot ja tavalliset maksuehtosi välilehden `Sales Invoices` toiminnolla `Form Defaults`.
- Laita pankkitietosi ja maksuohjeesi alatunnisteeseen: katso [Teemat ja alatunnisteet](/customize/themes-and-footers/).
- Määritä [sähköposti](/customize/email/), jotta voit lähettää laskuja Managerista.

## Arjessa

| Mitä tapahtuu | Mitä kirjaat |
|---|---|
| Asiakas kysyy hintaa | Tarjous. Kun asiakas hyväksyy sen, tee lasku toiminnolla `Copy to` |
| Teet työtä tuntihinnalla | Laskutettava työaika sitä mukaa kuin teet työtä. Laskuta se, kun laskutat asiakasta |
| Saat työn valmiiksi | Myyntilasku |
| Asiakas maksaa | Laskuun kohdistettu kuitti. Katso [Maksujen vastaanottaminen](/sales/getting-paid/) |
| Ostat jotakin yritykselle yrityksen tililtä | Maksu kulutilille |
| Ostat jotakin yritykselle omilla rahoillasi | Kululaskelma, jossa kentässä `Paid by` olet sinä itse |
| Ostat materiaaleja yhden asiakkaan työtä varten | Maksu tilille `Billable expenses`, asiakas valittuna |
| Nostat rahaa itsellesi | Maksu pääomatilillesi |

## Pidä se yksinkertaisena

- Jos jokainen asiakas maksaa heti eikä kukaan tarvitse laskua, voit jättää pois välilehdet `Customers` ja `Sales Invoices` ja kirjata jokaisen myynnin kuittina.
- Jos aloitat kesken vuoden tai siirryt toisesta ohjelmasta, syötä alkutilanteesi: katso [Ota Manager oikeaan käyttöön](/start/setup-checklist/).
- Etkö ole varma, miten jokin toimii? Kokeile sitä ensin [testiyrityksessä](/start/practice-business/).
