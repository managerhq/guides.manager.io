---
title: "Osakonnad ja projektid"
description: "Kaks viisi näha ettevõtte ühe osa kasumit. Osakonnad püsivate osade jaoks, näiteks filiaalid, ja projektid tööde jaoks, millel on algus ja lõpp."
sourceHash: "bb71ad9292a0"
---
Ka üks ja sama raamatupidamine suudab vastata küsimustele „kuidas läheb Sydney filiaalil?“ või „kas me teenisime Smithi remonditööga kasumit?“. Manageris on selleks kaks tööriista.

| | Osakonnad | Projektid |
|---|---|---|
| Mille jaoks | Ettevõtte püsivad osad: filiaalid, allüksused, fondid, tootesarjad | Tööd, millel on algus ja lõpp: ehitusleping, üritus, kliendi tellimus |
| Jälgib | Tulusid, kulusid ning ka varasid ja kohustisi | Ainult tulusid ja kulusid |
| Seadistatakse | `Settings` → `Divisions` | Vahekaart `Projects` |
| Annab sulle | Kasumiaruande ja bilansi iga osakonna kohta, kõrvuti | Kasuminäitaja iga projekti kohta |

Võid kasutada mõlemat korraga.

## Osakonnad

### Osakondade loomine

`Settings` → `Divisions` → `New Division`. Täida väli `Name` ja soovi korral väli `Code`.

Kui osakond tegevuse lõpetab, muuda seda ja märgi ruut `Inactive`. Seda ei pakuta enam uutes tehingutes, kuid varasemate perioodide aruannetesse jääb see alles.

### Tehingute märgistamine

Kui vähemalt üks osakond on olemas, ilmub väli `Division` kahte liiki kohtadesse.

**Tehingute ridadele**, kui rea konto on tulu- või kulukonto, sinu loodud bilansikonto või `Retained earnings`. Valid osakonna selle rea jaoks.

**Kirjetele**, kui tegu on asjadega, mis kuuluvad tervikuna ühele osakonnale. Määrad osakonna kirjel üks kord ja kõik selle tehingud järgivad seda:

- panga- ja kassakontod
- kliendid ja tarnijad
- töötajad
- materiaalsed ja immateriaalsed põhivarad
- laoartiklid
- kapitalikontod ja erikontod
- kuluaruannete esitajad (Manageris „Majanduskulude saajad“)

Osakonnata kirje kuulub ettevõttele tervikuna. Selle saldo kuvatakse kogu ettevõtte aruannetes ja mitte ühegi osakonna veerus.

Ühe kulu jagamiseks osakondade vahel sisesta see mitmel real, üks rida osakonna kohta, igaühel oma osa summast.

::: tip Osakondade lisamine olemasolevale ettevõttele
Otsast alustada ei ole vaja. Loo osakonnad, seejärel muuda iga pangakontot, klienti, tarnijat, vara ja muud kirjet ning vali selle osakond. Nende varasemad tehingud järgivad seda.
:::

### Kui osakonnad teevad omavahel tehinguid

Kui ühe osakonna pangakontolt tasutakse teise osakonna kulu, on esimene osakond teisele raha laenanud. Manager hoiab iga osakonna tasakaalus, konteerides vahe kontole nimega `Interdivisional loan`. See on näha osakonna bilansis ja kogu ettevõtte lõikes annab kokku nulli.

### Aruanded osakondade kaupa

Aruannetes `Profit and Loss Statement`, `Balance Sheet` ja `Trial Balance` saab iga veeru siduda osakonnaga. Lisa iga osakonna kohta veerg, et neid kõrvuti võrrelda, ja jäta veel ühes veerus väli `Division` tühjaks, et näidata kogu ettevõtet. Vaata [Finantsaruanded](/reports/financial-statements/).

Osakonna veerg sisaldab ainult seda, mis on selle osakonnaga märgistatud. Märgistamata tulud ja kulud kuvatakse ainult kogu ettevõtte veerus, nii et osakondade veerud ei pruugi sellega kokku anda.

`Reports` → `Division Exception Report` leiab üles selle, mille märgistamise unustasid. See loetleb perioodi kohta tulu- ja kulukontod, millel on osakonnata summasid. Klõpsa summat, et näha tehinguid, ja ava igaüks nupuga `Edit`, et osakond lisada. Aruanne saab sulle öelda ainult seda, et osakond on puudu, mitte seda, kas valitud osakond on õige.

## Projektid

### Projektide loomine

Lülita vahekaart `Projects` sisse nupuga `Customize`. Klõpsa `New Project` ja täida väli `Name`.

### Tehingute märgistamine

Väli `Project` ilmub laekumiste, tasumiste, müügi- ja ostuarvete, müügi- ja ostu-kreeditarvete, pearaamatu kannete, kuluaruannete (Manageris „Majanduskulude võlg“), palgalipikute, lao mahakandmiste ja ostutellimuste ridadele. Seda pakutakse siis, kui rida on tulu või kulu. Ridu, mis ainult liigutavad raha bilansikontode vahel, näiteks arve tasumine, ei märgistata. Tulu või kulu märgistati juba arvel ja ka makse märgistamine loeks selle kaks korda.

Ära lisa projekti jaoks kontosid oma kontoplaani. Projektid lõpevad, kontod aga jäävad sinu aruannetesse alatiseks.

### Projektide vahekaardi lugemine

| Veerg | Tähendus |
|---|---|
| `Income` | Projektiga märgistatud tulud |
| `Expenses` | Projektiga märgistatud kulud |
| `Profit` | Tulud miinus kulud. Klõpsa seda, et näha projekti kasumiaruannet |
| `Purchase Orders` | Projekti ostutellimused, mille kohta ei ole veel arvet saadud: kulud, milleks oled end kohustanud |
| `Revised profit` | Kasum miinus need kohustused |

Kui projekt on lõppenud, märgi sellel ruut `Inactive`. See kaob loenditest ja selle ajalugu säilib.

## Kumba peaksin kasutama?

- Kui tahaksid selle kohta kunagi **bilanssi** või kui see püsib sama kaua kui ettevõte: osakond.
- Kui see lõpeb ja tahad teada ainult seda, kas see tõi kasumit: projekt.
- Kui tahad asju ainult sildistada, näiteks millise müügiesindaja müügiga on tegu, kasuta selle asemel [lisavälja](/customize/custom-fields/).
