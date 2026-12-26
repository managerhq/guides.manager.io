---
title: "Skuif 'n besigheid, en waar jou data is"
navTitle: "Skuif 'n besigheid"
description: "Waar Manager jou data stoor, hoe om 'n besigheid na 'n ander rekenaar of 'n ander edisie te skuif, en hoe om dit met jou rekenmeester te deel."
sourceHash: "5a6219c20207"
---
## Waar jou data is

Elke besigheid is een lêer met die uitbreiding `.manager`, wat die naam van die besigheid dra. Alle edisies gebruik dieselfde formaat.

Op die lessenaar- en bediener-edisie is die lêers in 'n **datavouer**. By verstek is dit 'n vouer genaamd `Manager.io` binne jou Documents-vouer.

| Binne die datavouer | Bevat |
|---|---|
| ``Businesses`` | Een `.manager`-lêer per besigheid |
| ``Blobs``, ``Packs`` | Die inhoud van aanhangsels |
| ``Trash`` | Besighede wat jy verwyder het |
| ``Users`` | Gebruikersrekeninge (bediener-edisie) |

Die skerm `Businesses` lys die `.manager`-lêers wat dit in die vouer ``Businesses`` kry, elke keer wanneer dit oopgaan. Niks van jou boeke word in die program self gestoor nie.

Installasies van vroeër weergawes hou dalk hul data eerder in jou stelsel se toepassingsdatavouer. Manager hou aan om daardie vouer te gebruik as dit jou besighede daar kry.

### Verander die datavouer (lessenaar)

Gebruik die kieslys: `File` → `Change Data Folder...`. Kies die vouer en herbegin Manager. `File` → `Reset Data Folder` gaan terug na die verstek.

Om die vouer te verander skuif nie jou lêers nie. Kopieer self die inhoud van die ou vouer na die nuwe een, terwyl Manager toe is.

Redes om dit te verander: om jou data op 'n ander skyf te sit, of binne 'n vouer wat deur 'n wolkbergingsdiens gesinchroniseer word.

::: warning Een rekenaar op 'n slag
Deur die datavouer te sinchroniseer kry jy 'n kopie op 'n ander plek. Dit maak nie van Manager 'n stelsel vir meer as een gebruiker nie. Moet nooit dieselfde besigheid gelyktydig op twee rekenaars oopmaak nie: jy sal botsende kopieë kry. Vir verskeie mense wat terselfdertyd werk, gebruik die bediener- of wolk-edisie.
:::

## Skuif 'n besigheid na 'n ander rekenaar

1. Op die ou rekenaar: maak die besigheid oop, klik `Backup`, merk `Attachments` as jy dit gebruik, en stoor die lêer.
2. Kry die lêer na die nuwe rekenaar.
3. Op die nuwe rekenaar: installeer Manager, kies dan `Add Business` → `Import Business`, en kies die lêer.

Dit werk tussen Windows, macOS en Linux.

Die nuwe rekenaar se Manager moet dieselfde weergawe of nuwer wees. As jy twyfel, installeer eers die jongste weergawe daar.

## Skuif tussen edisies

Dieselfde twee stappe skuif 'n besigheid tussen die lessenaar-, bediener- en wolk-edisie, in enige rigting:

1. `Backup` waar die besigheid nou is.
2. `Add Business` → `Import Business` waar dit moet kom.

| Van → na | Notas |
|---|---|
| Lessenaar → wolk of bediener | Voeg daarna gebruikers vir jou span by. Hou op om die lessenaarkopie te gebruik, of verwyder dit, sodat niemand data op die verkeerde plek invoer nie |
| Wolk of bediener → lessenaar | Gebruikersrekeninge is nie deel van 'n besigheidslêer nie, en die lessenaar-edisie het geen aanmeldings nie |
| Bediener → wolk, of een bediener → 'n ander | Gebruikersrekeninge gaan nie saam nie: skep hulle weer. Die toestemmings wat vir elke gebruikersnaam gestel is, word in die besigheid gestoor, dus geld hulle weer sodra die besigheid aan 'n gebruiker met dieselfde gebruikersnaam gegee word |

## Werk saam met jou rekenmeester

| Reëling | Hoe |
|---|---|
| Julle gebruik albei die lessenaar-edisie | Stuur 'n rugsteun. Jou rekenmeester voer dit in, werk daaraan, en stuur 'n rugsteun terug, wat jy invoer. **Net een van julle mag in daardie tyd data invoer**, want die twee kopieë kan nie saamgevoeg word nie |
| Jy gebruik wolk of bediener | Voeg jou rekenmeester as 'n gebruiker by. Julle werk albei in dieselfde besigheid, terselfdertyd as julle wil |
| Jou rekenmeester hoef net te kyk | Stuur 'n rugsteun. Hulle voer dit in om dit na te gaan, en stuur vir jou 'n lys van veranderinge om te maak |

Om 'n rekenmeester te kry wat Manager ken, sien die gids op [www.manager.io](https://www.manager.io/accountants/).

## Kopieer 'n besigheid

Om iets riskant te probeer, of om 'n nuwe besigheid te begin met dieselfde opstelling as 'n bestaande een:

1. Maak 'n rugsteun.
2. Voer dit in. Dit kom aan as 'n tweede besigheid met 'n nommer agter sy naam.
3. Herbenoem dit: maak dit oop en klik `Rename` langs die naam bo.

Onder `Extensions` is daar ook 'n nutsding om die opstelling, sonder transaksies, van een besigheid na 'n ander te kopieer.

## Herbenoem 'n besigheid

Maak dit oop en klik `Rename` langs sy naam. Die lêer op die skyf word ook herbenoem.

Dit verander net die naam in die lys `Businesses`. Die naam wat op fakture en verslae gedruk word, is `Business Name` onder `Settings` → `Business Details`, en jy verander dit daar. Nie een van die twee veranderinge raak aan jou rekeningkundige data of aan rugsteune wat jy vroeër gemaak het nie.

## 'n Lêer wat nie wil oopmaak nie

| Boodskap | Betekenis | Wat om te doen |
|---|---|---|
| 'n Nuwer weergawe word vereis | Die lêer is laas gestoor deur 'n nuwer Manager as die een wat jy gebruik | Dateer Manager op |
| Die databasis is korrup | Die lêer is beskadig, gewoonlik deur 'n skyfprobleem of 'n onderbroke sinchronisasie | Herstel jou jongste rugsteun. Die boodskap verduidelik ook 'n herwinningsprosedure vir tegniese gebruikers |
