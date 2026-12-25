---
title: "Vero tapahtumissa"
description: "Verokoodin asettaminen riville, veron sisältävät ja verottomat summat sekä se, miten valintaruutu eroaa asiakirjasta toiseen."
sourceHash: "faf4d62d41a2"
---
Kun sinulla on vähintään yksi [verokoodi](/tax/tax-codes/), tapahtumiesi riveille tulee sarake `Tax Code`. Valitse riville koodi, niin Manager laskee sen rivin veron.

## Veron kanssa vai ilman

Hinta voidaan ilmoittaa **ennen** veroa (”100 plus vero”) tai **veroineen** (”110 veroineen”). Kerrot Managerille, kumpaa lukua olet kirjoittamassa.

<div data-widget="tax"></div>

Laskelma, kun summa on 110 ja vero 10 %:

| Kirjoitat | Merkitys | Vero | Netto | Yhteensä |
|---|---|--:|--:|--:|
| 110, ilman veroa | 110 ennen veroa | 110 × 10% = 11.00 | 110.00 | 121.00 |
| 110, sisältää veron | 110 veroineen | 110 ÷ 110 × 10 = 10.00 | 100.00 | 110.00 |

Vero lasketaan ja pyöristetään rivikohtaisesti.

## Valintaruutu on eri asiakirjoissa erilainen

Tämä yllättää monet.

| Asiakirja | Summia käsitellään | Muuta valitsemalla |
|---|---|---|
| Tarjoukset, myyntitilaukset ja myyntilaskut; hyvityslaskut | **Verottomina** | `Amounts are tax inclusive` |
| Ostotarjoukset, ostotilaukset ja ostolaskut; veloitusilmoitukset | **Verottomina** | `Amounts are tax inclusive` |
| Kululaskelmat | **Verottomina** | `Amounts are tax inclusive` |
| Kuitit ja maksut | **Veron sisältävinä** | `Amounts are tax exclusive` |
| Kirjanpitoviennit | **Veron sisältävinä**, aina | – |

Perustelu: lasku rakennetaan yleensä verottomista hinnoista. Kuitti tai maksu lähtee summasta, joka pankkitilillä todella liikkui, ja se sisältää veron.

Jos toimit aina samalla tavalla, aseta valintaruutu kyseisen välilehden kohdassa `Form Defaults`.

::: warning Nimikkeiden hintoja ei muunneta
Varastonimikkeelle tai ei-varastotuotteelle tallennettu myyntihinta tai ostohinta täytetään sellaisenaan. Valintaruudun valitseminen tai tyhjentäminen ei laske sitä uudelleen. Päätä, sisältävätkö nimikkeidesi hinnat veron, ja aseta valintaruutu sen mukaan.
:::

## Mitä kirjataan

Nettosumma menee rivin tilille. Vero menee verokoodin tilille, tavallisesti tilille `Tax payable`.

Myynti 100 plus 10 % vero:

| Tili | Debet | Kredit |
|---|--:|--:|
| Myyntisaamiset | 110.00 | |
| Myyntilaskut | | 100.00 |
| Maksettava vero | | 10.00 |

Osto 100 plus 10 % vero:

| Tili | Debet | Kredit |
|---|--:|--:|
| Korjaukset | 100.00 | |
| Maksettava vero | 10.00 | |
| Ostovelat | | 110.00 |

Molempien jälkeen tilin `Tax payable` saldo on nolla: keräsit 10 ja maksoit 10.

## Rivit, joilla verokoodia ei pidä käyttää

- **Laskun maksaminen.** Kuitin tai maksun rivillä, joka kohdistuu tilille `Accounts receivable` tai `Accounts payable`, ei ole verokoodia. Vero käsiteltiin jo laskulla.
- **Raha, joka ei ole myyntiä eikä ostoa:** siirrot, lainat, omistajan rahat, palkat.
- **Maksu verottajalle.** Se on maksu tilille `Tax payable` ilman verokoodia.
- **Ostot, joiden veroa et voi vähentää.** Kirjaa koko summa ilman verokoodia, jolloin verosta tulee osa kulua.

## Osittain yksityiset kulut

Kun osa ostosta on omistajan yksityiskäyttöä, sen osan veroa ei yleensä voi vähentää. Jaa osto kahdelle riville: yrityksen osuus verokoodilla ja yksityinen osuus veroineen ilman verokoodia omistajalle kirjattuna.

::: example Polttoainetta 110:llä sisältäen 10 % veron, puolet yksityiskäyttöä
Kirjataan maksulle, jossa summat sisältävät veron:

| Rivi | Tili | Summa | Verokoodi |
|---|---|--:|---|
| Yrityksen osuus | Ajoneuvokulut | 55.00 | GST 10% |
| Yksityinen osuus | Omistajan pääomatili, yksityisottoina | 55.00 | Ei mikään |

| Tili | Debet | Kredit |
|---|--:|--:|
| Ajoneuvokulut | 50.00 | |
| Maksettava vero | 5.00 | |
| Pääomatilit (omistaja) | 55.00 | |
| Käteinen ja käteisen vastineet | | 110.00 |

Verosta 10 vähennetään vain 5, ja veroraportit näyttävät 50:n oston.
:::

Sama jako toimii ostolaskulla tai kululaskelmalla. Kysy kirjanpitäjältäsi, mikä osuus on sallittu.

## Vero kirjanpitovienneissä

Jos kirjanpitoviennin rivin pitää näkyä veroraporteissa, anna sille verokoodi. Summan katsotaan sisältävän veron, ja Manager erottaa veron siitä. Kerro kohdassa `For tax purposes, this is`, lasketaanko rivi myynniksi vai ostoksi.

## Eri verokantoja samassa asiakirjassa

Jokaisella rivillä on oma verokoodinsa, joten samalla laskulla voi olla yleisen verokannan, alennetun verokannan ja nollaverokannan rivejä.

## Verosarake tulostetuissa asiakirjoissa

Valitse asiakirjassa `Show tax amount column`, niin jokaisen rivin vero tulostetaan. Kunkin verokoodin loppusummat tulostetaan alaosaan.

## Maksuperusteinen vero

Jos ilmoitat veron silloin, kun saat maksun, etkä silloin, kun laskutat, kirjaat kaiken silti samalla tavalla. Valitse veroraporteissa kohtaan `Accounting method` arvo `Cash basis`. Katso [Veroraportit](/tax/tax-reports/).
