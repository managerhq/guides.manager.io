---
title: "Verokoodit"
description: "Määritä myyntivero, arvonlisävero tai GST. Verokannat, yhdistelmäverot, käännetty verovelvollisuus ja tili, jolle vero kertyy."
sourceHash: "c373a0837853"
---
Jos veloitat myyntiveroa, arvonlisäveroa tai GST:tä tai voit vähentää ostoihisi sisältyvän veron, kerrot sen Managerille verokoodeilla (Managerin näytöillä ”Alv -koodi”). Verokoodi on nimetty verokanta, jonka asetat tapahtuman riville. Manager laskee sen jälkeen veron ja pitää kirjaa siitä, paljonko olet velkaa verottajalle.

Jos et ole rekisteröitynyt minkään tällaisen veron suhteen, ohita tämä osio. Kun verokoodeja ei ole, verokentät eivät näy.

::: tip Tarkista ensin, onko valmista määritystä
Avaa yläpalkista `Extensions`. Monelle maalle on paketti, joka luo puolestasi oikeat verokoodit ja joskus myös veroilmoitusraportit. Katso [Laajennukset](/customize/extensions/).
:::

## Miten vero toimii kirjanpidossasi

Asiakkailta veloittamasi vero ei ole tuloasi. Keräät sen valtiolle. Toimittajille maksamasi vero ei ole kuluasi, jos voit vähentää sen. Molemmat menevät yhdelle taseen tilille, `Tax payable`:

- Myyntien vero kasvattaa velkaasi.
- Ostojen vero pienentää sitä.
- Saldo on summa, joka sinun on maksettava verottajalle tai joka verottajan on palautettava sinulle.

## Luo verokoodi

Siirry kohtaan `Settings` → `Tax Codes` ja napsauta `New Tax Code`.

| Kenttä | Mitä syötetään |
|---|---|
| `Name` | Nimi, jonka näet koodia valitessasi, esimerkiksi ”GST 10%” tai ”ALV 20% yleinen” |
| `Label` | Valinnainen. Teksti, joka tulostetaan asiakirjoihin nimen sijaan |
| Verokanta | `Zero (0%)`, `Pass-through (100%)` tai `Custom %` |
| `Rate` | Kun valittuna on `Custom %`: prosenttiluku |
| `Account` | Tili, jolle vero menee. Jätä arvoksi `Tax payable`, ellet tarvitse erillisiä tilejä |
| `Reverse charged` | Katso alla |
| `Custom sales invoice title`, `Custom credit note title` | Jos tätä koodia käyttävien laskujen otsikon on oltava esimerkiksi ”Verolasku” |
| `Inactive` | Piilottaa koodin, jota et enää käytä |

### Mitä koodeja tarvitsen?

Luo yksi koodi jokaista sellaista käsittelyä varten, joka veroilmoituksessasi on ilmoitettava erikseen. Tyypillinen sarja:

| Koodi | Verokanta | Mihin |
|---|---|---|
| Yleinen verokanta | Maasi verokanta | Useimmat myynnit ja ostot |
| Alennettu verokanta | Alempi verokanta | Tavarat ja palvelut, joita verotetaan alennetulla verokannalla |
| Nollaverokanta | `Zero (0%)` | Verollinen 0 %:n verokannalla, esimerkiksi vienti. Ilmoitetaan silti |
| Veroton | `Zero (0%)` | Verosta vapautetut myynnit, jos ilmoituksessasi kysytään niiden yhteismäärää |

Nollaverokannan koodi ei laske veroa, mutta tapahtuma näkyy veroraporteissa. Rivi, jolla ei ole lainkaan verokoodia, jää veroraporteista pois. Se on ero sen välillä, onko jokin ”verollista 0%:n verokannalla” vai ”kokonaan verotuksen ulkopuolella”.

## Useita verokantoja yhdessä koodissa

Joissakin paikoissa samasta myynnistä peritään kaksi veroa, esimerkiksi liittovaltion ja osavaltion vero. Valitse `Custom %`, sitten `Multiple rates`, ja lisää jokaiselle osalle rivi, jolla on sen `Name`, `Rate` ja `Account`. Verokannat lasketaan yhteen, ja raportit näyttävät jokaisen osan.

Jokainen osa lasketaan erikseen rivin summasta. Jos yksi vero peritään toisen veron päälle, syötä sille osalle efektiivinen verokanta.

Jos osat maksetaan eri viranomaisille tai eri päivinä, anna jokaiselle osalle oma velkatilinsä. `Summary` näyttää silloin, paljonko olet kullekin viranomaiselle velkaa, ja maksat kullekin maksulla, joka kohdistetaan sen omalle tilille.

::: example Osavaltion, piirikunnan ja joukkoliikennealueen vero
Myynnistä verottaa osavaltio 4 %, piirikunta 1.5 % ja joukkoliikennealue 0.75 %. Yhdessä koodissa, ”Myyntivero 6.25%”, on kolme osaa, jotka kirjautuvat tileille ”Osavaltion myyntiverovelka”, ”Piirikunnan myyntiverovelka” ja ”Joukkoliikenneverovelka”.

Piirikunnan ulkopuolelle toimitetuista myynneistä ei peritä piirikunnan veroa. Luo niitä varten toinen koodi, ”Myyntivero 4.75%”, jossa on vain osavaltion ja joukkoliikennealueen osat ja joka kirjautuu samoille kahdelle tilille.
:::

Luo yksi koodi jokaiselle osien yhdistelmälle, joka voi tulla kyseeseen. Kun yhden osan verokanta muuttuu, luo uudet koodit uudella verokannalla ja pidä tilit samoina.

## Läpivienti (100 %)

Valinnalla `Pass-through (100%)` rivin koko summa on veroa. Käytä sitä, kun maksat pelkkää veroa ilman nettosummaa, esimerkiksi tullille tai huolitsijalle maksettua maahantuonnin arvonlisäveroa.

## Käännetty verovelvollisuus

Käännetyssä verovelvollisuudessa ostat jotakin ilman, että sinulta veloitetaan veroa, ja sinun on itse tilitettävä vero, ikään kuin olisit sekä myyjä että ostaja. Se on tavallista ulkomailta ostetuissa palveluissa.

Valitse `Reverse charged` koodissa, jonka verokanta on `Custom %`. Manager laskee silloin veron ja kirjaa sen kahdesti, kerran maksettavana verona ja kerran vähennettävänä verona. Nämä kaksi kumoavat toisensa tilillä `Tax payable`, toimittajalle maksamasi summa ei muutu, ja molemmat luvut näkyvät veroraporteissasi.

::: example Ulkomailta 1,000:lla ostettu ohjelmisto, käännetty verovelvollisuus 5 %
| Tili | Debet | Kredit |
|---|--:|--:|
| Tietokonekulut | 1,000.00 | |
| Maksettava vero | 50.00 | |
| Maksettava vero | | 50.00 |
| Ostovelat | | 1,000.00 |

Maksat toimittajalle 1,000. Summa 50 ilmoitetaan tälle koodille sekä myyntien verona että ostojen verona.
:::

Nollaverokannan koodi jättäisi saman saldon, mutta veroilmoituksissa kysytään yleensä molempia lukuja. Sitä varten käännetyn verovelvollisuuden koodi on.

## Kiinteän verokannan järjestelmät

Kiinteän verokannan järjestelmässä veloitat asiakkailta yleisen verokannan mukaan mutta maksat verottajalle pienemmän prosenttiosuuden etkä vähennä ostojen veroa. Erotus jää sinulle tuloksi.

Määritä tämä koodina, jossa on valittuna `Multiple rates` ja kaksi osaa:

| Osa | `Name` | `Rate` | `Account` |
|---|---|--:|---|
| Vero, jonka asiakas näkee | Esimerkiksi ”GST” | 10 | Verotilisi |
| Osa, jonka pidät | Jätä tyhjäksi | -3 | Sama verotili |

Asiakkaalta veloitetaan 10 %. Verotilille jää vain 7 %. Loput 3 % lisätään rivin tulotilille.

::: example 100:n myynti tällä koodilla
| Tili | Debet | Kredit |
|---|--:|--:|
| Myyntisaamiset | 110.00 | |
| Myyntilaskut | | 103.00 |
| Maksettava vero | | 7.00 |
:::

Molemmat osat lasketaan verottomasta summasta. Jos järjestelmäsi ilmoittaa prosenttinsa osuutena verollisesta kokonaissummasta, muunna se ensin. Tällaisessa järjestelmässä älä käytä ostoissa verokoodia: kirjaa ne niin, että vero sisältyy hankintamenoon.

## Erilliset verotilit

Oletuksena jokainen koodi kirjautuu tilille `Tax payable`. Jos tarvitset erilliset saldot, esimerkiksi kahdelle eri verolle, jotka maksetaan kahdelle viranomaiselle, luo velkatilit [tilikarttaasi](/accountants/chart-of-accounts/) ja valitse ne verokoodin kentässä `Account`.

## Anna verokoodien täyttyä itsestään

Verokoodia haluaa harvoin valita käsin jokaiselle riville.

| Aseta oletus kohteelle | Missä | Vaikutus |
|---|---|---|
| Tili | `Settings` → `Chart of Accounts` → tili → `Autofill` → `Tax Code` | Tilin valitseminen riville täyttää koodin |
| Varastonimike tai ei-varastotuote | Nimike → `Autofill` → `Tax Code` | Nimikkeen valitseminen täyttää koodin |

## Verokannan muuttaminen

Kun valtio muuttaa verokantaa, **luo uusi verokoodi** uudelle verokannalle ja merkitse vanhaan `Inactive`. Älä muokkaa olemassa olevan koodin verokantaa: se laskisi veron uudelleen jokaisessa aiemmassa tapahtumassa, jossa koodia on käytetty.

Ei-aktiivista koodia ei enää tarjota, kun valitset riville verokoodia. Aiemmissa tapahtumissa se säilyy, ja voit poistaa valinnan `Inactive`, jos koodi otetaan uudelleen käyttöön. Käytettyä koodia ei voi poistaa. Vanhan koodin nimeäminen uudelleen, esimerkiksi muotoon ”GST 10% (vuoteen 2025)”, tekee vanhoista raporteista helpompia lukea.

## Seuraavaksi

- [Vero tapahtumissa](/tax/tax-on-transactions/): verolliset ja verottomat summat.
- [Veroraportit](/tax/tax-reports/): veroilmoituksen luvut ja veron maksaminen.
