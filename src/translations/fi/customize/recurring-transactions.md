---
title: "Toistuvat tapahtumat"
description: "Määritä toistuvat myyntilaskut, ostolaskut, palkkalaskelmat ja kirjanpitoviennit ja luo ne joka kaudella muutamalla napsautuksella."
sourceHash: "1a0ba54e5fab"
---
Jotkin tapahtumat ovat joka kuukausi samat: vuokra, kiinteä kuukausilaskutus, palkka, lainan lyhennys. Toistuva tapahtuma on malli, jolla on aikataulu. Kun sellainen erääntyy, Manager muistuttaa sinua ja luo asiakirjan puolestasi.

## Mikä voi toistua

Tarjoukset, myyntitilaukset, myyntilaskut, ostotilaukset, ostolaskut, kuitit, maksut, tilisiirrot, palkkalaskelmat ja kirjanpitoviennit. Kukin on käytettävissä, kun sen välilehti on otettu käyttöön.

## Luo toistuva tapahtuma

**Olemassa olevasta asiakirjasta** (helpoin tapa): avaa asiakirja painikkeella `View`, napsauta `Copy to` ja valitse `New Recurring Sales Invoice` tai vastaava. Manager kopioi sisällön, ja sinä lisäät aikataulun.

**Alusta alkaen:** siirry kohtaan `Settings` → `Recurring Transactions`, valitse laji ja napsauta painiketta `New Recurring …`.

### Aikataulu

| Kenttä | Merkitys |
|---|---|
| Seuraava julkaisupäivä | Mille päivälle seuraava asiakirja päivätään |
| `Every` | Kuinka usein: kuukausien, viikkojen tai päivien määrä. Vuosittaista varten käytä 12 kuukautta |
| Kuukauden päivä | Kuukausittaisissa aikatauluissa: sama päivä joka kuukausi tai kuukauden viimeinen päivä |
| Päättyy | `Until further notice` tai tiettynä päivänä |

Muu osa lomakkeesta on sama kuin tavallisessa asiakirjassa: asiakas tai toimittaja, rivit, summat, verokoodit. Toistuvissa myyntilaskuissa on lisäksi maksuehto päivinä.

## Miten ne luodaan

Toistuvia tapahtumia **ei luoda huomaamatta**. Manager odottaa vahvistustasi, jotta mitään ei kirjata kirjanpitoosi eikä lähetetä asiakkaalle tietämättäsi.

1. Kun mallin seuraava päivä koittaa, kyseisen välilehden viereen ilmestyy lukumäärä ja välilehdellä näkyy ilmoitus odottavista toistuvista tapahtumista.
2. Napsauta ilmoitusta, niin näet odottavien luettelon.
3. Valitse ne, jotka haluat luoda, ja napsauta `Batch Create`.

Jokainen asiakirja:

- päivätään aikataulun mukaiselle päivälleen,
- saa seuraavan automaattisen viitenumeron ja
- on siitä eteenpäin tavallinen asiakirja. Sen muokkaaminen ei muuta mallia.

Mallin seuraava päivä siirtyy sen jälkeen yhden välin eteenpäin.

::: tip Rästien kiinni kurominen
Jos et ole avannut Manageria kolmeen kuukauteen, kuukausittainen malli on kolme kautta jäljessä. Jokainen `Batch Create` luo yhden kauden, joten toista sitä, kunnes mitään ei enää odota.
:::

## Muuttaminen tai lopettaminen

Siirry kohtaan `Settings` → `Recurring Transactions`, avaa malli ja muokkaa sitä. Muutokset koskevat siitä eteenpäin luotavia asiakirjoja. Kun haluat lopettaa toiston, aseta päättymispäivä tai poista malli. Jo luotuihin asiakirjoihin tämä ei vaikuta.

Jos haluat ohittaa yhden kauden, esimerkiksi kun asiakas keskeyttää tilauksen kuukaudeksi, muokkaa mallia ja siirrä seuraava julkaisupäivä eteenpäin seuraavaan päivään, jolle haluat asiakirjan.

Jos haluat muuttaa vain yhtä asiakirjaa, luo se ensin ja muokkaa sitten asiakirjaa.

## Asiat, jotka vaihtelevat hieman

Jos summa muuttuu joka kerta, kuten sähkölaskussa, toistuva tapahtuma säästää silti työtä: luo asiakirja odottavien luettelosta ja muokkaa sitten sen summaa.

## Ideoita

| Toistuva | Mihin |
|---|---|
| Myyntilasku | Vuokralaisilta laskutettava vuokra, kiinteät kuukausilaskutukset, tilaukset, huoltosopimukset |
| Ostolasku | Vuokra, leasingmaksut, vakuutusmaksuerät, ohjelmistotilaukset |
| Maksu | Lainan lyhennykset, toistuvat maksutoimeksiannot |
| Palkkalaskelma | Kuukausipalkkainen henkilöstö |
| Kirjanpitovienti | Ennakkomaksun purkaminen kuukausi kerrallaan, kuukausittainen jaksotus |
| Tilisiirto | Säännöllinen siirto säästötilille tai verovaraustilille |
