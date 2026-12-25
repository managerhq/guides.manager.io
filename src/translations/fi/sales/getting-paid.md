---
title: "Maksujen vastaanottaminen"
description: "Kirjaa asiakkaan maksu laskulle. Osasuoritukset, yksi maksu usealle laskulle, ennakkomaksut ja se, miten Manager kohdistaa maksut itse."
sourceHash: "1d26f8855b38"
---
Kun asiakas maksaa laskun, kirjaat kuitin. Kuitti kirjataan tilille `Accounts receivable`, ei myyntitilille: myynti kirjattiin jo, kun teit laskun. Jos kirjaisit sen uudelleen myynniksi, se laskettaisiin kahteen kertaan.

## Nopea tapa

1. Avaa lasku valitsemalla `View`.
2. Napsauta `Copy to` → `New Receipt`.
3. Manager täyttää asiakkaan, tilin, laskun ja avoimen saldon. Aseta `Date`, valitse tili kenttään `Received in` ja muuta summaa, jos kyseessä on osasuoritus.
4. Napsauta `Create`.

## Pitkä tapa

Uudella kuitilla:

1. `Paid by`: `Customer`, ja valitse asiakas.
2. Rivillä `Account`: `Accounts receivable`.
3. Näkyviin tulee kaksi kenttää lisää. `Customer`: valitse asiakas. `Invoice`: valitse lasku tai jätä kenttään `Automatic`.
4. Syötä summa.

## Vaikutus kirjanpitoosi

| Tili | Debet | Kredit |
|---|--:|--:|
| Käteinen ja käteisen vastineet (pankkitili) | 1,100.00 | |
| Myyntisaamiset (asiakas) | | 1,100.00 |

Tulokseen tämä ei vaikuta.

## Osasuoritukset

Syötä todella saatu summa. Laskun tilana pysyy `Coming due` tai `Overdue`, ja `Balance due` pienenee. Kirjaa seuraava maksu samalla tavalla.

## Yksi maksu usealle laskulle

Joko

- lisää rivi jokaiselle laskulle ja valitse kullekin `Accounts receivable`, asiakas, lasku ja kyseisen laskun summa, tai
- käytä yhtä riviä, jätä kenttään `Invoice` arvo `Automatic` ja anna Managerin jakaa rahat.

Raportissa `Customer Statements (Unpaid Invoices)` toiminto `Copy to` → `New Receipt` luo kuitin, jossa on rivi jokaista maksamatonta laskua kohti.

## Automaattinen kohdistus

Kun asiakkaalle hyvitetään rahaa nimeämättä laskua, Manager kohdistaa sen puolestasi:

1. Se käy asiakkaan maksamattomat laskut läpi **eräpäivän** mukaisessa järjestyksessä, aikaisin ensin. Samana päivänä erääntyvät laskut käsitellään viitteen mukaisessa järjestyksessä.
2. Se maksaa ensimmäisen kokonaan ja siirtää loput seuraavalle.
3. Jos jotain jää yli, kun kaikki laskut on maksettu, se jää asiakkaan tilille hyvitykseksi ja käytetään asiakkaan seuraavaan laskuun.

Laskun nimeäminen rivillä ohittaa tämän kyseisen summan osalta.

Kokeile. Alla olevalla asiakkaalla on kolme maksamatonta laskua. Syötä saatu summa ja katso, minne se menee. Nimeä sitten lasku kuittirivillä yläreunan ”+ Lisää”-painikkeella.

<div data-widget="allocation"></div>

Sama kohdistus koskee hyvityslaskuja, joille ei ole valittu laskua, ja ostopuolella toimittajille tekemiäsi maksuja.

::: tip Milloin lasku kannattaa nimetä
Jätä kohdistus automaattiseksi, kun asiakas yksinkertaisesti maksaa velkansa vanhimmasta alkaen. Nimeä lasku, kun asiakas kertoo, minkä laskun hän maksaa, varsinkin jos hän riitauttaa jonkin vanhemman laskun.
:::

## Käsirahat ja ennakkomaksut

Asiakas maksaa ennen kuin olet laskuttanut.

1. Kirjaa kuitti kohtaan `Accounts receivable` → asiakas. Valittavaa laskua ei ole.
2. Asiakkaan `Status` on nyt `Overpaid` ja saldo negatiivinen: olet asiakkaalle velkaa tavarat tai rahat takaisin.
3. Kun teet laskun, ennakkomaksu kohdistetaan siihen automaattisesti.

Siihen asti raha ei ole tuloa. Se on pankkitililläsi, mutta olet sen asiakkaalle velkaa.

Huomioitavaa:

- **Älä valitse ennakkomaksun riville kenttään `Item` mitään**, vaikka ennakkomaksu koskisi tavaroita. Nimike kirjaisi myynnin. Myynti kirjataan myöhemmin laskulla.
- **Vero.** Ennakkomaksulle ei yleensä valita kenttään `Tax Code` mitään, koska mitään ei ole vielä toimitettu. Jotkin veroviranomaiset kuitenkin verottavat ennakkomaksuja jo maksuhetkellä. Tarkista oman maasi sääntö.
- **Joku muu maksaa ennakkomaksun.** Valitse kenttään `Paid by` arvo `Other` ja kirjoita maksajan nimi. Rivillä `Accounts receivable` voit silloin valita minkä tahansa asiakkaan.
- **Ennakkomaksun käyttää vain lasku.** Jos kirjaat myynnin myöhemmin pelkkänä kuittina tulotilille, ennakkomaksu jää koskemattomana asiakkaan tilille. Tee myynnistä lasku ja kirjaa sille kuitti siltä osin, jota ennakkomaksu ei kattanut.
- **Asiakkaalla on vanhempia maksamattomia laskuja.** Näin kirjattu ennakkomaksu kohdistetaan ensin niihin, vanhin eräpäivä ensin, mikä ei välttämättä vastaa sitä, mitä sovitte. Estääksesi sen pidä ennakkomaksu poissa tililtä `Accounts receivable` seuraavassa kuvatulla tavalla.

### Ennakkomaksun pitäminen erillään

Jos ennakkomaksu ei saa huveta muihin laskuihin tai haluat ennakkomaksujen näkyvän taseessa omana lukunaan, pidä sitä [erityistilillä](/assets/special-accounts/).

1. Luo asiakkaan ennakkomaksulle erityistili velkoihin kuuluvaan kontrollitiliin, esimerkiksi ”Saadut asiakasennakot”.
2. Kirjaa kuitti tälle erityistilille eikä tilille `Accounts receivable`. Asiakkaan laskut pysyvät maksamattomina, ja erityistili näyttää, paljonko sinulla on hallussasi.
3. Kun laskutat työn, lisää laskulle rivi samalle erityistilille ja syötä ennakkomaksu negatiivisena summana. Laskun loppusumma on se, mitä asiakkaan on vielä maksettava, ja erityistili palaa nollaan.

::: example
Asiakas, jolla on kaksi maksamatonta laskua, maksaa 5,000 ennakkomaksuna uudesta tilauksesta. Tilille `Accounts receivable` kirjattuna 5,000 maksaisi kaksi vanhaa laskua. Erityistilille kirjattuna vanhat laskut pysyvät avoimina. Tilaus laskutetaan myöhemmin 12,000:lla, ja toisella rivillä on −5,000 erityistilille, joten laskulla pyydetään 7,000.
:::

Tämä on valinnaista. Useimmille yrityksille yllä kuvattu yksinkertainen tapa riittää.

## Ylisuoritukset

Jos asiakas maksaa enemmän kuin on velkaa, kirjaa se, mitä sait. Ylimenevä osa jää hyvitykseksi asiakkaan tilille. Jätä se seuraavaa laskua varten tai [palauta se](/sales/credit-notes/).

## Kun kohdistus yllättää

### Uusi lasku on jo osittain maksettu

Luot laskun, ja sen `Balance due` on heti pienempi kuin loppusumma. Asiakkaalla oli tilillään hyvitystä, ja Manager käytti sen. Yleensä se on oikein: asiakkaalta ei pidä pyytää rahaa, joka sinulla jo on.

Jos et odottanut hyvitystä, selvitä, mistä se tuli:

1. Napsauta laskun kohtaa `Balance due`. Luettelo näyttää, mikä kuitti tai hyvityslasku laskulle kohdistettiin.
2. Kokonaiskuvan saat napsauttamalla `Customers`-välilehdellä asiakkaan `Accounts receivable`-lukua tai luomalla asiakkaasta raportin `Customer Statements (Transactions)`.

Tavallisimmat syyt:

| Syy | Korjaus |
|---|---|
| Asiakas todella maksoi liikaa tai etukäteen | Ei mitään. Tämä on oikein |
| Kuitti kirjattiin väärälle asiakkaalle | Muokkaa kuittia ja valitse oikea asiakas |
| Yhdelle laskulle tarkoitettu kuitti tai hyvityslasku jätettiin arvoon `Automatic`, eikä kyseinen lasku ollut vanhin | Muokkaa sitä ja valitse lasku |

### Laskun tilana on `Overpaid`

Laskulle on kohdistettu enemmän kuin sen loppusumma, joten sen `Balance due` on negatiivinen. Napsauta kohtaa `Balance due` nähdäksesi kaiken, mitä laskulle on kohdistettu, ja muokkaa sitten virheellistä tapahtumaa.

| Syy | Korjaus |
|---|---|
| Asiakas maksoi enemmän kuin laskun summan | Muokkaa kuittia ja jaa se kahdeksi riviksi: laskun summa niin, että lasku on valittu, ja loput niin, että kentässä `Invoice` on `Automatic`. Loput menevät asiakkaan muihin maksamattomiin laskuihin tai jäävät hyvitykseksi |
| Kuitissa on nimetty väärä lasku | Muokkaa kuittia ja valitse oikea |
| Hyvityslaskussa on nimetty lasku, joka oli jo maksettu | Asiakkaan saldossa ei ole mitään vikaa. Jos haluat hyvityksen siirtyvän muille laskuille, muokkaa hyvityslaskua ja tyhjennä `Sales Invoice` |
| Nimesit yhdessä kuitissa laskun, ja asiakas tarkoitti toista | Katso esimerkki |

::: example Väärän laskun nimeäminen
Asiakkaalla on kaksi maksamatonta laskua: vanhempi, jonka summa on 5,000, ja uudempi, jonka summa on 150.

1. Asiakas maksaa 150 kertomatta, mitä maksu koskee. Kirjaat sen vanhemmalle laskulle, jolla näkyy nyt 4,850 maksettavaa.
2. Asiakas maksaa 5,000 ja sanoo sen koskevan vanhempaa laskua. Kirjaat sen niin.

Vanhemman laskun tila on nyt `Overpaid` 150:n verran, ja uudemmalla näkyy yhä 150 maksettavaa, vaikka asiakas ei ole velkaa mitään. Virhe oli ensimmäinen kuitti. Muokkaa sitä ja tyhjennä kenttä `Invoice`. Manager siirtää 150 laskulle, joka sitä yhä tarvitsee, ja kummankin tilaksi tulee `Paid in full`.
:::

Lasku, jonka tila on `Overpaid`, ei tarkoita, että asiakkaan kokonaissaldo olisi väärin. Asiakkaan `Accounts receivable` on sama kummassakin tapauksessa. Se tarkoittaa, että raha on kohdistettu väärälle asiakirjalle. Selvitä nämä ennen kuin lähetät tiliotteita.

## Maksu muulla kuin rahalla

| Tilanne | Miten kirjataan |
|---|---|
| Asiakas palautti tavaroita tai sovitte alennuksesta | [Hyvityslasku](/sales/credit-notes/) |
| Asiakas pidätti maksusta veroa | [Ennakonpidätys](/tax/withholding-tax/) |
| Olet samalle taholle velkaa toimittajana ja sovitte kuittauksesta | Kirjanpitovienti: debet `Accounts payable` → toimittaja, kredit `Accounts receivable` → asiakas |
| Velkaa ei koskaan makseta | Kirjaa se luottotappioksi: katso [Kirjanpitoviennit](/accountants/journal-entries/) |
| Pankki otti maksusta palkkion | Kaksi riviä kuitille: `Accounts receivable` laskun koko summalle ja negatiivinen rivi pankkikulujen kulutilille palkkion verran |

## Pankkituonnissa saapuvat maksut

Kun tuot pankin tiliotteen, asiakkaan maksu saapuu luokittelemattomana kuittina. Luokittele se kohtaan `Accounts receivable` → asiakas. [Pankkisääntö](/banking/bank-rules/) voi tehdä tämän säännöllisesti maksavien asiakkaiden osalta.

## Tarkista, kuka on maksanut

- `Sales Invoices`-välilehti: lajittele sarakkeen `Status` tai `Days overdue` mukaan.
- `Customers`-välilehti: sarake `Accounts receivable`.
- `Reports` → `Aged Receivables`.
