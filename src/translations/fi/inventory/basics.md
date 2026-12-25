---
title: "Varaston perusteet"
description: "Mikä varastonimike on, miten se luodaan ja mitä tapahtuu, kun ostat ja myyt sitä."
sourceHash: "8b1343ea0c40"
---
Varastonimike on jotakin fyysistä, jota ostat tai valmistat, pidät varastossa ja myyt. Manager seuraa siitä kahta asiaa: **kuinka monta** sinulla on ja **mitä ne ovat maksaneet sinulle**.

Käytä varastonimikkeitä, kun sinun täytyy tietää määrät tai kunkin tuotteen kate. Jos myyt vain palveluja tai ostat tavaroita ja käytät ne saman tien, et tarvitse niitä. Toistuvasti laskutettavia palveluja ja maksuja varten on ei-varastotuotteita: katso [Myyntilaskut](/sales/sales-invoices/).

## Ajatus yhdessä kappaleessa

Varaston ostaminen ei ole kulu. Siinä raha vaihtuu tavaraan, ja tavara on taseessasi tilillä `Inventory on hand`. Kun myyt nimikkeen, tapahtuu kaksi asiaa: myyntihinta on tuloa (`Inventory - sales`), ja nimikkeen hankintameno siirtyy tililtä `Inventory on hand` kuluksi (`Inventory - cost`). Erotus on myynnistä saamasi myyntikate.

## Luo nimike

Ota `Inventory Items` käyttöön kohdasta `Customize`. Avaa välilehti ja napsauta `New Inventory Item`.

| Kenttä | Mitä se tekee |
|---|---|
| `Item code` | Valinnainen. Varastokoodi tai SKU. Näytetään muodossa ”koodi - nimi”. Älä käytä sarjanumeroita: jokaisesta kappaleesta tulisi oma nimikkeensä |
| `Item name` | Nimikkeen nimi asiakirjoissa |
| `Unit Name` | Valinnainen: kpl, laatikko, kg, metri. Tulostetaan määrien perään. Nimikkeellä on yksi yksikkö, joten osta, myy ja laske se tässä yksikössä |
| `Valuation method` | Merkintä, joka kertoo käyttämäsi menetelmän. Katso kohdasta [Varaston kustannuslaskenta](/inventory/costing/), miten Manager laskee kustannuksen |
| `Division` | Jos käytät osastoja |
| `Control account` | Jos olet luonut varastolle omia kontrollitilejä |
| `Reorder point` | Valitse tämä, kun haluat asettaa kentän `Qty desired`: tason, jonka haluat pitää varastossa. Manager kertoo sitten, kuinka monta kannattaa tilata |
| `Custom income account` | Valitse tämä, kun haluat ohjata nimikkeen myynnit muulle tilille kuin `Inventory - sales` |
| `Custom expense account` | Valitse tämä, kun haluat ohjata nimikkeen myynnin kustannukset muulle tilille kuin `Inventory - cost` |
| `Autofill` → `Line description` | Teksti, joka lisätään riville, kun nimike valitaan |
| `Autofill` → `Purchases` → `Unit price` | Tavallinen ostohintasi |
| `Autofill` → `Sales` → `Unit price` | Tavallinen myyntihintasi |
| `Autofill` → `Tax Code` | Riville lisättävä verokoodi |
| `Hide item name on printed documents` | Tulostaa vain koodin |
| `Inactive` | Piilottaa nimikkeen, jota et enää myy |

Jos muutat nimikkeen automaattisesti täytettäviä hintoja tai tekstiä myöhemmin, muutos koskee vain uusia asiakirjoja. Jo syöttämiesi asiakirjojen luvut säilyvät ennallaan.

Uudella nimikkeellä ei ole määrää. Syötä jo varastossa oleville tavaroille alkusaldo: katso [Alkusaldot](/accountants/starting-balances/).

Kun lisäät ensimmäisen nimikkeesi, tilikarttaasi ilmestyy neljä tiliä:

| Tili | Laji | Sisältö |
|---|---|---|
| `Inventory on hand` | Varat | Omistamasi varaston hankintameno |
| `Inventory - sales` | Tulot | Varastonimikkeiden myynnit |
| `Inventory - cost` | Kulut | Myymiesi nimikkeiden hankintameno |
| `Negative inventory clearing` | Varat | Yleensä tyhjä. Katso [Varasto-ongelmat](/inventory/troubleshooting/) |

## Osta varastoa

Valitse nimike ostolaskun riville (tai maksun riville, jos maksat heti). Syötä määrä ja maksamasi hinta.

Ostetaan 10 kappaletta hintaan 5.00:

| Tili | Debet | Kredit |
|---|--:|--:|
| Varastosaldo | 50.00 | |
| Ostovelat | | 50.00 |

Kulua ei vielä synny.

## Myy varastoa

Valitse nimike myyntilaskun riville (tai kuitin riville, jos kyse on käteismyynnistä). Syötä määrä ja myyntihinta.

Myydään 4 kappaletta hintaan 12.00, ja ne ovat maksaneet 5.00 kappaleelta:

| Tili | Debet | Kredit |
|---|--:|--:|
| Myyntisaamiset | 48.00 | |
| Varasto - myynti | | 48.00 |
| Varasto - kustannus | 20.00 | |
| Varastosaldo | | 20.00 |

Myyntikate: 28.00. Jälkimmäistä riviparia et koskaan kirjoita itse. Manager lisää ne ja käyttää nimikkeen myyntipäivän yksikkökustannusta.

::: warning Kaksi asiaa, jotka sinun on tehtävä, jotta tämä toimii
**1. Kerro Managerille, milloin tavarat fyysisesti saapuvat ja lähtevät.** Lasku muuttaa sen, kuka tavarat omistaa. Se ei siirrä niitä hyllyllesi tai hyllyltäsi, ellet valitse ruutua `Also acts as goods receipt` (ostolaskut) tai `Also acts as delivery note` (myyntilaskut) tai syötä erikseen tavaroiden vastaanottoja ja lähetysluetteloita. Katso [Managerin seuraamat määrät](/inventory/quantities/).

**2. Pidä yksikkökustannukset ajan tasalla.** Myynnin kustannus saadaan nimikkeen yksikkökustannuksesta, ja yksikkökustannukset päivittyvät, kun ajat toiminnon `Inventory Cost Correction`. Jos nimikkeellä ei ole yksikkökustannusta, sen myynnit kirjataan nollakustannuksella. Katso [Varaston kustannuslaskenta](/inventory/costing/).
:::

## Palautukset ja vaihdot

Kun laskuttamasi asiakas palauttaa tavaroita, palautus kirjataan [hyvityslaskulla](/sales/credit-notes/). Kun palautat tavaroita toimittajalle, joka on laskuttanut sinua, palautus kirjataan [veloitusilmoituksella](/purchases/debit-notes/).

Kun laskua ei ole, koska tavarat maksettiin heti, voit kirjata vaihdon yhdellä asiakirjalla. Anna kullekin nimikkeelle oma rivinsä ja syötä palautettavalle nimikkeelle **negatiivinen** määrä.

| Kuka | Asiakirja | Positiivinen määrä | Negatiivinen määrä |
|---|---|---|---|
| Asiakas vaihtaa nimikkeen | Kuitti | Nimike, jonka asiakas ottaa | Nimike, jonka asiakas tuo takaisin |
| Vaihdat nimikkeen toimittajan kanssa | Maksu | Nimike, jonka saat | Nimike, jonka lähetät takaisin |

Käytä palautettavalla nimikkeellä samaa hintaa ja verokoodia kuin alkuperäisessä myynnissä tai ostossa. Loppusumma on hintojen erotus. Negatiivinen loppusumma tarkoittaa, että raha kulkee toiseen suuntaan: kuitilla palautat rahaa asiakkaalle.

::: example
Asiakas, joka maksoi lampusta 195 käteisellä, tuo sen takaisin ja ottaa tilalle lamppusarjan, jonka hinta on 87. Syötä kuitti, jossa on kaksi riviä: lamppusarja, määrä 1, hinta 87, ja lamppu, määrä −1, hinta 195. Loppusumma on −108 eli summa, jonka annat takaisin. Lamppujen määrä kasvaa yhdellä ja lamppusarjojen määrä pienenee yhdellä.
:::

Käytä asiakkaalle kuittia ja toimittajalle maksua, älä toisin päin. Kuitti käsittelee rivinsä myynteinä, joten palautettu nimike peruu tulon ja myynnin kustannuksen. Maksu käsittelee rivinsä ostoina, joten palautettu nimike poistuu tililtä `Inventory on hand` syöttämälläsi hinnalla.

## Näin luet Varastonimikkeet-välilehteä

Luettelo alkaa näillä sarakkeilla:

| Sarake | Merkitys |
|---|---|
| `Item name` | |
| `Qty owned` | Kuinka monta omistat |
| `Average cost` | `Total cost` ÷ `Qty owned` |
| `Total cost` | Mitä omistamasi varasto on maksanut sinulle. Tämän sarakkeen summa on tilisi `Inventory on hand` saldo |

Määräsarakkeita on paljon muitakin. Lisää niitä painikkeella `Edit columns`. Ne kaikki selitetään kohdassa [Managerin seuraamat määrät](/inventory/quantities/).

Napsauta mitä tahansa lukua, niin näet sen taustalla olevat tapahtumat.

## Yksinkertainen ja toimiva käyttöönotto

Pienelle kaupalle tai kauppiaalle, joka ei tarvitse lähetysluetteloita eikä tavaroiden vastaanottoja:

1. Ota käyttöön `Inventory Items`, `Suppliers` ja `Purchase Invoices` sekä `Customers` ja `Sales Invoices`, jos myyt laskulla.
2. Valitse ostolaskujen kohdassa `Form Defaults` ruutu `Also acts as goods receipt`. Valitse myyntilaskujen kohdassa `Form Defaults` ruutu `Also acts as delivery note`.
3. Luo nimikkeesi myyntihintoineen.
4. Syötä ostot ja myynnit sitä mukaa kuin ne tapahtuvat.
5. Aja `Inventory Cost Correction` kerran kuukaudessa tai ennen kuin tarkastelet tulosta.
6. Inventoi varastosi silloin tällöin ja kirjaa erotus alas. Katso [Sijainnit, siirrot ja alaskirjaukset](/inventory/locations-and-write-offs/).

## Raportit

| Raportti | Näyttää |
|---|---|
| `Inventory Value Summary` | Kustakin nimikkeestä jaksolta: alkuarvo, ostot, tuotanto, oikaisut, myynnin kustannukset, loppuarvo |
| `Inventory Quantity Summary` | Saman kappalemäärinä |
| `Inventory Profit Margin` | Kunkin nimikkeen myynnin, myynnin kustannukset, katteen ja kateprosentin |
| `Inventory Price List` | Myyntihintasi |
| `Inventory Quantity by Location` | Varastossa olevan määrän kussakin sijainnissa |
