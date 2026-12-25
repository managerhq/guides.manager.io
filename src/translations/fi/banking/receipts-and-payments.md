---
title: "Kuitit ja maksut"
description: "Kirjaa saapuva ja lähtevä raha. Lomakkeiden kaikki kentät ja yleisimmät tapaukset esimerkkien avulla."
sourceHash: "1afc8d0c0824"
---
**Kuitti** on kirjaus rahasta, joka saapuu pankki- tai käteistilille. **Maksu** on kirjaus rahasta, joka lähtee tililtä. Yhdessä ne kattavat suurimman osan pienyrityksen kirjauksista.

Lomakkeet ovat toistensa peilikuvia, joten tässä oppaassa kuvataan kuitti ja mainitaan, missä maksu poikkeaa siitä.

## Kirjaa kuitti

Avaa `Receipts` ja napsauta `New Receipt`.

| Kenttä | Mitä kirjoitetaan |
|---|---|
| `Date` | Päivä, jona raha saatiin |
| `Reference` | Valinnainen: kuitin numero tai tiliotteella oleva viite |
| `Paid by` | Kuka maksoi: `Customer`, `Supplier` tai `Other`. Kun valitset `Other`, voit kirjoittaa minkä tahansa nimen |
| `Received in` | Pankki- tai käteistili, jolle raha tuli |
| `Cleared` | Vain tileillä, joilla voi olla odottavia tapahtumia. Katso [Pankki- ja käteistilit](/banking/bank-accounts/) |
| `Description` | Valinnainen kuvaus koko kuitista |

Sitten rivit. Jokainen rivi kertoo, mihin osa rahasta liittyi.

| Sarake | Mitä kirjoitetaan |
|---|---|
| `Item` | Valinnainen. Varastonimike tai ei-varastotuote. Täyttää rivin muut kentät |
| `Account` | Mihin raha liittyi |
| `Description` | Valinnainen lisätieto |
| `Qty`, `Unit price` | Näkyvät, jos otat kyseiset sarakkeet käyttöön. Muuten on vain yksi kenttä, `Amount` |
| `Tax Code` | Näkyy, kun sinulla on alv-koodeja |
| `Project`, `Division` | Näkyvät, jos käytät niitä ja tili sallii ne |

Napsauta `Add line`, jos haluat jakaa yhden kuitin usealle tilille. Napsauta lopuksi `Create`.

**Maksulla** kentän `Paid by` tilalla on `Payee` ja kentän `Received in` tilalla `Paid from`. Kaikki muu on samoin.

## Tilin valinta

Tili vastaa kysymykseen ”mihin tämä raha liittyi?”.

| Tilanne | Valittava tili |
|---|---|
| Käteismyynti | Myyntitulojen tili, tai valitse varastonimike |
| Asiakas maksaa laskun | `Accounts receivable`, sitten asiakas ja sitten lasku |
| Toimittajan laskun maksaminen | `Accounts payable`, sitten toimittaja ja sitten lasku |
| Sellaisen laskun maksaminen, jota et koskaan kirjannut ostolaskuna | Kulutili: vuokra, sähkö, polttoaine |
| Omistaja sijoittaa rahaa yritykseen tai nostaa sitä yrityksestä | `Capital Accounts`, sitten omistaja |
| Työntekijän palkan maksaminen | `Employee clearing account`, sitten työntekijä |
| Kaluston ostaminen | `Fixed assets, at cost`, sitten käyttöomaisuushyödyke |
| Veron maksaminen verottajalle | `Tax payable` |
| Saatu tai takaisin maksettu laina | Lainatili |
| Saadut pankkikorot, maksetut pankin palvelumaksut | Tulotili, kulutili |

Jos et ole varma, onko jokin ylipäätään tuloa tai kulua, lue [Asiat, jotka eivät ole tuloja eivätkä kuluja](/concepts/not-income-not-expense/).

Jos jätät kentän `Account` tyhjäksi, summa menee tilille `Suspense`, kunnes palaat valitsemaan tilin.

## Vero kuiteilla ja maksuilla

Kuittien ja maksujen summien katsotaan **sisältävän** veron, ellet toisin ilmoita. Jos sait 110 ja verokoodi on 10 %, kirjoita 110, ja Manager laskee, että 100 on tuloa ja 10 veroa.

Rastita `Amounts are tax exclusive`, jos kirjoittamasi summat ovat verottomia.

Laskuilla on päinvastoin: niillä summat eivät sisällä veroa, ellet rastita kohtaa `Amounts are tax inclusive`. Katso [Vero tapahtumissa](/tax/tax-on-transactions/).

## Asetukset rivien alla

| Asetus | Mitä se tekee |
|---|---|
| `Column` → `Line number`, `Description`, `Qty`, `Unit price`, `Discount` | Lisää kyseiset sarakkeet riveille |
| `Amounts are tax exclusive` | Vero lisätään summien päälle |
| `Fixed total` | Annat loppusumman, joka pankkitilillä todella liikkui. Jos rivien summa on jotain muuta, erotus menee tilille `Suspense`. Hyödyllinen, kun tiedät loppusumman mutta et ole vielä selvittänyt, miten se jakautuu |
| `Custom title` | Muuttaa tulostetun asiakirjan otsikon |
| `Footers` | Lisää tekstiä tulostetun asiakirjan alaosaan |

## Esimerkkejä

### Käteismyynti

Asiakas ostaa tavaroita 55.00:lla, mihin sisältyy 10 % veroa, ja maksaa käteisellä.

- `Received in`: Myymälän kassa. `Paid by`: `Other`.
- Rivi: `Account` Myynti, `Tax Code` 10 %, summa 55.00.

Manager kirjaa 50.00 myyntiä ja 5.00 verovelkaa.

Käteismyyntiä ei tarvitse maksaa seteleillä ja kolikoilla. Se on mikä tahansa myynti, jossa asiakas maksaa heti, jolloin laskua ei tarvita. Myymälä, jossa on paljon pieniä myyntejä, voi kirjata yhden kuitin koko päivän myynnistä sen sijaan, että kirjaisi kuitin jokaisesta myynnistä.

::: note Mitä käteismyynnistä jää pois
Kuitti, joka kirjataan suoraan tulotilille tai nimikkeelle, ei koskaan kulje tilin `Accounts receivable` kautta. Se ei siis käytä hyvitystä, joka asiakkaalla on sinulla, eikä se näy asiakkaan tiliotteella, vaikka valitsisit asiakkaan kentässä `Paid by`. Jos tarvitset jompaakumpaa, tee myyntilasku ja kirjaa kuitti sitä vastaan. Sama koskee ostamista toimittajalta pelkällä maksulla.
:::

### Asiakas maksaa laskun

Nopea tapa: avaa lasku, napsauta `Copy to` → `New Receipt`, valitse pankkitili ja napsauta `Create`. Katso [Maksujen vastaanottaminen](/sales/getting-paid/).

### Yksi maksu, joka kattaa monta asiaa

Maksat rautakauppaan 1,340: 900 erään työhön tarvittavista materiaaleista, 240 työkaluista ja 200 siivoustarvikkeista.

- Kolme riviä, joista jokaisella on oma tili ja summa.

Tiliotteella näkyy yksi 1,340:n veloitus, ja niin näkyy Managerissakin, mutta kulusi jakautuvat silti oikein.

### Hyvitys toimittajalta

- `Paid by`: `Supplier`, valitse toimittaja.
- Rivi: sama kulutili, jolle alkuperäinen ostos kirjattiin. Hyvitys pienentää kyseistä kulua.

Jos alkuperäinen ostos oli ostolasku, josta on tehty veloitusilmoitus, käytä sen sijaan tiliä `Accounts payable` ja toimittajaa. Katso [Veloitusilmoitukset](/purchases/debit-notes/).

### Maksu, joka palautuu

Asiakkaan sekki palautuu maksamattomana, tai pankki ottaa talletuksen takaisin. Katso [Palautuneet ja peruutetut maksut](/banking/bounced-payments/).

## Luettelot

Luetteloissa `Receipts` ja `Payments` näkyvät päivämäärä, tapahtuman selvityspäivä, viite, maksaja tai maksunsaaja, pankkitili, kuvaus, käytetyt tilit ja summa. Toiminnolla `Search` löydät tapahtuman summan, nimen tai viitteen perusteella.

Tilisiirrot eivät ole näissä luetteloissa. Niillä on oma välilehtensä. Kaikki kolme tapahtumalajia näkyvät yhdessä, kun napsautat tilin saldoa välilehdellä `Bank and Cash Accounts`.

## Siirrä monta riviä toiselle tilille

Välilehtien `Receipts` ja `Payments` alareunassa oleva `Find & recode` vaihtaa tilin tai verokoodin monelta riviltä kerralla.

1. Napsauta `Find & recode`. Manager luettelee kuittien rivit (tai maksujen rivit) niin, että jokainen rivi on omalla rivillään. Jaetun tapahtuman yhden rivin voi siis muuttaa koskematta muihin.
2. Rajaa luetteloa kirjoittamalla hakukenttään. Haku kohdistuu päivämäärään, pankkitiliin, kuvaukseen, tiliin ja verokoodiin.
3. Rastita muutettavat rivit.
4. Valitse alareunasta uusi `Account`, uusi verokoodi tai molemmat. Se, minkä jätät tyhjäksi, pysyy ennallaan.
5. Napsauta `Bulk Update`.

Rivejä, joilla on nimike, ei luetella, koska niiden tili määräytyy nimikkeen mukaan.

::: example Yhden tulotilin jakaminen kolmeksi
Pitopalveluyrittäjä on kirjannut kaiken myyntinsä yhdelle tilille ”Myynti”. Nyt hän haluaa nähdä häät ja yksityistilaisuudet erikseen. Hän nimeää tilin ”Myynti” uudelleen nimelle ”Yritystilaisuudet”, lisää kaksi tulotiliä, etsii hääkuitit toiminnolla `Find & recode`, rastittaa ne ja siirtää ne tilille ”Häät”. Sitten hän tekee saman yksityistilaisuuksille.
:::

Se on myös nopea korjaus silloin, kun [pankkisääntö](/banking/bank-rules/) ohjasi tuodut rivit väärälle tilille tai kun kirjanpitäjäsi päättää tilikauden lopussa, että kokonainen joukko maksuja kuuluu toiselle kulutilille.

## Kuitit ja maksut, joita et kirjoita itse

- **Tuodut tiliotteet** luovat kuitit ja maksut puolestasi. Katso [Tiliotteiden tuonti](/banking/import-bank-statements/).
- **Toistuvat** kuitit ja maksut, kuten vuokra, voi määrittää kerran. Katso [Toistuvat tapahtumat](/customize/recurring-transactions/).
- **Kopioi**-toiminto laskulla täyttää siitä kuitin tai maksun valmiiksi.
