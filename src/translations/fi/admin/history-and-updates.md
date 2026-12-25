---
title: "Historia, päivitykset ja ylläpito"
navTitle: "Historia ja päivitykset"
description: "Katso, kuka muutti mitä ja milloin, pidä Manager ajan tasalla ja opi lukemaan versionumeroita."
sourceHash: "0a3f02673854"
---
## Historia

Manager tallentaa jokaisen yrityksessä tehdyn muutoksen: jokaisen luodun, muutetun ja poistetun tietueen.

Avaa yritys ja napsauta oikeassa yläkulmassa `History`. Tarvitset yritykseen täydet oikeudet.

| Sarake | Näyttää |
|---|---|
| `Timestamp` | Milloin |
| `User` | Kuka. Työpöytäversiossa on yksi käyttäjä |
| `Description` | Mikä tietue |
| `Action` | Luotu, päivitetty vai poistettu |

Voit suodattaa käyttäjän, tietuetyypin tai toiminnon mukaan. Napsauta rivillä `View`, niin näet tietueen arvot ennen muutosta ja sen jälkeen. Vanhat arvot on yliviivattu.

Jos haluat nähdä vain yhden tietueen historian, avaa tietue painikkeella `View` ja napsauta näytön alareunassa pientä painiketta `History`. Se vastaa etsimättä kysymykseen ”milloin tämä lasku luotiin ja kuka on muuttanut sitä sen jälkeen?”

Sähköpostin lähettäminen ei ole muutos kirjanpitoosi, joten sitä ei ole kohdassa `History`. Lähetetyillä sähköposteilla on oma luettelonsa: katso alla.

Käyttötarkoituksia:

- **Jokin muuttui, etkä tiedä miksi.** Etsi tietue kohdasta `History` ja katso, kuka sitä muutti ja millainen se oli aiemmin.
- **Jotain poistettiin.** `History` näyttää, mitä tietue sisälsi, joten voit syöttää sen uudelleen.
- **Muutos pitää kumota.** Historiasivun alareunassa oleva painike `Undo` palauttaa sivulla näkyvät muutokset aiempiin arvoihinsa. Jos yksi toiminto muutti useita tietueita, ne palautetaan yhdessä. Perumista ei voi itseään perua, joten lue ensin, mitä sivulla luetellaan.
- **Tarkastus.** Omistaja tai kirjanpitäjä voi käydä läpi, mitä on syötetty sen jälkeen, kun hän viimeksi katsoi.

::: warning Ennen kuin perut
- `Undo` ei rajoitu viimeisimpään muutokseen. Voit perua minkä tahansa luettelon merkinnän missä tahansa järjestyksessä.
- Se toimii vain, jos tietue on yhä siinä tilassa, johon kyseinen muutos sen jätti. Jos tietuetta on sen jälkeen muutettu uudelleen, mitään ei tapahdu: peru ensin myöhempi muutos tai muokkaa tietuetta käsin.
- Perumasi merkintä katoaa kohdasta `History`.
- Tietueet viittaavat toisiinsa. Esimerkiksi käyttöomaisuushyödykkeen luonnin peruminen vaikuttaa ostolaskuun, jolla se hankittiin. Jos muut tietueet riippuvat tietueesta, jonka aiot palauttaa, tee ensin [varmuuskopio](/admin/backup/).
:::

Historia on osa yrityksen tiedostoa, joten se kulkee varmuuskopioiden mukana.

## Sähköpostit ja liitteet

Painikkeen `History` vieressä:

- `Emails` luettelee jokaisen yrityksestä lähetetyn sähköpostin ja sen tilan.
- `Attachments` luettelee jokaisen tietueisiin liitetyn tiedoston, kunhan niitä on vähintään yksi.

## Managerin päivittäminen

Manageria kehitetään jatkuvasti, ja uusia versioita ilmestyy usein. Et tarvitse niitä kaikkia. Päivitä, kun julkaisussa on jotain, mitä haluat, tai kuukauden tai kahden välein pysyäksesi ajan tasalla.

### Versionumerot

Versionumero koostuu päivämäärästä ja koontiversion numerosta: `26.5.15.3605` on 15.5.2026 julkaistu versio. Luettelo julkaisuista ja kunkin muutoksista on osoitteessa [www.manager.io/releases](https://www.manager.io/releases/).

Käyttämäsi versio näkyy harmaalla jokaisen näytön alareunassa. Työpöytäversiossa se löytyy myös kohdasta `Help` → `About`. Mainitse se, kun pyydät apua.

### Työpöytäversio

1. Tee jokaisesta yrityksestä [varmuuskopio](/admin/backup/).
2. Lataa uusin versio osoitteesta [www.manager.io/download](https://www.manager.io/download/).
3. Asenna se vanhan päälle. Älä poista ensin mitään. Vedä macOS:ssä uusi Manager Ohjelmat-kansioon ja anna sen korvata vanha kopio.

Asennus ei koske tietoihisi. Jokainen yritys päivitetään automaattisesti ajan tasalle, kun avaat sen ensimmäisen kerran.

### Palvelinversio

Katso [Palvelinversio](/admin/server-edition/).

### Pilviversio

Käytössä on aina uusin versio. Sinun ei tarvitse tehdä mitään.

::: warning Takaisin ei voi palata
Kun uudempi versio on avannut yrityksen, vanhempi versio ei enää avaa sitä. Tällä on merkitystä, kun mukana on kaksi tietokonetta: jos tilitoimistosi päivittää ohjelman ja lähettää yrityksesi takaisin, sinunkin on päivitettävä ennen kuin voit tuoda sen. Pilviversiossa on aina uusin versio, joten päivitä työpöytäversiosi ennen kuin tuot pilvestä otetun varmuuskopion.

Jos joudut joskus palaamaan vanhempaan versioon, ainoa keino on palauttaa ennen päivitystä tehty varmuuskopio.
:::

## Kieli ja ulkoasu

- Yläpalkin kielivalitsin vaihtaa Managerin näyttöjen kielen sinulle. Se ei muuta tietojasi eikä sitä, mitä omin sanoin kirjoittamastasi tulostuu. Manager on saatavilla noin seitsemälläkymmenellä kielellä.
- Tumman tilan kytkin on sen vieressä.

### Mitä kielen vaihto kääntää ja mitä ei

Manager kääntää omat sanansa: välilehtien nimet, kenttien otsikot, painikkeet, raporttien otsikot ja sisäänrakennettujen tilien nimet. Se ei käännä mitään, minkä olet itse kirjoittanut: luomiasi tilejä ja ryhmiä, nimikkeiden nimiä, kuvauksia, mukautettujen kenttien nimiä, alatunnisteita.

Tulostettujen tositteiden sisäänrakennetut otsikot noudattavat kieltä, jolla työskentelet sillä hetkellä. Jos haluat tehdä yhdelle asiakkaalle ranskankielisen laskun, vaihda kieleksi ranska, avaa lasku ja tulosta se tai lähetä se sähköpostilla, ja vaihda sitten kieli takaisin.

Jos työskentelet kahdella kielellä:

- Nimeä omat tilisi molemmilla kielillä, esimerkiksi ”Donaciones | Donations”. Sisäänrakennetut tilit käännetään puolestasi.
- Kirjoita kuvaukset, maksuehdot ja alatunnisteet sen henkilön kielellä, joka tositteen lukee.
- Vaihda kieltä edestakaisin ja katso tositteesi kummallakin kielellä, ennen kuin lähetät yhtään.

Kun kielenä on arabia, divehi, heprea, kurdi, pašto, persia tai urdu, koko näyttö ja tositteesi kulkevat oikealta vasemmalle.

## Levytilan vapauttaminen

Näytöllä `Businesses` näkyy jokaisen yrityksen tiedoston koko. Napsauta kokoa, niin pääset toimintoon `Vacuum`, joka rakentaa tiedoston uudelleen ja vapauttaa poistetuilta tietueilta jääneen tilan. Sitä tarvitaan harvoin.

## Lukituspäivämäärä

Jos haluat estää valmiiden kausien muuttamisen, katso [Lukituspäivämäärä](/accountants/lock-date/).
