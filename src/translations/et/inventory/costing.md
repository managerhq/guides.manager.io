---
title: "Laoartiklite omahind"
description: "Kuidas Manager arvutab, mis müüdud kaup sulle maksma läks. Keskmine omahind, ühikute omahinnad ja Inventory Cost Correction, mille pead käivitama."
sourceHash: "88594c6d35e8"
---
Kui müüd artikli, peab Manager teadma, mis see artikkel sulle maksma läks, et näidata kasumit. Kui oled sama artiklit aja jooksul ostnud eri hindadega, siis milline hind kehtib?

## Keskmine omahind

Manager kasutab **libisevat kaalutud keskmist**. Artikli kõiki ühikuid käsitletakse ühe kogumina. Iga ost lisab kogumisse oma koguse ja maksumuse. Ühe ühiku omahind on kogumi kogumaksumus jagatud selle kogusega. Iga müük võtab ühikud välja selle keskmise hinnaga.

::: example
Ostad 10 ühikut hinnaga 5.00 ja seejärel 10 ühikut hinnaga 7.00. Sul on 20 ühikut, mis läksid maksma 120.00, seega keskmine on 6.00. Müüd 8 ühikut: nende omahind on 48.00. Sulle jääb 12 ühikut hinnaga 6.00, väärtusega 72.00.
:::

Proovi järele. Osta eri hindadega, müü ja jälgi keskmist.

<div data-widget="average-cost"></div>

Pane tähele:

- Ost uue hinnaga muudab kõigi laos olevate ühikute keskmist.
- Müük keskmist ei muuda.
- Müügihinnal ei ole omahinnaga mingit pistmist.

## Kus Manager omahinda hoiab: ühikute omahinnad

Manager salvestab iga artikli ühiku omahinna kuupäevadega loendina, mille leiad kohast `Settings` → `Inventory Unit Costs`. Igal kirjel on `Date`, `Inventory Item` ja `Unit cost` sinu baasvaluutas.

Kui müüd artikli, kannad selle maha või kasutad seda tootmises, otsib Manager artikli ühiku omahinna, mille kuupäev on **tehingu kuupäev või sellest varasem**, ja kasutab kõige hilisemat. Kirje kehtib seni, kuni hilisema kuupäevaga kirje selle asendab.

| Kui | Siis |
|---|---|
| Artiklil on ühiku omahind müügi kuupäeval või enne seda | Müügi kulu = kogus × see ühiku omahind |
| Artiklil ei ole ühiku omahinda üldse | Müügi kulu = null. Kogused liiguvad ikkagi. Sinu kasum on näidatud liiga suurena, kuni vea parandad |

## Inventory Cost Correction

Ühikute omahindu **ei** uuendata automaatselt iga kord, kui ostad. Sa uuendad neid, käivitades toimingu `Inventory Cost Correction`.

See käib iga artikli kõik ostud, müügid, mahakandmised ja tootmistellimused kuupäevade järjekorras läbi, arvutab igas punktis libiseva keskmise ja võrdleb tulemust olemasolevate ühikute omahindadega. Seejärel näitab see, mida ta muuta soovitab.

### Käivitamine

1. Ava `Settings` → `Inventory Unit Costs` ja klõpsa `Inventory Cost Correction`. Või klõpsa vahekaardil `Inventory Items` veeru `Total cost` kohal nuppu `Recalculate`.
2. Manager loetleb artiklite kaupa ühikute omahinnad, mille ta looks, uuendaks või kustutaks.
3. Jäta need, millega nõustud, märgituks ja klõpsa `Apply Changes`.

Sinu aruanded muutuvad kohe: müüdud kaupade kulu, kasum ja laovarude väärtus kasutavad kõik uusi ühikute omahindu.

### Millal käivitada

- Enne perioodi kasumi vaatamist: vähemalt kord kuus.
- Pärast minevikukuupäevaga ostude sisestamist või parandamist.
- Pärast tootmistellimuste sisestamist.
- Aasta lõpus, enne perioodi lukustamist.

### Miks see ei ole automaatne

Ühe ostu muutmine võib muuta selle artikli iga hilisema müügi kulu ja kõige sellest valmistatu omahinda. Kui see toimuks märkamatult iga kord, kui dokumendi salvestad, muutuksid varasemad arvud ilma hoiatuseta. Kui käivitad selle ise, otsustad sina, millal arvud muutuvad.

Toiming arvestab [perioodi lukustamise kuupäeva](/accountants/lock-date/): lukustatud perioodi ühikute omahindu ei puudutata.

### Ühikute omahindu saab määrata ka käsitsi

`Settings` → `Inventory Unit Costs` → `New Inventory Unit Cost`. See on kasulik normkuluarvestuse puhul või selleks, et anda artiklile esimene omahind päeval, mil alustad.

## Sama näide kuupäevadega

| Kuupäev | Dokument | Kogus | Väärtus | Kogus laos | Kulud kokku | Keskmine |
|---|---|--:|--:|--:|--:|--:|
| 1. märts | Ostuarve, 10 ühikut hinnaga 5.00 | +10 | +50.00 | 10 | 50.00 | 5.00 |
| 8. märts | Ostuarve, 10 ühikut hinnaga 7.00 | +10 | +70.00 | 20 | 120.00 | 6.00 |
| 15. märts | Müügiarve, 8 ühikut hinnaga 12.00 | −8 | −48.00 | 12 | 72.00 | 6.00 |

`Inventory Cost Correction` loob artiklile ühe ühiku omahinna: 15. märts, 6.00. Seejärel kirjendatakse 15. märtsi müük nii:

| Konto | Deebet | Kreedit |
|---|--:|--:|
| Laekumata müügiarved | 96.00 | |
| Kaubamüügi tulud | | 96.00 |
| Müüdud kaupade kulud | 48.00 | |
| Müügiks ostetud kaubad | | 48.00 |

Kuni sa seda käivitanud ei ole, puudub artiklil ühiku omahind ja kaks viimast rida on nullid.

## Millest omahind koosneb

| Dokument | Mõju omahinnale |
|---|---|
| Ostuarve, tasumine või kuluaruanne (Manageris „Majanduskulude võlg“), millel on artikkel | Lisab rea summa, mis on dokumendi vahetuskursiga baasvaluutasse ümber arvestatud, kontole `Inventory on hand` |
| `Freight-in` ostuarvel | Lisab veo-, tolli- ja muud sarnased kulud selle arve laoartiklitele, jagades need võrdeliselt iga rea väärtusega |
| Ostu rida, millel on artikkel ja tühi `Qty` | Lisab summa artikli väärtusele ilma kogust muutmata. Vaata [Kellegi teise arvega esitatud veokulu](#freight-billed-by-someone-else) |
| Ostu-kreeditarve | Võtab tagastatud summa välja |
| Tootmistellimus | Valmistoote omahind on kasutatud materjalid pluss muud kulud, mille lisad. Vaata [Komplektid ja tootmistellimused](/inventory/kits-and-production/) |
| Algsaldo | Sulle kuuluv kogus × keskmine omahind, mille sisestad |

Maks, mille saad tagasi küsida, ei kuulu omahinna hulka.

### Näide: „Kaup sisse“

Ostuarvel on kaks rida: artikkel A summas 600 ja artikkel B summas 400. Vedu maksab 100. Märgi `Freight-in` ja lisa rida summaga 100.

- Artikli A maksumuseks saab 600 + 60 = 660.
- Artikli B maksumuseks saab 400 + 40 = 440.

### Kellegi teise arvega esitatud veokulu

`Freight-in` toimib ainult siis, kui vedu on kaubaga samal ostuarvel. Sageli see nii ei ole: veofirma, tollimaakler või toll esitab sulle eraldi arve või maksad neile kohe.

Lisa need kulud artiklitele ise. Veo ostuarvel või tasumisel:

1. Lisa rida ja vali laoartikkel, mille juurde kulu kuulub.
2. Tühjenda väli `Qty`, nii et see jääb tühjaks.
3. Sisesta kulu summana ja kirjuta kirjeldusse, mis kulu see on.

Summa lisatakse artikli väärtusele kontol `Inventory on hand`. Kogus ei muutu, seega artikli keskmine omahind tõuseb. Lisa üks rida iga artikli kohta, mille vahel kulu jaguneb.

::: example
Ostad tarnijalt 100 ühikut hinnaga 4.00. Kuller esitab sulle nende kohaletoomise eest arve summas 20.00. Lisa kulleri arvele rida artikliga, ilma koguseta ja summaga 20.00. Artiklil on nüüd 100 ühikut, mis läksid maksma 420.00: keskmine on 4.20.
:::

Samasugune rida toimib ka tarnija enda arvel `Freight-in` asemel, kui kulu ei peaks jagunema võrdeliselt väärtusega. Raske ja odav artikkel võib väärida suuremat osa veokulust kui kerge ja kallis. Jaotuse otsustad sina.

Neil kahel dokumendil võivad olla eri kuupäevad. Lisakulu arvestatakse alates veodokumendi kuupäevast. Pärast seda käivita `Inventory Cost Correction`.

## Millal kulu kajastatakse

Müüdud kaupade kulu kirjendatakse **arve kuupäeval** (või sularahamüügi korral laekumise kuupäeval), mitte tarnekuupäeval. Tulu ja selle kulu satuvad samasse perioodi.

## Ka algsaldo vajab ühiku omahinda

Algsaldo määrab koguse ja väärtuse, millega alustad. Ühiku omahinda see ei loo. Pärast algsaldode sisestamist käivita kas `Inventory Cost Correction`, kui sul on juba mõned tehingud, või lisa igale artiklile alguskuupäevaga ühiku omahind, mis võrdub selle algse keskmise omahinnaga.

## Väli „Valuation method“

Igal artiklil on väli `Valuation method` valikutega `First in, first out`, `Weighted average cost` ja `Manual`. See näitab, millist meetodit sa selle artikli puhul kasutad, ja seda saab kuvada veeruna. `Inventory Cost Correction` arvutab libiseva kaalutud keskmise.

Aruanne `Inventory Costing Calculation Worksheet` oskab sinu lõppvaru mingi kuupäeva seisuga hinnata kas FIFO-meetodil (esimesena sisse, esimesena välja) või kaalutud keskmise meetodil. See on arvutuse abivahend ega muuda sinu kontosid.

## Raamatupidajatele

::: accountant
- Süsteem kasutab pidevat laoarvestust. Ostud kapitaliseeritakse varude kontrollkontole; müüdud kaupade kulu kantakse kulusse müügi kuupäeval, kasutades sel kuupäeval kehtivat ühiku omahinda.
- Ühiku omahind on põhiandmete aegrida, mitte tehingupõhine kiht. Ühiku omahinna kirje muutmine või kustutamine hindab ümber kõik selle kehtivusaja väljaminekud.
- Korrigeerimine käib iga artikli ajalises järjekorras läbi, peab jooksvat kogust ja väärtust, määrab igal väljaminekutega päeval ühiku omahinnaks väärtus ÷ kogus ning liidab järjestikused võrdsed omahinnad kokku. See kordab arvutust, kuni tootmistellimuste ahelad koonduvad.
- Väljaminekud, mis viiksid koguse alla nulli, saavad omahinna siis, kui hilisemad sissetulekud taastavad mittenegatiivse koguse.
- Aruande koostamise hetkel kantakse iga sellise artikli jääkväärtus, mille omanduses olev kogus on null või negatiivne, kontole `Negative inventory clearing`. Vaata [Laoarvestuse probleemid](/inventory/troubleshooting/).
- `Inventory Value Summary` peaks kokku langema varude kontrollkontodega bilansis.
:::
