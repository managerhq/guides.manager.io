---
title: "Pankkisäännöt"
description: "Opeta Manager luokittelemaan tuodut pankkitapahtumat puolestasi niiden kuvauksissa olevien sanojen perusteella."
sourceHash: "aab639849be3"
---
Pankkisääntö sanoo: ”kun tuotu tapahtuma näyttää tältä, luokittele se näin”. Kun olet rakentanut sääntöjä muutaman kuukauden ajan, suurin osa jokaisesta tuonnista luokittuu itsestään.

Säännöt koskevat vain tuotuja, luokittelemattomia tapahtumia. Ne eivät koskaan muuta tapahtumia, jotka olet kirjannut käsin tai jo luokitellut.

## Luo sääntö

Helpoiten se käy luokittelemattomien tapahtumien luettelosta: luo sääntö painikkeella, joka on sellaisen tapahtuman vieressä, jolle ei löydy sopivaa sääntöä. Manager täyttää kuvauksen puolestasi.

Voit myös siirtyä kohtaan `Settings` → `Bank Rules`. Siellä on kaksi luetteloa: `Receipt Rules` saapuvalle rahalle ja `Payment Rules` lähtevälle rahalle. Napsauta `New Receipt Rule` tai `New Payment Rule`.

### Ehdot

Sääntö osuu tapahtumaan vain, jos kaikki ehdot täyttyvät.

| Ehto | Merkitys |
|---|---|
| `If bank account is:` | Sääntö koskee vain tätä tiliä. Jätä tyhjäksi, jos sääntö saa koskea mitä tahansa tiliä |
| `... and amount is` | `Any amount`, `Exactly`, `More than` tai `Less than` ja luku |
| `... and description contains` | Yksi tai useampi sana tai ilmaus. Tapahtuman kuvauksen on sisällettävä ne kaikki. Isoilla ja pienillä kirjaimilla ei ole merkitystä |

Sääntö tarvitsee vähintään yhden kuvaussanan. Sääntö, jossa ei ole yhtään, ei osu koskaan mihinkään.

### Tulos

| Kenttä | Merkitys |
|---|---|
| `Paid by` tai `Payee` | Asiakas, toimittaja tai muu nimi, joka tapahtumalle merkitään |
| Rivit | Yksi tai useampi rivi, joista jokaisella on `Account` tai `Item` ja haluttaessa `Description`, `Tax Code` ja `Division` |

Jos haluat jakaa tapahtuman, lisää useampi kuin yksi rivi. Jokaiselle riville annetaan joko `Exact amount` tai `Percentage`. Prosenttiosuudet lasketaan siitä, mitä jää jäljelle, kun tarkat määrät on vähennetty.

## Esimerkkejä

**Vuokra vuokranantajalle**

- Kuvaus sisältää: `ACME PROPERTY`
- Rivi: tili `Rent`

**Pankin palvelumaksut, jotka ovat aina pieniä**

- Kuvaus sisältää: `FEE`
- Määrä on: `Less than` 50
- Rivi: tili `Bank charges`

**Puhelinlasku, josta 30 % on yksityiskäyttöä**

- Kuvaus sisältää: `TELCO MOBILE`
- Rivi 1: tili `Telephone`, `Percentage` 70
- Rivi 2: tili `Capital Accounts` → omistaja → yksityisotot, `Percentage` 30

**Vakioasiakas, joka maksaa pankkisiirrolla**

- Kuvaus sisältää: `BLUE HARBOUR CAFE`
- Maksaja: asiakas Blue Harbour Café
- Rivi: tili `Accounts receivable` → Blue Harbour Café

Manager kohdistaa rahat silloin kyseisen asiakkaan vanhimpaan maksamattomaan laskuun. Katso [Maksujen vastaanottaminen](/sales/getting-paid/).

## Kun useampi kuin yksi sääntö osuu

Manager käyttää tarkinta sääntöä: sitä, jonka kuvaussanat ovat yhteensä pisimmät. Sääntö `FUEL STATION MAIN ST` voittaa siis säännön `FUEL`.

## Käytä sääntöjä

1. Napsauta välilehdellä `Bank and Cash Accounts` lukua sarakkeessa `Uncategorized Receipts` tai `Uncategorized Payments`.
2. Riveillä, joihin jokin sääntö osuu, näkyy ehdotettu tili.
3. Jos ehdotus on väärä, koska sääntö on väärä, napsauta rivillä `Edit Bank Rule` ja korjaa sääntö.
4. Rastita rivit, joiden ehdotuksen hyväksyt, tai rastita kaikki.
5. Napsauta `Batch Update`.

Tapahtumat, jotka luokittelet käsin painikkeella `Edit`, poistuvat luettelosta heti, joten rastitettavaksi jää yleensä vain se, mihin säännöt osuivat.

## Vinkkejä hyviin sääntöihin

- **Käytä lyhintä tekstiä, joka on yksilöllinen.** Pankin kuvauksissa on usein päivämääriä ja viitenumeroita, jotka vaihtuvat. Käytä hakusanana tekstiä `NETFLIX`, älä tekstiä `NETFLIX.COM 0412 REF 88213`.
- **Erota määräehdolla toisistaan** kaksi saman maksunsaajan asiaa, kuten kuukausitilaus ja vuositilaus.
- **Merkitse nimi sääntöön.** Tuoduissa tapahtumissa ei ole asiakasta eikä toimittajaa. Sääntö on helpoin tapa täyttää kenttä `Paid by` tai `Payee`.
- **Älä tee sääntöjä kertaluonteisille tapahtumille.** Tapahtuma, joka ei toistu, on nopeampi luokitella painikkeella `Edit` kuin säännöllä, jota et käytä toista kertaa.
- **Tarkista ehdotukset ennen kuin hyväksyt ne.** Sääntö, joka osuu sanaan `SHELL`, osuu myös tekstiin ”SHELLEY CONSULTING”.
- **Siivoa.** Merkitse ei-aktiivisiksi säännöt, jotka koskevat toimittajia, joita et enää käytä.
