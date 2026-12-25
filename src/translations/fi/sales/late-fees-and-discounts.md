---
title: "Myöhästymismaksut ja käteisalennukset"
description: "Veloita myöhässä maksavia asiakkaita ja palkitse etuajassa maksavia."
sourceHash: "6f0ed76f5a3a"
---
## Myöhästymismaksut

Myöhästymismaksu on lisäveloitus erääntyneestä laskusta. Managerissa se on oma pieni asiakirjansa, joka kasvattaa asiakkaan velkaa kyseisestä laskusta.

### Ota käyttöön

1. Ota `Late Payment Fees` -välilehti käyttöön kohdasta `Customize`.
2. Valitse jokaisella laskulla, josta maksuja pitää kertyä, `Late payment fees` ja syötä kuukausittainen prosentti. Jos haluat sen jokaiseen uuteen laskuun, aseta se myyntilaskujen kohdassa `Form Defaults`.

### Veloita maksut

Manager ei lisää maksuja huomaamattasi. Se laskee, mitkä maksut ovat tulleet veloitettaviksi, ja kysyy sinulta.

1. Avaa `Late Payment Fees` -välilehti. Jos maksuja on veloitettavana, Manager näyttää ilmoituksen ja odottavien maksujen lukumäärän.
2. Avaa odottavien luettelo. Jokainen rivi on erääntynyt lasku ja Managerin sille laskema maksu.
3. Rastita ne, jotka haluat veloittaa, ja napsauta `New Late Payment Fee`.

Näin maksu lasketaan:

- Ensimmäinen maksu tulee veloitettavaksi laskun eräpäivää seuraavana päivänä.
- Jokainen myöhempi maksu tulee veloitettavaksi kuukauden kuluttua edellisestä.
- Summa on laskun senhetkinen avoin saldo kerrottuna kuukausiprosentilla.

::: example Maksut kertautuvat
Laskusta, jonka summa on 100.00, veloitetaan 1.5 % kuukaudessa. Eräpäivää seuraavana päivänä Manager ehdottaa 1.50:n maksua, ja avoimeksi saldoksi tulee 101.50. Kuukautta myöhemmin lasku on yhä maksamatta, joten seuraava maksu on 1.5 % 101.50:stä eli 1.52. Jokainen maksu lasketaan velasta, johon sisältyvät aiemmat maksut.
:::

Hyödyllisiä yksityiskohtia:

- **Yksi maksu laskua kohti kerrallaan.** Jos lasku on useita kuukausia myöhässä, odottavien luettelo näyttää vain sen seuraavan maksun. Luo se, niin luettelo näyttää sitä seuraavan. Toista, kunnes mitään ei ole odottamassa. Tämä on tarpeen, koska jokainen maksu riippuu edellisestä.
- **Lyhyet kuukaudet.** ”Kuukautta myöhemmin” noudattaa kalenteria. Maksua, jonka päiväys on 31. lokakuuta, seuraa 30. marraskuuta ja sitten 30. joulukuuta.
- **Aika lasketaan laskun viimeisimmästä maksusta**, myös käsin syöttämästäsi. Tälle päivälle päivätty käsin syötetty maksu siirtää seuraavan automaattisen maksun kuukauden päähän tästä päivästä.
- **Maksetusta laskusta ei kerry enempää.** Maksut loppuvat, kun avoin saldo on nolla.
- Laskusta, jolle on merkitty `Closed invoice`, ei enää synny maksuja.

::: tip Sopiminen pienemmästä summasta
Jos sovit pienemmästä maksusta saadaksesi vanhan laskun maksetuksi, poista jo veloitetut maksut `Late Payment Fees` -välilehdellä, syötä sovittu summa käsin yhtenä maksuna ja poista laskulta valinta `Late payment fees`, jottei uusia ehdoteta.
:::

Voit myös syöttää maksun käsin: `New Late Payment Fee` ja sitten `Date`, `Customer`, `Sales Invoice` ja `Amount`.

### Mitä se tekee

| Tili | Debet | Kredit |
|---|--:|--:|
| Myyntisaamiset (asiakas, kyseinen lasku) | 15.00 | |
| Myöhästymismaksut (tulot) | | 15.00 |

Laskun avoin saldo kasvaa maksun verran. Manager lisää tulotilin `Late payment fees` tilikarttaasi. Voit nimetä sen uudelleen tai siirtää sen toiseen ryhmään kohdassa `Settings` → `Chart of Accounts`.

## Käteisalennukset

Käteisalennus eli varhaisen maksun alennus on tarjous: maksa tietyn päivien määrän kuluessa, niin maksat vähemmän.

### Tarjoa alennus

Valitse laskulla `Early payment discount`. Syötä alennus prosentteina tai summana ja päivien lukumäärä kenttään `If paid within`.

Tarjous tulostuu laskuun. Kirjanpidossasi ei vielä muutu mikään, koska et tiedä, käyttääkö asiakas tarjouksen.

Päivät lasketaan laskun päiväyksestä. Prosentti lasketaan laskun loppusummasta veroineen.

Tämä ei ole sama asia kuin rivien `Discount`-sarake. Rivialennus alentaa hintaa kaikille ja heti. Käteisalennus on ehdollinen ja koskee koko laskua.

### Kun asiakas käyttää alennuksen

Asiakas maksaa alennetun summan ajoissa. Kirjaa kuitti sille summalle, jonka todella sait.

Laskulle jää nyt pieni saldo: alennus. Manager huomaa, että lasku maksettiin alennusajan kuluessa, ja näyttää sen odottavana alennuksena `Credit Notes`-välilehdellä. Avaa odottavien luettelo, rastita lasku ja napsauta `New Credit Note`. Hyvityslasku kuittaa jäljellä olevan saldon ja pienentää tulojasi alennuksen verran.

Alennuksen saadakseen asiakkaan on täytynyt maksaa määräpäivään mennessä kaikki paitsi alennus. Pienempi osasuoritus ei oikeuta siihen.

::: example
Lasku, jonka summa on 300.00 ja vero 10 %, on yhteensä 330.00, ja se tarjoaa 5 %:n alennuksen, jos maksu tulee 10 päivän kuluessa. Alennus on 16.50.

Asiakas maksaa 313.50 päivänä 8. Kirjaat laskulle 313.50:n kuitin, jolloin maksettavaksi jää 16.50. Manager näyttää laskun odottavana alennuksena. `New Credit Note` luo tämän:

| Tili | Debet | Kredit |
|---|--:|--:|
| Myyntilaskut | 15.00 | |
| Maksettava vero | 1.50 | |
| Myyntisaamiset (asiakas, kyseinen lasku) | | 16.50 |

Laskun tila on nyt `Paid in full`.
:::

Hyvityslaskun päiväys on sen luontipäivä. Se käyttää samoja tilejä ja alv-koodeja kuin laskun rivit ja jakaa alennuksen niille samassa suhteessa, joten sekä tulot että vero pienenevät.

::: warning Alennuksen vero
Useimmissa maissa käteisalennus pienentää veron perustetta, ja niin hyvityslasku tekee. Joissakin maissa vero on maksettava täydestä hinnasta. Jos tämä koskee sinua, muokkaa hyvityslaskua ja poista sen riveiltä verokoodi, jolloin koko alennus vähennetään tuloista. Kysy kirjanpitäjältäsi, kumpi sääntö koskee sinua.
:::

### Kun asiakas maksaa myöhässä

Asiakas on velkaa koko summan. Jos asiakas maksoi silti alennetun summan, lasku jää osittain maksamatta. Peri erotus tai tee siitä hyvityslasku käsin.
