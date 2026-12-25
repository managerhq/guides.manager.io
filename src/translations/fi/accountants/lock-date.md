---
title: "Lukituspäivämäärä"
description: "Estä valmiin kauden tapahtumien lisääminen, muuttaminen ja poistaminen."
sourceHash: "39a4e0c0ca23"
---
Koska Manager muodostaa raporttinsa tositteistasi, vanhan tositteen muuttaminen muuttaa vanhoja raportteja. Siitä on hyötyä kauden ollessa auki, mutta se on vaarallista, kun kausi on jo raportoitu. Lukituspäivämäärä suojaa valmiit kaudet.

## Aseta se

1. Siirry kohtaan `Settings` → `Lock Date`.
2. Rastita `Lock accounting periods`.
3. Syötä kenttään `Until` suojattavan kauden viimeinen päivä.
4. Napsauta `Update`.

Yrityksen yläreunassa näkyy riippulukko niin kauan kuin lukituspäivämäärä on asetettu. Vie osoitin sen päälle, niin näet päivämäärän. Napsauttamalla sitä pääset suoraan lomakkeelle `Lock Date`.

## Mitä se estää

Tapahtumia, jotka on päivätty **lukituspäivämäärälle tai sitä ennen**, ei voi:

- luoda,
- poistaa eikä
- muokata tavalla, joka muuttaisi kirjanpitoa.

Lukitusta tapahtumasta voi yhä korjata asioita, jotka eivät vaikuta lukuihin, kuten kuvauksen.

Se estää myös:

- lukitulle kaudelle päivätyt valuuttakurssit ja varaston yksikkökustannukset,
- lukittujen tapahtumien poistamisen toiminnolla `Batch Delete`,
- tuodut tiliotteen rivit, jotka on päivätty lukituspäivämäärälle tai sitä ennen; ne ohitetaan.

`Inventory Cost Correction` laskee uudelleen vain lukituspäivämäärän jälkeiset päivät.

## Milloin sitä siirretään

| Milloin | Aseta lukituspäivämääräksi |
|---|---|
| Olet antanut kauden veroilmoituksen | Kyseisen kauden viimeinen päivä |
| Kirjanpitäjäsi on saanut vuoden tilinpäätöksen valmiiksi | Tilinpäätöspäivä |
| Olet saanut kuukauden valmiiksi ja tarkistanut sen | Kyseisen kuukauden viimeinen päivä, jos haluat valvoa kuukausi kerrallaan |

## Lukitun kauden muuttaminen

Jos sinun on korjattava jotakin lukitulla kaudella:

1. Siirry kohtaan `Settings` → `Lock Date` ja siirrä päivämäärää taaksepäin tai poista valinta ruudusta.
2. Tee muutos.
3. Aseta lukituspäivämäärä uudelleen.

Kun lukitus on pois päältä, riippulukko näkyy avoimena muistutuksena siitä, että lukitus pitää kytkeä takaisin päälle.

Lukituspäivämäärä suojaa vahingoilta, se ei ole tietoturvaeste: kuka tahansa, joka voi avata asetuksen `Lock Date`, voi muuttaa sitä. Anna tämä käyttöoikeus palvelin- ja pilviversioissa vain niille, joille se kuuluu. Katso [Käyttäjät ja käyttöoikeudet](/admin/users-and-permissions/).

::: warning Mieti ennen kuin avaat lukituksen
Jos kauden luvut on jo toimitettu verottajalle, pankille tai osakkeenomistajille, muutos tarkoittaa, ettei kirjanpito enää vastaa sitä, mitä raportoitiin. Usein on parempi tehdä korjaus kuluvalla kaudella ja kirjata muistiin, miksi.
:::
