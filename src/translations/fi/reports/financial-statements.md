---
title: "Tilinpäätöslaskelmat"
description: "Luo tuloslaskelma, tase, rahavirtalaskelma ja laskelma oman pääoman muutoksista vertailusarakkeineen."
sourceHash: "3a6493047119"
---
Tilinpäätöslaskelmat ovat raportteja, jotka annat omistajille, pankeille ja veroviranomaisille. Ne ovat `Reports`-välilehdellä otsikon `Financial Statements` alla.

## Miten raportit toimivat Managerissa

Raportit tallennetaan samaan tapaan kuin asiakirjat.

1. Napsauta raportin nimeä. Näet aiemmin luomasi samanlaiset raportit.
2. Napsauta `New Report`.
3. Täytä lomake ja napsauta `Create`.

Raportti lasketaan uudelleen joka kerta, kun avaat sen, joten se vastaa aina nykyisiä tietojasi. Kun haluat tehdä tämän vuoden version, avaa viime vuoden raportti, napsauta `Clone` ja muuta päivämäärät.

Manager tallentaa raportin määrityksen: sen päivämäärät, otsikon, sarakkeet ja valinnat. Lukuja se ei tallenna. Tästä seuraa kaksi asiaa:

- Tallennetun raportin poistaminen ei hävitä mitään. Voit luoda sen uudelleen ja saada samat luvut, koska tapahtumiin ei ole koskettu.
- Voit määrittää raportin koko vuodelle jo vuoden ensimmäisenä päivänä. Joka kerta, kun avaat sen, se näyttää vuoden siihen asti.

Raportin jokaista lukua voi napsauttaa, jolloin näet sen takana olevat tapahtumat. Raportissa voit valita `Print`, tehdä tiedoston painikkeella `PDF`, lähettää raportin painikkeella `Email` tai valita `Copy to clipboard` ja liittää sen taulukkolaskentaohjelmaan.

## Useimmille raporteille yhteiset valinnat

| Valinta | Mitä se tekee |
|---|---|
| `Title`, `Description` | Raportin otsikko |
| Sarakkeet | Yksi tai useampi jakso. Katso alla |
| `Accounting method` | `Accrual basis` tai `Cash basis`. Katso [Voitto ei ole rahaa](/concepts/profit-vs-cash/) |
| `Rounding` | Pyöristää luvut, esimerkiksi kokonaisiksi yksiköiksi tai tuhansiksi |
| `Groups to collapse` | Näyttää tiliryhmän yhtenä rivinä |
| `Show account codes` | Näyttää koodit tilien nimien vieressä |
| `Exclude zero balances` | Jättää tyhjät tilit pois |
| `Footer` | Teksti alareunassa |

## Vertailusarakkeet

Raportissa voi olla useita sarakkeita. Jokaisella sarakkeella on omat päivämääränsä ja joissakin raporteissa oma osastonsa.

Lisää sarake napsauttamalla `Add comparative column`. Käyttötapoja:

| Haluat | Sarakkeet |
|---|---|
| Tämän vuoden verrattuna viime vuoteen | Kaksi saraketta, kummassakin oman vuotensa päivämäärät |
| Kuukausi kuukaudelta | Kaksitoista saraketta, yksi kullekin kuukaudelle |
| Toimipiste toimipisteeltä | Yksi sarake kutakin [osastoa](/accountants/divisions-and-projects/) kohti, samat päivämäärät |
| Jakson luvut ja kertymä | Yksi sarake kuukaudelle, toinen vuoden alusta tähän päivään |

## Tuloslaskelma

Jakson tulot vähennettynä kuluilla. Jokaisella sarakkeella on päivämäärät `From` ja `To`, valinnainen nimi ja valinnainen osasto.

Sen asettelu, mukaan lukien välisummat kuten myyntikate, tulee [tilikarttasi](/accountants/chart-of-accounts/) tuloslaskelmapuolelta.

Näin luet sitä:

| Rivi | Kysymys, johon se vastaa |
|---|---|
| Myynti miinus myynnin hankintameno = myyntikate | Myytkö kalliimmalla kuin mitä tavarat sinulle maksavat? |
| Myyntikate miinus liiketoiminnan kulut | Riittääkö tämä kate kattamaan yrityksen pyörittämisen kustannukset? |
| `Net profit (loss)` | Mitä jää jäljelle |

`Profit and Loss Statement by Group` näyttää yhden ryhmän erittelyn. Siitä on hyötyä, kun kyseinen ryhmä on pääraportissa tiivistetty yhdeksi riviksi.

## Tase

Varat, velat ja oma pääoma tiettynä päivänä. Jokaisella sarakkeella on yksi `Date`.

`Layout` määrää järjestyksen:

- `Assets - Liabilities = Equity`
- `Assets = Liabilities + Equity`
- `Assets = Equity + Liabilities`

`Retained earnings` sisältää kaiken voiton raportin päivämäärään asti. Erillistä ”kuluvan vuoden tulos” -riviä ei ole: sen erittelyn saat raportista Oman pääoman muutokset.

`Balance Sheet by Group` näyttää yhden ryhmän erittelyn.

## Rahavirtalaskelma

Selittää, miksi pankkisaldo muuttui jakson aikana, kolmessa osassa:

| Osa | Tyypillinen sisältö |
|---|---|
| Toiminnalliset aktiviteetit | Asiakkailta saadut rahat, toimittajille ja henkilöstölle maksetut rahat, verot |
| Sijoitustoiminta | Laitteiden ja sijoitusten ostot ja myynnit |
| Rahoitustoiminta | Saadut ja takaisin maksetut lainat, omistajien sijoitukset ja yksityisotot |

Siitä on kaksi muotoa: `Direct method`, joka luettelee saadut ja maksetut rahat, ja `Indirect method`, joka lähtee voitosta ja oikaisee sitä erillä, jotka eivät ole rahaa.

Se, mihin osaan tilin muutokset kuuluvat, määritetään tilillä kentässä `Cash Flow Statement`. Laskelman ryhmät luodaan kohdassa `Settings` → `Cash Flow Statement Groups`.

## Oman pääoman muutokset

Kustakin oman pääoman tilistä jakson ajalta: alkusaldo, muutokset, loppusaldo. Tililtä `Retained earnings` se näyttää kauden voiton tai tappion omana rivinään. Täältä näet vuoden voiton erillään aiempien vuosien voitoista.

## Koetase ja pääkirja

Otsikon `General Ledger` alla:

| Raportti | Näyttää |
|---|---|
| `Trial Balance` | Jokaisen tilin debet- tai kredit-saldoineen. Debet-saldojen summa on yhtä suuri kuin kredit-saldojen summa |
| `General Ledger Summary` | Kustakin tilistä: alkusaldo, debet-kirjaukset, kredit-kirjaukset, loppusaldo |
| `General Ledger Transactions` | Jokaisen kirjauksen, kaikilta tileiltä tai yhdeltä |

Näitä kirjanpitäjä tai tilintarkastaja pyytää.

## Laskelmat luvuista, jotka sinulla jo on

Joskus tarvitset laskelman jaksolta, jota ei ole koskaan syötetty Manageriin: pankki pyytää viime vuoden tuloslaskelmaa, tai haluat aiemmat vuodet vertailusarakkeiksi. Jos tiedät yhteissummat esimerkiksi taulukkolaskentaohjelmasta, sinun ei tarvitse syöttää jokaista tapahtumaa.

1. Luo yksi kirjanpitovienti, jonka päivämäärä on jakson viimeinen päivä.
2. Kirjaa kunkin tulotilin kreditiin sen jakson yhteissumma ja kunkin kulutilin debetiin sen yhteissumma.
3. Tasaa vienti tiliä `Retained earnings` vastaan: debetiin, jos jakso oli voitollinen.
4. Luo `Profit and Loss Statement` tälle jaksolle. Toista sama kullekin aiemmalle jaksolle ja lisää ne vertailusarakkeiksi.

Taseeseen tämä ei vaikuta, koska voitto on joka tapauksessa osa tiliä `Retained earnings`. Katso [Kirjanpitoviennit](/accountants/journal-entries/).

## Budjetit ja ennusteet

`Reports`-välilehdellä otsikon `Forecasts` alla on kaksi raporttia. Ne toimivat eri tavoin.

### Budjetti

Budjetti on yhtä jaksoa koskeva suunnitelma, jota vertaat siihen, mitä todella tapahtui. Se kirjoitetaan suoraan raporttiin.

1. Napsauta `Profit and Loss Statement (Actual vs Budget)` ja sitten `New Report`.
2. Täytä `From` ja `To`, valitse `Accounting method` ja `Division`, jos budjetti koskee yhtä osastoa.
3. Lisää rivi jokaiselle tulo- ja kulutilille, jolle teet budjetin, ja anna kentässä `Amount` sen summa jaksolle. Syötä tulot positiivisina ja kulut negatiivisina lukuina.
4. Rastita halutessasi `Exclude zero balances` ja `Round decimals`. Napsauta `Create`.

Raportti näyttää kyseisen jakson toteutuneet ja budjetoidut luvut rinnakkain. Yhdessä raportissa on yksi budjetti. Jos haluat budjetin joka kuukaudelle, luo ensimmäinen, tee siitä painikkeella `Clone` kopio kullekin seuraavalle kuukaudelle ja muuta päivämäärät ja summat.

Rakenna ensin [tilikarttasi](/accountants/chart-of-accounts/): voit budjetoida vain tileille, jotka ovat olemassa.

### Ennuste

Ennuste laskee tulot ja kulut tulevaisuuteen alkusumman ja kasvuprosentin perusteella.

1. Siirry kohtaan `Settings` → `Forecasts` ja napsauta `New Forecast`.
2. Anna kenttään `Date` ensimmäisen ennustesumman päivämäärä ja valitse kohdassa `Repeat`, kuinka usein summa toistuu: vaihtoehdosta `Every day` vaihtoehtoon `Every year`, tai `Never`, jos summa on kertaluonteinen.
3. Jos summa toistuu, täytä `Growth`: prosenttimäärä, jonka verran kukin summa on edellistä suurempi. Käytä negatiivista lukua, jos summa pienenee.
4. Lisää rivi jokaiselle tilille ja anna kentässä `Amount` sen alkusumma. Tulot ovat positiivisia, kulut negatiivisia.
5. Siirry kohtaan `Reports` → `Forecast Profit & Loss Statement` → `New Report` ja lisää sarake jokaiselle jaksolle, jonka haluat nähdä. Tämä raportti tulee näkyviin, kun sinulla on ennuste.

::: example
Ennuste, jonka päivämäärä on 1. huhtikuuta, toistona `Every month`, kohdassa `Growth` 5 % ja myyntinä 10,000, antaa huhtikuulle 10,000, toukokuulle 10,500 ja kesäkuulle 11,025.
:::

Hyvä tietää:

- **Jokainen ennuste on mukana jokaisessa ennusteraportissa.** Et voi valita, mitä ennusteita raportti käyttää. Rastita ennusteella `Inactive`, jos haluat jättää sen pois.
- Voit käyttää tätä hyödyksesi. Tee yksi ennuste 5 %:n vauhtia kasvaville tuloille ja toinen 2 %:n vauhtia kasvaville kuluille, niin raportti yhdistää ne.
- Sovita `Repeat` sarakkeisiin, joista aiot raportoida. Kuukausisarakkeita varten syötä kuukausisummat, joiden toistona on `Every month`.

Kun olet tyytyväinen ennusteeseen, kirjoita sen luvut budjettiraporttiin, niin voit seurata toteutuneita tuloksia sitä vasten.

## Laskelmien jakaminen

Anna raporteille selkeät otsikot ja mainitse niissä jakso. Jos lähetät saman paketin joka kuukausi, pidä kustakin raporttilajista yksi tallennettu raportti ja kopioi se joka kuukausi.
