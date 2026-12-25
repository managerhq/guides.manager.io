---
title: "Kirjanpitoviennit"
description: "Milloin kirjanpitovientiä käytetään ja milloin ei, miten lomake täytetään, sekä yleisiä oikaisuja esimerkkeineen."
sourceHash: "f523927e0799"
---
Kirjanpitovienti on Managerin ainoa paikka, jossa kirjoitat debetit ja kreditit itse. Se on tarkoitettu oikaisuihin, joita mikään muu tosite ei kata.

## Milloin sitä käytetään ja milloin ei

Käytä tarkoitukseen tehtyä välilehteä aina, kun sellainen on. Saat siitä numeroinnin, tilat, tiliotteet ja raportit, joita kirjanpitovienti ei anna.

| Älä käytä kirjanpitovientiä näihin | Käytä sen sijaan |
|---|---|
| Saatu tai maksettu raha | `Receipts`, `Payments` |
| Rahan siirtäminen omien tiliesi välillä | `Inter Account Transfers` |
| Myynnit ja ostot laskulla | `Sales Invoices`, `Purchase Invoices` |
| Palkat | `Payslips` |
| Poistot | `Depreciation Entries` |
| Varastohävikki | `Inventory Write-offs` |
| Alkusaldot | `Settings` → `Starting Balances` |

Käytä kirjanpitovientiä näihin:

- Siirtovelat ja siirtosaamiset kauden lopussa
- Väärälle tilille kirjatun summan korjaaminen, kun et voi muokata alkuperäistä
- Voiton jakaminen yhtiömiesten pääomatileille
- Osingosta päättäminen
- Lainaan lisätyn koron kirjaaminen
- Luottotappion kirjaaminen
- Uudelleenluokittelu tasetilien välillä

## Täytä lomake

Avaa `Journal Entries` ja napsauta `New Journal Entry`.

| Kenttä | Mitä syötetään |
|---|---|
| `Date` | Päivä, jota oikaisu koskee |
| `Reference` | Numero. Rastita `Automatic reference`, niin Manager numeroi viennit puolestasi |
| `Narration` | Miksi vienti tehdään. Kirjoita se sille, joka lukee sen kahden vuoden kuluttua |
| `Currency` | Vain, jos vienti on ulkomaan valuutassa |

Jokaisella rivillä on:

| Sarake | Mitä syötetään |
|---|---|
| `Account` | Tili. Kontrollitilit kysyvät asiakasta, toimittajaa, työntekijää, omaisuuserää ja niin edelleen |
| `Description` | Valinnainen lisätieto rivistä |
| `Debit` tai `Credit` | Summa, vain toiselle puolelle |
| `Tax Code` | Vain, jos rivin pitää näkyä veroraporteissa. Katso [Rivit, joilla on verokoodi](#lines-with-a-tax-code) |
| `Project`, `Division` | Jos käytät niitä ja tili sallii ne |

Lisää rivejä napsauttamalla `Add line`. Viennissä on oltava vähintään kaksi riviä.

**Debetin ja kreditin on oltava yhtä suuret.** Manager näyttää erotuksen työskennellessäsi kohdassa `Out of balance`. Luettelossa sarake `Status` näyttää arvon `Balanced` tai `Unbalanced`. Epätasapainoisen viennin erotus kirjataan tilille `Suspense`, jotta kirjanpito kokonaisuutena pysyy tasapainossa.

Valinnat rivien alla:

- `Column` → `Item`, `Description`, `Qty`: lisäsarakkeita vienteihin, jotka liikuttavat varastonimikkeitä, kuten [löytyneen varaston kirjaamiseen](/inventory/locations-and-write-offs/#stock-you-find-writing-on).
- `For tax purposes, this is`: lasketaanko verokoodilliset rivit veroraporteissa myynneiksi vai ostoiksi.
- `Cash transaction for cash flow statement purposes`: rastita, jos vienti edustaa rahan liikettä.

### Rivit, joilla on verokoodi

Kirjanpitoviennissä summa, jolla on verokoodi, on aina summa veron **kanssa**. Manager jakaa sen: nettosumma menee rivin tilille ja veron osuus verotilille, samalle puolelle. Rivit, joilla ei ole verokoodia, kirjataan täysimääräisinä.

Kun jollakin rivillä on verokoodi, näkyviin tulee `For tax purposes, this is`. Valitse `sale or sale adjustment` tai `purchase or purchase adjustment`, jotta vero päätyy veroraporteissasi oikealle puolelle.

::: example Verollisen kulun siirtäminen käyttöomaisuuteen
Uuden kuorma-auton teline maksoi 100.00 sisältäen 10 % veroa, ja se kirjattiin ajoneuvokuluksi ja vero vähennettiin. Kirjanpitäjäsi päättää, että koko 100.00 veroineen kuuluu kuorma-auton hankintamenoon eikä veroa voi vähentää.

| Tili | Alv -koodi | Debet | Kredit |
|---|---|--:|--:|
| Pysyvät vastaavat, hankintahinnalla → kuorma-auto | | 100.00 | |
| Ajoneuvokulut | 10% | | 100.00 |

`For tax purposes, this is` → `purchase or purchase adjustment`. Kuorma-auton hankintameno kasvaa 100.00. Kulu pienenee 90.91, eli sen verran kuin sille alun perin kirjattiin, ja vähennetty vero 9.09 peruuntuu.
:::

## Esimerkkejä

Summat ovat esimerkkejä. Muut kuin Managerin valmiit tilinnimet ovat tilejä, jotka loisit itse.

### Jaksota kulu

Joulukuussa käytetty sähkö, 400, laskutetaan tammikuussa.

| Tili | Debet | Kredit |
|---|--:|--:|
| Sähkö | 400.00 | |
| Siirtovelat | | 400.00 |

Päivätty 31. joulukuuta. Kun lasku saapuu tammikuussa, kirjaa ostolasku tilille ”Siirtovelat” eikä tilille `Electricity`.

### Kirjaa ennakkomaksu

Maksoit 1. lokakuuta 1,200 vuoden vakuutuksesta ja kirjasit maksun tilille ”Ennakkoon maksetut kulut”. Joulukuun 31. päivänä kolme kuukautta on kulunut.

| Tili | Debet | Kredit |
|---|--:|--:|
| Vakuutukset | 300.00 | |
| Ennakkoon maksetut kulut | | 300.00 |

### Kirjaa luottotappio

Asiakas ei tule koskaan maksamaan laskua 1042, jonka summa on 950.

| Tili | Debet | Kredit |
|---|--:|--:|
| Luottotappiot | 950.00 | |
| Myyntisaamiset → asiakas → lasku 1042 | | 950.00 |

Lasku näkyy sen jälkeen maksettuna. Tulo pysyy siellä, minne se alun perin kirjattiin, joten myyntilukusi näyttävät yhä myynnin, ja tilin ”Luottotappiot” kulu kumoaa sen.

Luottotappio kirjataan rahasta, jota et saa perittyä. Tavaranpalautukset, hinnanalennukset ja takuuhyvitykset ovat [hyvityslaskuja](/sales/credit-notes/), eivät luottotappioita.

**Jos laskulla oli veroa**, vienti riippuu verosäännöistäsi. Kysy kirjanpitäjältäsi, kumpi tapa pätee. Otetaan esimerkiksi lasku, jonka summa on 350.00 ja 10 % vero, yhteensä 385.00.

*Vero on maksettava, vaikka et koskaan saanut maksua.* Kirjaa luottotappioksi koko 385.00 ilman verokoodia. Veron osuudesta 35.00 tulee osa tappiotasi.

| Tili | Debet | Kredit |
|---|--:|--:|
| Luottotappiot | 385.00 | |
| Myyntisaamiset → asiakas → lasku | | 385.00 |

*Veron voi hakea takaisin.* Syötä samat summat, lisää laskun verokoodi riville ”Luottotappiot” ja aseta kohtaan `For tax purposes, this is` arvo `sale or sale adjustment`. Manager kirjaa 350.00 tilille ”Luottotappiot” ja vähentää 35.00 tililtä `Tax payable`.

| Tili | Alv -koodi | Debet | Kredit |
|---|---|--:|--:|
| Luottotappiot | 10% | 385.00 | |
| Myyntisaamiset → asiakas → lasku | | | 385.00 |

**Jos asiakas sittenkin maksaa**, älä poista luottotappiokirjausta. Tee vastakkainen vienti sinä päivänä, jona saat asiasta tiedon: debet `Accounts receivable` asiakkaalle ja laskulle, kredit ”Luottotappiot”, samalla verokoodilla, jos käytit sellaista. Lasku on jälleen maksamatta, ja kirjaat kuitin sille tavalliseen tapaan.

### Kuittaa asiakkaan velka sinulle sitä vastaan, mitä itse olet hänelle velkaa

Sama yritys on sekä asiakkaasi että toimittajasi. Se on sinulle velkaa 1,000 myyntilaskusta, ja sinä olet sille velkaa 200 ostolaskusta. Sovitte, että erät kuitataan keskenään.

| Tili | Debet | Kredit |
|---|--:|--:|
| Ostovelat → toimittaja → ostolasku | 200.00 | |
| Myyntisaamiset → asiakas → myyntilasku | | 200.00 |

Summa on kahdesta saldosta pienempi. Ostolasku näkyy maksettuna, ja myyntilaskusta on perimättä 800.

Jos mukana on useita laskuja, jätä kentän `Invoice` arvoksi `Automatic` molemmilla riveillä. Manager kohdistaa summan ensin laskuihin, joiden eräpäivä on aikaisin.

Kirjanpitovienti on sisäinen kirjaus, josta ei lähetetä mitään toiselle osapuolelle, joten sovi kuittauksesta sen kanssa kirjallisesti. Jos haluat mieluummin vaihtaa tositteita, laadi yritykselle asiakkaana [hyvityslasku](/sales/credit-notes/) ja syötä sille toimittajana [veloitusilmoitus](/purchases/debit-notes/), kumpikin kuitattavan summan suuruisena.

### Lisää korko lainaan

Pankki lisäsi lainasi saldoon 85 korkoa.

| Tili | Debet | Kredit |
|---|--:|--:|
| Korkokulut | 85.00 | |
| Pankkilaina | | 85.00 |

### Jaa voitto yhtiömiesten kesken

Vuoden voitto 60,000 jaetaan tasan kahden yhtiömiehen kesken.

| Tili | Debet | Kredit |
|---|--:|--:|
| Kertyneet voittovarat | 60,000.00 | |
| Pääomatilit → Yhtiömies A → Voitonjako | | 30,000.00 |
| Pääomatilit → Yhtiömies B → Voitonjako | | 30,000.00 |

Katso [Pääomatilit](/assets/capital-accounts/).

### Päätä osingosta

| Tili | Debet | Kredit |
|---|--:|--:|
| Kertyneet voittovarat | 10,000.00 | |
| Osingonjakovelka | | 10,000.00 |

Kun osinko myöhemmin maksetaan, se on maksu tilille ”Osingonjakovelka”.

## Toistuvat kirjanpitoviennit

Jos teet saman viennin joka kuukausi, esimerkiksi ennakkomaksun purkamisen, määritä toistuva kirjanpitovienti kohdassa `Settings` → `Recurring Transactions`. Katso [Toistuvat tapahtumat](/customize/recurring-transactions/).

## Viennin peruuttaminen

Managerissa ei ole ”peruuta”-painiketta. Kun haluat purkaa jaksotuksen seuraavalla kaudella, avaa vienti painikkeella `View`, napsauta `Clone`, muuta päivämäärä ja vaihda debet- ja kreditsummat keskenään.
