---
title: "Kululaskelmat"
description: "Kirjaa yrityksen kulut, jotka joku on maksanut omilla rahoillaan, ja maksa ne hänelle takaisin."
sourceHash: "c3de8b983313"
---
Työntekijä ostaa tulostuspaperia omalla kortillaan. Omistaja maksaa liikelounaan käteisellä omasta lompakostaan. Yritys ei maksanut, joten kirjattavaa maksua ei ole, mutta kulu on syntynyt ja yritys on nyt velkaa kyseiselle henkilölle.

Kululaskelma kirjaa molemmat.

Käytä kululaskelmaa myös yrityksen kuluun, joka on veloitettu henkilökohtaiselta luottokortilta. Älä perusta henkilökohtaista korttia pankkitiliksi.

Kululaskelmat sopivat myös korvauksiin: kilometrikorvaukseen oman auton käytöstä tai ateriakorvaukseen päivää kohti. Millekään kaupalle ei maksettu, mutta yritykselle on syntynyt kulu ja se on henkilölle velkaa. Kuvaile korvaus kentässä `Payee` tai `Description`, esimerkiksi ”Kilometrikorvaus”, ja kirjoita riville määrä ja yksikköhinta.

Ota `Expense Claims` käyttöön kohdasta `Customize`.

## Kuka voi olla maksaja

| Maksaja | Perustetaan kohdassa | Yrityksen velka hänelle näkyy tilillä |
|---|---|---|
| Työntekijä | Välilehti `Employees` | `Employee clearing account` |
| Omistaja | Välilehti `Capital Accounts` | Hänen pääomatilinsä |
| Kuka tahansa muu | `Settings` → `Expense Claim Payers` | `Expense claims` |

Sama henkilö voidaan perustaa useampaan näistä. Yhtiömies voidaan lisätä myös kulukorvauksen maksajaksi, jotta arkiset kululaskelmat pysyvät erillään hänen pääomatilistään. Hän näkyy silloin luettelossa `Paid by` kahdesti, joten anna näille kahdelle tietueelle nimet, jotka erotat toisistaan.

## Kululaskelman kirjaaminen

Avaa `Expense Claims` ja napsauta `New Expense Claim`.

| Kenttä | Mitä kirjoitetaan |
|---|---|
| `Date` | Kuitin päivämäärä |
| `Reference` | Valinnainen |
| `Paid by` | Henkilö, joka maksoi |
| `Payee` | Kauppa tai toimittaja, jolle rahat menivät |
| `Description` | Valinnainen |
| Rivit | `Account` (kulutili), `Description`, `Qty`, `Unit price`, `Tax Code` |
| `Amounts are tax inclusive` | Valitse, jos kuitin summat sisältävät veron, kuten ne yleensä sisältävät |

Liitä kuitista valokuva tallentamisen jälkeen.

Jos kulu laskutetaan edelleen asiakkaalta, valitse tiliksi `Billable expenses` ja sen jälkeen asiakas. Katso [Laskutettava työaika ja kulut](/sales/billable-time/).

## Mitä se tekee

Työntekijän kululaskelma, jossa on toimistotarvikkeita 66.00 sisältäen 10 %:n veron:

| Tili | Debet | Kredit |
|---|--:|--:|
| Toimistotarvikkeet | 60.00 | |
| Maksettava vero | 6.00 | |
| Palkkojen selvitystili (työntekijä) | | 66.00 |

## Rahojen maksaminen takaisin henkilölle

Kirjaa maksu samalle tilille, jonka kredit-puolelle kululaskelma kirjautui:

| Maksaja oli | Maksun rivi |
|---|---|
| Työntekijä | `Employee clearing account` → työntekijä. Tai lisää summa hänen seuraavaan palkanmaksuunsa: kululaskelma on jo hänen saldossaan |
| Omistaja | Usein ei mitään. Kululaskelma kasvatti yrityksen velkaa omistajalle samaan tapaan kuin pääomasijoitus. Jos kuitenkin maksat sen: `Capital Accounts` → omistaja |
| Kulukorvauksen maksaja | `Expense claims` → maksaja |

Kulukorvauksen maksajaksi perustettu yhtiön johtaja tai yksityinen elinkeinonharjoittaja ei välttämättä halua rahoja takaisin. Kuittaa kululaskelma silloin [kirjanpitoviennillä](/accountants/journal-entries/): debet `Expense claims` → maksaja, kredit johtajan lainatili tai omistajan oman pääoman tili.

## Kululaskelma vai maksu?

| Kuka maksoi | Käytä |
|---|---|
| Yritys pankkitililtään, kortiltaan tai kassastaan | Maksua |
| Henkilö omilla rahoillaan | Kululaskelmaa |
| Toimittaja antoi maksuaikaa | Ostolaskua |

`Reports` → `Expense Claims Summary` näyttää kunkin kulukorvauksen maksajan kululaskelmat, takaisinmaksut ja maksamatta olevan saldon. Siinä eivät ole mukana työntekijöiden kululaskelmat, jotka sisältyvät kunkin työntekijän saldoon välilehdellä `Employees`, eivätkä omistajien kululaskelmat, jotka sisältyvät heidän pääomatileihinsä. Jos haluat kaikkien kululaskelmat samaan raporttiin, perusta jokainen kulukorvauksen maksajaksi.
