---
title: "Asukohad, ümberkanded ja mahakandmised"
description: "Jälgi kaupa mitmes kohas, liiguta seda nende vahel ning kirjenda kaup, mis on kadunud, kahjustatud või ära kasutatud."
sourceHash: "83c1ffe0bb75"
---
## Lao asukohad

Kui hoiad kaupa mitmes kohas, näiteks laos ja poes, kahes laos või kaubikus, saab Manager jälgida igas kohas füüsiliselt olevat kogust.

### Asukohtade seadistamine

Ava `Settings` → `Inventory Locations`. Alati on olemas üks sisseehitatud asukoht, vaikeasukoht, mille saad ümber nimetada. Teiste lisamiseks klõpsa `New Inventory Location`. Igal asukohal on `Name` ja valikuline `Code`.

Kui lisad oma esimesed asukohad, on kõik, mis sul juba olemas on, vaikeasukohas. Loe üle, mis kus asub, ja liiguta kaup seejärel [laoartikli ümberkannetega](#inventory-transfers).

Kui lõpetad asukoha kasutamise, ava see muutmiseks ja märgi `Inactive`. See kaob loenditest, aga selle ajalugu jääb alles.

### Asukohtade kasutamine

Kui sul on rohkem kui üks asukoht, küsivad dokumendid, mis kaupa füüsiliselt liigutavad, kus see toimub:

| Dokument | Väli |
|---|---|
| Kauba sissetulek | `To` |
| Saateleht | `From` |
| Müügiarve, millel on märgitud `Also acts as delivery note` | `Inventory Location` |
| Ostuarve, millel on märgitud `Also acts as goods receipt` | `Inventory Location` |
| Laekumine, tasumine või kuluaruanne (Manageris „Majanduskulude võlg“), millel on laoartikkel | `Inventory Location` |
| Lao mahakandmine, tootmistellimus | `Inventory Location` |

Kui jätad välja tühjaks, kasutatakse vaikeasukohta.

### Koguste vaatamine asukohtade kaupa

- Klõpsa vahekaardil `Inventory Items` artikli veeru `Qty on hand` arvul.
- `Reports` → `Inventory Quantity by Location`.

Asukohad kehtivad ainult veeru `Qty on hand` kohta. Omandit ja omahinda jälgitakse artikli kui terviku kohta: keskmine omahind on sama, ükskõik kus artikkel asub.

## Laoartikli ümberkanded

Ümberkanne liigutab kauba ühest asukohast teise. See ei muuda seda, kui palju sulle kuulub või mis see väärt on, ega puuduta sinu kontosid.

Lülita `Inventory Transfers` sisse nupu `Customize` alt. Klõpsa `New Inventory Transfer`.

| Väli | Mida sisestada |
|---|---|
| `Date` | Millal kaup liikus |
| `Reference` | Valikuline |
| `From` | Asukoht, kust kaup lahkus |
| `To` | Asukoht, kuhu kaup läks |
| Read | `Item`, `Qty` |

`Qty on hand` väheneb ühes asukohas ja suureneb teises. Kogusumma ei muutu.

Ümberkanne liigutab seda, mis füüsiliselt kohal on, olenemata sellest, kas see kuulub veel sulle või oled selle kohta kliendile juba arve esitanud.

## Lao mahakandmised

Mahakandmine eemaldab kauba, mida enam ei ole muul põhjusel kui müük:

- kahjustatud, aegunud või varastatud kaup,
- inventuuril leitud puudujääk,
- kaup, mille ettevõte ise ära kasutas või näidistena ära andis.

Lülita sisse `Inventory Write-offs`. Klõpsa `New Write-off`.

| Väli | Mida sisestada |
|---|---|
| `Date` | Millal kahju tekkis või avastati |
| `Reference` | Valikuline |
| `Inventory Location` | Kus kaup asus |
| `Description` | Miks |
| Read | `Inventory Item`, `Qty` |
| `Account` | Kulukonto, kuhu maksumus kantakse. Tavaliste kadude puhul jäta vaikimisi konto |
| `Tax Code` | Kui sinu maksureeglid nõuavad oma tarbeks võetud kaubalt maksu |
| `Project`, `Division` | Kui neid kasutad |

### Mida see teeb

`Qty on hand` (füüsiliselt laos) ja `Qty owned` (omanduses) vähenevad. Artiklite maksumus, arvestatuna nende ühiku omahinnaga sel kuupäeval, liigub kontolt `Inventory on hand` välja.

Mahakandmine: 3 ühikut, ühiku omahind 6.00:

| Konto | Deebet | Kreedit |
|---|--:|--:|
| Lao mahakandmised | 18.00 | |
| Müügiks ostetud kaubad | | 18.00 |

### Teise konto valimine

| Olukord | Konto |
|---|---|
| Ära antud näidised | Turunduskulude konto |
| Kontoris kasutatud kaup | Asjakohane kulukonto |
| Kaup, millest sai ettevõtte seade | `Fixed assets, at cost`, seejärel põhivara |
| Omaniku võetud kaup | `Capital Accounts` → omanik, väljavõttena |

## Leitud kaup: arvelevõtmine

Mõnikord on sul kaupa rohkem, kui arvestus näitab: inventuuril leitakse üleliigseid ühikuid, tarnija tõi rohkem, kui arvele märkis, või maha kantud kaup tuleb uuesti välja. Arvelevõtmise jaoks eraldi vahekaarti ei ole. Kasuta pearaamatu kannet.

1. `Journal Entries` → `New Journal Entry`.
2. Märgi `Column` → `Item` ja `Column` → `Qty`.
3. Vali esimesel real laoartikkel. Kontoks saab `Inventory on hand`. Sisesta leitud `Qty` ja väljale `Debit` nende ühikute väärtus.
4. Teisel real krediteeri sama summaga kontot, mida kasutad laovarude korrigeerimiseks. Tavaliselt valitakse konto, kuhu lähevad sinu mahakandmised, nii et inventuuride ülejäägid ja puudujäägid tasaarvestuvad ühes kohas.

Manager ei arvuta väärtust sinu eest. Selle valid sina:

| Olukord | Kasutatav väärtus |
|---|---|
| Inventuuril leitud üleliigsed ühikud | Kogus × artikli praegune `Average cost`. Keskmine jääb samaks |
| Varem maha kantud kaup, mis on välja tulnud | Algse mahakandmise summa, nii et see pööratakse täpselt tagasi |
| Artikkel, mida ei ole kaua ostetud | Kogus × tarnija praegune hind, kui sinu arvestuspõhimõtted seda lubavad |

Arvelevõtmine: 2 lampi keskmise omahinnaga 196.06:

| Konto | Deebet | Kreedit |
|---|--:|--:|
| Müügiks ostetud kaubad (Laualamp, Kogus 2) | 392.12 | |
| Lao mahakandmised | | 392.12 |

Ühe pearaamatu kandega saab arvele võtta mitu artiklit: lisa igaühe kohta deebetrida ja kogusumma kohta üks kreeditrida.

## Inventuurid

Loe oma kaup regulaarselt üle: vähemalt aasta lõpus.

1. Lisa loendisse `Inventory Items` veerg `Qty on hand` ja klõpsa `Copy to clipboard`, et kleepida see inventuurilehena tabelarvutusprogrammi.
2. Loe kaup üle.
3. Iga artikli kohta, mille loendatud kogus on Manageri arvust **väiksem**, sisesta vahe ulatuses mahakandmine.
4. Iga artikli puhul, mille loendatud kogus on **suurem**, selgita kõigepealt välja põhjus. Tavaliselt on ost või kauba sissetulek jäänud sisestamata või müük sisestatud kaks korda. Paranda see. Kui põhjust ei leia, võta ülejääk arvele. Vaata [Leitud kaup: arvelevõtmine](#stock-you-find-writing-on).
5. Käivita `Inventory Cost Correction`.

Paljude mahakandmisridade korraga sisestamiseks kasuta funktsiooni `Batch Create`. Vaata [Loendid ja hulgitööriistad](/customize/lists-and-bulk-tools/).
