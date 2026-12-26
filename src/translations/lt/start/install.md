---
title: "Įdiekite Manager ir sukurkite įmonę"
navTitle: "Diegimas ir įmonės kūrimas"
description: "Atsisiųskite darbalaukio leidimą, įdiekite jį, sukurkite pirmąją įmonę ir įveskite jos duomenis."
sourceHash: "33e4dbfb909d"
---
Šiame vadove naudojamas nemokamas darbalaukio leidimas. Jei naudojate debesijos arba serverio leidimą, pereikite prie skyriaus [Sukurkite įmonę](#create-a-business): nuo ten viskas vienoda.

## Atsisiųskite ir įdiekite

1. Eikite į [www.manager.io/download](https://www.manager.io/download/).
2. Atsisiųskite savo kompiuteriui skirtą failą ir jį atidarykite.

| Sistema | Reikalavimai | Failas |
|---|---|---|
| Windows | Windows 10 (64 bitų) arba naujesnė | `Manager-x64.appx` |
| macOS | macOS 12 arba naujesnė | `Manager-arm64.dmg`, jei procesorius Apple Silicon, `Manager-x64.dmg`, jei Intel |
| Linux | Ubuntu 20.04, Fedora 38 arba naujesnė (64 bitų) | `Manager-x86_64.AppImage` |

Kad galėtumėte ja naudotis, nereikia nei paskyros, nei licencijos rakto, nei interneto ryšio.

## Sukurkite įmonę

Atsidarius Manager, matote ekraną `Businesses`. Jame išvardytos visos įmonės, kurių apskaitą tvarkote programoje Manager. Pirmą kartą jis tuščias.

1. Spustelėkite `Add Business`, tada `Create New Business`.
2. Lauke `Business Name` įrašykite pavadinimą.
3. Spustelėkite `Create New Business`.

Manager atidaro naująją įmonę. Kairėje pusėje ji turi keturis skirtukus: `Summary`, `Journal Entries`, `Reports` ir `Settings`.

::: tip Viena įmonė ar kelios?
„Įmonė“ programoje Manager – tai vienas apskaitos knygų rinkinys. Jei valdote du atskirus juridinius asmenis, sukurkite dvi įmones. Jei valdote vieną juridinį asmenį, turintį kelis filialus ar veiklos sritis, sukurkite vieną įmonę ir naudokite [skyrius](/accountants/divisions-and-projects/).
:::

## Įveskite įmonės duomenis

1. Eikite į skirtuką `Settings`.
2. Spustelėkite `Business Details`.
3. Įveskite pavadinimą ir adresą. Jie spausdinami jūsų sąskaitų faktūrų ir kitų dokumentų viršuje.
4. Norėdami pridėti logotipą, naudokite lauką `Image`.
5. Spustelėkite `Update`.

`Address` yra vienas laukas, spausdinamas taip, kaip jį užpildote. Įrašykite į jį viską, ko klientams iš jūsų reikia: pašto adresą, telefono numerį, el. pašto adresą. Ten pat galima įrašyti mokesčių mokėtojo ar įmonės kodą, arba tam skirti [pasirinktinį lauką](/customize/custom-fields/), įdėtą į `Business Details`.

::: note Du pavadinimai
Įmonė turi du pavadinimus. Pavadinimas, kurį įrašėte ją kurdami, yra jos failo pavadinimas ir jį rodo ekranas `Businesses`. `Business Name` formoje `Business Details` yra tai, kas spausdinama sąskaitose faktūrose ir ataskaitose. Jie gali skirtis: trumpas pavadinimas sąraše, o visas oficialus pavadinimas dokumentuose. Jei lauką `Business Name` paliksite tuščią, dokumentuose bus rodomas pirmasis pavadinimas.
:::

## Nustatykite valiutą ir formatus

Vis dar skirtuke `Settings`:

- `Currencies` → `Base Currency`: įveskite kodą (pavyzdžiui, USD), pavadinimą ir simbolį. Pagrindinė valiuta yra ta, kuria rengiamos jūsų ataskaitos. Nustatykite ją prieš įvesdami operacijas.
- `Date & Number Format`: pasirinkite, kaip rodomos datos, laikas ir skaičiai ir kuria diena prasideda savaitė kalendoriuje, iš kurio renkatės datas. Šie formatai priklauso šiai įmonei. Kita įmonė gali naudoti kitokius.

Jei dirbate su daugiau nei viena valiuta, vėliau perskaitykite [Kaip veikia kelios valiutos](/currencies/how-it-works/). Kol kas to nereikia.

## Duomenys išsaugomi jums dirbant

Mygtuko, kuris išsaugotų visą įmonę, nėra. Kaskart, kai formoje spustelite `Create` arba `Update`, pakeitimas įrašomas į diską.

Kiekviena įmonė yra vienas failas, pavadintas įmonės vardu, su plėtiniu `.manager`. Darbalaukio leidime šie failai laikomi aplanke `Manager.io`, kuris yra jūsų aplanke „Dokumentai“. Kad jie būtų saugūs, darykite atsargines kopijas: žr. [Atsarginės kopijos ir atkūrimas](/admin/backup/).

## Toliau

- [Susipažinkite su programa](/start/tour/)
- [Pasirinkite skirtukus](/start/tabs/)
- [Pirmosios operacijos](/start/first-transactions/)
- [Pasipraktikuokite bandomojoje įmonėje](/start/practice-business/)
