---
title: "Alkusaldot"
description: "Näin tuot olemassa olevan yrityksen Manageriin. Aloituspäivän valinta ja sen syöttäminen, mitä sinulla sinä päivänä oli ja mitä olit velkaa."
sourceHash: "54928ee58f72"
---
Upouudella yrityksellä ei ole mitään tuotavaa: ohita tämä opas. Jo toimivalla yrityksellä on pankkisaldoja, maksamattomia laskuja, varastoa, kalustoa ja velkoja sinä päivänä, jona se alkaa käyttää Manageria. Ne ovat sen alkusaldot.

## Valitse aloituspäivä

Valitse päivä, josta alkaen jokainen tapahtuma syötetään Manageriin. Tilikauden ensimmäinen päivä on helpoin, koska saat luvut edellisen vuoden päättävästä taseesta. Minkä tahansa kuukauden ensimmäinen päivä käy myös.

Alkusaldosi ovat saldot **edellisen päivän päättyessä**.

Managerissa ei ole kenttää aloituspäivälle. Alkusaldot yksinkertaisesti sijoittuvat kaikkien päivättyjen tapahtumien edelle. Pidät aloituspäivästäsi kiinni, kun et syötä tavallisia tapahtumia, jotka on päivätty sitä ennen.

## Missä alkusaldot syötetään

Siirry kohtaan `Settings` → `Starting Balances`. Näytöllä on osio jokaiselle tililajille, jolla alkusaldo voi olla. Avaa osio ja napsauta `New Starting Balance`.

| Osio | Mitä syötät |
|---|---|
| `Bank and Cash Accounts` | Tili ja sen `Cleared balance`: tiliotteen saldo aloitushetkellä |
| `Sales Invoices` | Laskulle, josta osa oli maksettu ennen aloitusta: lasku ja `Partial payment` |
| `Purchase Invoices` | Sama toimittajien laskuille |
| `Inventory Items` | Kunkin nimikkeen määrät ja `Average cost` |
| `Fixed Assets` | Kunkin hyödykkeen `Acquisition cost` ja `Accumulated depreciation` |
| `Intangible Assets` | Hankintameno ja poistokertymä |
| `Investments` | Määrä ja `Market price` |
| `Employees` | Onko saldo `Debit` vai `Credit`, ja summa |
| `Capital Accounts` | `Debit` tai `Credit` ja summa |
| `Special Accounts` | `Debit` tai `Credit` ja summa |
| `Balance Sheet Accounts` | Itse luomillesi tileille: `Debit` tai `Credit` ja summa |
| `Exchange Rates` | Kunkin ulkomaan valuutan kurssi aloitushetkellä |

Tulo- ja kulutileillä ei ole alkusaldoja. Ne alkavat nollasta.

::: tip Debet vai kredit?
Varat ovat debetiä. Velat ja oma pääoma ovat kreditiä. Laina, jonka olet velkaa, on siis kreditiä. Palkka, jonka olet velkaa työntekijälle, on kreditiä. Raha, jonka työntekijä on velkaa sinulle, on debetiä.
:::

## Pankkitilit

Syötä kenttään `Cleared balance` saldo, joka tiliotteella näkyy aloituspäivää edeltävän päivän päättyessä.

Jos kirjoittamasi šekit tai tekemäsi talletukset eivät vielä näkyneet tiliotteella, syötä kukin tavallisena maksuna tai kuittina, päivättynä kirjoituspäivälleen, ja jätä se odottavaksi. Katso [Pankkitilin täsmäytys](/banking/reconciliation/).

Tarkista tulos `Bank and Cash Accounts` -välilehdeltä. Sarakkeen `Cleared balance` pitäisi vastata tiliotetta ja sarakkeen `Actual balance` vanhan kirjanpitosi saldoa, ja eron muodostavat `Pending deposits` ja `Pending withdrawals`.

## Asiakkaat ja toimittajat

Asiakkaalla ei ole yhtä ainoaa ”alkusaldoa”. Managerin täytyy tietää, mitkä laskut ovat maksamatta, jotta maksut voidaan kohdistaa ja tiliotteet ja erääntyneiden saamisten raportit ovat oikein.

1. Luo jokainen aloitushetkellä maksamatta ollut lasku `Sales Invoices` -välilehdellä **alkuperäisellä** laskupäivällään, eräpäivällään ja viitteellään.
2. Jos laskusta oli maksettu osa, siirry kohtaan `Settings` → `Starting Balances` → `Sales Invoices`, napsauta `New Starting Balance`, valitse lasku ja syötä jo saatu summa kenttään `Partial payment`.

Tee sama toimittajille kohdassa `Purchase Invoices`.

Asiakas, joka oli maksanut sinulle etukäteen tai jolle olit velkaa palautuksen, syötetään hyvityslaskuna.

::: warning Vanhat laskut ja tämän vuoden voitto
Ennen aloituspäivääsi päivätty lasku tuo tulonsa tuolle aiemmalle päivälle. Jos `Summary`-välilehti näyttää koko ajan, tämä tulo on mukana voittoluvussa. Jätä se pois asettamalla Tiivistelmän jaksoksi kuluva tilikautesi: napsauta `Summary`-välilehdellä `Edit`, rastita `Show balances for specified period` ja aseta päivämäärät. Katso [Tiivistelmä-välilehti](/reports/summary/).
:::

## Varasto

Tee kullekin nimikkeelle kohdassa `Settings` → `Starting Balances` → `Inventory Items` seuraavasti:

1. Valitse `Inventory Item`.
2. Rastita `Qty on hand` ja syötä määrä kussakin sijainnissa.
3. Jos olit ostanut tavaroita, jotka eivät olleet vielä saapuneet, rastita `Qty to receive` ja syötä ne toimittajittain. Jos olit myynyt tavaroita, joita et ollut vielä luovuttanut, rastita `Qty to deliver` ja syötä ne asiakkaittain.
4. Syötä yksikkökohtainen `Average cost`. Manager näyttää kentät `Qty owned` ja `Total cost`.

Lisää sitten nimikkeelle yksikkökustannus, jotta ensimmäiset myyntisi saavat kustannuksen: katso [Varaston kustannuslaskenta](/inventory/costing/).

::: warning Vanhat laskut liikuttavat myös varastoa
Maksamaton lasku, jonka syötät alkuperäisellä päivämäärällään, laskee edelleen mukaan varastonimikkeensä. Vanha myyntilasku vie yksikkönsä pois varastosta ja vanha ostolasku tuo yksikkönsä varastoon alkusaldon lisäksi. Nimikkeen alkumäärä on siis määrä **ennen** näitä laskuja:

- lisää laskemaasi määrään vanhojen maksamattomien myyntilaskujen yksiköt ja
- jätä pois vanhojen maksamattomien ostolaskujen yksiköt.

Jos tavarat oli jo luovutettu tai vastaanotettu, rastita vanhalla laskulla `Also acts as delivery note` tai `Also acts as goods receipt`. Tarkista sitten, että `Qty on hand` välilehdellä `Inventory Items` vastaa sitä, mitä hyllyssä aloituspäivänäsi todella oli.
:::

## Käyttöomaisuus

Luo ensin jokainen hyödyke `Fixed Assets`-välilehdellä. Syötä sitten kohdassa `Starting Balances` → `Fixed Assets` sen alkuperäinen `Acquisition cost` ja aloituspäivään mennessä kertynyt `Accumulated depreciation`. Erotus on sen kirjanpitoarvo.

## Kaikki muu taseessa

Lainat, verovelat, siirtovelat, ennakkomaksut: luo tili tilikarttaan ja syötä sitten sen saldo kohdassa `Balance Sheet Accounts`.

Tilin `Tax payable` kohdalla yksinkertaisinta on syöttää kyseiselle tilille kreditiksi se, mitä olit aloitushetkellä velkaa verottajalle.

## Miten kaikki tasapainottuu

Jokainen alkusaldo kirjaa vastapuolensa automaattisesti tilille `Retained earnings`. Et koskaan syötä tasapainottavaa lukua, eikä mikään ole ”epätasapainossa” silloin, kun työ on kesken.

Kun olet syöttänyt kaiken, `Retained earnings` on yhtä suuri kuin varat miinus velat miinus omistajien pääoma aloitushetkellä, kuten kuuluukin.

## Tarkista työsi

1. Avaa `Reports` → `Balance Sheet` ja luo raportti, jonka päivämäärä on aloituspäivääsi edeltävä päivä.
2. Vertaa sitä rivi riviltä vanhan järjestelmäsi päättävään taseeseen.
3. Vertaa tilin `Accounts receivable` loppusummaa vanhaan luetteloosi maksamattomista asiakaslaskuista ja tilin `Accounts payable` loppusummaa maksamattomiin toimittajien laskuihin.

Jos `Retained earnings` poikkeaa vanhasta järjestelmästä, jotakin puuttuu tai on syötetty väärälle puolelle, tai vanha tase ei ollut tasapainossa. Etsi syy ja korjaa kyseinen alkusaldo. Älä pakota lukuja täsmäämään kirjaamalla oikaisua tilille `Retained earnings`: se piilottaa virheen ja jättää jonkin toisen tilin vääräksi.

## Jos vanha järjestelmäsi osaa viedä koetaseen

Käytä sitä tarkistuslistanasi. Jokaisen sen taserivin on päädyttävä Manageriin jonkin edellä mainitun osion kautta. Tilinpäätöshetken koetaseen tuloslaskelmarivit sisältyvät jo kertyneisiin voittovaroihin, eikä niitä syötetä.

Jos aloitat kesken vuoden ja haluat tämän vuoden tähänastiset tulot ja kulut Manageriin, syötä joko tapahtumat vuoden alusta lähtien tai kirjaa yksi kirjanpitovienti, joka on päivätty aloituspäivääsi edeltävälle päivälle ja jossa on kunkin tulo- ja kulutilin kertymä vuoden alusta, vastatilinä `Retained earnings`.
