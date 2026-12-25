---
title: "Kirjanpito kymmenessä minuutissa"
navTitle: "Kirjanpito kymmenessä minuutissa"
description: "Koko kirjanpidon idea yhdellä sivulla niille, jotka eivät ole koskaan opiskelleet sitä. Mukana pieni leipomo, jota voit pyörittää itse."
sourceHash: "d15c51860822"
---
Sinun ei tarvitse olla kirjanpitäjä käyttääksesi Manageria. Tarvitset kuitenkin karkean kuvan siitä, mitä näytöllä olevat luvut tarkoittavat, koska Manager näyttää ne sinulle ensimmäisestä päivästä alkaen. Tämä sivu antaa sinulle sen kuvan.

## Mihin kirjanpito vastaa

Kirjanpito vastaa kahteen kysymykseen:

1. **Mikä yrityksen tilanne on juuri nyt?** Mitä sillä on, ja kenellä on siihen oikeus?
2. **Miten sillä meni jonkin kauden aikana?** Ansaitsiko se enemmän kuin kulutti?

Kummallakin kysymyksellä on oma raporttinsa. Ensimmäinen on **tase**. Toinen on **tuloslaskelma**. Managerissa molemmat ovat rinnakkain ensimmäisessä näkymässä, jonka näet, eli välilehdellä `Summary`.

## Viisi tililajia

Kaikki, mitä kirjaat, lajitellaan **tileille**. Tili on vain nimetty kasa, kuten ”rahat pankissa” tai ”vuokra”. Jokainen tili kuuluu yhteen viidestä lajista:

| Laji | Mitä siinä on | Esimerkkejä | Raportti |
|---|---|---|---|
| **Varat** | Mitä yrityksellä on | Rahat pankissa, asiakkaiden sinulle velkaa olevat rahat, varasto, laitteet | Tase |
| **Velat** | Mitä yritys on velkaa muille | Maksamattomat toimittajien laskut, lainat, valtion lukuun peritty vero | Tase |
| **Oma pääoma** | Mitä omistajille jää | Omistajien sijoittamat rahat ja yritykseen jätetty voitto | Tase |
| **Tulot** | Mitä yritys ansaitsi | Myynti, saadut korot | Tuloslaskelma |
| **Kulut** | Mitä yritys kulutti ansaitakseen sen | Vuokra, palkat, myytyjen tavaroiden hankintameno | Tuloslaskelma |

## Yksi sääntö

Kaikki, mitä yrityksellä on, on tullut jostakin. Joko joku lainasi sen, omistajat antoivat sen tai yritys ansaitsi sen. Siksi tämä pitää aina paikkansa:

**Varat = Velat + Oma pääoma**

Tätä lausetta kutsutaan kirjanpidon perusyhtälöksi. Sen vuoksi tase ”täsmää”. Sinun ei tarvitse saada sitä pitämään paikkaansa: jos jokainen tapahtuma kirjataan oikein, se ei voi olla epätosi.

Voitto kuuluu omistajille, joten **voitto on osa omaa pääomaa**. Kun yritys ansaitsee 100, sen varat kasvavat 100:lla ja niin kasvaa oma pääomakin. Tämä on näiden kahden raportin välinen yhteys.

## Jokainen tapahtuma koskee kahta tiliä

Koska yhtälön on pysyttävä totena, mikään ei voi muuttua vain yhdessä paikassa. Jos pankkiin tulee rahaa, siihen on aina syy: asiakas maksoi, laina saatiin tai omistaja sijoitti varoja. Jokaisen tapahtuman molempien puolten kirjaamista kutsutaan **kahdenkertaiseksi kirjanpidoksi**.

Näillä kahdella puolella on oudot nimet, **debet** ja **kredit**. Ajattele niitä toistaiseksi ”vasempana puolena” ja ”oikeana puolena”. Seuraava opas, [Debet ja kredit](/concepts/debits-and-credits/), selittää ne kunnolla.

## Kokeile: pyöritä leipomoa

Napsauta alla olevia tapahtumia missä tahansa järjestyksessä. Seuraa kahta asiaa: kirjausta, joka tehdään, ja kahta palkkia, jotka pysyvät aina yhtä pitkinä.

Esimerkki alkaa pienestä, viidellä tapahtumalla. Kun se on selvä, tuo sen yläreunan painikkeella ”+ Lisää” mukaan ensin kaksi raporttia, sitten laskulla myynti ja lainaaminen ja lopuksi varasto.

<div data-widget="ledger"></div>

Mitä kannattaa kokeilla:

Yksinkertaisessa versiossa:

- Napsauta `Owner puts in 10,000`. Rahaa on 10,000, eikä mitään ansaittu. **Saatu raha ei ole sama asia kuin tulo.**
- Napsauta `Buy an oven for 3,000`. Palkkien pituus ei muutu. **Pitkään kestävän hyödykkeen ostaminen ei ole kulu.** Se vaihtaa yhden omaisuuserän toiseen.
- Napsauta `Sell 400 of bread for cash` ja sitten `Pay 600 rent`. Tulo kasvattaa omistajien puolta, kulu pienentää sitä.

Kun olet lisännyt kaksi raporttia, toista nämä napsautukset ja katso, kumpaan raporttiin kukin tapahtuma päätyy.

Kun olet lisännyt laskulla myynnin ja lainat:

- Napsauta `Borrow 5,000 from the bank`. Rahat kasvavat, voitto ei. Lainaaminenkaan ei ole tuloa.
- Napsauta `Invoice a café 1,200 for cakes`. Voitto kasvaa, vaikka rahaa ei ole tullut. **Ansaitset tulon, kun teet myynnin, et silloin, kun sinulle maksetaan.**
- Napsauta `The café pays 1,200`. Rahat kasvavat. Voitto ei muutu.
- Napsauta `Owner takes out 500`. Rahat vähenevät. Voitto ei muutu. **Omistajan nostama raha ei ole kulu.**

Kun olet lisännyt varaston:

- Napsauta `Buy 800 of flour on credit`. Kulua ei vielä synny: jauhot ovat omaisuutta hyllylläsi.
- Napsauta `Invoice a café 1,200 for cakes`. Tällä kertaa myynti siirtää myös 500:n arvosta raaka-aineita hyllyltä kuluksi, joten voitto kasvaa 700, ei 1,200.

::: manager Miltä tämä näyttää Managerissa
Et koskaan kirjoita yllä olevan kaltaisia kirjauksia. Täytät kuitin, maksun, myyntilaskun tai ostolaskun, ja Manager tekee kirjauksen. Leipomon `Cash & cash equivalents`, `Accounts receivable` ja `Accounts payable` ovat tilejä, jotka Manager luo puolestasi. Katso [Näin Manager pitää kirjanpitoa puolestasi](/concepts/documents-not-journals/).
:::

## Sama esimerkki taulukkona

Jos luet mieluummin kuin napsauttelet, tässä on yksi reitti leipomon kuukauden läpi.

| Tapahtuma | Varat | Velat | Oma pääoma | Voitto tähän mennessä |
|---|--:|--:|--:|--:|
| Omistaja sijoittaa 10,000 | 10,000 | 0 | 10,000 | 0 |
| Pankista lainataan 5,000 | 15,000 | 5,000 | 10,000 | 0 |
| Ostetaan uuni 3,000:lla | 15,000 | 5,000 | 10,000 | 0 |
| Ostetaan jauhoja 800:lla laskulla | 15,800 | 5,800 | 10,000 | 0 |
| Kahvilaa laskutetaan 1,200 (kakkujen hankintameno 500) | 16,500 | 5,800 | 10,700 | 700 |
| Kahvila maksaa 1,200 | 16,500 | 5,800 | 10,700 | 700 |
| Maksetaan vuokraa 600 | 15,900 | 5,800 | 10,100 | 100 |

Jokaisella rivillä varat ovat yhtä suuret kuin velat ja oma pääoma yhteensä.

## Mitä kannattaa muistaa

- **Tase** on valokuva yhdeltä päivältä. **Tuloslaskelma** on elokuva jostakin kaudesta.
- Varat = Velat + Oma pääoma, aina.
- Voitto on oman pääoman kasvua, jonka yritys on itse ansainnut.
- Raha ja voitto ovat eri asioita. [Voitto ei ole rahaa](/concepts/profit-vs-cash/) selittää, miksi.
