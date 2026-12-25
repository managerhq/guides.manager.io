---
title: "Kujundused ja jalused"
description: "Muuda arvete ja teiste dokumentide välimust ning lisa dokumendi alaossa tekst, näiteks pangaandmed ja tingimused."
sourceHash: "6bffc3093548"
---
Trükitud dokumendi välimust määravad kolm asja:

| Mis | Mida määrab | Vaev |
|---|---|---|
| Ettevõtte andmed | Sinu nimi, aadress ja logo ülaosas | Minut |
| Jalused | Tekst alaosas: makseandmed, tingimused, märkused | Mõni minut |
| Kujundused | Kogu paigutus | Rohkem. Vaja on HTML-i oskust või abilist |

Enamikule ettevõtetest piisab kahest esimesest.

## Ettevõtte andmed

`Settings` → `Business Details`. Sisesta oma nimi ja aadress ning lisa logo väljale `Image`. Need ilmuvad igale dokumendile.

## Jalused

Jalus on tekstiplokk, mis trükitakse dokumendi alaossa. Tüüpilised jalused:

- Pangakonto andmed maksmiseks
- Maksetingimused ja viivise tingimused
- Tänusõnad
- Õigusaktidega nõutud tekst, mis sinu riigis peab arvetel olema

### Jaluse loomine

1. Ava `Settings` → `Footers`.
2. Vali dokumendi liik: müügiarved, hinnapakkumised, ostutellimused, palgalipikud ja nii edasi. Igal liigil on oma loend.
3. Klõpsa nuppu `New Footer`.
4. Sisesta väljale `Name` nimi, mille järgi jaluse ise ära tunned, ja väljale `Content` jaluse sisu.

`Content` võib olla lihttekst või HTML. Vormil on loetletud liitmisväljad, mida saad lisada: kohatäited, mis asendatakse printimisel dokumendi väärtustega.

Lihttekstis reavahetused säilivad. HTML-iga saad välimust ise määrata:

| Sa tahad | Sisu |
|---|---|
| Tingimusi väikeses hallis kirjas | `<span style="font-size: 8px; color: #999999">Payment is due upon presentation of invoice.</span>` |
| Tühja kasti allkirja jaoks | `<div style="border: 1px solid #000; width: 200px; height: 40px"></div>` |

Kasuta jalust teksti jaoks, mis on igal dokumendil sama, näiteks pangaandmed ja tingimused. Kui miski muutub dokumendist dokumenti, kasuta [lisavälja](/customize/custom-fields/). Vormindatud tekst pane jalusesse, mitte kirjeldusse ega teksti lisaväljale: need trükitakse nii, nagu need on tipitud, ja HTML paistab seal koodina.

### Jaluse kasutamine

Vali see dokumendil väljal `Footers`. Valida võib rohkem kui ühe: need trükitakse üksteise järel.


Et jalus oleks igal seda liiki uuel dokumendil, määra see vahekaardil nupuga `Form Defaults`: ava `Sales Invoices`, klõpsa `Form Defaults`, vali jalus, klõpsa `Update`.

### Pildid jalustes

Pildi, näiteks allkirja või makse QR-koodi lisamiseks tuleb see manustada jaluse HTML-i Base64-kodeeringus `<img>`-märgendina.

## Pealkirjad

Igal dokumenditüübil on märkeruut `Custom title`. Märgi see, et asendada vaikepealkiri: „Käibemaksuarve“ pealkirja „Arve“ asemel, „Pro forma“ hinnapakkumuse jaoks.

## Kujundused

Kujundus asendab dokumentide standardse paigutuse sinu enda kujundusega.

### Valmis kujunduse hankimine

Ava ülaribal `Extensions` ja otsi üles kujunduste laiendus. See pakub kujundusi, mille saad paigaldada ilma midagi kirjutamata. Vaata [Laiendused](/customize/extensions/).

### Oma kujunduse loomine

1. Ava `Settings` → `Themes` ja klõpsa nuppu `New Theme`.
2. Anna sellele nimi väljal `Name`.
3. Kujundus ise on väljal `Template`. Uus kujundus algab toimiva põhjaga.

Kujundus on terviklik HTML-leht koos oma stiilide ja skriptiga. Kui dokumenti kuvatakse, laadib leht dokumendi andmed ja paigutab need. Põhja kommentaarid kirjeldavad andmeid ja soovitavad anda põhi koos soovitud kujunduse kirjeldusega tehisaru abilisele, mis on praktiline viis saada kujundus ilma HTML-i õppimata.

Vanematest versioonidest pärit kujundused, mis on kirjutatud mallikeeles Liquid (need tunneb ära selliste märgendite järgi nagu `{{ business.name }}`), töötavad endiselt, kuid uued kujundused peaksid kasutama praegust vormingut.

### Kujunduse rakendamine

- Ühel dokumendil: märgi `Custom theme` ja vali kujundus.
- Igal seda liiki uuel dokumendil: määra see selle vahekaardi nupuga `Form Defaults`.

Kujundusel endal eelvaadet ei ole. Hoia seda kujundust kasutav dokument avatuna brauseri teisel vahekaardil ja värskenda seda pärast iga muudatust.

## Mis dokumendile ilmub

Paljut trükitud dokumendil määravad dokumendi enda märkeruudud, mitte kujundus:

| Märkeruut | Mõju |
|---|---|
| `Column` → `Line number`, `Description`, `Discount` | Kuvab need veerud |
| `Show tax amount column` | Kuvab maksu iga rea kohta |
| `Show item images` | Kuvab igal real artikli pildi |
| `Hide` → `Due date`, `Balance due` | Jätab need välja |
| `Total amount in base currency` | Lisab välisvaluutas arvetele kogusumma sinu oma valuutas |
| `Hide item name on printed documents` (artikli juures) | Trükib ainult artikli koodi |

Need, mida tahad alati kasutada, määra nupuga `Form Defaults`.

Kuupäeva- ja arvuvormingud tulevad jaotisest `Settings` → `Date & Number Format`.
