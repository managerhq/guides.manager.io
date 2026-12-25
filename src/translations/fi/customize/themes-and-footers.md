---
title: "Teemat ja alatunnisteet"
description: "Muuta laskujen ja muiden asiakirjojen ulkoasua ja lisää alaosaan tekstiä, kuten pankkitiedot ja ehdot."
sourceHash: "6bffc3093548"
---
Tulostetun asiakirjan ulkoasuun vaikuttaa kolme asiaa:

| Mikä | Mihin vaikuttaa | Vaiva |
|---|---|---|
| Yrityksen tiedot | Nimesi, osoitteesi ja logosi yläosassa | Minuutti |
| Alatunnisteet | Teksti alaosassa: maksutiedot, ehdot, huomautukset | Muutama minuutti |
| Teemat | Koko asettelu | Enemmän. Vaatii HTML-osaamista tai apua |

Useimmille yrityksille riittää kaksi ensimmäistä.

## Yrityksen tiedot

`Settings` → `Business Details`. Syötä nimesi ja osoitteesi ja lisää logosi kohtaan `Image`. Ne näkyvät jokaisessa asiakirjassa.

## Alatunnisteet

Alatunniste on tekstilohko, joka tulostetaan asiakirjan alaosaan. Tyypillisiä alatunnisteita:

- Pankkitilin tiedot maksamista varten
- Maksuehdot ja myöhästymismaksuja koskeva käytäntö
- Kiitosviesti
- Lakisääteinen teksti, jota maasi vaatii laskuihin

### Luo alatunniste

1. Siirry kohtaan `Settings` → `Footers`.
2. Valitse asiakirjalaji: myyntilaskut, tarjoukset, ostotilaukset, palkkalaskelmat ja niin edelleen. Jokaisella lajilla on oma luettelonsa.
3. Napsauta `New Footer`.
4. Kirjoita kenttään `Name` nimi omaa käyttöäsi varten ja kenttään `Content` sisältö.

`Content` voi olla pelkkää tekstiä tai HTML:ää. Lomakkeessa luetellaan yhdistämiskentät (näytöllä ”Yhdistä tagit”), joita voit lisätä: paikkamerkit, jotka korvataan asiakirjan arvoilla, kun se tulostetaan.

Pelkkä teksti säilyttää rivinvaihtonsa. HTML:llä voit hallita ulkoasua:

| Haluat | Sisältö |
|---|---|
| Ehdot pienellä harmaalla tekstillä | `<span style="font-size: 8px; color: #999999">Payment is due upon presentation of invoice.</span>` |
| Tyhjän ruudun allekirjoitusta varten | `<div style="border: 1px solid #000; width: 200px; height: 40px"></div>` |

Käytä alatunnistetta tekstille, joka on sama jokaisessa asiakirjassa, kuten pankkitiedot ja ehdot. Käytä [mukautettua kenttää](/customize/custom-fields/) asialle, joka vaihtuu asiakirjasta toiseen. Sijoita muotoiltu teksti alatunnisteeseen, älä kuvaukseen tai mukautettuun tekstikenttään: ne tulostetaan sellaisinaan, joten niissä HTML näkyy koodina.

### Käytä alatunnistetta

Valitse se asiakirjassa kentässä `Footers`. Voit valita useamman kuin yhden: ne tulostetaan peräkkäin.


Jos haluat alatunnisteen jokaiseen sen lajin uuteen asiakirjaan, aseta se välilehden kohdassa `Form Defaults`: avaa `Sales Invoices`, napsauta `Form Defaults`, valitse alatunniste ja napsauta `Update`.

### Kuvat alatunnisteissa

Jotta alatunnisteeseen voi sisällyttää kuvan, esimerkiksi allekirjoituksen tai maksun QR-koodin, kuva on upotettava alatunnisteen HTML:ään Base64-muotoisena `<img>`-tunnisteena.

## Otsikot

Jokaisella asiakirjatyypillä on valintaruutu `Custom title`. Valitse se, kun haluat korvata oletusotsikon: ”Verolasku” otsikon ”Lasku” sijaan, ”Pro forma” tarjoukselle.

## Teemat

Teema korvaa asiakirjojen vakioasettelun omalla ulkoasullasi.

### Hanki valmis teema

Avaa yläpalkista `Extensions` ja etsi teemalaajennus. Se tarjoaa ulkoasuja, jotka voit asentaa kirjoittamatta mitään. Katso [Laajennukset](/customize/extensions/).

### Luo oma teema

1. Siirry kohtaan `Settings` → `Themes` ja napsauta `New Theme`.
2. Anna sille nimi kenttään `Name`.
3. Kenttä `Template` sisältää ulkoasun. Uusi teema alkaa toimivalla rungolla.

Teema on kokonainen HTML-sivu, jolla on omat tyylinsä ja komentosarjansa. Kun asiakirja näytetään, sivu lataa asiakirjan tiedot ja asettelee ne. Rungon kommentit kuvaavat tiedot ja ehdottavat, että annat rungon tekoälyavustajalle yhdessä haluamasi ulkoasun kuvauksen kanssa. Se on käytännöllinen tapa saada teema opettelematta HTML:ää.

Vanhempien versioiden teemat, jotka on kirjoitettu Liquid-mallikielellä (ne tunnistaa tunnisteista kuten `{{ business.name }}`), toimivat edelleen, mutta uusissa teemoissa kannattaa käyttää nykyistä muotoa.

### Ota teema käyttöön

- Yhdessä asiakirjassa: valitse `Custom theme` ja valitse teema.
- Jokaisessa tietyn lajin uudessa asiakirjassa: aseta se kyseisen välilehden kohdassa `Form Defaults`.

Teemalla ei ole omaa esikatselua. Pidä teemaa käyttävä asiakirja auki selaimen toisessa välilehdessä ja päivitä se jokaisen muutoksen jälkeen.

## Mitä asiakirjassa näkyy

Monia tulostetun asiakirjan asioita ohjataan asiakirjan omilla valintaruuduilla, ei teemalla:

| Valintaruutu | Vaikutus |
|---|---|
| `Column` → `Line number`, `Description`, `Discount` | Näyttää nämä sarakkeet |
| `Show tax amount column` | Näyttää veron rivikohtaisesti |
| `Show item images` | Näyttää nimikkeen kuvan jokaisella rivillä |
| `Hide` → `Due date`, `Balance due` | Jättää nämä pois |
| `Total amount in base currency` | Lisää valuuttamääräisiin laskuihin loppusumman omassa valuutassasi |
| `Hide item name on printed documents` (nimikkeellä) | Tulostaa vain nimikkeen koodin |

Aseta ne, jotka haluat aina, kohdassa `Form Defaults`.

Päivämäärien ja lukujen muodot tulevat kohdasta `Settings` → `Date & Number Format`.
