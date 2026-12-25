---
title: "Manageri paigaldamine ja ettevõtte loomine"
navTitle: "Paigaldamine ja ettevõtte loomine"
description: "Laadi alla töölauaversioon, paigalda see, loo oma esimene ettevõte ja sisesta selle andmed."
sourceHash: "33e4dbfb909d"
---
Selles juhendis kasutatakse tasuta töölauaversiooni. Kui kasutad pilve- või serveriversiooni, liigu kohe jaotise [Loo ettevõte](#create-a-business) juurde: sealt alates on kõik ühesugune.

## Laadi alla ja paigalda

1. Ava [www.manager.io/download](https://www.manager.io/download/).
2. Laadi alla oma arvutile sobiv fail ja ava see.

| Süsteem | Nõuded | Fail |
|---|---|---|
| Windows | Windows 10 (64-bitine) või uuem | `Manager-x64.appx` |
| macOS | macOS 12 või uuem | `Manager-arm64.dmg` Apple Siliconi jaoks, `Manager-x64.dmg` Inteli jaoks |
| Linux | Ubuntu 20.04, Fedora 38 või uuem (64-bitine) | `Manager-x86_64.AppImage` |

Programmi kasutamiseks ei ole vaja kontot, litsentsivõtit ega internetiühendust.

## Loo ettevõte

Kui Manager avaneb, näed ekraani `Businesses`. Seal on loetletud kõik ettevõtted, mille arvestust sa Manageris pead. Esimesel korral on see tühi.

1. Klõpsa nuppu `Add Business` ja seejärel `Create New Business`.
2. Kirjuta nimi väljale `Business Name`.
3. Klõpsa nuppu `Create New Business`.

Manager avab uue ettevõtte. Vasakus servas on üksteise all neli vahekaarti: `Summary`, `Journal Entries`, `Reports` ja `Settings`.

::: tip Üks ettevõte või mitu?
„Ettevõte“ tähendab Manageris üht raamatupidamist. Kui sul on kaks eraldi juriidilist isikut, loo kaks ettevõtet. Kui sul on üks juriidiline isik, millel on mitu filiaali või tegevusala, loo üks ettevõte ja kasuta [osakondi](/accountants/divisions-and-projects/).
:::

## Sisesta ettevõtte andmed

1. Ava vahekaart `Settings`.
2. Klõpsa valikul `Business Details`.
3. Sisesta nimi ja aadress. Need trükitakse sinu arvete ja muude dokumentide päisesse.
4. Logo lisamiseks kasuta välja `Image`.
5. Klõpsa nuppu `Update`.

`Address` on üks tekstikast, mille sisu trükitakse täpselt nii, nagu sa selle kirjutad. Pane sinna kõik, mida kliendid sinult vajavad: postiaadress, telefoninumber, e-posti aadress. Sinna võib lisada ka maksukohustuslase numbri või registrikoodi, aga selle võib panna ka [lisaväljale](/customize/custom-fields/), mis on paigutatud vormile `Business Details`.

::: note Kaks nime
Ettevõttel on kaks nime. Nimi, mille sa ettevõtet luues kirjutasid, on selle faili nimi ja seda näitab ekraan `Businesses`. `Business Name` vormil `Business Details` on see nimi, mis trükitakse arvetele ja aruannetele. Need võivad erineda: loendis lühike nimi, dokumentidel täielik ärinimi. Kui jätad välja `Business Name` tühjaks, on dokumentidel esimene nimi.
:::

## Määra valuuta ja vormingud

Ikka veel vahekaardil `Settings`:

- `Currencies` → `Base Currency`: sisesta kood (näiteks USD), nimetus ja sümbol. Baasvaluuta on valuuta, milles sinu aruanded koostatakse. Määra see enne tehingute sisestamist.
- `Date & Number Format`: vali, kuidas kuvatakse kuupäevi, kellaaegu ja arve ning millise päevaga algab nädal kalendris, kust sa kuupäevi valid. Need vormingud kuuluvad sellele ettevõttele. Teine ettevõte võib kasutada teistsuguseid.

Kui kasutad rohkem kui üht valuutat, loe hiljem juhendit [Mitu valuutat](/currencies/how-it-works/). Praegu ei ole seda veel vaja.

## Andmed salvestatakse töö käigus

Ettevõtte kui terviku jaoks ei ole salvestamisnuppu. Iga kord, kui klõpsad vormil nupul `Create` või `Update`, kirjutatakse muudatus kettale.

Iga ettevõte on üks fail, mille nimi on ettevõtte nimi ja laiend `.manager`. Töölauaversioonis asuvad need failid sinu dokumendikaustas olevas kaustas `Manager.io`. Et need oleksid kaitstud, tee varukoopiaid: vaata [Varundamine ja taastamine](/admin/backup/).

## Edasi

- [Programmis orienteerumine](/start/tour/)
- [Vali oma vahekaardid](/start/tabs/)
- [Sinu esimesed tehingud](/start/first-transactions/)
- [Harjuta testettevõttes](/start/practice-business/)
