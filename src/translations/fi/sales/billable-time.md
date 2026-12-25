---
title: "Laskutettava työaika ja laskutettavat kulut"
navTitle: "Laskutettava työaika ja kulut"
description: "Kirjaa tehdyt tunnit ja asiakkaan puolesta maksetut kulut sitä mukaa kuin niitä kertyy, ja laskuta ne myöhemmin yhdellä kertaa."
sourceHash: "ae06c467bf8b"
---
Jos laskutat tuntien mukaan tai maksat kuluja asiakkaan puolesta ja laskutat ne edelleen, tarvitset paikan, johon nämä summat kerätään laskutukseen asti. Managerissa on sellainen kummallekin.

## Laskutettava työaika

### Ota käyttöön

Ota `Billable Time` käyttöön kohdasta `Customize`. Jos asiakkaalla on tavanomainen tuntihinta, syötä se asiakkaan tietoihin kohtaan `Autofill` → `Billable Time` → `Hourly rate`.

### Kirjaa työaikaa

Avaa `Billable Time` ja napsauta `New Billable Time`.

| Kenttä | Mitä syötetään |
|---|---|
| `Date` | Päivä, jona työ tehtiin |
| `Customer` | Kenelle työ tehtiin |
| `Description` | Mitä tehtiin. Tästä tulee laskurivin teksti |
| `Hourly rate` | Täytetään asiakkaan tiedoista |
| `Hours`, `Minutes` | Käytetty aika |
| `Status` | Aluksi `Uninvoiced`. Älä koske siihen: laskutus muuttaa sen puolestasi |

Laskutettava työaika on kirjaus veloitettavasta työstä. Se ei ole kellokortti: siinä ei ole alkamis- ja päättymisaikoja, eikä se siirry palkkalaskelmiin.

Jos haluat kirjata, kuka työn teki tai millaista työ oli, lisää laskutettavaan työaikaan [mukautettuja kenttiä](/customize/custom-fields/), esimerkiksi työntekijän nimi tai luettelo palvelutyypeistä. Ne voi näyttää välilehdellä sarakkeina, joiden mukaan voit hakea ja lajitella.

### Laskuta työaika

1. Avaa `Customers`-välilehti. Sarake `Uninvoiced` näyttää kunkin asiakkaan vielä laskuttamattoman työajan arvon.
2. Napsauta summaa. Manager luettelee kirjaukset.
3. Rastita laskutettavat ja napsauta `New Sales Invoice`.

Manager luo laskun, jossa on rivi jokaista kirjausta kohti, ja muuttaa näiden kirjausten tilaksi `Invoiced`. Jokaisessa kirjauksessa näkyy nyt lasku, jolle se meni.

Lasku on tavallinen lasku. Valitse `Edit`, jos haluat lisätä muita rivejä, muuttaa hintaa tai antaa alennusta ennen lähettämistä. Aloita `Uninvoiced`-luettelosta ja lisää muut rivit jälkeenpäin: laskulla ei ole painiketta, jolla työaikaa voisi tuoda sille.

### Veloittaminen kirjattua vähemmän

| Milloin | Mitä tehdä |
|---|---|
| Ennen laskutusta, etkä aio laskuttaa sitä koskaan | Muokkaa kirjausta ja valitse kenttään `Status` arvo `Written-off` |
| Ennen laskutusta, ja laskutat siitä osan | Muokkaa kirjausta ja pienennä aikaa tai tuntihintaa |
| Laskutettaessa | Muokkaa uutta laskua ja alenna hintaa tai syötä riville `Discount` |
| Laskutuksen jälkeen | [Hyvityslasku](/sales/credit-notes/), jonka rivin tili on `Billable time - invoiced` ja jolle lasku on valittu. Jos asiakas ei yksinkertaisesti pysty maksamaan, kirjaa saatava sen sijaan luottotappioksi: katso [Kirjanpitoviennit](/accountants/journal-entries/) |

### Tilat

| Tila | Merkitys |
|---|---|
| `Uninvoiced` | Kirjattu ja odottaa laskutusta |
| `Invoiced` | Myyntilaskulla |
| `Written-off` | Ei laskuteta. Muokkaa kirjausta ja aseta tila sekä päivä, jona luovuit laskuttamisesta |

### Vaikutus kirjanpitoosi

::: accountant
Laskutettava työaika tuloutetaan silloin, kun työ tehdään, ei silloin, kun se laskutetaan.

Kun kirjataan 300:n suuruinen kirjaus:

| Tili | Debet | Kredit |
|---|--:|--:|
| Laskutettava työaika (varat) | 300.00 | |
| Laskutettava työaika - siirto (tulot) | | 300.00 |

Kun se laskutetaan, tämä kirjaus peruutetaan laskun päivämäärälle ja laskurivi kirjataan tilin `Billable time - invoiced` kreditiin:

| Tili | Debet | Kredit |
|---|--:|--:|
| Myyntisaamiset | 300.00 | |
| Laskutettava työaika - laskutettu (tulot) | | 300.00 |
| Laskutettava työaika - siirto (tulot) | 300.00 | |
| Laskutettava työaika (varat) | | 300.00 |

Kahden vaiheen nettotulo on 300, ja se tuloutettiin, kun työ tehtiin. Taseen `Billable time` on laskuttamaton keskeneräinen työsi. Alaskirjaus peruuttaa ensimmäisen kirjauksen alaskirjauspäivälle.

Jos muutat hintaa laskulla, vain rivi `Billable time - invoiced` muuttuu. Peruutus tehdään aina kirjatulle 300:lle. Jos laskutat työajan 250:llä, tuloksi jää 250: aiemmin tuloutettu 300, miinus peruutettu 300, plus laskutettu 250.
:::

Selkokielellä: laskuttamaton työaika näkyy `Summary`-välilehdellä varoina ja lasketaan jo tuloksi.

`Reports` → `Billable Time Summary` näyttää summat asiakkaittain.

## Laskutettavat kulut

Laskutettava kulu on kustannus, jonka maksat asiakkaan puolesta ja veloitat asiakkaalta edelleen: lähettipalvelu, rekisteröintimaksu, materiaalit asiakkaan työhön.

### Ota käyttöön

Siirry kohtaan `Settings` → `Billable Expenses` ja valitse `Enabled`. Manager lisää tilin `Billable expenses`.

### Kirjaa kulu

Kun kirjaat kustannuksen maksun, ostolaskun tai kululaskelman, valitse rivin tiliksi `Billable expenses` ja valitse sitten `Customer`.

Kustannus ei tässä vaiheessa ole sinun kulusi. Se on taseessa eränä, joka on perittävä takaisin.

Voit tehdä saman kirjanpitoviennin rivillä. Myös toimittajan [veloitusilmoitus](/purchases/debit-notes/) kustannuksesta, jonka olit merkinnyt laskutettavaksi, kirjataan tilille `Billable expenses` ja samalle asiakkaalle. Se näkyy negatiivisena edelleen veloitettavana summana.

::: note Kustannuksen vero
- **Vero, jonka voit vähentää** (ostojesi alv tai GST): käytä ostorivillä verokoodia tavalliseen tapaan. Vero menee verotilillesi, ja vain nettokustannus tulee laskutettavaksi.
- **Vero, jota et voi vähentää**: älä käytä verokoodia, ja syötä täysi hinta. Vero on osa edelleen veloitettavaa kustannusta.
:::

### Laskuta kulu

Se näkyy samassa `Uninvoiced`-sarakkeessa `Customers`-välilehdellä laskutettavan työajan rinnalla. Napsauta summaa, rastita kulut ja napsauta `New Sales Invoice`.

::: accountant
Laskutettaessa laskurivi kirjataan tilin `Billable expenses - invoiced` (tulot) kreditiin, ja alkuperäinen kustannus siirretään varoihin kuuluvalta tililtä `Billable expenses` tilille `Billable expenses - cost` (kulut). Tuloslaskelma näyttää silloin edelleenlaskutuksen ja sen kustannuksen omilla riveillään.
:::

Jos luettelossa on veloitusilmoituksesta johtuva negatiivinen summa, rastita se yhdessä sen kustannuksen kanssa, johon se liittyy. Muuten laskutat asiakkaalta koko kustannuksen ja pidät toimittajan hyvityksen itselläsi.

### Hinnan korotus ja alennus

Laskurivin lähtöhintana on kustannus. Muuta hintaa laskulla, jos lisäät katteen tai päätät kantaa osan kustannuksesta itse. Vain tilille `Billable expenses - invoiced` menevä summa muuttuu. Tilille `Billable expenses - cost` siirrettävä summa on aina se, minkä maksoit, joten näiden kahden tilin erotus on edelleenlaskutuksen voittosi tai tappiosi.

::: example
Maksoit 350 asiakkaan materiaaleista ja laskutat niistä 400. `Billable expenses - invoiced` näyttää 400, `Billable expenses - cost` näyttää 350, ja voitto on 50.
:::

### Kustannus, jota et peri takaisin

| Milloin | Mitä tehdä |
|---|---|
| Ennen laskutusta | Muokkaa maksua tai ostolaskua ja vaihda rivin tili `Billable expenses` tavalliseksi kulutiliksi. Siitä tulee oma kulusi |
| Laskutettaessa | Alenna hintaa tai syötä laskuriville `Discount`. 100 %:n alennuksella jätät koko kustannuksen veloittamatta |
| Laskutuksen jälkeen | [Hyvityslasku](/sales/credit-notes/), jonka rivin tili on `Billable expenses - invoiced`. Se pienentää asiakkaan velkaa ja jättää kustannuksen ennalleen. Itse tiliä `Billable expenses` et voi valita hyvityslaskulla |

### Kustannuksen lisääminen laskulle käsin

`Uninvoiced`-luettelo on turvallinen reitti. Jos kirjoitat edelleenlaskutuksen laskulle itse, valitse rivin tiliksi `Billable expenses - invoiced`. Kerro sitten Managerille, mihin kustannukseen se kuuluu:

- **Kustannus oli jo kirjattu.** Muokkaa maksua tai ostolaskua. Vaihda `Billable expenses` -rivillä kentän `Invoice` arvo `Uninvoiced` kyseiseksi myyntilaskuksi.
- **Kustannus tulee myöhemmin.** Kun kirjaat sen, valitse `Billable expenses`, asiakas ja kenttään `Invoice` kyseinen myyntilasku.

::: warning
Jos jätät tämän tekemättä, kustannus jää tilille `Billable expenses` ikään kuin se olisi yhä laskuttamatta. Sekä varasi että voittosi näkyvät liian suurina, kunnes linkität sen.
:::
