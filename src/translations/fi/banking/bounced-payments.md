---
title: "Palautuneet ja peruutetut maksut"
navTitle: "Palautuneet maksut"
description: "Mitä tehdä, kun asiakkaan sekki palautuu maksamattomana tai pankki ottaa takaisin talletuksen, jonka olit jo kirjannut."
sourceHash: "15e4fd83a520"
---
Kirjasit asiakkaalta kuitin. Sitten sekki palautuu maksamattomana tai pankki peruuttaa talletuksen. Asiakas on sinulle yhä velkaa, ja sen on näyttävä kirjanpidossasi.

Korjaustapoja on kolme, ja oikea valinta riippuu yhdestä kysymyksestä: **näkyikö raha koskaan tiliotteellasi?**

| Mitä pankissa tapahtui | Mitä teet Managerissa |
|---|---|
| Ei vielä mitään. Sekki esitetään lunastettavaksi uudelleen | Jätä kuitti odottamaan |
| Ei mitään. Sekki on arvoton eikä koskaan päätynyt tiliotteellesi | Poista kuitti |
| Talletus näkyi tiliotteella, ja sen jälkeen se otettiin takaisin | Kirjaa peruutus maksuna |

## Jätä kuitti odottamaan

Toimi näin, kun ongelma on tilapäinen ja pankki hyväksyy sekin uudelleen.

Muokkaa kuittia, aseta kenttään `Cleared` arvo `On a later date` ja jätä päivämäärä tyhjäksi. Kuitin tila on nyt `Pending`. Kun sekki lopulta menee läpi, anna päivämäärä.

Tämä onnistuu vain pankkitilillä, jolla on rastitettu `Can have pending transactions`. Katso [Pankki- ja käteistilit](/banking/bank-accounts/).

## Poista kuitti

Sekki, jota ei koskaan lunastettu, on sama asia kuin ei maksua lainkaan. Jos se ei koskaan näkynyt tiliotteellasi, poista kuitti. Lasku palaa maksamattomaksi.

::: warning Ei käteismyynnille
Jos kuitti oli käteismyynti, jonka taustalla ei ole myyntilaskua, kuitti on ainoa merkintä myynnistä ja mahdollisesti varastosta lähteneistä tavaroista. Kuitin poistaminen poistaa myynnin. Peruuta se sen sijaan alla kuvatulla tavalla.
:::

## Kirjaa peruutus

Jos pankki kirjasi talletuksen ja otti sen sitten takaisin, tiliotteellasi on kaksi riviä: rahaa sisään ja rahaa ulos. Kirjanpitosi tarvitsee molemmat, muuten tili ei [täsmää](/banking/reconciliation/).

Säilytä alkuperäinen kuitti. Kirjaa tililtä lähteneestä rahasta maksu:

| Kenttä | Mitä kirjoitetaan |
|---|---|
| `Date` | Päivä, jona pankki peruutti talletuksen |
| `Paid from` | Pankkitili |
| `Payee` | `Customer`, ja valitse asiakas |
| `Account` | `Accounts receivable`, sitten asiakas ja sitten sama lasku, johon kuitti kohdistettiin |
| Summa | Sekin summa |
| `Description` | Esimerkiksi ”Sekki 1234 palautunut maksamattomana” |

| Tili | Debet | Kredit |
|---|--:|--:|
| Myyntisaamiset (asiakas) | 550.00 | |
| Käteinen ja käteisen vastineet (pankkitili) | | 550.00 |

Lasku on jälleen maksamaton, ja se näkyy erääntyneenä, jos sen eräpäivä on mennyt.

Jos tuot tiliotteita, peruutus saapuu itsestään luokittelemattomana maksuna. Luokittele se samalla tavalla.

### Jos laskua ei ollut

Käteismyynnissä ei ole laskua, jonka voisi avata uudelleen, eikä välttämättä asiakastietuettakaan. Luo asiakas ja kirjaa sitten maksu tilille `Accounts receivable` ja asiakkaalle ilman laskua. Myynti ja varastotapahtuma säilyvät ennallaan, ja asiakas on nyt sinulle velkaa kyseisen summan.

Kun asiakas maksaa kunnolla, kirjaa kuitti tilille `Accounts receivable` ja asiakkaalle. Jos maksua ei koskaan tule, kirjaa saldo luottotappioksi: katso [Kirjanpitoviennit](/accountants/journal-entries/#write-off-a-bad-debt).

## Pankin palvelumaksu

Maksu, jonka pankki veloittaa sinulta palautuneesta sekistä, on erillinen maksu: kenttään `Payee` pankki, tiliksi pankkikulujen kulutilisi.

Jos veloitat maksun edelleen asiakkaalta, tee siitä erillinen myyntilasku. Älä lisää sitä peruutukseen.
