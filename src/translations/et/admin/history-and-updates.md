---
title: "Ajalugu, uuendused ja hooldus"
navTitle: "Ajalugu ja uuendused"
description: "Vaata, kes mida ja millal muutis, hoia Manager ajakohasena ja saa aru versiooninumbritest."
sourceHash: "0a3f02673854"
---
## Ajalugu

Manager salvestab iga ettevõttes tehtud muudatuse: iga loodud, muudetud või kustutatud kirje.

Ava ettevõte ja klõpsa üleval paremal `History`. Selleks on vaja ettevõttele täielikku juurdepääsu.

| Veerg | Näitab |
|---|---|
| `Timestamp` | Millal |
| `User` | Kes. Töölauaversioonis on üks kasutaja |
| `Description` | Milline kirje |
| `Action` | Loodud, muudetud või kustutatud |

Filtreeri kasutaja, kirje tüübi või tegevuse järgi. Klõpsa real `View`, et näha kirje väärtusi enne ja pärast; vanad väärtused on läbi kriipsutatud.

Ainult ühe kirje ajaloo nägemiseks ava kirje nupuga `View` ja klõpsa ekraani allservas väikest nuppu `History`. See vastab otsimata küsimusele „millal see arve loodi ja kes on seda pärast muutnud?“.

E-kirja saatmine ei ole muudatus sinu raamatupidamises, seega seda jaotises `History` ei ole. Saadetud e-kirjadel on oma loend: vaata allpool.

Milleks seda kasutada:

- **Midagi muutus ja sa ei tea, miks.** Leia kirje jaotisest `History` ja vaata, kes seda muutis ja milline see enne oli.
- **Midagi kustutati.** `History` näitab, mida kirje sisaldas, nii et saad selle uuesti sisestada.
- **Muudatus tuleb tagasi võtta.** Ajaloolehe allservas olev nupp `Undo` taastab seal näidatud muudatuste eelmised väärtused. Kui üks tegevus muutis mitut kirjet, taastatakse need koos. Tagasivõtmist ennast ei saa tagasi võtta, seega loe kõigepealt, mida leht loetleb.
- **Ülevaatus.** Omanik või raamatupidaja saab üle vaadata, mida on sisestatud pärast tema viimast vaatamist.

::: warning Enne tagasivõtmist
- `Undo` ei piirdu viimase muudatusega. Tagasi saab võtta loendi mis tahes kande, mis tahes järjekorras.
- See toimib ainult siis, kui kirje on endiselt selline, nagu see muudatus ta jättis. Kui kirjet on pärast seda uuesti muudetud, ei juhtu midagi: võta kõigepealt tagasi hilisem muudatus või muuda kirjet käsitsi.
- Kanne, mille tagasi võtad, kaob jaotisest `History`.
- Kirjed viitavad üksteisele. Näiteks põhivara loomise tagasivõtmine mõjutab ostuarvet, millega see osteti. Kui taastatavast kirjest sõltuvad teised kirjed, tee kõigepealt [varukoopia](/admin/backup/).
:::

Ajalugu on ettevõtte faili osa, seega liigub see varukoopiatega kaasa.

## E-kirjad ja manused

Nupu `History` kõrval:

- `Emails` loetleb kõik ettevõttest saadetud e-kirjad koos staatusega.
- `Attachments` loetleb kõik mis tahes kirjele manustatud failid, kui neid on vähemalt üks.

## Manageri uuendamine

Managerit täiustatakse pidevalt ja uusi versioone ilmub sageli. Kõiki neid ei ole sul vaja. Uuenda siis, kui väljalase sisaldab midagi, mida soovid, või iga kuu või kahe tagant, et püsida ajakohasena.

### Versiooninumbrid

Versiooninumber koosneb kuupäevast ja järgunumbrist: `26.5.15.3605` on versioon, mis anti välja 15. mail 2026. Väljalasete loend koos igaühe muudatustega on aadressil [www.manager.io/releases](https://www.manager.io/releases/).

Kasutatav versioon on näidatud hallis kirjas iga ekraani allservas. Töölauaversioonis leiad selle ka menüüst `Help` → `About`. Abi küsides nimeta see.

### Töölauaversioon

1. Tee igast ettevõttest [varukoopia](/admin/backup/).
2. Laadi praegune versioon alla aadressilt [www.manager.io/download](https://www.manager.io/download/).
3. Paigalda see vana peale. Ära enne midagi desinstalli. macOS-is lohista uus Manager kausta Applications ja lase sellel vana koopia asendada.

Paigaldamine sinu andmeid ei puuduta. Iga ettevõte viiakse automaatselt uuele versioonile, kui selle esimest korda avad.

### Serveriversioon

Vaata [Serveriversioon](/admin/server-edition/).

### Pilveversioon

Töötab alati uusima versiooniga. Midagi ei ole vaja teha.

::: warning Tagasi minna ei saa
Kui uuem versioon on ettevõtte avanud, siis vanem versioon seda enam ei ava. See on oluline, kui mängus on kaks arvutit: kui sinu raamatupidaja uuendab Manageri ja saadab ettevõtte sulle tagasi, pead ka sina uuendama, enne kui saad selle importida. Pilveversioon on alati uusimal versioonil, seega uuenda oma töölauaversiooni, enne kui impordid pilvest võetud varukoopia.

Kui pead kunagi vanema versiooni juurde tagasi pöörduma, on ainus võimalus taastada enne uuendamist tehtud varukoopia.
:::

## Keel ja välimus

- Ülemisel ribal olev keelevalik muudab sinu jaoks Manageri ekraanide keelt. See ei muuda sinu andmeid ega seda, mida trükitakse sinu enda sõnadega. Manager on saadaval umbes seitsmekümnes keeles.
- Tumeda režiimi lüliti on selle kõrval.

### Mida keelevahetus tõlgib ja mida mitte

Manager tõlgib omaenda sõnad: vahekaartide nimed, väljade sildid, nupud, aruannete pealkirjad ja sisseehitatud kontode nimed. Ta ei tõlgi midagi, mille oled ise sisestanud: sinu loodud kontosid ja gruppe, artiklite nimesid, kirjeldusi, lisaväljade nimesid, jaluseid.

Trükitud dokumentide sisseehitatud sildid on selles keeles, milles sa parajasti töötad. Kui tahad ühele kliendile koostada prantsuskeelse arve, lülitu prantsuse keelele, ava arve ja trüki see või saada e-postiga, seejärel lülitu tagasi.

Kui töötad kahes keeles:

- Pane oma kontodele nimi mõlemas keeles, näiteks „Donaciones | Donations“. Sisseehitatud kontod tõlgitakse sinu eest.
- Kirjuta kirjeldused, maksetingimused ja jalused selle inimese keeles, kes dokumenti loeb.
- Lülitu keelte vahel edasi-tagasi ja vaata oma dokumendid kummaski keeles üle, enne kui midagi saadad.

Araabia, divehi, heebrea, kurdi, puštu, pärsia ja urdu keeles on kogu ekraan ja ka sinu dokumendid paremalt vasakule.

## Kettaruumi vabastamine

Ekraanil `Businesses` on iga ettevõtte juures näidatud selle faili suurus. Klõpsa suurusel, et jõuda toiminguni `Vacuum`, mis ehitab faili uuesti üles ja vabastab kustutatud kirjetest maha jäänud ruumi. Seda on vaja harva.

## Perioodi lukustamise kuupäev

Kuidas takistada lõpetatud perioodide muutmist, vaata juhendist [Perioodi lukustamise kuupäev](/accountants/lock-date/).
