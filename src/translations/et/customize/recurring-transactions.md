---
title: "Korduvad tehingud"
description: "Seadista korduvad müügi- ja ostuarved, palgalipikud ja pearaamatu kanded ning loo need igal perioodil paari klõpsuga."
sourceHash: "1a0ba54e5fab"
---
Mõni tehing on iga kuu sama: üür, püsitasu arve, palk, laenu tagasimakse. Korduv tehing on mall koos ajakavaga. Kui selle tähtpäev kätte jõuab, tuletab Manager seda meelde ja loob dokumendi sinu eest.

## Mis saab korduda

Hinnapakkumised, müügitellimused, müügiarved, ostutellimused, ostuarved, laekumised, tasumised, kontodevahelised ümberkanded, palgalipikud ja pearaamatu kanded. Igaüks neist on saadaval siis, kui selle vahekaart on sisse lülitatud.

## Korduva tehingu loomine

**Olemasolevast dokumendist** (kõige lihtsam): ava dokument nupuga `View`, klõpsa `Copy to` ja vali `New Recurring Sales Invoice` või muu vastav valik. Manager kopeerib sisu, sina lisad ajakava.

**Algusest peale:** ava `Settings` → `Recurring Transactions`, vali liik ja klõpsa nuppu `New Recurring …`.

### Ajakava

| Väli | Tähendus |
|---|---|
| Järgmine koostamise kuupäev | Mis kuupäevaga peab olema järgmine dokument |
| `Every` | Kui sageli: kuude, nädalate või päevade arv. Kord aastas korduva tehingu jaoks vali 12 kuud |
| Kuupäev kuus | Igakuise ajakava puhul: iga kuu sama päev või kuu viimane päev |
| Lõpeb | `Until further notice` või kindlal kuupäeval |

Ülejäänud vorm on sama mis tavalisel dokumendil: klient või tarnija, read, summad, käibemaksu koodid. Korduvatel müügiarvetel on ka maksetähtaeg päevades.

## Kuidas need luuakse

Korduvaid tehinguid **ei looda märkamatult**. Manager ootab sinu kinnitust, et midagi ei kirjendataks sinu raamatupidamisse ega saadetaks kliendile sinu teadmata.

1. Kui malli järgmine kuupäev kätte jõuab, ilmub vastava vahekaardi kõrvale arv ja vahekaardil kuvatakse teade, et korduvad tehingud ootavad loomist.
2. Ootel tehingute loendi nägemiseks klõpsa teatel.
3. Märgi need, mida tahad luua, ja klõpsa nuppu `Batch Create`.

Iga dokument:

- saab kuupäevaks ajakavas ette nähtud kuupäeva,
- saab järgmise automaatse numbri ja
- on sellest hetkest tavaline dokument. Selle muutmine malli ei muuda.

Seejärel nihkub malli järgmine kuupäev ühe intervalli võrra edasi.

::: tip Järelejõudmine
Kui sa ei ole Managerit kolm kuud avanud, on igakuine mall kolm perioodi maas. Iga `Batch Create` loob ühe perioodi, seega korda seda, kuni ootel ei ole enam midagi.
:::

## Muutmine või lõpetamine

Ava `Settings` → `Recurring Transactions`, ava mall ja muuda seda. Muudatused kehtivad sellest hetkest loodavatele dokumentidele. Lõpetamiseks määra lõppkuupäev või kustuta mall. Juba loodud dokumente see ei mõjuta.

Ühe perioodi vahelejätmiseks, näiteks kui klient peatab tellimuse üheks kuuks, muuda malli ja nihuta järgmine koostamise kuupäev edasi järgmisele kuupäevale, mil sa dokumenti tõesti tahad.

Ainult ühe dokumendi muutmiseks loo see kõigepealt ja muuda siis dokumenti.

## Kui miski veidi muutub

Kui summa on iga kord erinev, nagu elektriarvel, säästab korduv tehing ikkagi tööd: loo see ootel tehingute loendist ja muuda siis dokumendil summat.

## Ideid

| Korduv | Milleks |
|---|---|
| Müügiarve | Üürnikelt võetav üür, püsitasud, tellimused, hoolduslepingud |
| Ostuarve | Üür, liisingud, kindlustuse osamaksed, tarkvaratellimused |
| Tasumine | Laenu tagasimaksed, püsikorraldused |
| Palgalipik | Kindla kuupalgaga töötajad |
| Pearaamatu kanne | Ettemakse kandmine kuludesse kuu kaupa, igakuine viitvõlg |
| Kontodevaheline ümberkanne | Regulaarne ülekanne säästu- või maksureservi kontole |
