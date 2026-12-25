---
title: "Luettelot ja massatyökalut"
description: "Valitse sarakkeet, aseta uusien tietueiden oletusarvot, vie tiedot laskentataulukkoon ja luo, muuta tai poista monta tietuetta kerralla."
sourceHash: "38eaa623057d"
---
Jokaisen luettelon oikeassa alakulmassa on neljä pientä painiketta, jotka tekevät paljon työtä: `Edit columns`, `Form Defaults`, `Batch Operations` ja `Copy to clipboard`.

## Muuta sarakkeita

Jokainen luettelo voi näyttää paljon enemmän sarakkeita kuin aluksi näkyy.

1. Napsauta `Edit columns`.
2. Valitse näytettävät sarakkeet. Muuta niiden järjestystä vetämällä.
3. Napsauta `Update`.

Mukautetut kentät ovat valittavissa sarakkeiksi. Samoin sarake `Timestamp`, joka näyttää, milloin kutakin tietuetta on viimeksi muutettu.

Valinta tallentuu kyseiselle välilehdelle.

## Haku

Hakukenttä `Search` piilottaa rivit, joissa ei ole kirjoittamaasi tekstiä. Se etsii jokaisen näkyvän sarakkeen tekstistä: nimistä, viitteistä, kuvauksista, summista. Luettelon alla oleva rivi kertoo, montako riviä on piilotettu, ja siinä on linkki haun tyhjentämiseen.

Näin haku toimii:

- Rajaa tulosta kirjoittamalla useita sanoja. Rivillä on oltava ne kaikki, missä tahansa järjestyksessä: sekä ”bob ware” että ”ware bob” löytävät rivin ”Bob's Hardware”.
- Myös sanan osat täsmäävät, eikä isoilla ja pienillä kirjaimilla ole eroa.
- Lukuja ja päivämääriä verrataan tekstinä. ”55” löytää laskun 55 ja myös saldon 1,550.00.
- Lainausmerkeillä ei ole erityismerkitystä. Jätä ne pois.
- Haku kattaa koko luettelon, ei vain sivua, jolla olet.
- Haku kattaa vain näkyvät sarakkeet. Jos haluat hakea jonkin muun perusteella, lisää sen sarake ensin painikkeella `Edit columns`.
- Alareunan sarakesummat muuttuvat löydettyjen rivien summiksi.

::: example
Asiakas kysyy jostakin, minkä hän osti alkuvuodesta 2015. Hae välilehdellä `Sales Invoices` yhtä aikaa hänen nimellään ja tekstillä ”2015”, niin näet vain ne laskut.
:::

## Lajittelu

Napsauta sarakeotsikkoa, niin luettelo lajitellaan sen sarakkeen mukaan. Napsauta uudelleen, niin järjestys kääntyy.

Lajittelu ja haku toimivat yhdessä: lajittele ensin ja hae sitten tai toisin päin, ja molemmat pysyvät voimassa. `Copy to clipboard` ja erätoiminnot käyttävät luetteloa sellaisena kuin olet sen rajannut.

## Selaa tietueita

Kun avaat tietueen luettelosta painikkeella `View`, näyttönäkymän oikeassa yläkulmassa olevat nuolet vievät luettelon ensimmäiseen, edelliseen, seuraavaan ja viimeiseen tietueeseen ilman, että palaat luetteloon. Nuolten välissä näet, missä kohdassa olet, esimerkiksi 5 / 51.

Nuolet noudattavat luetteloa sellaisena kuin se oli, kun lähdit siitä, hakusi ja lajittelujärjestyksesi mukaan lukien. Hae asiakasta välilehdellä `Sales Invoices`, avaa ensimmäinen lasku ja selaa vain sen asiakkaan laskuja.

Tarkempiin suodatuksiin käytä [edistynyttä kyselyä](/reports/custom-reports/).

## Lomakkeen oletusarvot

`Form Defaults` määrittää, millä arvoilla kyseisen välilehden uusi tietue alkaa. Napsauta sitä, täytä lomake sellaiseksi kuin uuden tietueen pitäisi olla ja napsauta `Update`. `Reset` tyhjentää oletusarvot.

Hyödyllisimmät oletusarvot:

| Välilehti | Oletusarvo |
|---|---|
| `Sales Invoices` | `Automatic reference` valittuna; tavallinen maksuehtosi kentässä `Due date`; alatunniste, jossa on maksutiedot; `Also acts as delivery note`, jos et käytä lähetysluetteloita |
| `Purchase Invoices` | `Also acts as goods receipt`, jos et käytä tavaroiden vastaanottoja |
| `Sales Quotes` | `Automatic reference`; päivien määrä kentässä `Valid for` |
| `Receipts`, `Payments` | Pääasiallinen pankkitilisi |
| Mikä tahansa asiakirja | `Custom theme`; mukautettujen kenttien arvot |

Oletusarvot vaikuttavat vain uusiin tietueisiin. Olemassa olevia muutetaan toiminnolla `Batch Update`.

Hyvä tietää:

- `Form Defaults` on asiakirjojen lisäksi myös tietueluetteloissa: `Customers`, `Suppliers`, `Inventory Items` ja niin edelleen.
- Päivämäärä ei voi olla oletusarvo. Uudet tietueet alkavat kuluvalla päivällä.
- `Clone` ja `Copy to` tuovat mukanaan alkuperäisen asiakirjan sisällön, joka tulee silloin oletusarvojen tilalle.

### Viitenumerot

Asiakirjan kenttään `Reference` voi kirjoittaa mitä tahansa tekstiä: oman numerosi, sekin numeron, toimittajan laskun numeron. Jos valitset sen sijaan `Automatic reference`, Manager täyttää numeron, kun napsautat `Create`.

Automaattinen numero on yhtä suurempi kuin suurin kyseisellä asiakirjalajilla jo käytetty numero. Suurimman löytääkseen Manager katsoo jokaisesta olemassa olevasta viitteestä vain numerot ja jättää kirjaimet ja välimerkit huomiotta.

::: warning Etuliitteet ja automaattiset numerot eivät sovi yhteen
Jos viimeisin laskusi kirjoitettiin muodossa ”INV2018-45”, Manager lukee sen lukuna 201845, ja seuraava automaattinen numero on 201846. Käytä pelkkiä numeroita kaikissa asiakirjalajeissa, jotka numeroit automaattisesti.
:::

Jokaisella asiakirjalajilla on oma numerosarjansa. Voit numeroida myyntilaskut automaattisesti ja kirjoittaa silti ostolaskuille toimittajien omat numerot.

Jos haluat aloittaa sarjan tietystä numerosta, kirjoita se numero ensimmäiseen asiakirjaan ja valitse `Automatic reference` toisesta asiakirjasta alkaen.

## Kopioi leikepöydälle

`Copy to clipboard` kopioi luettelon sellaisena kuin se näkyy, sarakkeinesi, hakuinesi ja lajitteluinesi, jotta voit liittää sen laskentataulukkoon. Näin Managerista viedään tietoja. Se toimii jokaisessa luettelossa ja jokaisessa raportissa.

## Erätoiminnot

Pudotusvalikossa `Batch Operations` on tarjolla:

| Toiminto | Mitä tekee |
|---|---|
| `Batch Create` | Luo monta tietuetta laskentataulukon riveistä |
| `Batch Update` | Muuttaa monta olemassa olevaa tietuetta laskentataulukon riveistä |
| `Batch Recode` | Vaihtaa yhteen kenttään saman arvon monessa tietueessa. Kuittien ja maksujen rivien siirtämisestä toiselle tilille katso `Find & recode` ohjeessa [Kuitit ja maksut](/banking/receipts-and-payments/) |
| `Batch Delete` | Poistaa valitsemasi tietueet |
| `Batch View` | Näyttää monta asiakirjaa yhdellä sivulla tulostusta varten |

::: warning Varmuuskopioi ensin
Erätoiminnot muuttavat paljon kerralla, eikä niitä voi kumota yhdellä toiminnolla. Tee [varmuuskopio](/admin/backup/) ennen suurta erää.
:::

### Erän luonti

Käytä sitä, kun tuot asiakkaita, toimittajia, varastonimikkeitä, avaavia laskuja tai mitä tahansa muuta, mikä sinulla on laskentataulukossa.

1. Valitse välilehdellä `Batch Operations` → `Batch Create`.
2. Napsauta `Copy to clipboard`. Tämä kopioi **sarakeotsikot**, joita Manager odottaa.
3. Liitä laskentataulukkoon. Saat yhden otsikon kutakin kenttää kohden.
4. Täytä yksi rivi kutakin tietuetta kohden. Jätä tarpeettomat sarakkeet tyhjiksi.
5. Valitse otsikot ja rivisi, kopioi ne ja liitä Managerin tekstiruutuun.
6. Napsauta `Next`. Manager näyttää, mitä se ymmärsi.
7. Tarkista tulos ja napsauta sitten `Batch Create`.

Vinkkejä:

- Kun sarake viittaa toiseen tietueeseen, esimerkiksi laskun asiakkaaseen, voit kirjoittaa tietueen **nimen tai koodin**.
- Etkö ole varma, mitä sarakkeeseen odotetaan? Luo käsin yksi tietue, jossa kaikki on täytetty, avaa sitten `Batch Update` ja kopioi se ulos. Se rivi on mallisi.
- Pidä otsikkorivi täsmälleen sellaisena kuin Manager sen antoi.
- Kokeile ensin kolmella rivillä.
- Päivämäärien ja lukujen on oltava siinä muodossa, joka on asetettu kohdassa `Settings` → `Date & Number Format`.

### Eräpäivitys

Sama kierros, mutta lähtökohtana ovat olemassa olevat tiedot.

1. Valitse `Batch Update`. Rajaa luetteloa ensin hakukentällä `Search` tai edistyneellä kyselyllä, jos haluat vain osan tietueista.
2. `Copy to clipboard` kopioi tietueet kaikkine kenttineen, mukaan lukien avainsarakkeen, joka yksilöi jokaisen tietueen.
3. Liitä laskentataulukkoon ja muuta tarvitsemasi. **Älä muuta tai poista avainsaraketta**, ja säilytä kaikki muutkin sarakkeet, myös ne, joita et muuta. Rivit, joita et halua muuttaa, voit poistaa.
4. Kopioi kaikki takaisin, `Next`, tarkista, `Batch Update`.

Tyypillisiä käyttökohteita: uudet myyntihinnat kaikille nimikkeille; kontrollitili monelle asiakkaalle; valinnan `Also acts as delivery note` merkitseminen jokaiseen aiempaan laskuun.

`Batch Update` ei voi lisätä tietueita, koska uudella rivillä ei ole avainta. Käytä niihin toimintoa `Batch Create`.

### Eräkoodaus

Asettaa yhteen kenttään yhden arvon jokaisessa valitsemassasi tietueessa. Tyypillinen käyttökohde: tapahtumien siirtäminen tililtä toiselle, kun yhdistät kaksi tiliä.

### Erän poistaminen

Valitse tietueet ja vahvista. [Lukituspäivämäärän](/accountants/lock-date/) suojaamia tietueita ja tietueita, joista muut tietueet riippuvat, ei voi poistaa.

Tyypillisiä käyttökohteita: kahteen kertaan tai väärälle tilille tuodun tiliotteen poistaminen ja esimerkkitietueiden siivoaminen. Käytä ensin hakukenttää `Search`, jotta luettelossa ovat vain ne rivit, jotka aiot poistaa.

### Eränäkymä

Näyttää valitut asiakirjat peräkkäin yhdellä sivulla. Tulosta sivu, niin tulostat ne kaikki: kuukauden laskut, palkka-ajon palkkalaskelmat, päivän lähetysluettelot. Jos haluat kaikista yhden PDF-tiedoston, tulosta ja valitse tietokoneesi tulostimeksi ”Tallenna PDF-muodossa”.

::: example
Asiakas on lakannut maksamasta. Hae välilehdellä `Sales Invoices` hänen nimellään, valitse `Batch View`, valitse erääntyneet laskut ja tulosta yksi sarja kopioita lähetettäväksi maksumuistutuksesi mukana.
:::

## Kopio ja Kopioi

Asiakirjan näyttönäkymässä:

- `Clone` aloittaa uuden samanlajisen asiakirjan samalla sisällöllä.
- `Copy to` aloittaa siitä toisenlajisen asiakirjan: tarjouksesta tilaus, tilauksesta lasku, laskusta hyvityslasku, laskusta kuitti, mistä tahansa asiakirjasta toistuva tapahtuma.

Kumpikaan ei tallenna mitään ennen kuin napsautat `Create`, joten voit muuttaa uutta asiakirjaa ensin.

Kopio sisältää kaiken paitsi viitteen. Viite on aluksi tyhjä, tai siinä on valittuna `Automatic reference`, jos se on lomakkeesi oletusarvo, joten kopio ei koskaan toista alkuperäisen numeroa. Tarkista päivämäärä ennen tallentamista.

`Copy to` näyttää vain ne asiakirjalajit, joiden välilehti on otettu käyttöön. Kun nimikkeitä kopioidaan myyntiasiakirjasta ostoasiakirjaan tai toisin päin, tarkista uuden asiakirjan hinnat ja tilit.

Myös raporteissa on `Clone`. Se kopioi raportin asetukset, ei sen lukuja: tee kopio edellisen kauden raportista ja muuta päivämäärät.

## Laskutoimitukset numerokentissä

Lomakkeiden numerokentät, kuten `Qty`, `Unit price` ja `Amount`, hyväksyvät luvun tilalle laskutoimituksen. Kirjoita `3*12.5`, `1200/12` tai `(40+25)*2`, niin Manager käyttää tulosta. Käytä merkkejä `+`, `-`, `*`, `/` ja sulkeita, mutta älä yhtäsuuruusmerkkiä.

Lomakkeen summat päivittyvät kirjoittaessasi. Jos laskutoimitus on keskeneräinen tai virheellinen, kenttä merkitään virheelliseksi, kunnes korjaat sen. Vain tulos tallennetaan: kun muokkaat tietuetta myöhemmin, näet luvun, et laskutoimitusta.

## Liitteet

Asiakirjan sekä esimerkiksi asiakkaan, toimittajan tai varastonimikkeen kaltaisen tietueen näyttönäkymässä voit liittää tiedostoja: skannatun ostolaskun, allekirjoitetun sopimuksen, valokuvan kuitista.

- Lisää liite napsauttamalla näyttönäkymän alaosassa `New Attachment` ja valitsemalla tiedosto, tai vedä tiedosto sille alueelle.
- Avaa liite napsauttamalla sen nimeä. Liitteen poistaminen tietueesta ei koske tietokoneellasi olevaan alkuperäiseen tiedostoon.
- Yrityksen oikeassa yläkulmassa oleva `Attachments` luettelee jokaisen liitetyn tiedoston ja tietueen, johon se kuuluu. Nimeä tiedosto uudelleen siellä painikkeella `Edit`.
- Kun lähetät asiakirjan [sähköpostilla](/customize/email/), voit lähettää sen liitteet mukana.

Liitetyt tiedostot tallennetaan erilleen yrityksesi muista tiedoista. Valitse `Attachments`, kun teet [varmuuskopion](/admin/backup/), tai ne jäävät pois.

## Kansiot

Jotkin tiedostot eivät kuulu mihinkään yksittäiseen tapahtumaan: vuoden veroilmoitus, vuokrasopimus, vakuutuskirja. Kansio on paikka, johon ne voi liittää.

Ota välilehti `Folders` käyttöön painikkeella `Customize`, napsauta `New Folder` ja kirjoita kenttään `Description` kuvaus, esimerkiksi ”Verotusasiakirjat 2025”. Avaa sitten kansio painikkeella `View` ja liitä tiedostoja kuten mihin tahansa muuhun tietueeseen.

Kansio ei vaikuta kirjanpitoosi. Jos haluat tallentaa kustakin kansiosta lisätietoja, lisää kansioille sijoitettu [mukautettu kenttä](/customize/custom-fields/) ja näytä se sarakkeena.
