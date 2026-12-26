---
title: "Nematerialusis turtas ir amortizacija"
navTitle: "Nematerialusis turtas"
description: "Programinė įranga, licencijos, patentai ir prestižas. Ta pati idėja kaip ir ilgalaikio turto, tik taikoma tam, ko negalima paliesti."
sourceHash: "d767ff305c8a"
---
Nematerialusis turtas yra vertingas dalykas, kuris neturi fizinio pavidalo ir tarnauja ilgiau nei metus: įsigyta programinė įranga, licencija, patentas, prekių ženklas, franšizės mokestis, prestižas, atsiradęs perkant verslą.

Kaip ir ilgalaikio turto, jo kaina paskirstoma per naudingo tarnavimo laiką. Nematerialiojo turto atveju toks paskirstymas vadinamas ne nusidėvėjimu, o **amortizacija**. Visa kita veikia taip pat. Manager ekrane ir nusidėvėjimas vadinamas „Amortizacija“, todėl kai kurie abiejų lentelės stulpelių pavadinimai sutampa.

| Ilgalaikis turtas | Nematerialusis turtas |
|---|---|
| Skirtukas `Fixed Assets` | Skirtukas `Intangible Assets` |
| Skirtukas `Depreciation Entries` (nusidėvėjimo įrašai) | Skirtukas `Amortization Entries` (amortizacijos įrašai) |
| `Fixed assets, at cost` | `Intangible assets, at cost` |
| `Fixed assets, accumulated depreciation` | `Intangible assets, accumulated amortization` |
| `Fixed assets - depreciation` | `Intangible assets - amortization` |
| `Fixed assets - loss on disposal` | `Intangible assets - loss on disposal` |
| `Depreciation rate` (nusidėvėjimo norma) | `Amortization rate` (amortizacijos norma) |
| `Depreciation Calculation Worksheet` (nusidėvėjimo skaičiavimas) | `Amortization Calculation Worksheet` (amortizacijos skaičiavimas) |
| `Fixed Asset Summary` | `Intangible Asset Summary` |

## Žingsniai

1. Skirtukus `Intangible Assets` ir `Amortization Entries` įjunkite spustelėję `Customize`.
2. Sukurkite turto vienetą: `New Intangible Asset`, nurodydami `Item name` ir `Amortization rate`.
3. Užregistruokite pirkimą mokėjimu arba pirkimo sąskaita faktūra. Eilutėje pasirinkite `Intangible assets, at cost`, tada turto vienetą.
4. Kiekvieno laikotarpio pabaigoje užregistruokite amortizaciją spustelėję `New Amortization Entry` arba leiskite ją apskaičiuoti ataskaitai `Reports` → `Amortization Calculation Worksheet` ir ataskaitoje spustelėkite `New Amortization Entry`.
5. Kai turtas parduodamas arba nebeturi jokios vertės, redaguokite jį, pažymėkite `Disposed intangible asset` ir įveskite datą. Jei jį pardavėte, pirmiausia užregistruokite įplauką į `Intangible assets, at cost` → turto vienetas, lygiai taip pat kaip ilgalaikio turto atveju.

Išsamų kiekvieno žingsnio aprašymą rasite vadove [Ilgalaikis turtas ir nusidėvėjimas](/assets/fixed-assets/), tik pavadinimus pakeiskite pagal aukščiau pateiktą lentelę.

Jei turtą jau turėjote prieš pradėdami dirbti su Manager, jo įsigijimo kainą ir iki tol sukauptą amortizaciją įveskite skiltyje `Settings` → `Starting Balances` → `Intangible Assets`.

::: note Turtas, atsiradęs ne iš pirkimo
Ne kiekvienas nematerialusis turtas nuperkamas viena operacija. Dalis perkamo verslo kainos gali būti prestižas arba klientų sąrašas. Plėtros išlaidas, kurias iš pradžių užregistravote kaip išlaidas, vėliau gali tekti apskaityti kaip turtą, pavyzdžiui, patentą. Tokiais atvejais sumą perkelia [žurnalo įrašas](/accountants/journal-entries/): debetuokite `Intangible assets, at cost` → turto vienetas, kredituokite sąskaitą, kurioje tos išlaidos yra dabar. Kada tai leidžiama, nustato jūsų taikomi apskaitos standartai.
:::

## Kas laikoma nematerialiuoju turtu

| Paprastai nematerialusis turtas | Paprastai išlaidos |
|---|---|
| Programinė įranga, nupirkta su kelerių metų licencija | Mėnesinės programinės įrangos prenumeratos |
| Patentas arba prekių ženklas, už kurio įsigijimą sumokėjote | Pratęsimo mokesčiai |
| Franšizės arba licencijos mokestis, apimantis kelerius metus | Metiniai licencijos mokesčiai |
| Prestižas, už kurį sumokėta perkant verslą | Reklama, mokymai |

Nematerialiojo turto apskaitos ir mokesčių taisyklės skiriasi. Pasiteiraukite savo buhalterio, kurios jūsų išlaidos tam tinka.
