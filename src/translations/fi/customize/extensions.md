---
title: "Laajennukset"
description: "Lisäosia, jotka määrittävät maasi verot, rakentavat tilikartan, tarjoavat asiakirjateemoja ja paljon muuta."
sourceHash: "388f8d754fd8"
---
Laajennukset lisäävät Manageriin asioita, joita ei ole rakennettu valmiiksi kaikille: maakohtaisia veromäärityksiä ja veroilmoituksia, valmiita tilikarttoja, asiakirjojen ulkoasuja ja työkaluja tiettyihin tehtäviin.

## Etsi ja avaa laajennus

Napsauta yläpalkista `Extensions`. Hakemisto näyttää saatavilla olevat laajennukset alueittain ryhmiteltyinä ja kielesi mukaan valittuina.

Löydät sieltä muun muassa:

| Laji | Esimerkkejä |
|---|---|
| Määritystyökalut | Tilikartan rakentaja; työkalu, joka kopioi määritykset yrityksestä toiseen |
| Ulkoasu | Asiakirjateemat |
| Maapaketit | Verokoodeja, veroilmoituksia ja palkanlaskennan apuvälineitä tietyille maille, muun muassa Australialle, Yhdistyneelle kuningaskunnalle, Irlannille, Uudelle-Seelannille, Alankomaille, Etelä-Afrikalle, Yhdistyneille arabiemiirikunnille, Saudi-Arabialle, Bahrainille, Omanille ja Ghanalle |
| Yhteisö | Muiden käyttäjien kirjoittamia laajennuksia |

Avaa laajennus napsauttamalla sitä. Se avautuu paneeliin työsi viereen.

::: tip Aloita tästä, kun otat ohjelman käyttöön
Jos maallesi on paketti, aja se ennen kuin luot verokoodeja käsin. Se säästää aikaa ja asettaa raportointiluokat oikein.
:::

## Mitä laajennus voi tehdä

Laajennus on pieni verkkosivu, joka käsittelee yrityksesi tietoja Managerin ohjelmointirajapinnan kautta. Se toimii **sinuna**: se voi nähdä ja muuttaa vain sitä, mihin omalla käyttäjälläsi on oikeus. Se ei voi antaa itselleen lisää oikeuksia.

Tämä tarkoittaa myös, että laajennus voi muuttaa tietojasi. Tee [varmuuskopio](/admin/backup/), ennen kuin ajat laajennuksen, joka tekee muutoksia.

## Mukautetut painikkeet

Mukautettu painike tuo laajennuksen tiettyyn näkymään, jolloin se on yhden napsautuksen päässä siellä, missä sitä tarvitset.

Siirry kohtaan `Settings` → `Custom Buttons` ja napsauta `New Custom Button`.

| Kenttä | Mitä syötetään |
|---|---|
| `Name` | Painikkeen teksti |
| Lähde | Joko ulkoinen verkko-osoite, joka alkaa merkeillä https, tai itse sivun HTML |
| `Placement` | Näkymä, jossa painike näkyy, esimerkiksi myyntilaskun näyttönäkymä |

## Oman laajennuksen kirjoittaminen

Jos osaat kirjoittaa verkkosivun, osaat kirjoittaa laajennuksen. Se keskustelee Managerin kanssa saman rajapinnan kautta, joka kuvataan ohjeessa [API-rajapinta](/admin/api/). Kehittäjän dokumentaatio on osoitteessa [www.manager.io](https://www.manager.io/extend/).

## Vanhemmat komentosarjalaajennukset

Yritykset, jotka käyttivät aiempaa laajennustyyppiä, löytävät ne kohdasta `Settings` → `Obsolete Features`. Ne on säilytetty, jotta vanhat tiedostot toimivat edelleen, eikä niitä pidä käyttää mihinkään uuteen.
