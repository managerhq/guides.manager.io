---
title: "Bediener-edisie"
description: "Laat Manager op jou eie rekenaar loop sodat jou hele span dit vanuit hul blaaiers kan gebruik. Installasie, opsies en instandhouding."
sourceHash: "6dc7d03bb100"
---
Die bediener-edisie is Manager as 'n private webwerf op 'n rekenaar wat jy beheer. Almal in jou span maak dit in 'n webblaaier oop en werk terselfdertyd in dieselfde besighede.

As jy liewer nie self 'n bediener wil bedryf nie, is die [wolk-edisie](https://www.manager.cloud) dieselfde ding, wat vir jou gehuisves word.

## Wat jy nodig het

- 'n Rekenaar wat aan bly terwyl mense toegang nodig het: Windows, macOS of Linux.
- 'n Webblaaier op elke persoon se toestel.

Geen databasis of ander sagteware is nodig nie.

## Installeer en begin

1. Laai die bediener-edisie vir jou stelsel af van [www.manager.io](https://www.manager.io/server-edition/) en pak dit uit.
2. Begin dit:
   - Windows: dubbelklik `ManagerServer.exe`.
   - macOS of Linux: voer `./ManagerServer` in 'n terminaal uit.
3. 'n Venster wys dat die bediener loop. Los dit oop. As jy dit toemaak, stop die bediener.
4. Maak op dieselfde rekenaar 'n blaaier oop en gaan na `http://localhost:5000`.

Die eerste keer is die gebruikersnaam `administrator` reeds ingevul en kies jy sy wagwoord.

## Laat ander koppel

Ander mense op jou netwerk maak `http://` oop, gevolg deur die bedienerrekenaar se naam of adres en `:5000`, byvoorbeeld `http://office-pc:5000`.

- Laat inkomende verbindings na daardie poort toe in die bedienerrekenaar se brandmuur.
- Skep 'n gebruiker vir elke persoon: sien [Gebruikers en toestemmings](/admin/users-and-permissions/).

## Opsies

Begin die bediener met opsies om te verander hoe dit loop.

| Opsie | Doen | Voorbeeld |
|---|---|---|
| `--urls` | Stel die adres en poort waarop geluister word | `--urls http://*:8080` |
| `--path` | Stel die datavouer | `--path /srv/manager-data` |
| `--smtp` | Laat gebruikers vergete wagwoorde per e-pos herstel | `--smtp smtp://user:password@mail.example.com:587?from=noreply@example.com` |

```
./ManagerServer --urls http://*:8080 --path /srv/manager-data
```

## Docker

Daar is 'n houerbeeld.

```
docker run -d -p 5000:8080 -v manager-data:/data public.ecr.aws/manager/manager
```

Die data is in `/data` binne die houer: hou dit op 'n volume, soos hierbo, sodat dit opdaterings oorleef. Binne die houer luister die bediener op poort 8080.

## Toegang van buite jou kantoor

Manager enkripteer nie self die verbinding nie. Voordat jy dit vanaf die internet bereikbaar maak, sit dit agter 'n omgekeerde instaanbediener wat HTTPS verskaf, of bereik dit deur 'n VPN. As daardie sin vir jou niks beteken nie, gebruik eerder die wolk-edisie: as jy dit verkeerd doen, stel dit jou rekeninge bloot.

Skakel ook multifaktor-verifikasie vir elke gebruiker aan.

## Waar die data is

In die datavouer, wat die bediener wys wanneer dit begin. By verstek is dit `Manager.io` binne die Documents-vouer van die rekening waaronder die bediener loop. Sien [Skuif 'n besigheid](/admin/moving-data/) vir wat daarin is.

## Rugsteun

Rugsteun gereeld die **hele datavouer**: besighede, aanhangsels en gebruikers. Kopieer dit na 'n ander masjien of na wolkberging. Individuele besighede kan ook vanuit die blaaier met `Backup` gerugsteun word. Sien [Rugsteun en herstel](/admin/backup/).

## Werk by

1. Rugsteun die datavouer.
2. Stop die bediener.
3. Vervang die programlêers met die nuwe weergawe. Met Docker trek jy die nuwe beeld en skep jy die houer weer.
4. Begin die bediener.

Jou datavouer is apart van die program en word nie geraak nie. Besighede word opgegradeer wanneer hulle die eerste keer oopgemaak word. Jy kan daarna nie na 'n ouer weergawe teruggaan nie, en daarom rugsteun jy eers.

## Vergete administrateurwagwoord

1. Stop die bediener.
2. Maak in die datavouer die vouer ``Users`` oop en skrap die lêer met die naam `administrator`.
3. Begin die bediener. Jy word gevra om 'n nuwe administrateurwagwoord te skep.

Die bediener wys hierdie prosedure elke keer wanneer dit begin.

## Skuif van lessenaar na bediener

Vir elke besigheid: `Backup` op die lessenaar, dan `Add Business` → `Import Business` op die bediener. Sien [Skuif 'n besigheid](/admin/moving-data/).
