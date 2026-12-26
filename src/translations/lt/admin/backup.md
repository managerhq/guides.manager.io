---
title: "Atsarginės kopijos ir atkūrimas"
description: "Pasidarykite įmonės kopiją, kurią galėsite atkurti po klaidos, kompiuterio gedimo ar vagystės. Kaip dažnai ją daryti, kur laikyti ir kaip atkurti."
sourceHash: "2274e2bbb696"
---
Atsarginė kopija yra vienos įmonės kopija viename faile. Turėdami ją, apskaitą susigrąžinsite sugedus diskui, pavogus nešiojamąjį kompiuterį arba padarę klaidą, kurios nebegalite atšaukti. Be jos galite prarasti viską.

Darbalaukio ir serverio leidimuose **už atsargines kopijas atsakote jūs patys**. Niekas jų už jus nedaro.

## Atsarginės kopijos kūrimas

1. Atverkite įmonę.
2. Viršuje dešinėje spustelėkite `Backup`.
3. Pasirinkite parinktis:

| Parinktis | Ką ji daro |
|---|---|
| `Timestamp` | Prie failo pavadinimo prideda šios dienos datą, pavyzdžiui, `Northwind (2026-03-31).manager`. Pažymėkite ją, kad atsarginės kopijos neperrašytų viena kitos |
| `Attachments` | Įtraukia failus, kuriuos pridėjote prie įrašų. Tada atsarginė kopija yra `.tar` failas, kuriame yra įmonė ir jos priedai |

4. Išsaugokite failą.

Vienoje atsarginėje kopijoje yra viena įmonė. Jei tvarkote kelių įmonių apskaitą, darykite kiekvienos atsarginę kopiją.

::: warning Priedai laikomi atskirai
`.manager` faile yra visi jūsų apskaitos duomenys: operacijos, nustatymai, istorija ir išsiųstų el. laiškų žurnalas. Jame **nėra** pridėtų failų, pavyzdžiui, nuskenuotų sąskaitų faktūrų. Jei naudojate priedus, pažymėkite `Attachments`, kitaip jų atsarginėje kopijoje nebus.
:::

## Kur laikyti atsargines kopijas

Atsarginė kopija tame pačiame diske kaip ir originalas apsaugo nuo klaidų, bet ne nuo kompiuterio praradimo. Kopijas laikykite kitur:

- išoriniame diske, kurį po to atjungiate,
- debesijos saugykloje,
- kitame kompiuteryje.

Laikykite ne vieną kopiją. Jei kas nors sugedo prieš tris savaites, o pastebėjote tik šiandien, vakarykštėje kopijoje bus ta pati bėda.

## Kaip dažnai

Taisyklė paprasta: atsargines kopijas darykite taip dažnai, kad sutiktumėte ir sugebėtumėte iš naujo įvesti viską, kas užregistruota po paskutinės kopijos.

| Veikla | Atsarginę kopiją darykite |
|---|---|
| Kasdienis darbas | Kiekvieną dieną, kai vedate duomenis, arba bent kartą per savaitę |
| Prieš paketo operaciją ar banko išrašo importą | Kiekvieną kartą |
| Prieš atnaujinant Manager | Kiekvieną kartą |
| Užbaigus mėnesį ar metus | Tą kopiją saugokite visam laikui |

Paprasta tvarka: pažymėkite `Timestamp` ir kiekvienos darbo dienos pabaigoje išsaugokite atsarginę kopiją aplanke, kurį sinchronizuoja jūsų debesijos saugykla.

## Atsarginės kopijos atkūrimas

Atkurti reiškia importuoti atsarginę kopiją kaip įmonę.

1. Eikite į ekraną `Businesses`.
2. Spustelėkite `Add Business` → `Import Business`.
3. Pasirinkite atsarginės kopijos failą: `.manager` failą arba `.tar` failą, jei kopijoje yra priedų.
4. Spustelėkite `Import Business`.

Importuojant esama įmonė **niekada neperrašoma**. Jei įmonė tokiu pačiu pavadinimu jau yra, importuotoji pridedama su skaičiumi po pavadinimo, pavyzdžiui, „Northwind(1)“. Patikrinkite, ar tai ta, kurios jums reikia, tada pašalinkite senąją ir pervadinkite naująją.

Importuota įmonė pavadinama pagal failą. Todėl atsarginė kopija, padaryta pažymėjus `Timestamp`, atsiranda su data pavadinime, pavyzdžiui, „Northwind (2026-03-31)“, ir iš jos matote, kurią kopiją turite prieš akis. Jei datos nereikia, pervadinkite failą prieš importuodami arba po importo pasinaudokite mygtuku `Rename`. Pavadinimui, spausdinamam jūsų dokumentuose, tai įtakos neturi: jis nurodomas lauke `Business Name`, kurį rasite pasirinkę `Settings` → `Business Details`.

Atverkite importuotą įmonę ir, prieš ja pasikliaudami, peržiūrėkite `Summary`. Tada pasirūpinkite, kad būtų naudojama tik viena kopija. Kai dvi įmonės vadinasi beveik vienodai, lengva įvesti duomenis ne į tą.

Vieną kartą pasitreniruokite atkurti kopiją, kol to dar neprireikė.

Atsarginės kopijos, padarytos naujesne Manager versija, senesnė versija atverti negali. Pirmiausia atnaujinkite Manager.

## Atšaukimas be atsarginės kopijos

Pavienei klaidai ištaisyti atsarginės kopijos gali visai neprireikti:

- **Redaguokite arba panaikinkite** klaidingą operaciją. Ataskaitos pasitaiso pačios.
- **Istorijoje**, kurią rasite įmonės viršuje dešinėje, išvardyti visi pakeitimai, kas ir kada juos padarė, ir matyti, kaip įrašas atrodė anksčiau. Žr. [Istorija, naujinimai ir priežiūra](/admin/history-and-updates/).
- **Pašalinta įmonė** nėra ištrinama. Ji perkeliama į šiukšliadėžę, iš kurios galite ją atkurti.

## Įmonės pašalinimas

Ekrane `Businesses` spustelėkite `Remove Business`, pasirinkite įmonę ir patvirtinkite. Ji perkeliama į šiukšliadėžę.

Spustelėję šiukšliadėžės piktogramą, pamatysite pašalintas įmones. Ten galite pasirinkti `Restore Business`. Visam laikui ištrinti įmonę galima tik tada, kai ji šiukšliadėžėje išbuvo ilgiau nei 30 dienų.

## Debesijos leidimas

Debesijos leidime atsargines kopijas už jus daro pati paslauga. Vis tiek galite atsisiųsti ir savo kopiją mygtuku `Backup`, ir tai protinga daryti kiekvienų metų pabaigoje.

## Darbalaukio leidimas: automatinė kopija kitoje vietoje

Darbalaukio leidimas visas įmones laiko viename duomenų aplanke. Jei tą aplanką perkelsite į aplanką, kurį sinchronizuoja debesijos saugykla, kiekvienas pakeitimas bus automatiškai nukopijuojamas už jūsų kompiuterio ribų: žr. [Įmonės perkėlimas](/admin/moving-data/). Tai naudingas priedas, bet ne atsarginių kopijų su data pakaitalas, nes klaida sinchronizuojama taip pat.
