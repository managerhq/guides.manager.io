---
title: "Varnostno kopiranje in obnovitev"
description: "Naredite kopijo podjetja, ki jo lahko obnovite po napaki, okvari računalnika ali kraji. Kako pogosto, kje jo hraniti in kako podatke dobiti nazaj."
sourceHash: "2274e2bbb696"
---
Varnostna kopija je kopija enega podjetja v eni sami datoteki (podjetje Manager na zaslonu imenuje »podjem«). Z njo dobite svoje poslovne knjige nazaj po odpovedi diska, kraji prenosnika ali napaki, ki je ne morete razveljaviti. Brez nje lahko izgubite vse.

V namizni in strežniški izdaji ste **za varnostne kopije odgovorni sami**. Nič jih ne naredi namesto vas.

## Izdelava varnostne kopije

1. Odprite podjetje.
2. Zgoraj desno kliknite `Backup`.
3. Izberite možnosti:

| Možnost | Kaj naredi |
|---|---|
| `Timestamp` | Imenu datoteke doda današnji datum, na primer `Northwind (2026-03-31).manager`. Označite jo, da se varnostne kopije ne prepisujejo med seboj |
| `Attachments` | Vključi datoteke, ki ste jih priložili zapisom. Varnostna kopija je potem datoteka `.tar`, ki vsebuje podjetje in njegove priloge |

4. Shranite datoteko.

Varnostna kopija vsebuje eno podjetje. Če vodite več podjetij, naredite varnostno kopijo vsakega posebej.

::: warning Priloge so ločene
Datoteka `.manager` vsebuje vse vaše računovodske podatke: transakcije, nastavitve, zgodovino in dnevnik poslane elektronske pošte. **Ne** vsebuje pa priloženih datotek, na primer skeniranih računov. Če uporabljate priloge, označite možnost `Attachments`, sicer jih v varnostni kopiji ne bo.
:::

## Kje hraniti varnostne kopije

Varnostna kopija na istem disku kot izvirnik vas varuje pred napakami, ne pa pred izgubo računalnika. Kopije hranite drugje:

- na zunanjem disku, ki ga po kopiranju odklopite,
- v storitvi za shranjevanje v oblaku,
- na drugem računalniku.

Hranite jih več. Če je pred tremi tedni šlo nekaj narobe in ste to opazili šele danes, ima včerajšnja varnostna kopija isto težavo.

## Kako pogosto

Merilo je preprosto: varnostne kopije delajte tako pogosto, da bi bili pripravljeni in zmožni znova vnesti vse, kar je bilo evidentirano od zadnje varnostne kopije.

| Dejavnost | Varnostna kopija |
|---|---|
| Vsakodnevna uporaba | Vsak dan, ko vnašate podatke, ali vsaj tedensko |
| Pred množično operacijo ali uvozom bančnega izpiska | Vsakič |
| Pred posodobitvijo Managerja | Vsakič |
| Po zaključku meseca ali leta | To varnostno kopijo hranite trajno |

Preprosta rutina: označite možnost `Timestamp` in ob koncu vsakega delovnega dne naredite varnostno kopijo v mapo, ki jo sinhronizira vaša storitev za shranjevanje v oblaku.

## Obnovitev varnostne kopije

Obnovitev pomeni, da varnostno kopijo uvozite kot podjetje.

1. Pojdite na zaslon `Businesses`.
2. Kliknite `Add Business` → `Import Business`.
3. Izberite datoteko varnostne kopije: datoteko `.manager` ali datoteko `.tar`, če vsebuje priloge.
4. Kliknite `Import Business`.

Uvoz obstoječega podjetja **nikoli ne prepiše**. Če podjetje z istim imenom že obstaja, se uvoženo doda s številko za imenom, na primer »Northwind(1)«. Preverite, ali je to tisto, ki ga želite, nato staro odstranite in novo preimenujte.

Uvoženo podjetje dobi ime po datoteki. Varnostna kopija, narejena z možnostjo `Timestamp`, zato prispe z datumom v imenu, na primer »Northwind (2026-03-31)«, kar vam pove, katero kopijo gledate. Če želite datum odstraniti, datoteko preimenujte, preden jo uvozite, ali pozneje uporabite gumb `Rename`. Na ime, natisnjeno na vaših dokumentih, to ne vpliva: to je polje `Business Name` pod `Settings` → `Business Details`.

Odprite uvoženo podjetje in si oglejte zavihek `Summary`, preden se nanj zanesete. Nato poskrbite, da je v uporabi samo ena kopija. Pri dveh podjetjih s skoraj enakim imenom se hitro zgodi, da podatke vnesete v napačno.

Obnovitev enkrat preizkusite, še preden jo boste potrebovali.

Varnostne kopije, narejene z novejšo različico Managerja, starejša različica ne more odpreti. Najprej posodobite Manager.

## Razveljavitev brez varnostne kopije

Za posamezno napako varnostne kopije morda sploh ne potrebujete:

- **Uredite ali izbrišite** napačno transakcijo. Poročila se popravijo sama.
- **Zgodovina**, zgoraj desno v podjetju, našteje vsako spremembo s tem, kdo jo je naredil in kdaj, ter pokaže, kakšen je bil zapis prej. Glejte [Zgodovina, posodobitve in vzdrževanje](/admin/history-and-updates/).
- **Odstranjeno podjetje** ni izbrisano. Premakne se v koš, iz katerega ga lahko obnovite.

## Odstranitev podjetja

Na zaslonu `Businesses` kliknite `Remove Business`, izberite podjetje in potrdite. Premakne se v koš.

Kliknite ikono koša, da vidite odstranjena podjetja. Tam lahko uporabite ukaz `Restore Business`. Trajno brisanje je mogoče šele, ko je podjetje v košu več kot 30 dni.

## Oblačna izdaja

V oblačni izdaji varnostne kopije za vas hrani storitev. Svojo lahko kljub temu prenesete z gumbom `Backup` in pametno je, da to storite ob koncu vsakega leta.

## Namizna izdaja: samodejna kopija na drugi lokaciji

Namizna izdaja hrani vsa podjetja v eni podatkovni mapi. Če to mapo premaknete v mapo, ki jo sinhronizira storitev za shranjevanje v oblaku, se vsaka sprememba samodejno kopira z vašega računalnika: glejte [Selitev podjetja](/admin/moving-data/). To je koristen dodatek, ne pa nadomestilo za datirane varnostne kopije, saj se sinhronizira tudi napaka.
