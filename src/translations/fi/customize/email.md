---
title: "Sähköposti"
description: "Lähetä laskut, tiliotteet ja palkkalaskelmat suoraan Managerista. Sähköpostipalvelimen määritys ja viestimallien kirjoittaminen."
sourceHash: "ade6c2793dca"
---
Kun sähköposti on määritetty, asiakirjoihin ja raportteihin tulee painike `Email`. Sitä napsauttamalla avautuu viesti, jonka liitteenä asiakirja on PDF-tiedostona valmiina lähetettäväksi.

## Määritys

Siirry kohtaan `Settings` → `Email Settings` → `SMTP server`.

Valitse `Protocol`:

### SMTP

Käytä oman sähköpostipalveluntarjoajasi lähtevän postin palvelinta. Viestit lähtevät omasta osoitteestasi.

| Kenttä | Mitä syötetään |
|---|---|
| Palvelin | Palveluntarjoajasi lähtevän postin palvelin, esimerkiksi `smtp.gmail.com` |
| `Port` | 465, 587 tai 25 sen mukaan, mitä palveluntarjoajasi ilmoittaa |
| `Username` | Yleensä koko sähköpostiosoitteesi |
| `Password` | Sähköpostisi salasana tai sovellussalasana |
| `Email address` | Vain jos käyttäjänimesi ei ole sähköpostiosoite |

Sähköpostipalveluntarjoajasi ohjesivuilla nämä löytyvät otsikon ”SMTP-asetukset” alta.

Valinnat:

- `Send a copy of every email to this address`: saat jokaisesta viestistä kopion omaan postilaatikkoosi.
- `Receive email replies at a different address than you send from`.
- `Do not verify TLS certificate`: vain omalle sähköpostipalvelimelle, jolla on itse allekirjoitettu varmenne. Jätä valitsematta, jos käytät Gmailia, Outlookia tai muuta palveluntarjoajaa.

Palveluntarjoajasi voi rajoittaa sitä, montako viestiä voit lähettää päivässä. Jos lähetät paljon tai haluat pitää laskut erillään henkilökohtaisesta postistasi, käytä Manageria varten erillistä postilaatikkoa tai sähköpostin välityspalvelua.

::: warning Gmail, Yahoo, Outlook ja kaksivaiheinen kirjautuminen
Palveluntarjoajat, jotka käyttävät kaksivaiheista vahvistusta, eivät hyväksy tässä tavallista salasanaasi. Luo sähköpostitilisi suojausasetuksissa **sovellussalasana** ja käytä sitä.
:::

### HTTP

Lähettää viestit verkossa toimivan välityspalvelun kautta oman sähköpostipalvelimesi sijaan. Syötä palvelun osoite sekä `Reply-to`-osoite, jotta vastaukset tulevat sinulle. Manager ylläpitää maksutonta julkista palvelua osoitteessa `email.manager.io`. Tästä on hyötyä, kun verkkosi estää SMTP:n tai kun et halua määrittää postilaatikkoa.

### Testaa

Käytä toimintoa `Test email settings`, ennen kuin napsautat `Update`. Jos testi epäonnistuu, viesti kertoo yleensä syyn: väärä salasana, väärä portti tai palveluntarjoaja hylkää kirjautumisen.

## Lähetä asiakirja

1. Avaa asiakirja tai raportti painikkeella `View`.
2. Napsauta `Email`.
3. Vastaanottajan kenttä `To` täytetään asiakkaan, toimittajan tai työntekijän kentästä `Email`. Jos lähetät usealle henkilölle, erota osoitteet pilkuilla tai puolipisteillä.
4. Tarkista `Subject` ja viesti. Voit muuttaa molempia tätä yhtä viestiä varten.
5. Napsauta `Send`.

Asiakirja liitetään PDF-tiedostona. PDF:n esikatselu näkyy viestin vieressä, joten näet tarkalleen, mitä vastaanottaja saa.

Viesti lähetetään muotoiltuna tekstinä. Rivinvaihdot säilyvät, ja yksinkertainen Markdown toimii: `**bold**` lähtee lihavoituna.

### Lähetä mukana liitetiedostoja

Tietueeseen liitetyt tiedostot voi lähettää samassa viestissä. Liitä ne ensin asiakirjan näyttönäkymässä: katso [Luettelot ja massatyökalut](/customize/lists-and-bulk-tools/). Sähköpostinäkymä luettelee sen jälkeen PDF:n vieressä jokaisen tiedoston valintaruutuineen. Valitse ne, jotka haluat mukaan.

::: example
Lähetät sähköpostilla tarjouksen valaistusasennuksesta. Piirustus ja sopimusehdot on liitetty tarjoukseen, joten valitset molemmat, ja asiakas saa kolme tiedostoa: tarjouksen, piirustuksen ja ehdot.
:::

## Mallit

Jotta sinun ei tarvitse kirjoittaa samaa viestiä joka kerta, määritä kullekin asiakirjalajille oletusaihe ja oletusviesti.

Siirry kohtaan `Settings` → `Email Settings` → `Email Templates`. Oma mallinsa on tarjouksille, myyntitilauksille ja myyntilaskuille, hyvityslaskuille, lähetysluetteloille, asiakkaan tiliotteille, ostotarjouksille, ostotilauksille ja ostolaskuille, veloitusilmoituksille, kuiteille, maksuille ja palkkalaskelmille. Kukin näkyy luettelossa, kun sen välilehti on otettu käyttöön.

Jokaisessa mallissa on `Subject` ja `Message body`. Voit silti muuttaa molempia jokaisessa viestissä ennen lähettämistä.

Yksi paikkamerkki korvataan, kun viesti luodaan: `{{reference}}` eli asiakirjan viitenumero. Kirjoita se täsmälleen noin, ilman välilyöntejä aaltosulkeiden sisällä. Se toimii sekä aiheessa että viestissä.

::: example Myyntilaskun malli
**Aihe:** Lasku {{reference}}, Northwind Traders

**Viesti:**
Hyvä asiakas,

laskusi on tämän viestin liitteenä. Maksutiedot ovat laskun alaosassa.

Kiitos, että olet asiakkaamme.
:::

Asiakkaan nimelle tai summalle ei ole paikkamerkkejä. Pidä sanamuoto yleisenä tai lisää nimi käsin ennen lähettämistä.

Jos jollekin ei ole mallia, esimerkiksi tilinpäätösraportille, aiheena on aluksi sen otsikko ja viesti on tyhjä.

## Lähetettyjen viestien loki

Jokainen lähetetty viesti kirjataan. Avaa yrityksen oikeasta yläkulmasta `Emails`, niin näet, mitä lähetettiin, kenelle ja milloin. Jos sähköpostia lähettää usea käyttäjä, luettelon voi suodattaa käyttäjän mukaan pudotusvalikosta. `View` näyttää viestin sellaisena kuin se lähetettiin. Lähetettyjä viestejä ei voi muokata.

Loki osoittaa, että Manager luovutti viestin sähköpostipalvelimelle. Se ei kerro, avasiko vastaanottaja viestin.

## Monen viestin lähettäminen kerralla

Laskuille ei ole ”lähetä kaikille”-painiketta. Jos haluat lähettää tiliotteet kaikille asiakkaille, avaa jokainen tiliote ja lähetä se. Massatulostusta varten `Batch View` näyttää monta asiakirjaa yhdellä sivulla: katso [Luettelot ja massatyökalut](/customize/lists-and-bulk-tools/).

## Jos viestit eivät tule perille

| Oire | Tarkista |
|---|---|
| Testi epäonnistuu kirjautumisvirheeseen | Käyttäjänimi, salasana, sovellussalasana |
| Testi epäonnistuu yhteysvirheeseen | Palvelimen nimi ja portti. Verkkosi tai internetpalveluntarjoajasi voi estää portin: kokeile porttia 587 |
| Viesti on lähetetty, mutta asiakkaat eivät saa sitä | Asiakkaan roskapostikansio. Viestit menevät parhaiten perille, kun lähetät oman verkkotunnuksesi osoitteesta oman palveluntarjoajasi kautta |
| Painiketta `Email` ei ole | Sähköpostiasetuksia ei ole vielä tallennettu |
