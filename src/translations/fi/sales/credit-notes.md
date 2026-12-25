---
title: "Hyvityslaskut ja rahanpalautukset"
description: "Pienennä asiakkaan velkaa palautusten, virheiden tai alennusten vuoksi ja palauta rahaa."
sourceHash: "d6652e82c708"
---
Hyvityslasku on laskun vastakohta. Se pienentää asiakkaan velkaa sinulle ja pienentää tulojasi samalla summalla. Käytä sitä, kun

- asiakas palauttaa tavaroita,
- laskutit liikaa,
- sovit alennuksesta laskutuksen jälkeen tai
- laskua ei olisi pitänyt tehdä ja asiakas on jo saanut sen.

Ota `Credit Notes` käyttöön kohdasta `Customize`.

## Luo hyvityslasku

Nopeimmin se käy laskulta: avaa lasku ja valitse `Copy to` → `New Credit Note`. Manager kopioi asiakkaan ja rivit ja linkittää hyvityslaskun laskuun. Poista rivit, joita ei hyvitetä, ja korjaa määrät tai hinnat.

Tai napsauta `Credit Notes`-välilehdellä `New Credit Note`.

| Kenttä | Mitä syötetään |
|---|---|
| `Issue date` | Hyvityksen päivämäärä |
| `Reference` | Hyvityslaskun numero |
| `Customer` | Ketä hyvitetään |
| `Sales Invoice` | Lasku, johon hyvitys liittyy. Jätä kenttään `Automatic`, niin Manager kohdistaa hyvityksen asiakkaan vanhimpiin laskuihin |
| Rivit | Mitä hyvitetään: sama nimike tai tili, määrä ja hinta kuin laskulla |
| `Amounts are tax inclusive` | Kuten laskulla |
| `Also acts as delivery note` | Palautetuille varastonimikkeille: tavarat palaavat varastoon tällä hyvityslaskulla |

Syötä määrät ja summat positiivisina lukuina. Hyvityslasku tarkoittaa jo itsessään ”miinusta”.

::: tip Hinnanalennus, kun mitään ei palauteta
Jos annat alennusta varastonimikkeestä ja asiakas pitää tavarat, jätä rivin `Qty` tyhjäksi ja syötä alennuksen määrä kenttään `Unit price`. Kun määrää ei ole, hyvityslasku pienentää tuloja eikä koske varastoon.
:::

Jos käytät lähetysluetteloita etkä valitse `Also acts as delivery note`, kirjaa tavaroiden palautus [lähetysluettelolla](/sales/delivery-notes/), jossa `Qty` on negatiivinen.

## Mitä se tekee

Hyvityslasku, jonka summa on 200 ja vero 10 %:

| Tili | Debet | Kredit |
|---|--:|--:|
| Myyntilaskut | 200.00 | |
| Maksettava vero | 20.00 | |
| Myyntisaamiset (asiakas) | | 220.00 |

- Jos lasku on maksamatta, sen avoin saldo pienenee 220:lla.
- Jos lasku oli jo maksettu, asiakkaalla on nyt tilillään 220:n hyvitys. Asiakkaan tilaksi tulee `Overpaid`.

Varastonimikkeiden osalta palautetut tavarat palaavat tilille `Inventory on hand` ja myyntikustannus peruutetaan.

## Palauta rahat

Jos asiakkaalla on hyvitystä ja hän haluaa rahat takaisin eikä säästää hyvitystä seuraavaan kertaan, kirjaa maksu:

1. `Payments` → `New Payment`.
2. `Payee`: `Customer`, ja valitse asiakas.
3. Rivi: `Account` `Accounts receivable`, sitten asiakas. Summa: palautettava määrä.
4. `Create`.

Asiakkaan saldo palaa nollaan. Syötä summa positiivisena lukuna. Jos palautus kuuluu yhteen laskuun, valitse se kentässä `Invoice`; muuten jätä kenttään `Automatic`.

::: warning Maksu vain siirtää rahaa
Palautusmaksu tilille `Accounts receivable` ei pienennä tulojasi eikä verojasi eikä palauta tavaroita varastoon. Sen tekee hyvityslasku. Jos asiakkaalle kuuluu rahanpalautus tavarapalautuksen tai liikalaskutuksen vuoksi, tee ensin hyvityslasku ja maksa sitten sen synnyttämä hyvitys asiakkaalle.
:::

## Käteismyynnin hyvittäminen

Myynti, joka on kirjattu kuitilla ilman laskua, ei koskaan kulkenut tilin `Accounts receivable` kautta, joten hyvityslaskulla ei ole mitään pienennettävää. Peruuta myynti samalla tavalla kuin se kirjattiin: kuitilla, negatiivisin luvuin.

1. Avaa alkuperäinen kuitti ja napsauta `Clone`, tai luo uusi valitsemalla `New Receipt`.
2. Jätä yksi rivi kutakin hyvitettävää asiaa kohti. Valitse riveille sama `Item` tai `Account` ja sama `Tax Code` kuin myynnissä.
3. Muuta `Qty` negatiiviseksi tavaroille, jotka palautuvat. Jos saraketta `Qty` ei ole, valitse `Column` → `Qty`. Jos annat alennusta eikä mitään palauteta, jätä `Qty` tyhjäksi ja syötä summa negatiivisena lukuna.
4. `Create`. Kuitin loppusumma on negatiivinen: rahaa lähtee pankkitililtä, ja tulot ja vero pienenevät.

::: warning Älä hyvitä nimikemyyntejä maksulla
Maksussa varastonimike tarkoittaa, että ostat sitä. Näin syötetty palautus käsitellään ostona: se ei peruuta myyntiä eikä sen kustannusta, ja se muuttaa nimikkeen keskihintaa. Kuitti, jossa määrä on negatiivinen, käsitellään käänteisenä myyntinä. Tavarat palaavat tilille `Inventory on hand` ja myyntikustannus peruutetaan.
:::

Jos käteisostaja on perustettu myös asiakkaaksi ja ottaa mieluummin hyvityksen tililleen kuin rahat takaisin, voit tehdä sen sijaan hyvityslaskun.

## Mitä käyttää milloinkin

| Tilanne | Toimi näin |
|---|---|
| Laskussa on virhe eikä sitä ole lähetetty | Muokkaa laskua |
| Lasku on lähetetty ja osa siitä on peruutettava | Hyvityslasku siitä osasta |
| Lasku on lähetetty ja se on kokonaan väärin | Hyvityslasku koko summasta ja sitten uusi, oikea lasku |
| Hyvitetään käteismyynti, josta ei ole laskua | Negatiivinen kuitti. Katso [Käteismyynnin hyvittäminen](#refunding-a-cash-sale) |
| Asiakas maksoi vahingossa liikaa | Ei hyvityslaskua. Ylisuoritus on jo hyvitys. Palauta se maksulla tai jätä se seuraavaa laskua varten |
| Asiakas ei tule koskaan maksamaan | Hyvityslasku, jos verosäännöt sallivat veron hakemisen takaisin; muuten luottotappio [kirjanpitoviennillä](/accountants/journal-entries/) |
