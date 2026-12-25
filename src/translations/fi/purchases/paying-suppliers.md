---
title: "Toimittajille maksaminen"
description: "Kirjaa toimittajien laskujen maksut, osamaksut, ennakkomaksut ja kuittaukset."
sourceHash: "f6985db32757"
---
Kun maksat toimittajan laskun, kirjaat maksun tilille `Accounts payable`. Kulu kirjattiin jo silloin, kun tallensit ostolaskun, joten maksua ei saa kirjata uudelleen kulutilille.

## Nopea tapa

1. Avaa ostolasku painikkeella `View`.
2. Napsauta `Copy to` → `New Payment`.
3. Manager täyttää toimittajan, tilin, laskun ja avoimen saldon. Aseta `Date` ja valitse tili kenttään `Paid from`.
4. Napsauta `Create`.

## Pitkä tapa

Uudella maksulla:

1. `Payee`: `Supplier`, ja valitse toimittaja.
2. Rivillä `Account`: `Accounts payable`. Valitse sitten `Supplier` ja `Invoice`, tai jätä laskun arvoksi `Automatic`.
3. Kirjoita summa.

## Mitä se tekee

| Tili | Debet | Kredit |
|---|--:|--:|
| Ostovelat (toimittaja) | 550.00 | |
| Käteinen ja käteisen vastineet (pankkitili) | | 550.00 |

## Useita laskuja yhdellä maksulla

Lisää rivi jokaista laskua kohti tai käytä yhtä riviä, jolla kentän `Invoice` arvona on `Automatic`. Automaattinen kohdistus toimii samoin kuin asiakkailla: rahat kohdistuvat toimittajan maksamattomiin laskuihin eräpäivän mukaisessa järjestyksessä. Sääntö ja esimerkki, jota voit kokeilla, ovat oppaassa [Maksujen vastaanottaminen](/sales/getting-paid/).

Kun haluat maksaa yhdelle toimittajalle kaiken, mitä olet velkaa, niin että jokainen lasku on nimetty: avaa `Reports` → `Supplier Statements (Unpaid Invoices)`, avaa toimittajan tiliote ja napsauta `Copy to` → `New Payment`. Maksulla on yksi rivi jokaista maksamatonta laskua kohti. Poista rivit, joita et maksa, valitse tili kenttään `Paid from` ja napsauta `Create`.

## Osamaksut

Kirjoita summa, jonka maksoit. Laskulle jää loppuosan verran saldoa sarakkeeseen `Balance due`.

## Maksaminen etukäteen

Jotkut toimittajat haluavat ennakkomaksun ennen toimitusta.

1. Kirjaa maksu tilille `Accounts payable` → toimittaja, ilman laskua.
2. Toimittajan tilaksi tulee `Overpaid`: toimittaja on sinulle velkaa tavarat tai rahat.
3. Kun toimittajan lasku saapuu ja tallennat sen, ennakkomaksu kohdistuu siihen automaattisesti.

Ennakkomaksulla:

- Älä valitse kenttään `Item` mitään, vaikka ennakkomaksu koskisi varastotavaraa. Mitään ei ole vielä ostettu. Tavarat kirjataan ostolaskulla.
- Jätä `Tax Code` tyhjäksi, ellei verosäännöstesi mukaan itse ennakkomaksu ole verollinen. Kysy kirjanpitäjältäsi, jos et ole varma.

Sama käsittely sopii hotellin ennakkomaksuun, sähkö- tai vesiyhtiölle maksettuun ennakkoon tai vuokranantajalle maksettuun vuokravakuuteen, kunhan toimittaja laskuttaa sinua myöhemmin. Ennakkomaksu tulee käytetyksi vain ostolaskulla. Pelkkä maksu kulutilille jättää sen paikalleen.

## Käteisalennukset

Toimittaja tarjoaa 5 %:n alennuksen, jos maksat 10 päivän kuluessa. Käytät sen. Alennus on hinnan alennus, ja se on kerrottava Managerille, tai laskusta jää 5 % maksamatta.

Lasku, jonka summa on 300.00 ja vero 10 %, on yhteensä 330.00. Maksat 313.50. Alennus on 16.50.

**Veloitusilmoituksella.** Kirjaa toimittajalle [veloitusilmoitus](/purchases/debit-notes/) ja valitse lasku kenttään `Purchase Invoice`:

- Rivi: sama kulutili kuin laskulla tai oma tilinsä, esimerkiksi ”Saadut alennukset”, jos haluat nähdä, paljonko säästät. `Unit price` 16.50, sama `Tax Code` ja `Amounts are tax inclusive` valittuna.

Laskun saldo laskee 313.50:een. Maksa se.

| Tili | Debet | Kredit |
|---|--:|--:|
| Ostovelat (toimittaja) | 16.50 | |
| Kulutili | | 15.00 |
| Maksettava vero | | 1.50 |

**Ilman veloitusilmoitusta.** Merkitse alennus itse maksulle toisena rivinä, jonka summa on negatiivinen:

| Rivi | Tili | Alv -koodi | Summa |
|---|---|---|--:|
| 1 | `Accounts payable` → toimittaja → lasku | | 330.00 |
| 2 | Kulutili | 10% | −16.50 |

Maksun loppusumma on 313.50, lasku on maksettu kokonaan ja kirjaukset ovat samat.

Jos laskulla oli rivejä eri verokannoilla, käytä yhtä alennusriviä verokantaa kohti.

::: warning Pienentääkö alennus veroa?
Useimmissa maissa käteisalennus alentaa hintaa, joten se pienentää myös vähennettävää veroa, kuten yllä. Joissakin maissa näin ei ole. Jätä silloin verokoodi pois alennusriviltä. Tarkista oman maasi sääntö.
:::

## Toimittaja antaa sinulle hyvityksen

Jos toimittaja pienentää velkaasi, kirjaa [veloitusilmoitus](/purchases/debit-notes/). Jos toimittaja palauttaa rahaa, kirjaa toimittajalta saatu kuitti tilille `Accounts payable`.

## Kuittaus asiakkaan saldoa vastaan

Kun sama osapuoli on sekä asiakas että toimittaja ja sovitte, että saldot kuitataan keskenään, käytä kirjanpitovientiä:

| Tili | Debet | Kredit |
|---|--:|--:|
| Ostovelat → toimittaja | 300.00 | |
| Myyntisaamiset → asiakas | | 300.00 |

## Maksujen suunnittelu

`Reports` → `Aged Payables` näyttää maksamattomat laskut iän mukaan. Välilehdellä `Purchase Invoices` voit lajitella sarakkeen `Due date` tai `Days overdue` mukaan.

## Pankkituonnin mukana saapuvat maksut

Jos maksat verkkopankista ja tuot tiliotteen, maksu saapuu luokittelemattomana. Luokittele se tilille `Accounts payable` → toimittaja. [Pankkisääntö](/banking/bank-rules/) voi tehdä sen niiden toimittajien osalta, joille maksat säännöllisesti.
