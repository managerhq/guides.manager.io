---
title: "Käyttöomaisuus ja poistot"
description: "Kirjaa laitteet, ajoneuvot ja rakennukset, jaa niiden hankintameno käyttövuosille ja käsittele niiden myynti tai romutus."
sourceHash: "60f9b8881bfa"
---
Käyttöomaisuushyödyke on jotakin, minkä yritys ostaa käyttääkseen sitä useita vuosia: ajoneuvo, kone, tietokone, kalusteet, rakennus. Sen hankintameno ei ole ostovuoden kulua. Se jaetaan hyödykkeen taloudelliselle käyttöajalle. Kunakin vuonna kuluksi kirjattavaa osaa kutsutaan **poistoksi**.

::: owner
Ostat pakettiauton 20,000:lla ja arvioit käyttäväsi sitä viisi vuotta. Jos koko 20,000 rasittaisi tämän vuoden tulosta, tämä vuosi näyttäisi surkealta ja seuraavat neljä liian hyviltä, vaikka auto teki joka vuosi yhtä paljon töitä. Poistot kohdistavat jokaiselle vuodelle oman osuutensa.
:::

## Kolme tiliä

| Tili | Laji | Sisältää |
|---|---|---|
| `Fixed assets, at cost` | Varat | Sen, mitä maksoit hyödykkeistä |
| `Fixed assets, accumulated depreciation` | Varat (negatiivinen) | Kaikki tähän mennessä kirjatut poistot |
| `Fixed assets - depreciation` | Kulu | Kaudella kirjatut poistot |

**Kirjanpitoarvo** = hankintameno − poistokertymä. Se on arvo, jolla hyödyke esitetään taseessa.

## 1. Luo hyödyke

Ota `Fixed Assets` käyttöön kohdasta `Customize`. Napsauta `New Fixed Asset`.

| Kenttä | Mitä kirjoitetaan |
|---|---|
| `Item code` | Valinnainen: hyödykkeen numero |
| `Item name` | Esimerkiksi ”Pakettiauto, ABC-123” |
| `Description` | Valinnainen: sarjanumero, sijainti |
| `Depreciation rate` | Prosenttia vuodessa. Poistojen laskentataulukko käyttää tätä |
| `Division` | Jos käytät osastoja |
| Kontrollitilit | Jos olet luonut omia, hankintamenolle ja kertyneille poistoille |
| `Custom depreciation expense account` | Jos haluat kirjata tämän hyödykkeen poistot toiselle kulutilille |

Hankintamenolle ei ole kenttää. Hankintameno tulee tapahtumasta, jolla ostit hyödykkeen.

## 2. Kirjaa hankinta

Hyödykkeen maksulla tai ostolaskulla:

1. Valitse rivillä tili `Fixed assets, at cost`.
2. Valitse hyödyke näkyviin tulevaan kenttään `Fixed asset`.
3. Kirjoita summa.

| Tili | Debet | Kredit |
|---|--:|--:|
| Pysyvät vastaavat, hankintahinnalla (Pakettiauto) | 20,000.00 | |
| Käteinen ja käteisen vastineet | | 20,000.00 |

Hyödykkeen `Acquisition cost` näkyy nyt välilehdellä `Fixed Assets`.

Hyödykkeen luominen ei kirjaa tileillesi mitään. Kunnes kirjaat hankinnan, hyödyke on välilehdellä `Fixed Assets` ilman hankintamenoa. Käytettävä asiakirja riippuu siitä, miten maksoit:

| Miten ostit sen | Kirjaa |
|---|---|
| Maksoit heti pankki- tai käteistililtä | Maksu |
| Laskulla toimittajalta | [Ostolasku](/purchases/purchase-invoices/) |
| Joku maksoi omasta pussistaan | [Kululaskelma](/purchases/expense-claims/) |
| Lainalla, joka maksettiin suoraan myyjälle | [Kirjanpitovienti](/accountants/journal-entries/): debet `Fixed assets, at cost` → hyödyke, kredit lainatili |

::: note Lainan lyhennykset eivät kuulu hyödykkeeseen
Kun hyödyke maksetaan lainalla, luo ensin lainalle velkatili. Lyhennykset kirjataan tälle lainatilille ja korot kulutilille. Ne eivät muuta hyödykkeen hankintamenoa, poistoja tai kirjanpitoarvoa.
:::

Myöhemmät menot, jotka parantavat hyödykettä, kuten uusi moottori, lisätään samalla tavalla. Korjaukset ja huollot ovat tavallisia kuluja.

Jos omistit hyödykkeen jo ennen Managerin käyttöönottoa, kirjoita sen hankintameno ja siihen mennessä kertyneet poistot kohtaan `Settings` → `Starting Balances` → `Fixed Assets`.

## 3. Kirjaa poistot

Manager ei tee poistoja automaattisesti. Kirjaat poistot itse, tyypillisesti kerran vuodessa tai kerran kuukaudessa.

Ota `Depreciation Entries` käyttöön. Napsauta `New Depreciation Entry`.

| Kenttä | Mitä kirjoitetaan |
|---|---|
| `Date` | Kauden viimeinen päivä |
| `Reference`, `Description` | Valinnaiset |
| Rivit | `Fixed asset` ja `Amount` kullekin hyödykkeelle |

| Tili | Debet | Kredit |
|---|--:|--:|
| Pysyvät vastaavat - arvonalentuminen | 4,000.00 | |
| Käyttöomaisuus, poistokertymä (Pakettiauto) | | 4,000.00 |

Manager laskee kirjaamasi määrät yhteen. Napsauta välilehdellä `Fixed Assets` hyödykkeen sarakkeen `Depreciation` lukua, niin näet kaikki sille tehdyt kirjaukset.

::: example Tasapoisto kuukausittain
Pakkauskone maksaa 10,500, ja sen pitäisi kestää 10 vuotta eli 120 kuukautta. Kirjaat joka kuukausi 10,500 ÷ 120 = 87.50.
:::

### Anna Managerin laskea poistot

`Reports` → `Depreciation Calculation Worksheet` laskee määrät puolestasi.

1. Napsauta `New Report` ja kirjoita kausi.
2. Raportti näyttää kullekin hyödykkeelle laskemansa poiston, kaudelle jo kirjaamasi poiston ja niiden erotuksen.
3. Napsauta raportissa `New Depreciation Entry`. Manager täyttää poistokirjauksen erotuksilla ja päivää sen kauden viimeiselle päivälle. Tarkista luvut, muuta tarvittavat ja napsauta `Create`.

Laskentataulukko käyttää **menojäännöspoistoa**: se soveltaa kullakin kaudella hyödykkeen kentän `Depreciation rate` prosenttia kauden alun kirjanpitoarvoon päivien lukumäärän suhteessa. Kauden aikana ostetuista hyödykkeistä poistot lasketaan ostopäivästä alkaen.

Kaksi asiaa on hyvä tietää:

- **Etene päivämääräjärjestyksessä.** Laskentataulukko lähtee kunkin hyödykkeen kirjanpitoarvosta kauden ensimmäisenä päivänä. Jos aiemman kauden poistoja ei ole vielä kirjattu, tämä kirjanpitoarvo on liian suuri ja niin on tuloskin. Kirjaa aiemmat kaudet ensin.
- **Prosentti on 365 päivää kohti.** Yhden päivän poisto on vuosiprosentti ÷ 365, joten karkausvuoden poisto on hieman suurempi kuin tavallisen vuoden.

### Kahden menetelmän vertailu

| Menetelmä | Kunkin vuoden poisto | Kuvio |
|---|---|---|
| Tasapoisto | Hankintameno × prosentti | Sama joka vuosi, nollaan asti |
| Menojäännöspoisto | Kirjanpitoarvo × prosentti | Aluksi suurempi, myöhemmin pienempi, ei koskaan aivan nolla |

<div data-widget="depreciation"></div>

Jos käytät tasapoistoa tai muuta verosäännöstesi määräämää menetelmää, laske määrät itse ja kirjoita ne poistokirjaukseen. Laskentataulukko on apuväline, ei vaatimus.

## Välilehden Käyttöomaisuus lukeminen

| Sarake | Merkitys |
|---|---|
| `Acquisition cost` | Maksamasi summa yhteensä |
| `Depreciation` | Poistokertymä |
| `Book value` | Hankintameno vähennettynä poistoilla |
| `Status` | `Active` tai `Disposed` |

`Reports` → `Fixed Asset Summary` näyttää hankintamenon, poistot ja kirjanpitoarvon kaudelta: se on käyttöomaisuusluettelo.

## 4. Myy tai romuta hyödyke

Kun hyödyke myydään, romutetaan, katoaa tai lahjoitetaan, poista se taseesta. Muuten hankintameno ja poistokertymä kasvavat jatkuvasti hyödykkeillä, joita sinulla ei enää ole.

Tee se tässä järjestyksessä:

1. **Kirjaa poistot** luopumispäivään asti, jos se on käytäntösi.
2. **Jos myit hyödykkeen, kirjaa myynti ensin.** Kirjaa kuitti (tai myyntilasku, jos ostaja maksaa myöhemmin), jonka päivämäärä on luopumispäivä tai sitä aiempi. Valitse rivillä tili `Fixed assets, at cost` ja sitten hyödyke, ja kirjoita myyntihinta. Tämä pienentää arvoa, jolla hyödyke on kirjanpidossasi.
3. **Merkitse hyödyke hävitetyksi.** Muokkaa hyödykettä, valitse `Disposed fixed asset`, kirjoita `Date of disposal` ja napsauta `Update`.

Luopumispäivänä Manager poistaa kaiken, mitä hyödykkeestä on jäljellä tileillä `Fixed assets, at cost` ja `Fixed assets, accumulated depreciation`, ja kirjaa erotuksen kulutilille `Fixed assets - loss on disposal`. Jos haluat käyttää toista tiliä, valitse se päivämäärän viereen ilmestyvään kenttään `Account`.

Koska myyntihinta on jo vähennetty hyödykkeestä, tilille `Fixed assets - loss on disposal` päätyvä summa on kirjanpitoarvo vähennettynä myyntihinnalla: myyntitappiosi. Jos myit hyödykkeen kirjanpitoarvoa kalliimmalla, se on negatiivinen kulu eli voitto. Jos romutit hyödykkeen etkä saanut siitä mitään, se on koko kirjanpitoarvo.

::: example
Pakettiauto maksoi 20,000, ja sille on kertynyt poistoja 12,000, joten sen kirjanpitoarvo on 8,000. Myyt sen 9,500:lla.

Kuitti:

| Tili | Debet | Kredit |
|---|--:|--:|
| Käteinen ja käteisen vastineet | 9,500.00 | |
| Pysyvät vastaavat, hankintahinnalla (Pakettiauto) | | 9,500.00 |

Managerin tekemä luopumiskirjaus:

| Tili | Debet | Kredit |
|---|--:|--:|
| Käyttöomaisuus, poistokertymä (Pakettiauto) | 12,000.00 | |
| Pysyvät vastaavat, hankintahinnalla (Pakettiauto) | | 10,500.00 |
| Pysyvät vastaavat - hävittämisen tappio | | 1,500.00 |

Kulutilillä on 1,500:n kredit: myyntivoittoa on 1,500.
:::

::: warning Kirjaa myynti ennen kuin valitset ruudun
Hävitetyksi merkittyä hyödykettä ei voi enää valita uusille tapahtumille, ja luopumiskirjaukseen tulevat mukaan vain summat, joiden päivämäärä on luopumispäivä tai sitä aiempi. Jos olet jo merkinnyt hyödykkeen hävitetyksi, voit joko poistaa valinnan, kirjata myynnin ja valita ruudun uudelleen tai kirjata kuitin suoraan tilille `Fixed assets - loss on disposal`. Tulos on kummallakin tavalla sama.
:::

`Reports` → `Fixed Asset Summary` näyttää koko tarinan kaudelta. Kunkin hyödykkeen hankinnat näkyvät sarakkeessa `Acquisition cost`, yllä kuvatulla tavalla kirjattu myynti sarakkeessa `Consideration received` ja luopumisen yhteydessä poistetut summat sarakkeessa `Profit (loss)`. Suoraan tilille `Fixed assets - loss on disposal` kirjattu myynti ei näy tässä raportissa, koska sitä ei kirjattu hyödykkeelle.

Hävitetyksi merkitty hyödyke pysyy välilehdellä `Fixed Assets` tilassa `Disposed`, ja sen historia säilyy.

## Koko hankintamenon poistaminen ensimmäisenä vuonna

Joidenkin verosääntöjen mukaan hyödykkeen koko hankintamenon saa vähentää ostovuonna. Luo hyödyke silti ja kirjaa hankinta kuten yllä. Tee sitten poistokirjaus koko hankintamenosta. Hyödyke pysyy luettelossasi kirjanpitoarvolla nolla, ja juuri niin kuuluukin: omistat sen edelleen, ja jos myyt sen myöhemmin, myyntihinta on voittoa.

Jos tällaiset säännöt edellyttävät, että hyödyke pysyy käytössä tietyn määrän vuosia, seuraa sitä käyttöomaisuuden [mukautetuilla kentillä](/customize/custom-fields/), esimerkiksi käyttöönottopäivällä, käytetyllä menetelmällä ja jakson päättymispäivällä. Sarakkeina näytettyinä ne tekevät välilehdestä `Fixed Assets` luettelon, jonka voit tarkistaa ennen kuin luovut mistään.

## Vähäarvoiset hankinnat

Useimmat yritykset asettavat rajan, jonka alittava hankinta on yksinkertaisesti kulu, vaikka se kestäisi vuosia: nitoja, tuoli. Verosääntösi saattavat asettaa tämän rajan puolestasi.
