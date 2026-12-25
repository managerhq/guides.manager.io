---
title: "Tiivistelmä-välilehti"
description: "Miten luet jokaisen yrityksen ensimmäistä näkymää, asetat sen kattaman jakson ja löydät sen avulla ongelmat."
sourceHash: "8e867a6b164a"
---
`Summary` on jokaisen yrityksen ensimmäinen välilehti. Se näyttää kaksi tärkeintä tilinpäätöslaskelmaasi rinnakkain ja aina ajan tasalla:

| Vasemmalla: `Balance Sheet` | Oikealla: `Profit and Loss Statement` |
|---|---|
| Mitä yrityksellä on ja mitä se on velkaa | Mitä se ansaitsi ja kulutti |
| `Assets`, `Liabilities`, `Equity` | Tulot, kulut, `Net profit (loss)` |
| Tilanne tiettynä päivänä | Yhteissumma jaksolta |

Tilit ja niiden järjestys tulevat [tilikartastasi](/accountants/chart-of-accounts/).

## Näin luet sitä

Aloita viidestä luvusta.

| Katso | Se kertoo |
|---|---|
| `Net profit (loss)` | Tekikö yritys jaksolla voittoa vai tappiota |
| `Cash & cash equivalents` | Kuinka paljon rahaa sinulla on |
| `Accounts receivable` | Kuinka paljon asiakkaat ovat sinulle velkaa |
| `Accounts payable` | Kuinka paljon olet velkaa toimittajille |
| `Equity` yhteensä | Mitä omistajille jäisi, jos kaikki myytäisiin ja jokainen velka maksettaisiin kirjanpitoarvosta |

Kaksi tarkistusta sille, että kirjanpito on kunnossa:

- Varat = Velat + Oma pääoma. Managerissa tämä pätee aina.
- Riviä `Suspense` ei ole. Jos se on, jokin on kesken: katso [Aputili](/accountants/suspense/).

Jos sanat ovat sinulle uusia, lue [Kirjanpito kymmenessä minuutissa](/concepts/the-big-picture/).

## Jokainen luku on linkki

Napsauta mitä tahansa saldoa, niin näet, mistä se koostuu.

- `Accounts receivable` → luettelo asiakkaista, joilla on saldoa → yhden asiakkaan laskut ja maksut → asiakirja.
- Kulutili → jokainen sille kirjattu tapahtuma.
- `Retained earnings` → sen takana olevat tulo- ja kulukirjaukset.

`Transactions`-painike luettelee yrityksen jokaisen kirjauksen.

## Jakson asettaminen

Uusi yritys näyttää kaiken, mitä siihen on koskaan syötetty. Ensimmäisenä vuonna se sopii hyvin. Sen jälkeen tuloslaskelmapuoli näyttäisi kaikki vuodet yhteen laskettuina, joten asetat jakson.

1. Napsauta `Summary`-välilehdellä otsikon vieressä olevaa `Edit`-painiketta.
2. Rastita `Show balances for specified period`.
3. Täytä `From`: kuluvan tilikautesi ensimmäinen päivä.
4. Jätä kenttään `To` tämä päivä tai valitse päivämäärä. Kun siinä on tämä päivä, näkymä on aina ajan tasalla ja tulevaisuuteen päivätyt tapahtumat jätetään pois, kunnes niiden päivä koittaa.
5. Napsauta `Update`.

Tämän jälkeen tase näytetään kentän `To` päivämäärän tilanteesta ja tuloslaskelma kattaa ajan kentän `From` päivämäärästä kentän `To` päivämäärään.

Palaa jokaisen tilikauden alussa siirtämään `From`-päivämäärää eteenpäin. Muuta uuden vuoden aloittaminen Managerissa ei vaadi: katso [Tilikauden vaihde](/accountants/year-end/).

::: tip Siirryitkö toisesta järjestelmästä?
Jos syötit vanhoja maksamattomia laskuja, jotka on päivätty ennen aloituspäivääsi, aseta jakso heti. Muuten näiden vanhojen laskujen tulot ovat mukana näytettävässä voitossa.
:::

## Muokkauslomakkeen muut valinnat

| Valinta | Mitä se tekee |
|---|---|
| `Show balances on cash basis` | Jättää maksamattomat laskut pois, jolloin tulot ja kulut lasketaan mukaan vasta maksettaessa. Vaikuttaa vain näyttöön. Katso [Voitto ei ole rahaa](/concepts/profit-vs-cash/) |
| `Show account codes` | Näyttää kunkin tilin koodin sen nimen vieressä |
| `Exclude zero balances` | Piilottaa tilit, joilla ei ole mitään |
| `Groups to collapse` | Näyttää valitut ryhmät kunkin yhtenä rivinä, jolloin näkymä lyhenee |

## Kertyneet voittovarat ja tilikauden voitto

Vasemmalla oleva `Retained earnings` sisältää jo oikealla näkyvän rivin `Net profit (loss)`. Voitto kuuluu omistajille, joten se on osa omaa pääomaa siitä hetkestä, kun se on ansaittu. Managerissa ei ole vaihetta, joka ”siirtäisi” sen tilikauden lopussa.

## Tiivistelmä ei ole lähetettävä raportti

Se on työnäkymä. Kun tarvitset laskelman tulostettavaksi, sähköpostitse lähetettäväksi tai pankille annettavaksi, käytä `Reports`-välilehteä: katso [Tilinpäätöslaskelmat](/reports/financial-statements/).

## Lukujen piilottaminen

Työalueen yläosassa on kaksi pientä kuvaketta, joista on apua, kun joku katsoo olkasi yli tai jaat näyttöäsi: toinen pienentää välilehtiluettelon ja toinen kätkee rahamäärät.
