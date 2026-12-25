---
title: "Ennakonpidätys"
description: "Kun asiakkaiden on pidätettävä osa sinulle maksettavasta summasta ja maksettava se valtiolle, tai kun sinun on tehtävä samoin toimittajille."
sourceHash: "342a3184fd9f"
---
Joissakin maissa laskun maksajan on pidätettävä maksusta tietty prosenttiosuus ja maksettava se verottajalle toimittajan puolesta. Toimittaja saa vähemmän rahaa ja todistuksen, jolla hän voi vaatia veron hyvitettäväksi.

Tämä on eri asia kuin myyntivero, arvonlisävero tai GST, jotka käsitellään [verokoodeilla](/tax/tax-codes/). Jos ennakonpidätystä ei ole käytössä siellä, missä toimit, ohita tämä sivu.

Se on eri asia myös kuin työntekijöiden palkasta pidätettävä vero, joka on vähennys [palkkalaskelmalla](/payroll/payslips/).

Manager käsittelee molemmat suunnat.

| Suunta | Kuka pidättää | Asetus |
|---|---|---|
| Saatava | Asiakkaasi pidättävät siitä, mitä he maksavat sinulle | `Withholding tax receivable` |
| Velka | Sinä pidätät siitä, mitä maksat toimittajille | `Withholding tax payable` |

## Ota käyttöön

Siirry kohtaan `Settings` → `Withholding tax` ja valitse toinen tai molemmat. Kumpikin lisää oman tasetilinsä ja laskuille valintaruudun `Withholding tax`.

Ennakonpidätys kirjataan vain laskuilla. Kuitissa tai maksussa tätä valintaruutua ei ole, joten myynti, johon liittyy ennakonpidätys, on kirjattava myyntilaskuna, vaikka se maksettaisiin heti.

## Kun asiakkaat pidättävät sinulta

### Laskulla

Valitse myyntilaskulla `Withholding tax` ja syötä `Rate` prosentteina tai `Amount`.

`Rate` lasketaan laskun loppusummasta, johon sisältyy myös laskun mahdollinen myyntivero, arvonlisävero tai GST. Jos sääntösi on toinen, esimerkiksi prosenttiosuus verottomasta summasta tai eri prosentit eri riveille, laske luku itse ja syötä se kenttään `Amount`.

Laskun loppusumma ei muutu. Pidätetty osa otetaan pois siitä, mitä asiakas on sinulle velkaa, ja siirretään erilliseen, myös asiakaskohtaiseen saldoon: `Withholding tax receivable`.

::: example
Lasku 1,000. Asiakkaan on pidätettävä 10 %.

| Tili | Debet | Kredit |
|---|--:|--:|
| Myyntisaamiset (asiakas) | 900.00 | |
| Pidätysverosaatava (asiakas) | 100.00 | |
| Myyntilaskut | | 1,000.00 |

Asiakas maksaa sinulle 900, ja lasku on kokonaan maksettu.
:::

Välilehdellä `Customers` on sarake `Withholding tax receivable`, joka näyttää, paljonko kukin asiakas on pidättänyt ilman, että siitä on vielä saatu todistusta.

[Hyvityslaskussa](/sales/credit-notes/) on sama valintaruutu `Withholding tax`. Käytä sitä, kun hyvität laskun, josta on pidätetty veroa, jotta myös pidätetty määrä pienenee.

### Kun todistus saapuu

Asiakas antaa sinulle todistuksen siitä, että hän on maksanut summan 100 verottajalle.

Nopein tapa on välilehdeltä `Customers`: napsauta asiakkaan lukua sarakkeessa `Withholding tax receivable` ja sitten `New Receipt`. Asiakas on valmiiksi täytetty. Syötä `Date`, `Amount` ja kenttään `Description` esimerkiksi todistuksen numero.

Tai ota välilehti `Withholding Tax Receipts` käyttöön painikkeella `Customize` ja napsauta `New Withholding Tax Receipt`. Välilehti luettelee kaikki kirjaamasi todistukset.

| Tili | Debet | Kredit |
|---|--:|--:|
| Ennakonpidätys | 100.00 | |
| Pidätysverosaatava (asiakas) | | 100.00 |

`Withholding tax` on omaisuuserä: puolestasi jo maksettua veroa, jonka voit vähentää omasta verolaskustasi. Tili ilmestyy, kun olet kirjannut ensimmäisen ennakonpidätyksen kuittisi.

### Kun käytät hyvityksen veroilmoituksessasi

Hyvitystä vaaditaan veroilmoituksessa, ei Managerissa. Tyhjennä sen jälkeen vaatimasi määrä [kirjanpitoviennillä](/accountants/journal-entries/), joka kirjataan tilin `Withholding tax` kreditiin. Se, mitä tiliä veloitetaan, riippuu siitä, kenen veroa sillä maksettiin:

| Vero on | Debet |
|---|---|
| Yrityksen veroa, kuten yhteisön tuloveroa | Verokulu- tai verovelkatili, jota se pienentää |
| Omistajan henkilökohtaista tuloveroa, kuten yksityisellä elinkeinonharjoittajalla tai henkilöyhtiössä | Omistajan pääomatili, yksityisottoina |

| Tili | Debet | Kredit |
|---|--:|--:|
| Tuloverot | 100.00 | |
| Ennakonpidätys | | 100.00 |

Kirjanpitäjäsi kertoo, kumpi koskee sinua.

## Kun sinä pidätät toimittajilta

### Ostolaskulla

Kirjaa ostolasku täydestä määrästään tavallisine tileineen ja verokoodeineen. Valitse sitten `Withholding tax` ja syötä prosentti tai summa. Ennakonpidätys ei ole sinun kulusi: kulu pysyy täytenä summana, ja vain velkasi toimittajalle pienenee.

::: example
Toimittajan lasku 2,000. Sinun on pidätettävä 5 %.

| Tili | Debet | Kredit |
|---|--:|--:|
| Konsulttipalkkiot | 2,000.00 | |
| Ostovelat (toimittaja) | | 1,900.00 |
| Ennakonpidätys maksettavaksi (toimittaja) | | 100.00 |

Maksat toimittajalle 1,900.
:::

Välilehdellä `Suppliers` on sarake `Withholding tax payable`.

### Maksaminen verottajalle

Napsauta välilehdellä `Suppliers` toimittajan lukua sarakkeessa `Withholding tax payable` ja sitten `New Payment`. Maksu avautuu niin, että siinä on valmiiksi täytettynä rivi tilille `Withholding tax payable`, toimittaja ja maksettava määrä. Valitse pankkitili ja tallenna.

Voit aloittaa myös välilehdeltä `Payments`: valitse rivillä tili `Withholding tax payable` ja sitten toimittaja.

| Tili | Debet | Kredit |
|---|--:|--:|
| Ennakonpidätys maksettavaksi (toimittaja) | 100.00 | |
| Käteinen ja käteisen vastineet | | 100.00 |

Tämä ei muuta sitä, mitä olet toimittajalle velkaa. Maksa hänelle loput 1,900 tavalliseen tapaan.

Jos sinun on annettava toimittajille todistus tai lueteltava heidät veroilmoituksessa, sarakkeen `Withholding tax payable` kunkin luvun takana oleva näkymä luettelee jokaisen kyseiseltä toimittajalta pidätetyn ja maksetun määrän.

## Paikallisesti tarkistettavat asiat

Prosentit, se, mitä maksuja pidätys koskee, se, lasketaanko prosentti ennen myyntiveroa vai sen jälkeen, ja se, miltä todistukset näyttävät, riippuvat kaikki maastasi. Kysy kirjanpitäjältäsi tai verottajalta, ja syötä `Amount` kentän `Rate` sijaan, kun laskelma ei ole yksinkertainen prosenttiosuus laskusta.
