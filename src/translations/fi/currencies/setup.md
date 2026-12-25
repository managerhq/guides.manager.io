---
title: "Valuuttojen määrittäminen"
description: "Aseta perusvaluutta, lisää ulkomaan valuutat ja syötä valuuttakurssit."
sourceHash: "679d68fe80f9"
---
Valuutta-asetukset ovat kohdassa `Settings` → `Currencies`. Osia on kolme: `Base Currency`, `Foreign Currencies` ja `Exchange Rates`.

## Perusvaluutta

Valuutta, jossa kirjanpitosi ja raporttisi ovat. Yleensä sen maan valuutta, jossa toimit ja maksat verosi.

Avaa `Base Currency` ja täytä:

| Kenttä | Esimerkki |
|---|---|
| `Code` | USD |
| `Name` | Yhdysvaltain dollari |
| Symboli ennen summaa | $ |
| Symboli summan jälkeen | (tyhjä) |
| Desimaalien määrä | 2 |

::: warning Aseta se kerran
Valitse perusvaluutta ennen kuin kirjaat tapahtumia, äläkä muuta sitä jälkeenpäin. Koodin tai desimaalien määrän muuttaminen myöhemmin ei muunna yhtään summaa.
:::

## Ulkomaan valuutat

Avaa `Foreign Currencies` ja napsauta `New Foreign Currency` jokaista käyttämääsi valuuttaa varten. Kentät ovat samat kuin perusvaluutalla.

Merkitse valuutalle `Inactive`, kun lakkaat käyttämästä sitä.

Ensimmäisen ulkomaan valuutan lisääminen luo tilin `Foreign exchange gains (losses)` ja tuo valuuttakentät näkyviin pankkitileille, asiakkaille, toimittajille, työntekijöille ja erityistileille.

## Valuuttakurssit

Avaa `Exchange Rates` ja napsauta `New Exchange Rate`.

| Kenttä | Mitä kirjoitetaan |
|---|---|
| `Date` | Päivä, josta alkaen kurssi on voimassa |
| `Currency` | Ulkomaan valuutta |
| `Exchange rate` | Kuinka monen perusvaluutan yksikön arvoinen yksi ulkomaan valuutan yksikkö on |

Lomakkeessa lukee esimerkiksi `1 EUR = [ ] USD`. Jos sinulla on kurssi toisin päin, käännä se kentän vieressä olevalla painikkeella, jolloin lomakkeessa lukee `1 USD = [ ] EUR`.

### Miten kursseja käytetään

- Kurssi on voimassa **omasta päivästään seuraavaan kurssiin asti**, jonka kyseiselle valuutalle syötät. Kurssia ei tarvita joka päivälle.
- Kun asiakirja tarvitsee kurssin, Manager ottaa viimeisimmän kurssin, joka on asiakirjan päivältä tai sitä ennen.
- Kun raportti arvostaa valuuttamääräisen saldon, se ottaa viimeisimmän kurssin, joka on raportin päivältä tai sitä ennen.

### Kuinka usein kursseja syötetään

| Tilanteesi | Syötä kurssit |
|---|---|
| Muutama valuuttamääräinen tapahtuma vuodessa | Jokaisen tapahtuman päivälle ja tilikauden lopussa |
| Säännöllistä ulkomaankauppaa | Vähintään kuukausittain, kuukauden lopussa |
| Valuuttamääräisiä pankkisaldoja, joilla on merkitystä tuloksesi kannalta | Aina kun laadit raportteja |

Syötä aina kurssi **tilikauden päättymispäivälle**, jotta tase arvostaa valuuttamääräiset saldot päätöskurssiin.

::: warning Puuttuva kurssi tarkoittaa 1:tä
Jos Manager ei löydä valuutalle yhtään kurssia, se käyttää arvoa 1: yksi euro lasketaan yhdeksi dollariksi. Mikään ei varoita sinua. Jos valuuttamääräinen saldo näyttää pahasti väärältä, tarkista, että valuutalla on valuuttakursseja.
:::

### Kurssien hakeminen

Siirry kohtaan `Settings` → `Web Services` ja ota valuuttakurssipalvelu käyttöön. Valuuttakurssikenttien viereen ilmestyy silloin päivityspainike, joka hakee kyseisen päivän kurssin.

### Asiakirjojen kurssien tarkistaminen

Jokainen asiakirja säilyttää kurssin, jolla se tallennettiin. Luettelossa `Exchange Rates` on sarake `Transactions`, joka näyttää, kuinka monta tapahtumaa osuu kunkin kurssin voimassaoloajalle. Napsauttamalla sitä voit verrata kunkin tapahtuman omaa kurssia taulukon kurssiin ja päivittää ne joukkona, jos syötit kurssit myöhässä.

## Merkitse, kuka ja mikä on ulkomaan valuutassa

Valitse valuutta kentässä `Currency` jokaisella näistä:

- [Pankki- ja käteistilit](/banking/bank-accounts/)
- [Asiakkaat](/sales/customers/)
- [Toimittajat](/purchases/suppliers/)
- [Työntekijät](/payroll/employees/)
- [Erityistilit](/assets/special-accounts/)

Jätä kenttä tyhjäksi, jos valuutta on perusvaluutta.

::: warning Valitse valuutta ennen ensimmäistä tapahtumaa
Aseta asiakkaan, toimittajan tai pankkitilin valuutta, kun luot sen. Jos muutat sitä myöhemmin, kyseisen tietueen jokainen olemassa oleva summa tulkitaan uudelleen uuden valuutan määräiseksi.
:::

Asiakas, jota laskutetaan kahdessa valuutassa, tarvitsee kaksi asiakastietuetta, yhden kumpaakin valuuttaa kohti.

## Alkusaldot

Jos aloitat valuuttamääräisillä saldoilla, syötä kunkin valuutan kurssi kohdassa `Settings` → `Starting Balances` → `Exchange Rates`. Sillä muunnetaan valuuttamääräiset alkusaldot, ja sitä käytetään, kunnes syötät päivätyn kurssin. Katso [Alkusaldot](/accountants/starting-balances/).
