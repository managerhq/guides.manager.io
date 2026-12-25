---
title: "Perioodi lukustamise kuupäev"
description: "Takista lõpetatud perioodi tehingute lisamist, muutmist ja kustutamist."
sourceHash: "39a4e0c0ca23"
---
Kuna Manager arvutab aruanded sinu dokumentidest, muudab vana dokumendi muutmine ka vanu aruandeid. See on kasulik, kuni periood on avatud, ja ohtlik, kui selle kohta on aruanded juba esitatud. Perioodi lukustamise kuupäev kaitseb lõpetatud perioode.

## Perioodi lukustamise kuupäeva määramine

1. Ava `Settings` → `Lock Date`.
2. Märgi ruut `Lock accounting periods`.
3. Sisesta väljale `Until` selle perioodi viimane päev, mida tahad kaitsta.
4. Klõpsa `Update`.

Kuni lukustamise kuupäev on määratud, kuvatakse ettevõtte ülaosas tabalukk. Kuupäeva nägemiseks vii kursor selle kohale. Klõpsa seda, et minna otse vormile `Lock Date`.

## Mida see blokeerib

Tehinguid, mille kuupäev on **lukustamise kuupäev või sellest varasem**, ei saa:

- luua,
- kustutada ega
- muuta viisil, mis muudaks raamatupidamise arve.

Lukustatud tehingus saad endiselt parandada asju, mis arve ei mõjuta, näiteks kirjeldust.

Lisaks blokeerib see:

- vahetuskursid ja varude ühiku omahinnad, mille kuupäev on lukustatud perioodis,
- lukustatud tehingute kustutamise funktsiooniga `Batch Delete`,
- imporditud pangaväljavõtte read, mille kuupäev on lukustamise kuupäev või sellest varasem; need jäetakse vahele.

`Inventory Cost Correction` arvutab ümber ainult lukustamise kuupäevast hilisemad kuupäevad.

## Millal seda edasi nihutada

| Millal | Määra lukustamise kuupäevaks |
|---|---|
| Oled esitanud perioodi maksudeklaratsiooni | Selle perioodi viimane päev |
| Sinu raamatupidaja on aasta aruanded lõpetanud | Aastalõpu kuupäev |
| Oled kuu lõpetanud ja üle kontrollinud | Selle kuu viimane päev, kui soovid kontrolli kuude kaupa |

## Lukustatud perioodi muutmine

Kui pead lukustatud perioodis midagi parandama:

1. Ava `Settings` → `Lock Date` ja nihuta kuupäev varasemaks või eemalda ruudust märge.
2. Tee muudatus.
3. Määra lukustamise kuupäev uuesti.

Kuni lukk on välja lülitatud, kuvatakse tabalukk avatuna, et tuletada meelde see uuesti sisse lülitada.

Perioodi lukustamise kuupäev on kaitse juhuslike vigade vastu, mitte turvatõke: igaüks, kes saab avada seadistuse `Lock Date`, saab seda muuta. Serveri- ja pilveversioonis anna see õigus ainult neile, kellel see peab olema. Vaata [Kasutajad ja õigused](/admin/users-and-permissions/).

::: warning Mõtle enne luku avamist
Kui perioodi arvud on juba esitatud maksuhaldurile, pangale või osanikele, tähendab muudatus, et raamatupidamine ei vasta enam esitatud andmetele. Sageli on parem teha parandus jooksvas perioodis ja märkida üles põhjus.
:::
