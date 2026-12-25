---
title: "Datum zaklepanja"
description: "Preprečite dodajanje, spreminjanje ali brisanje transakcij v končanem obdobju."
sourceHash: "39a4e0c0ca23"
---
Ker Manager poročila izračuna iz vaših dokumentov, sprememba starega dokumenta spremeni stara poročila. To je koristno, dokler je obdobje odprto, in nevarno, ko je o njem že poročano. Datum zaklepanja varuje končana obdobja.

## Nastavitev

1. Pojdite na `Settings` → `Lock Date`.
2. Označite možnost `Lock accounting periods`.
3. V polje `Until` vnesite zadnji dan obdobja, ki ga želite zavarovati.
4. Kliknite `Update`.

Dokler je datum zaklepanja nastavljen, je na vrhu podjetja prikazana ključavnica. Če se s kazalcem postavite nanjo, vidite datum. Če jo kliknete, pridete naravnost na obrazec `Lock Date`.

## Kaj preprečuje

Transakcij z datumom **na datum zaklepanja ali pred njim** ni mogoče:

- ustvariti,
- izbrisati ali
- urediti tako, da bi se spremenile knjižbe na kontih.

Na zaklenjeni transakciji še vedno lahko popravite stvari, ki ne vplivajo na zneske, na primer opis.

Preprečuje tudi:

- menjalne tečaje in stroške zalog na enoto z datumom v zaklenjenem obdobju,
- ukaz `Batch Delete` za zaklenjene transakcije,
- uvožene vrstice bančnega izpiska z datumom na datum zaklepanja ali pred njim, ki se preskočijo.

Postopek `Inventory Cost Correction` na novo izračuna samo datume po datumu zaklepanja.

## Kdaj ga premakniti

| Kdaj | Datum zaklepanja nastavite na |
|---|---|
| Oddali ste davčni obračun za obdobje | Zadnji dan tega obdobja |
| Vaš računovodja je končal letne računovodske izkaze | Datum konca leta |
| Končali in preverili ste mesec | Zadnji dan tega meseca, če želite nadzor po mesecih |

## Spreminjanje zaklenjenega obdobja

Če morate v zaklenjenem obdobju nekaj popraviti:

1. Pojdite na `Settings` → `Lock Date` in datum premaknite nazaj ali odstranite kljukico.
2. Opravite spremembo.
3. Datum zaklepanja nastavite znova.

Dokler je zaklepanje izklopljeno, je ključavnica prikazana odprta, kot opomnik, da ga znova vklopite.

Datum zaklepanja je varovalo pred nezgodami, ne varnostna pregrada: kdor lahko odpre nastavitev `Lock Date`, ga lahko spremeni. V strežniški in oblačni izdaji dajte to pravico samo ljudem, ki naj ga imajo. Glejte [Uporabniki in pravice](/admin/users-and-permissions/).

::: warning Premislite, preden odklenete
Če so bile številke za obdobje že poslane davčnemu organu, banki ali delničarjem, sprememba pomeni, da se knjige ne ujemajo več s tem, kar je bilo sporočeno. Pogosto je bolje popravek opraviti v tekočem obdobju in zapisati razlog.
:::
