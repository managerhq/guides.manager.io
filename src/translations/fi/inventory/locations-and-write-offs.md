---
title: "Sijainnit, siirrot ja alaskirjaukset"
description: "Seuraa varastoa useammassa kuin yhdessä paikassa, siirrä sitä paikasta toiseen ja kirjaa varasto, joka on kadonnut, vahingoittunut tai käytetty."
sourceHash: "83c1ffe0bb75"
---
## Varaston sijainnit

Jos pidät varastoa useammassa kuin yhdessä paikassa, esimerkiksi varastossa ja myymälässä, kahdessa varastossa tai pakettiautossa, Manager voi seurata kussakin paikassa olevaa määrää.

### Määritä sijainnit

Siirry kohtaan `Settings` → `Inventory Locations`. Siellä on aina yksi valmis sijainti, oletussijainti, jonka voit nimetä uudelleen. Lisää muita napsauttamalla `New Inventory Location`. Jokaisella sijainnilla on `Name` ja valinnainen `Code`.

Kun lisäät ensimmäiset sijaintisi, kaikki jo varastossasi oleva on oletussijainnissa. Laske, mitä missäkin on, ja siirrä tavarat sitten [varastonsiirroilla](#inventory-transfers).

Kun lakkaat käyttämästä sijaintia, muokkaa sitä ja valitse `Inactive`. Se katoaa luetteloista, ja sen historia säilyy.

### Käytä sijainteja

Kun sijainteja on enemmän kuin yksi, asiakirjat, jotka siirtävät tavaroita fyysisesti, kysyvät paikkaa:

| Asiakirja | Kenttä |
|---|---|
| Tavaroiden vastaanotto | `To` |
| Lähetysluettelo | `From` |
| Myyntilasku, jossa on valittu `Also acts as delivery note` | `Inventory Location` |
| Ostolasku, jossa on valittu `Also acts as goods receipt` | `Inventory Location` |
| Kuitti, maksu tai kululaskelma, jossa on varastonimike | `Inventory Location` |
| Varaston alaskirjaus, tuotantotilaus | `Inventory Location` |

Jos jätät kentän tyhjäksi, käytetään oletussijaintia.

### Katso määrät sijainneittain

- Napsauta nimikkeen saraketta `Qty on hand` `Inventory Items`-välilehdellä.
- `Reports` → `Inventory Quantity by Location`.

Sijainnit koskevat vain saraketta `Qty on hand`. Omistusta ja kustannusta seurataan nimikkeelle kokonaisuutena: keskihinta on sama, missä nimike sitten onkin.

## Varastonsiirrot

Siirto vie varastoa sijainnista toiseen. Se ei muuta sitä, kuinka paljon omistat tai minkä arvoista varasto on, eikä se vaikuta kirjanpitosi tileihin.

Ota `Inventory Transfers` käyttöön kohdasta `Customize`. Napsauta `New Inventory Transfer`.

| Kenttä | Mitä syötetään |
|---|---|
| `Date` | Milloin tavarat siirtyivät |
| `Reference` | Valinnainen |
| `From` | Sijainti, josta ne lähtivät |
| `To` | Sijainti, johon ne menivät |
| Rivit | `Item`, `Qty` |

`Qty on hand` pienenee yhdessä sijainnissa ja kasvaa toisessa. Kokonaismäärä ei muutu.

Siirto koskee tavaroita, jotka ovat fyysisesti paikalla, riippumatta siitä, omistatko ne vielä vai oletko jo laskuttanut ne asiakkaalta.

## Varaston alaskirjaukset

Alaskirjaus poistaa varaston, joka on hävinnyt muusta syystä kuin myynnin vuoksi:

- vahingoittuneet, vanhentuneet tai varastetut tavarat,
- inventaariossa havaittu vajaus,
- tavarat, jotka yritys on käyttänyt itse tai antanut pois näytteinä.

Ota käyttöön `Inventory Write-offs`. Napsauta `New Write-off`.

| Kenttä | Mitä syötetään |
|---|---|
| `Date` | Milloin hävikki tapahtui tai havaittiin |
| `Reference` | Valinnainen |
| `Inventory Location` | Missä varasto oli |
| `Description` | Miksi |
| Rivit | `Inventory Item`, `Qty` |
| `Account` | Kulutili, jolle kustannus kirjataan. Jätä oletus voimaan tavallisissa hävikeissä |
| `Tax Code` | Jos verosäännöksesi edellyttävät veroa omaan käyttöön otetuista tavaroista |
| `Project`, `Division` | Jos käytät niitä |

### Mitä se tekee

`Qty on hand` ja `Qty owned` pienenevät. Nimikkeiden kustannus, laskettuna niiden kyseisen päivän yksikkökustannuksella, poistuu tililtä `Inventory on hand`.

Kirjataan alas 3 kappaletta, joiden yksikkökustannus on 6.00:

| Tili | Debet | Kredit |
|---|--:|--:|
| Varasto Alaskirjaukset | 18.00 | |
| Varastosaldo | | 18.00 |

### Toisen tilin valitseminen

| Tilanne | Tili |
|---|---|
| Pois annetut näytteet | Markkinointikulujen tili |
| Toimistossa käytetyt tavarat | Asiaankuuluva kulutili |
| Varasto, josta tehtiin yrityksen kalustoa | `Fixed assets, at cost` ja sitten kyseinen hyödyke |
| Omistajan ottamat tavarat | `Capital Accounts` → omistaja, yksityisottoina |

## Löytynyt varasto: kirjaaminen varastoon

Joskus sinulla on enemmän kuin kirjanpitosi kertoo: inventaariossa löytyy ylimääräisiä kappaleita, toimittaja on toimittanut enemmän kuin laskuttanut, tai alas kirjaamasi tavarat löytyvät uudelleen. Varastoon kirjaamiselle ei ole omaa välilehteä. Käytä kirjanpitovientiä.

1. `Journal Entries` → `New Journal Entry`.
2. Valitse `Column` → `Item` ja `Column` → `Qty`.
3. Valitse ensimmäiselle riville varastonimike. Tiliksi tulee `Inventory on hand`. Syötä kenttään `Qty` löytynyt määrä ja kenttään `Debit` näiden kappaleiden arvo.
4. Kirjaa toisella rivillä sama summa sen tilin kreditiin, jota käytät varaston oikaisuihin. Tavallinen valinta on tili, jolle alaskirjauksesi menevät, jotta inventaarioiden voitot ja tappiot kumoavat toisensa yhdessä paikassa.

Manager ei laske arvoa puolestasi. Valitset sen itse:

| Tilanne | Käytettävä arvo |
|---|---|
| Inventaariossa löytyneet ylimääräiset kappaleet | Määrä × nimikkeen nykyinen `Average cost`. Keskihinta pysyy samana |
| Aiemmin alas kirjatut tavarat, jotka ovat löytyneet | Alkuperäisen alaskirjauksen summa, jolloin se peruuntuu täsmälleen |
| Nimike, jota ei ole ostettu pitkään aikaan | Määrä × toimittajan nykyinen hinta, jos kirjanpitosäännöksesi sen sallivat |

Kirjataan varastoon 2 lamppua keskihintaan 196.06:

| Tili | Debet | Kredit |
|---|--:|--:|
| Varastosaldo (Pöytälamppu, Määrä 2) | 392.12 | |
| Varasto Alaskirjaukset | | 392.12 |

Yhdellä kirjanpitoviennillä voi kirjata varastoon useita nimikkeitä: lisää kullekin debetrivi ja loppusummalle yksi kreditrivi.

## Inventaariot

Inventoi varastosi säännöllisesti: vähintään tilikauden lopussa.

1. Lisää sarake `Qty on hand` luetteloon `Inventory Items` ja napsauta `Copy to clipboard`, niin voit liittää luettelon laskentataulukkoon inventointilistaksi.
2. Laske.
3. Syötä jokaisesta nimikkeestä, jonka laskettu määrä on **pienempi** kuin Managerin luku, alaskirjaus erotuksen verran.
4. Selvitä jokaisesta nimikkeestä, jonka laskettu määrä on **suurempi**, ensin syy. Yleensä osto tai tavaroiden vastaanotto on jäänyt syöttämättä tai myynti on syötetty kahdesti. Korjaa se. Jos syytä ei löydy, kirjaa ylijäämä varastoon. Katso [Löytynyt varasto: kirjaaminen varastoon](#stock-you-find-writing-on).
5. Aja `Inventory Cost Correction`.

Kun haluat syöttää monta alaskirjausriviä kerralla, käytä toimintoa `Batch Create`. Katso [Luettelot ja massatyökalut](/customize/lists-and-bulk-tools/).
