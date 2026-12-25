---
title: "Työntekijät"
description: "Lisää henkilöt, joille maksat palkkaa, ja ymmärrä saldo, jota Manager pitää kustakin."
sourceHash: "8b2e4ff1237c"
---
`Employees`-välilehdellä ovat henkilöt, joille maksat palkkaa. Manager pitää kustakin juoksevaa saldoa: mitä yritys on heille velkaa tai mitä he ovat velkaa yritykselle.

Ota `Employees` käyttöön kohdasta `Customize`.

## Tarvitsetko tätä välilehteä?

::: note Kuka lasketaan työntekijäksi
Sen ratkaisee paikallinen laki. Säännöllisesti maksun saava henkilö voi silti olla yhtiömies tai yksityinen elinkeinonharjoittaja, jonka saamat maksut ovat [yksityisottoja](/assets/capital-accounts/), tai alihankkija, joka on [toimittaja](/purchases/suppliers/). Syötä henkilö työntekijäksi, kun se, mitä maksat hänelle, on palkkaa.
:::

Jos palkkahallinnon palvelu tai kirjanpitäjäsi laskee palkat ja pitää kunkin henkilön tiedot, et välttämättä tarvitse välilehtiä `Employees` ja `Payslips` lainkaan. Kirjaa silloin jokainen palkka-ajo muutamana kokonaissummana palvelun antamista luvuista: maksetut palkat sekä tilitetyt verot ja muut erät. Tämä on yksinkertaisempi vaihtoehto siellä, missä palkanlaskennan säännöt ovat monimutkaisia tai muuttuvat usein.

Käytä välilehtiä, kun haluat Managerin tuottavan palkkalaskelmat ja pitävän saldoa kustakin henkilöstä.

## Lisää työntekijä

Avaa `Employees`, napsauta `New Employee`, täytä lomake ja napsauta `Create`.

| Kenttä | Mitä se tekee |
|---|---|
| `Name` | Tulostetaan palkkalaskelmiin |
| `Code` | Valinnainen: työntekijän numero |
| `Address` | Tulostetaan palkkalaskelmiin |
| `Email` | Käytetään, kun lähetät palkkalaskelmia sähköpostilla |
| `Currency` | Jos työntekijälle maksetaan ulkomaan valuutassa |
| `Division` | Jos käytät osastoja |
| `Control account` | Jos olet luonut työntekijöille omia kontrollitilejä |
| `Inactive` | Piilottaa lähteneen henkilön. Hänen historiansa säilyy. Poista valinta, jos hän palaa |

Jos olit työntekijälle velkaa palkkaa tai hän oli sinulle velkaa rahaa sinä päivänä, kun aloit käyttää Manageria, syötä se kohtaan `Settings` → `Starting Balances` → `Employees`. Katso [Alkusaldot](/accountants/starting-balances/).

## Työntekijän saldo

Kunkin työntekijän saldo on tilillä nimeltä `Employee clearing account`, joka näkyy taseessasi veloissa.

| Mitä tapahtuu | Vaikutus saldoon |
|---|---|
| Laadit palkkalaskelman | Kasvaa nettopalkan verran: olet hänelle velkaa |
| Maksat hänen palkkansa | Pienenee |
| Hän hakee korvausta itse maksamistaan kuluista | Kasvaa |
| Annat hänelle ennakon | Pienenee, mahdollisesti alle nollan: hän on sinulle velkaa |

Luettelossa näkyy saldo ja tila:

| `Status` | Merkitys |
|---|---|
| `Paid` | Saldo on nolla |
| `Unpaid` | Olet työntekijälle velkaa |
| `Paid in advance` | Työntekijä on sinulle velkaa, tai hänelle on maksettu ennen palkkalaskelmaa |

Napsauta saldoa, niin näet sen taustalla olevat palkkalaskelmat ja maksut.

Painike `Amount to pay` luettelee kaikki työntekijät, joille olet velkaa rahaa. Siitä on apua palkkapäivänä.

## Tavallinen työjärjestys

1. **Luo palkkalaskelma** jokaiselle työntekijälle palkkakaudelta. Se kirjaa palkkakustannuksen ja sen, mitä olet velkaa. Katso [Palkkalaskelmat](/payroll/payslips/).
2. **Maksa** jokaiselle työntekijälle. Kirjaa maksu, jonka rivillä on `Employee clearing account` ja työntekijä.
3. **Maksa verottajalle** ja eläkelaitoksille pidättämäsi summat.

## Ennakot ja lainat henkilöstölle

Kun annat ennakon, kirjaa maksu kohtaan `Employee clearing account` → työntekijä. Hänen tilakseen tulee `Paid in advance`. Seuraava palkkalaskelma pienentää sitä.

Pidempää, monen kuukauden aikana takaisin maksettavaa lainaa varten voi olla parempi luoda työntekijöille erillinen oma kontrollitili, jonka nimi on esimerkiksi ”Henkilöstölainat”, jotta lainat eivät sekoitu palkkavelkoihin. Katso [Kontrollitilit](/accountants/control-accounts/).

Toinen tapa on pitää laina erillään työntekijän saldosta ja periä lyhennykset hänen palkastaan:

1. Luo tilikarttaan varojen tili, esimerkiksi ”Henkilöstölainat”.
2. Kun luovutat lainan, kirjaa maksu tälle tilille.
3. Luo vähennystyyppinen [palkkalaskelman kohde](/payroll/payslips/), esimerkiksi ”Lainan lyhennys”, jonka tilinä on ”Henkilöstölainat”.
4. Lisää vähennys jokaiseen palkkalaskelmaan, kunnes laina on maksettu takaisin.

Jokainen palkkalaskelma pienentää silloin lainaa ja työntekijän nettopalkkaa samalla summalla. Tavallisella tilillä on yksi yhteissumma koko henkilöstölle, joten tämä sopii yritykselle, jolla on seurattavanaan vain muutama laina.

## Raportit

| Raportti | Näyttää |
|---|---|
| `Employee Summary` | Kunkin työntekijän palkkalaskelmien yhteissummat jaksolta |
| `Employee Statements (Transactions)` | Työntekijän jokaisen palkkalaskelman ja maksun |
| `Payslip Summary` | Kunkin palkkalaskelman kohteen yhteissummat jaksolta |
| `Payslip Totals per Item and Employee` | Saman työntekijöittäin eriteltynä |
