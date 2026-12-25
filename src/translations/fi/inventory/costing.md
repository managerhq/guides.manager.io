---
title: "Varaston kustannuslaskenta"
description: "Miten Manager laskee, mitä myymäsi tavarat ovat maksaneet sinulle. Keskihinta, yksikkökustannukset ja Varastokustannusten korjaus, joka sinun on ajettava."
sourceHash: "88594c6d35e8"
---
Kun myyt nimikkeen, Managerin täytyy tietää, mitä nimike on maksanut sinulle, jotta se voi näyttää katteen. Jos olet ostanut samaa nimikettä eri aikoina eri hinnoilla, mikä hinta pätee?

## Keskihinta

Manager käyttää **liukuvaa painotettua keskihintaa**. Nimikkeen kaikkia kappaleita käsitellään yhtenä kokonaisuutena. Jokainen osto lisää kokonaisuuteen määränsä ja kustannuksensa. Yhden kappaleen kustannus on kokonaisuuden kokonaiskustannus jaettuna sen määrällä. Jokainen myynti poistaa kappaleita tällä keskihinnalla.

::: example
Ostat 10 kappaletta hintaan 5.00 ja sitten 10 kappaletta hintaan 7.00. Sinulla on 20 kappaletta, jotka ovat maksaneet 120.00, joten keskihinta on 6.00. Myyt 8: niiden kustannus on 48.00. Sinulla on vielä 12 kappaletta hintaan 6.00, arvoltaan 72.00.
:::

Kokeile. Osta eri hinnoilla ja myy, ja seuraa keskihintaa.

<div data-widget="average-cost"></div>

Huomaa nämä asiat:

- Osto uudella hinnalla muuttaa kaiken varastossa olevan keskihintaa.
- Myynti ei muuta keskihintaa.
- Myyntihinnalla ei ole mitään tekemistä kustannuksen kanssa.

## Missä Manager säilyttää kustannuksen: yksikkökustannukset

Manager tallentaa kunkin nimikkeen kappalekohtaisen kustannuksen päivättynä luettelona kohtaan `Settings` → `Inventory Unit Costs`. Jokaisessa merkinnässä on `Date`, `Inventory Item` ja `Unit cost` perusvaluutassasi.

Kun myyt nimikkeen, kirjaat sen alas tai käytät sen tuotannossa, Manager hakee nimikkeen yksikkökustannuksen, joka on päivätty **tapahtumapäivälle tai sitä ennen**, ja käyttää niistä tuoreinta. Merkintä on voimassa, kunnes myöhemmin päivätty merkintä korvaa sen.

| Jos | Niin |
|---|---|
| Nimikkeellä on yksikkökustannus myyntipäivänä tai sitä ennen | Myynnin kustannus = määrä × tämä yksikkökustannus |
| Nimikkeellä ei ole lainkaan yksikkökustannusta | Myynnin kustannus = nolla. Määrät muuttuvat silti. Tuloksesi näkyy liian suurena, kunnes korjaat asian |

## Varastokustannusten korjaus

Yksikkökustannukset **eivät** päivity automaattisesti joka kerta, kun ostat. Päivität ne ajamalla toiminnon `Inventory Cost Correction`.

Se käy läpi kunkin nimikkeen jokaisen oston, myynnin, alaskirjauksen ja tuotantotilauksen päivämääräjärjestyksessä, laskee liukuvan keskihinnan kussakin kohdassa ja vertaa tulosta nykyisiin yksikkökustannuksiisi. Sitten se näyttää, mitä se ehdottaa muutettavaksi.

### Näin ajat sen

1. Siirry kohtaan `Settings` → `Inventory Unit Costs` ja napsauta `Inventory Cost Correction`. Tai napsauta `Inventory Items`-välilehdellä sarakkeen `Total cost` yläpuolella olevaa painiketta `Recalculate`.
2. Manager luettelee nimike kerrallaan yksikkökustannukset, jotka se loisi, päivittäisi tai poistaisi.
3. Jätä valituiksi ne, jotka hyväksyt, ja napsauta `Apply Changes`.

Raporttisi muuttuvat heti: myynnin kustannukset, tulos ja varaston arvo käyttävät kaikki uusia yksikkökustannuksia.

### Milloin se ajetaan

- Ennen kuin tarkastelet jakson tulosta: vähintään kuukausittain.
- Kun olet syöttänyt tai korjannut menneisyyteen päivättyjä ostoja.
- Kun olet syöttänyt tuotantotilauksia.
- Tilikauden lopussa ennen jakson lukitsemista.

### Miksi se ei ole automaattinen

Yhden oston muutos voi muuttaa kyseisen nimikkeen jokaisen myöhemmän myynnin kustannusta ja kaiken siitä valmistetun kustannusta. Jos tämä tehtäisiin huomaamatta aina, kun tallennat asiakirjan, aiemmat luvut muuttuisivat varoittamatta. Kun ajat korjauksen itse, päätät itse, milloin luvut muuttuvat.

Korjaus noudattaa [lukituspäivämäärää](/accountants/lock-date/): lukitun jakson yksikkökustannuksiin ei kosketa.

### Voit asettaa yksikkökustannukset myös käsin

`Settings` → `Inventory Unit Costs` → `New Inventory Unit Cost`. Tästä on hyötyä standardikustannuslaskennassa tai silloin, kun annat nimikkeelle sen ensimmäisen kustannuksen aloituspäivänäsi.

## Sama esimerkki päivämäärien kanssa

| Päivämäärä | Asiakirja | Määrä | Arvo | Omistettu määrä | Kokonaiskustannukset | Keskihinta |
|---|---|--:|--:|--:|--:|--:|
| 1. maalisk. | Ostolasku, 10 kpl hintaan 5.00 | +10 | +50.00 | 10 | 50.00 | 5.00 |
| 8. maalisk. | Ostolasku, 10 kpl hintaan 7.00 | +10 | +70.00 | 20 | 120.00 | 6.00 |
| 15. maalisk. | Myyntilasku, 8 kpl hintaan 12.00 | −8 | −48.00 | 12 | 72.00 | 6.00 |

`Inventory Cost Correction` luo nimikkeelle yhden yksikkökustannuksen: 15. maaliskuuta, 6.00. Maaliskuun 15. päivän myynti kirjautuu sen jälkeen näin:

| Tili | Debet | Kredit |
|---|--:|--:|
| Myyntisaamiset | 96.00 | |
| Varasto - myynti | | 96.00 |
| Varasto - kustannus | 48.00 | |
| Varastosaldo | | 48.00 |

Ennen kuin ajat korjauksen, nimikkeellä ei ole yksikkökustannusta ja kaksi viimeistä riviä ovat nollia.

## Mitä kustannukseen sisältyy

| Asiakirja | Vaikutus kustannukseen |
|---|---|
| Ostolasku, maksu tai kululaskelma, jossa nimike on | Lisää rivin summan tilille `Inventory on hand` muunnettuna perusvaluuttaan asiakirjan valuuttakurssilla |
| `Freight-in` ostolaskulla | Lisää rahdin, tullin ja vastaavat kulut laskun varastonimikkeille kunkin rivin arvon suhteessa |
| Ostorivi, jossa on nimike ja tyhjä `Qty` | Lisää summan nimikkeen arvoon muuttamatta määrää. Katso [Jonkun muun laskuttama rahti](#freight-billed-by-someone-else) |
| Veloitusilmoitus | Vähentää palautetun summan |
| Tuotantotilaus | Valmiin nimikkeen kustannus on käytetyt materiaalit sekä muut lisäämäsi kustannukset. Katso [Tuotepaketit ja tuotantotilaukset](/inventory/kits-and-production/) |
| Alkusaldo | Omistettu määrä × syöttämäsi keskihinta |

Vero, jonka voit vähentää, ei kuulu kustannukseen.

### Esimerkki sisäänkuljetuksesta

Ostolaskulla on kaksi riviä: nimike A hintaan 600 ja nimike B hintaan 400. Rahti on 100. Valitse `Freight-in` ja lisää 100:n rivi.

- Nimikkeen A kustannukseksi tulee 600 + 60 = 660.
- Nimikkeen B kustannukseksi tulee 400 + 40 = 440.

### Jonkun muun laskuttama rahti

`Freight-in` toimii vain, kun rahti on samalla ostolaskulla kuin tavarat. Usein näin ei ole: kuljetusliike, huolitsija tai tulli laskuttaa sinua erikseen, tai maksat heille heti.

Lisää nämä kulut nimikkeille itse. Tee rahdin ostolaskulla tai maksulla näin:

1. Lisää rivi ja valitse varastonimike, jolle kulu kuuluu.
2. Tyhjennä kenttä `Qty`, niin että se jää tyhjäksi.
3. Syötä kulu summaksi ja kerro kuvauksessa, mistä on kyse.

Summa lisätään nimikkeen arvoon tilillä `Inventory on hand`. Määrä ei muutu, joten nimikkeen keskihinta nousee. Lisää yksi rivi jokaiselle nimikkeelle, jolle kulua jaetaan.

::: example
Ostat toimittajalta 100 kappaletta hintaan 4.00. Kuriiri laskuttaa niiden toimituksesta 20.00. Lisää kuriirin laskulle rivi, jossa on nimike, ei määrää ja summana 20.00. Nimikkeellä on nyt 100 kappaletta, jotka ovat maksaneet 420.00: keskihinta on 4.20.
:::

Samanlaista riviä voi käyttää myös toimittajan omalla laskulla valinnan `Freight-in` sijasta, kun kulua ei pidä jakaa arvon suhteessa. Painavalle, halvalle nimikkeelle voi kuulua suurempi osa rahdista kuin kevyelle ja kalliille. Sinä päätät jaon.

Näillä kahdella asiakirjalla voi olla eri päivämäärät. Lisäkulu lasketaan mukaan rahtiasiakirjan päivämäärästä alkaen. Aja sen jälkeen `Inventory Cost Correction`.

## Milloin kustannus kirjataan

Myynnin kustannus kirjataan **laskun päivämäärälle** (tai käteismyynnissä kuitin päivämäärälle), ei toimituspäivälle. Tulo ja sen kustannus osuvat samalle jaksolle.

## Myös alkusaldo tarvitsee yksikkökustannuksen

Alkusaldo asettaa määrän ja arvon, joista lähdet liikkeelle. Se ei luo yksikkökustannusta. Kun olet syöttänyt alkusaldot, aja joko `Inventory Cost Correction`, kun sinulla on jo joitakin tapahtumia, tai lisää kullekin nimikkeelle aloituspäivällesi päivätty yksikkökustannus, joka on yhtä suuri kuin sen keskihinta aloitushetkellä.

## Arvostusmenetelmä-kenttä

Jokaisella nimikkeellä on `Valuation method`, jonka vaihtoehdot ovat `First in, first out`, `Weighted average cost` ja `Manual`. Se kertoo, mitä menetelmää käytät nimikkeelle, ja sen voi näyttää sarakkeena. `Inventory Cost Correction` laskee liukuvan painotetun keskihinnan.

Raportti `Inventory Costing Calculation Worksheet` voi arvostaa loppuvarastosi tietyn päivän tilanteessa joko FIFO-menetelmällä (ensimmäinen sisään, ensimmäinen ulos) tai painotetulla keskihinnalla. Se on laskennan apuväline eikä muuta kirjanpitoasi.

## Kirjanpitäjille

::: accountant
- Järjestelmä on jatkuva varastokirjanpito. Ostot aktivoidaan varaston kontrollitilille; myynnin kustannus kirjataan kuluksi myyntipäivänä päivätyllä yksikkökustannuksella.
- Yksikkökustannus on perustietojen aikasarja, ei tapahtumatason kerros. Yksikkökustannusmerkinnän muuttaminen tai poistaminen laskee uudelleen jokaisen sen voimassaoloaikaan osuvan varastosta oton kustannuksen.
- Korjaus käy jokaisen nimikkeen läpi aikajärjestyksessä, pitää yllä kertyvää määrää ja arvoa, asettaa yksikkökustannukseksi jokaisena päivänä, jona varastosta on ottoja, arvo ÷ määrä ja yhdistää peräkkäiset yhtä suuret kustannukset. Se iteroi, jotta tuotantotilausten ketjut suppenevat.
- Otot, jotka veisivät määrän alle nollan, saavat kustannuksensa, kun myöhemmät varastoon tulot palauttavat määrän ei-negatiiviseksi.
- Raportointihetkellä jokaisen sellaisen nimikkeen, jonka omistettu määrä on nolla tai negatiivinen ja jolla on jäännösarvo, arvo siirretään tilille `Negative inventory clearing`. Katso [Varasto-ongelmat](/inventory/troubleshooting/).
- Raportin `Inventory Value Summary` pitäisi täsmätä taseen varaston kontrollitileihin.
:::
