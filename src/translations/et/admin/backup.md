---
title: "Varundamine ja taastamine"
description: "Tee ettevõttest koopia, mille saad taastada pärast viga, arvuti riket või vargust. Kui tihti varundada, kus koopiaid hoida ja kuidas andmed tagasi saada."
sourceHash: "2274e2bbb696"
---
Varukoopia on ühe ettevõtte koopia ühes failis. Selle abil saad oma raamatupidamise tagasi pärast kettariket, sülearvuti vargust või viga, mida ei saa tagasi võtta. Ilma selleta võid kaotada kõik.

Töölaua- ja serveriversioonis **vastutad varukoopiate eest sina**. Miski ei tee neid sinu eest.

## Varukoopia tegemine

1. Ava ettevõte.
2. Klõpsa üleval paremal `Backup`.
3. Vali suvandid:

| Suvand | Mida see teeb |
|---|---|
| `Timestamp` | Lisab failinimele tänase kuupäeva, näiteks `Northwind (2026-03-31).manager`. Märgi see, et varukoopiad üksteist üle ei kirjutaks |
| `Attachments` | Lisab failid, mille oled kirjetele manustanud. Varukoopia on siis `.tar`-fail, mis sisaldab ettevõtet ja selle manuseid |

4. Salvesta fail.

Ühes varukoopias on üks ettevõte. Kui pead mitme ettevõtte raamatupidamist, varunda igaüks eraldi.

::: warning Manused on eraldi
`.manager`-failis on kõik sinu raamatupidamisandmed: tehingud, seaded, ajalugu ja saadetud e-kirjade logi. Selles **ei ole** manustatud faile, näiteks skannitud arveid. Kui kasutad manuseid, märgi `Attachments`, muidu neid varukoopias ei ole.
:::

## Kus varukoopiaid hoida

Varukoopia, mis asub originaaliga samal kettal, kaitseb sind vigade eest, aga mitte arvuti kaotamise eest. Hoia koopiaid mujal:

- välisel kettal, mille pärast lahti ühendad,
- pilvesalvestusteenuses,
- teises arvutis.

Hoia alles rohkem kui üks koopia. Kui midagi läks valesti kolm nädalat tagasi ja märkasid seda alles täna, on eilses varukoopias sama viga.

## Kui tihti

Mõõdupuu on lihtne: varunda nii tihti, et oleksid valmis ja suuteline sisestama uuesti kõik, mis on kirja pandud pärast viimast varukoopiat.

| Tegevus | Varunda |
|---|---|
| Igapäevane kasutus | Igal päeval, mil andmeid sisestad, või vähemalt kord nädalas |
| Enne hulgitoimingut või pangaväljavõtte importi | Iga kord |
| Enne Manageri uuendamist | Iga kord |
| Pärast kuu või aasta lõpetamist | Hoia see varukoopia alatiseks alles |

Lihtne harjumus: märgi `Timestamp` ja varunda iga tööpäeva lõpus kausta, mida sinu pilvesalvestusteenus sünkroonib.

## Varukoopia taastamine

Taastamine tähendab varukoopia importimist ettevõttena.

1. Mine ekraanile `Businesses`.
2. Klõpsa `Add Business` → `Import Business`.
3. Vali varukoopia fail: `.manager`-fail või `.tar`-fail, kui see sisaldab manuseid.
4. Klõpsa `Import Business`.

Import **ei kirjuta kunagi üle** olemasolevat ettevõtet. Kui sama nimega ettevõte on juba olemas, lisatakse imporditud ettevõte nii, et nime järel on number, näiteks „Northwind(1)“. Kontrolli, et see on õige, seejärel eemalda vana ja nimeta uus ümber.

Imporditud ettevõte saab nime faili järgi. Suvandiga `Timestamp` tehtud varukoopia saabub seetõttu nimega, milles on kuupäev, näiteks „Northwind (2026-03-31)“, ja nii näed, millise koopiaga on tegu. Kuupäevast vabanemiseks nimeta fail enne importimist ümber või kasuta hiljem nuppu `Rename`. Dokumentidele trükitavat nime see ei mõjuta: selleks on `Business Name` jaotises `Settings` → `Business Details`.

Enne kui imporditud ettevõttele toetud, ava see ja vaata üle `Summary`. Seejärel hoolitse, et kasutusel oleks ainult üks koopia. Kaks peaaegu sama nimega ettevõtet viivad kergesti selleni, et kanded tehakse valesse.

Harjuta taastamist üks kord läbi, enne kui seda päriselt vaja läheb.

Manageri uuema versiooniga tehtud varukoopiat ei saa avada vanema versiooniga. Uuenda kõigepealt Manager.

## Tagasivõtmine ilma varukoopiata

Üksiku vea puhul ei pruugi varukoopiat üldse vaja minna:

- **Muuda või kustuta** vale tehing. Aruanded parandavad end ise.
- **Ajalugu**, mille leiad ettevõtte ülevalt paremalt, loetleb kõik muudatused koos sellega, kes ja millal need tegi, ning näitab, milline kirje enne välja nägi. Vaata [Ajalugu, uuendused ja hooldus](/admin/history-and-updates/).
- **Eemaldatud ettevõtet** ei kustutata. See läheb prügikasti, kust saad selle taastada.

## Ettevõtte eemaldamine

Klõpsa ekraanil `Businesses` nuppu `Remove Business`, vali ettevõte ja kinnita. Ettevõte liigub prügikasti.

Eemaldatud ettevõtete nägemiseks klõpsa prügikasti ikooni. Seal saad kasutada nuppu `Restore Business`. Jäädavalt saab ettevõtte kustutada alles siis, kui see on olnud prügikastis üle 30 päeva.

## Pilveversioon

Pilveversioonis hoiab teenus varukoopiaid sinu eest. Sellegipoolest saad nupuga `Backup` alla laadida omaenda koopia ja iga aasta lõpus on mõistlik seda teha.

## Töölauaversioon: automaatne koopia väljaspool arvutit

Töölauaversioon hoiab kõiki ettevõtteid ühes andmekaustas. Kui tõstad selle kausta pilvesalvestusteenuse sünkroonitavasse kausta, kopeeritakse iga muudatus automaatselt sinu arvutist välja: vaata [Ettevõtte teisaldamine](/admin/moving-data/). See on kasulik lisa, mitte kuupäevaga varukoopiate asendaja, sest sünkroonitakse ka viga.
