---
title: "Ettevõtte teisaldamine ja sinu andmete asukoht"
navTitle: "Ettevõtte teisaldamine"
description: "Kus Manager sinu andmeid hoiab, kuidas viia ettevõte teise arvutisse või teise versiooni ja kuidas jagada seda oma raamatupidajaga."
sourceHash: "5a6219c20207"
---
## Kus sinu andmed on

Iga ettevõte on üks fail laiendiga `.manager`, mille nimi tuleb ettevõtte nimest. Kõik versioonid kasutavad sama vormingut.

Töölaua- ja serveriversioonis on failid **andmekaustas**. Vaikimisi on see kaust nimega `Manager.io` sinu dokumentide kaustas.

| Andmekaustas | Sisaldab |
|---|---|
| ``Businesses`` | Iga ettevõtte kohta üks `.manager`-fail |
| ``Blobs``, ``Packs`` | Manuste sisu |
| ``Trash`` | Ettevõtted, mille oled eemaldanud |
| ``Users`` | Kasutajakontod (serveriversioon) |

Ekraan `Businesses` loetleb igal avamisel `.manager`-failid, mille ta leiab kaustast ``Businesses``. Programmis endas ei hoita sinu raamatupidamisest midagi.

Varasematest versioonidest pärit paigaldused võivad hoida andmeid hoopis sinu süsteemi rakenduseandmete kaustas. Manager kasutab seda kausta edasi, kui leiab sinu ettevõtted sealt.

### Andmekausta muutmine (töölauaversioon)

Kasuta menüüd: `File` → `Change Data Folder...`. Vali kaust ja taaskäivita Manager. `File` → `Reset Data Folder` taastab vaikekausta.

Kausta muutmine sinu faile ei teisalda. Kopeeri vana kausta sisu ise uude kausta, kui Manager on suletud.

Põhjused kausta muutmiseks: soovid hoida andmeid teisel kettal või pilvesalvestusteenuse sünkroonitavas kaustas.

::: warning Korraga ühes arvutis
Andmekausta sünkroonimine annab sulle koopia mujal. See ei tee Managerist mitme kasutaja tarkvara. Ära ava kunagi sama ettevõtet kahes arvutis korraga: tekivad vastuolulised koopiad. Kui mitu inimest peavad töötama samal ajal, kasuta serveri- või pilveversiooni.
:::

## Ettevõtte viimine teise arvutisse

1. Vanas arvutis: ava ettevõte, klõpsa `Backup`, märgi `Attachments`, kui kasutad manuseid, ja salvesta fail.
2. Toimeta fail uude arvutisse.
3. Uues arvutis: paigalda Manager, seejärel `Add Business` → `Import Business` ja vali fail.

See toimib Windowsi, macOS-i ja Linuxi vahel.

Uue arvuti Manager peab olema sama versioon või uuem. Kahtluse korral paigalda sinna kõigepealt uusim versioon.

## Liikumine versioonide vahel

Samad kaks sammu viivad ettevõtte töölaua-, serveri- ja pilveversiooni vahel mis tahes suunas:

1. `Backup` seal, kus ettevõte praegu on.
2. `Add Business` → `Import Business` seal, kuhu see minema peab.

| Kust → kuhu | Märkused |
|---|---|
| Töölaud → pilv või server | Lisa pärast oma meeskonnale kasutajad. Lõpeta töölauakoopia kasutamine või eemalda see, et keegi ei sisestaks andmeid valesse kohta |
| Pilv või server → töölaud | Kasutajakontod ei ole ettevõtte faili osa ja töölauaversioonis sisselogimist ei ole |
| Server → pilv või ühest serverist teise | Kasutajakontod kaasa ei tule: loo need uuesti. Igale kasutajanimele määratud õigused on salvestatud ettevõttesse, seega kehtivad need taas kohe, kui sama kasutajanimega kasutajale ettevõte määratakse |

## Töö koos raamatupidajaga

| Korraldus | Kuidas |
|---|---|
| Te mõlemad kasutate töölauaversiooni | Saada varukoopia. Sinu raamatupidaja impordib selle, teeb oma töö ja saadab tagasi varukoopia, mille sina impordid. **Selle aja jooksul tohib andmeid sisestada ainult üks teist**, sest kahte koopiat ei saa kokku liita |
| Sa kasutad pilve- või serveriversiooni | Lisa oma raamatupidaja kasutajaks. Töötate mõlemad samas ettevõttes, soovi korral ka samal ajal |
| Sinu raamatupidajal on vaja ainult vaadata | Saada varukoopia. Ta impordib selle ülevaatamiseks ja saadab sulle loendi muudatustest, mis tuleb teha |

Managerit tundva raamatupidaja leidmiseks vaata kataloogi aadressil [www.manager.io](https://www.manager.io/accountants/).

## Ettevõtte kopeerimine

Kui tahad proovida midagi riskantset või alustada uut ettevõtet sama seadistusega, mis on olemasoleval:

1. Tee varukoopia.
2. Impordi see. See saabub teise ettevõttena, mille nime järel on number.
3. Nimeta see ümber: ava ettevõte ja klõpsa üleval nime kõrval `Rename`.

Jaotises `Extensions` on ka tööriist, millega saab seadistuse ilma tehinguteta ühest ettevõttest teise kopeerida.

## Ettevõtte ümbernimetamine

Ava ettevõte ja klõpsa selle nime kõrval `Rename`. Ümber nimetatakse ka kettal olev fail.

See muudab nime ainult loendis `Businesses`. Arvetele ja aruannetele trükitav nimi on `Business Name` jaotises `Settings` → `Business Details` ja seda muudad seal. Kumbki muudatus ei puuduta sinu raamatupidamisandmeid ega varem tehtud varukoopiaid.

## Fail, mis ei avane

| Teade | Tähendus | Mida teha |
|---|---|---|
| Vajalik on uuem versioon | Faili salvestas viimati uuem Manager kui see, mida sa kasutad | Uuenda Manager |
| Andmebaas on vigane | Fail on kahjustatud, tavaliselt kettavea või katkenud sünkroonimise tõttu | Taasta oma viimane varukoopia. Teade selgitab ka taasteprotseduuri tehniliselt pädevatele kasutajatele |
