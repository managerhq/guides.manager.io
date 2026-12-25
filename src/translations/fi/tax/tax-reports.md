---
title: "Veroraportit ja veron maksaminen"
description: "Hae veroilmoituksesi luvut, tarkista ne ja kirjaa maksu verottajalle."
navTitle: "Veroraportit"
sourceHash: "b35b156167b0"
---
Jokaisen verokauden lopussa tarvitset kaksi asiaa: luvut veroilmoitukseen ja kirjauksen maksusta tai palautuksesta.

## Raportit

Ne ovat välilehdellä `Reports` otsikon `Tax Codes` alla, kun sinulla on vähintään yksi verokoodi.

| Raportti | Näyttää | Mihin käytetään |
|---|---|---|
| `Tax Summary` | Kustakin verokoodista: myynneistä kerätty vero, ostoista maksettu vero ja nettosumma | Veroilmoituksen päälukuihin |
| `Tax Audit` | Kustakin verokoodista: nettomyynnit ja netto-ostot sekä vero, ja niistä voi porautua jokaiseen tapahtumaan | Lukujen tarkistamiseen ja niitä koskeviin kysymyksiin vastaamiseen |
| `Tax Totals` | Kustakin verokoodista ja sen osasta: veroton summa, vero, verollinen summa | Veroilmoituksiin, joissa kysytään verollista liikevaihtoa |
| `Tax Transactions` | Kauden jokainen verollinen rivi | Täydelliseen luetteloon tarkistusta tai vientiä varten |
| `Tax Reconciliation` | Verotilit: alkusaldo, verokoodeista syntynyt vero, maksut ja palautukset, loppusaldo | Sen osoittamiseen, että tase täsmää veroilmoitustesi kanssa |
| `Taxable Sales per Customer` | Verolliset myynnit asiakkaittain ryhmiteltyinä | Veroilmoituksiin, joissa luetellaan asiakkaat |
| `Taxable Purchases per Supplier` | Verolliset ostot toimittajittain ryhmiteltyinä | Veroilmoituksiin, joissa luetellaan toimittajat |

## Luo raportti

1. Napsauta raportin nimeä ja sitten `New Report`.
2. Syötä kausi kenttiin `From` ja `To`.
3. Valitse `Accounting method`:
   - `Accrual basis`: vero kohdistuu laskun päivämäärälle.
   - `Cash basis`: vero kohdistuu sille hetkelle, kun lasku maksetaan, suhteessa maksettuun määrään.
4. Napsauta `Create`.

Raportit tallennetaan. Avaa seuraavalla kaudella edellisen kauden raportti, napsauta `Clone` ja muuta päivämäärät.

## Tarkista ennen ilmoituksen antamista

1. **Tyhjennä tili `Suspense`** ja luokittele kaikki tuodut pankkitapahtumat. Luokittelemattomalla tapahtumalla ei ole verokoodia.
2. **Avaa `Tax Audit`** ja käy läpi kunkin koodin tapahtumat. Etsi ostoja, joilla on myynnin koodi, sekä suuria tai outoja summia.
3. **Etsi puuttuvia koodeja.** Napsauta tulotilin saldoa näkymässä `Summary` ja tarkista, että jokaisella rivillä, jolla veron pitää olla, se myös on.
4. **Täsmäytä.** Raportissa `Tax Reconciliation` tilin `Tax payable` loppusaldon pitäisi olla summa, jonka olet maksamassa, lisättynä aiemmilta kausilta maksamatta olevalla määrällä.

## Kirjaa maksu

Kun maksat verottajalle:

1. `Payments` → `New Payment`.
2. `Paid from`: pankkitilisi. `Payee`: `Other`, verottaja.
3. Rivi: `Account` `Tax payable`. Summa: maksamasi määrä. **Ei verokoodia.**

| Tili | Debet | Kredit |
|---|--:|--:|
| Maksettava vero | 1,850.00 | |
| Käteinen ja käteisen vastineet | | 1,850.00 |

Verottajalta saatu palautus on vastaavasti kuitti tilille `Tax payable`.

Maksun jälkeen tilillä `Tax payable` pitäisi näkyä vain vero, joka on syntynyt maksamasi kauden päättymisen jälkeen.

## Pyöristys ja oikaisut

Veroilmoitukset pyöristetään usein kokonaisiin yksiköihin. Jos maksat 1,850 ja kirjanpidon mukaan summa on 1,850.37, tilille `Tax payable` jää 0.37. Tyhjennä se pienellä kirjanpitoviennillä kulu- tai tulotilille.

Verottajan perimät seuraamusmaksut ja korot eivät ole veroa: kirjaa ne kulutilille, ei tilille `Tax payable`.

## Lukitse kausi

Kun olet antanut ilmoituksen, aseta [lukituspäivämääräksi](/accountants/lock-date/) kauden viimeinen päivä, jotta ilmoittamasi luvut eivät voi muuttua.

## Maakohtaiset veroilmoitukset

Joidenkin maiden veroilmoituksissa on kohtia, jotka eivät vastaa verokoodeja yksi yhteen. Katso yläpalkin kohdasta `Extensions`, mitä maallesi on tarjolla: useat laajennukset tarjoavat laskentalomakkeen tai veroilmoituksen virallisessa asettelussa. Katso [Laajennukset](/customize/extensions/).
