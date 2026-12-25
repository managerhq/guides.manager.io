---
title: "Tilikauden vaihde ja kertyneet voittovarat"
navTitle: "Tilikauden vaihde"
description: "Managerissa ei ole tilinpäätösvientiä. Miten kertyneet voittovarat toimivat, mitä tilikauden päättyessä tehdään, ja tarkistuslista."
sourceHash: "44fa56712d7b"
---
Monissa kirjanpitojärjestelmissä ”tilikausi päätetään”: ajo siirtää vuoden voiton kertyneisiin voittovaroihin ja nollaa tulo- ja kulutilit. Managerissa tällaista ajoa ei ole, koska sitä ei tarvita.

## Miten se toimii

Jokainen tulo- tai kulutilille kirjattu summa lasketaan samalla hetkellä mukaan myös taseen tiliin `Retained earnings`.

Siis:

- **Tase sisältää aina siihen mennessä kertyneen voiton.** Minä tahansa päivänä `Retained earnings` on kaikki kyseiseen päivään mennessä kirjattu voitto ja tappio sekä kaikki, mitä tilille `Retained earnings` on kirjattu suoraan.
- **Tuloslaskelma vain laskee yhteen päivämäärävälin.** Ajalta 1. tammikuuta – 31. joulukuuta se näyttää kyseisen vuoden. Uusi vuosi alkaa nollasta, koska pyydät eri päivämäärät.

::: owner
Ajattele autoa. Matkamittari näyttää kaikki koskaan ajetut kilometrit: se on kertyneet voittovarat. Osamatkamittari näyttää kilometrit siitä lähtien, kun viimeksi päätit aloittaa laskemisen: se on tuloslaskelma. Uuden vuoden aloittaminen on osamatkamittarin nollauspainikkeen painamista. Matkamittarille ei tapahdu mitään.
:::

`Summary`-välilehdellä oikealla oleva `Net profit (loss)` sisältyy jo vasemmalla olevaan riviin `Retained earnings`.

## Mitä ”vuoden vaihtaminen” Managerissa tarkoittaa

Yhtä asiaa: muuta päivämääriä, joita tarkastelet.

1. Napsauta `Summary`-välilehdellä `Edit`.
2. Rastita `Show balances for specified period`.
3. Aseta kenttään `From` uuden tilikauden ensimmäinen päivä.
4. Napsauta `Update`.

Raportteja varten luo uusi raportti tai kopioi viime vuoden raportti ja muuta sen päivämäärät.

## Vuoden voiton näkeminen erillään aiemmista vuosista

Tase näyttää yhden `Retained earnings` -luvun. Sen koostumuksen näet raportista `Reports` → `Statement of Changes in Equity`. Kertyneistä voittovaroista se näyttää saldon kauden alussa, kauden voiton tai tappion, muut muutokset ja saldon kauden lopussa.

## Voiton siirtäminen omistajille

Se, mitä voitolle tapahtuu, riippuu yritysmuodosta. Mikään tästä ei tapahdu automaattisesti.

| Yritys | Mitä yleensä tapahtuu | Miten |
|---|---|---|
| Yksityinen elinkeinonharjoittaja | Voitto kuuluu omistajalle. Moni jättää sen tilille `Retained earnings`; jotkut siirtävät sen omistajan pääomatilille | Kirjanpitovienti: debet `Retained earnings`, kredit `Capital Accounts` → omistaja |
| Henkilöyhtiö | Voitto jaetaan yhtiömiesten kesken sopimuksen mukaan | Kirjanpitovienti: debet `Retained earnings`, kredit kunkin yhtiömiehen pääomatili |
| Osakeyhtiö | Voitto pysyy tilillä `Retained earnings`, kunnes osingosta päätetään | Kirjanpitovienti: debet `Retained earnings`, kredit tili ”Osingonjakovelka” |

Esimerkit löytyvät sivulta [Kirjanpitoviennit](/accountants/journal-entries/).

## Yksinkertaisempi järjestely yksityiselle elinkeinonharjoittajalle

Jos olet ainoa omistaja, koko voitto on sinun, samoin kaikki, mitä tilillä `Retained earnings` on. Silloin pärjäät kokonaan ilman pääomatilejä ja tilikauden vaihteen siirtoja.

1. Siirry kohtaan `Settings` → `Chart of Accounts`, napsauta `Edit` tilin `Retained earnings` vieressä ja nimeä se uudelleen, esimerkiksi ”Omistajan pääoma”.
2. Kun sijoitat rahaa yritykseen, kirjaa kuitti tälle tilille. Kun nostat rahaa, kirjaa maksu sille.
3. Anna näille riveille yhdenmukainen kuvaus, kuten ”Yksityisotot” ja ”Yksityissijoitukset”.

Taseessa on silloin yksi ainoa oman pääoman rivi. Jos haluat nähdä, paljonko olet nostanut tänä vuonna, luo vuodelle `Statement of Changes in Equity`: tilin tapahtumat lasketaan yhteen kuvauksen mukaan, joten kaikki rivit, joiden kuvaus on ”Yksityisotot”, näkyvät yhtenä lukuna vuoden voiton vieressä.

Tämä sopii vain yritykselle, jolla on yksi omistaja. Kun on yhtiömiehiä tai osakkeenomistajia, sinun täytyy tietää kunkin osuus, ja sitä varten ovat [pääomatilit](/assets/capital-accounts/).

## Tilikauden vaihteen tarkistuslista

| Vaihe | Opas |
|---|---|
| Täsmäytä jokainen pankkitili tiliotteeseensa tilinpäätöspäivälle | [Pankkitilin täsmäytys](/banking/reconciliation/) |
| Tyhjennä `Suspense` ja luokittelemattomat pankkitapahtumat | [Aputili](/accountants/suspense/) |
| Käy läpi `Aged Receivables`. Kirjaa luottotappioksi saamiset, joita ei tulla maksamaan | [Asiakkaat](/sales/customers/) |
| Käy läpi `Aged Payables`. Tarkista, onko toimittajien laskuja vielä syöttämättä | [Toimittajat](/purchases/suppliers/) |
| Inventoi varasto. Kirjaa hävikki alas. Aja `Inventory Cost Correction` | [Varaston kustannuslaskenta](/inventory/costing/) |
| Syötä vuoden poistot | [Käyttöomaisuus ja poistot](/assets/fixed-assets/) |
| Syötä siirtovelat ja siirtosaamiset | [Kirjanpitoviennit](/accountants/journal-entries/) |
| Syötä tilinpäätöspäivän valuuttakurssit, jos sinulla on ulkomaan valuuttoja | [Valuuttojen määrittäminen](/currencies/setup/) |
| Tarkista `Tax payable` veroilmoituksiasi vasten | [Veroraportit](/tax/tax-reports/) |
| Laadi tuloslaskelma, tase ja koetase | [Tilinpäätöslaskelmat](/reports/financial-statements/) |
| Tee varmuuskopio ja säilytä se | [Varmuuskopiointi ja palautus](/admin/backup/) |
| Aseta lukituspäivämääräksi tilinpäätöspäivä | [Lukituspäivämäärä](/accountants/lock-date/) |
| Siirrä näkymän `Summary` jakso uudelle vuodelle | Yllä |
