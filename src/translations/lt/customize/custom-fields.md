---
title: "Pasirinktiniai laukai"
description: "Papildykite formas savo laukais: užsakymo numeriu sąskaitose faktūrose, mokesčių mokėtojo kodu klientų kortelėse, serijos numeriu eilutėse."
sourceHash: "5227818c96b7"
---
Manager formose yra laukai, kurių reikia kiekvienai įmonei. Pasirinktiniai laukai (programoje jie vadinami ir naudotojo sukurtais laukais) leidžia pridėti tuos, kurių reikia tik jums.

Pavyzdžiai:

- „Užsakymo numeris“ pardavimo sąskaitose faktūrose
- „Mokesčių mokėtojo kodas“ klientų ir tiekėjų kortelėse
- Išskleidžiamasis sąrašas „Pardavėjas“ pardavimo sąskaitose faktūrose, kad galėtumėte matyti pardavimus pagal pardavėją
- „Serijos numeris“ kiekvienoje sąskaitos faktūros eilutėje
- Data „Garantijos pabaiga“ ilgalaikio turto kortelėse
- Prekės nuotrauka atsargų prekių kortelėse

## Pasirinktinio lauko kūrimas

Eikite į `Settings` → `Custom Fields`. Laukai suskirstyti pagal rūšį:

| Rūšis | Kas jame saugoma | Pavyzdys |
|---|---|---|
| `Text Custom Fields` | Viena eilutė, pastraipa arba pasirinkimas iš išskleidžiamojo sąrašo | Užsakymo numeris, pastabos, pardavėjas |
| `Number Custom Fields` | Skaičius | Svoris, valandos |
| `Date Custom Fields` | Data | Garantijos pabaiga |
| `Checkbox Custom Fields` | Taip arba ne | „Pasirašyta sutartis gauta“ |
| `Multiple Value Custom Fields` | Keli pasirinkimai iš sąrašo | Žymės |
| `Image Custom Fields` | Paveikslėlis | Prekės nuotrauka, parašas |

Atidarykite reikiamą rūšį ir spustelėkite `New Custom Field`.

| Nustatymas | Ką jis daro |
|---|---|
| `Name` | Lauko pavadinimas formoje |
| `Placement` | Kuriose formose laukas rodomas. Vieną lauką galima įdėti į kelias formas: lauką „Mokesčių mokėtojo kodas“ – ir į klientų, ir į tiekėjų |
| `Position` | Skaičius. Laukai su mažesniais skaičiais rodomi pirmiau |
| `Description` | Pagalbinis tekstas, rodomas po lauku |
| `Show custom field on printed documents` | Lauką spausdina dokumente |
| `Show at the top of printed documents` | Spausdina jį dokumento viršuje, o ne apačioje |
| `Exclude from copying or cloning` | Reikšmė neperkeliama, kai dokumentas klonuojamas arba kopijuojamas į kitos rūšies dokumentą |
| `Inactive` | Paslepia lauką, bet jau įvestos reikšmės išlieka |

Teksto laukams dar galima pasirinkti tipą (viena eilutė, pastraipa, išskleidžiamasis sąrašas), o išskleidžiamajam sąrašui – nurodyti parinktis, po vieną eilutėje.

## Kur galima įdėti laukus

Į informaciją apie įmonę; į banko sąskaitas, klientus, tiekėjus, darbuotojus, atsargų prekes, ne atsargų prekes, ilgalaikį ir nematerialųjį turtą, kapitalo ir specialias sąskaitas, mokesčių kodus ir aplankus; taip pat beveik į visų rūšių dokumentus.

Pardavimo pasiūlymuose, užsakymuose, sąskaitose faktūrose, kreditinėse sąskaitose, pristatymo aktuose, debetiniuose dokumentuose, prekių įplaukose ir atsargų pervedimuose lauką galima įdėti arba į visą dokumentą, arba į **kiekvieną eilutę**.

## Ką galima daryti su pasirinktiniu lauku

| Panaudojimas | Kaip |
|---|---|
| Rodyti jį kaip sąrašo stulpelį | `Edit columns` skirtuke |
| Ieškoti pagal jį | Laukelis `Search` ieško ir jame |
| Filtruoti ir sumuoti pagal jį | [Išplėstinė užklausa](/reports/custom-reports/) |
| Spausdinti jį dokumentuose | `Show custom field on printed documents` arba įdėkite jį į [poraštę ar temą](/customize/themes-and-footers/) |
| Nustatyti jam numatytąją reikšmę | `Form Defaults` skirtuke |
| Matyti pardavimus pagal jį | `Reports` → `Sales Invoice Totals by Custom Field` |
| Užpildyti jį daugelyje įrašų iš karto | `Batch Update`: žr. [Sąrašai ir masiniai įrankiai](/customize/lists-and-bulk-tools/) |

## Kliento pasirinktiniai laukai perkeliami į jo dokumentus

Kliento kortelės lauką, pavyzdžiui, jo mokesčių mokėtojo kodą, galima spausdinti jo sąskaitose faktūrose naudojant poraštę arba temą, todėl jį įvedate tik vieną kartą.

## Skaičių laukai eilutėse

Jei skaičiaus pasirinktinis laukas įdėtas į eilutes, spausdintame dokumente stulpelio apačioje rodoma bendra suma. Jei sumuoti nėra prasmės, pavyzdžiui, lauko „Plotis“ atveju, pažymėkite lauko nustatymą `Hide total amount`.

## Pasirinktinis laukas, projektas, skyrius ar sąskaita?

| Jūs norite | Naudokite |
|---|---|
| Įrašyti papildomą informaciją ir galbūt pagal ją filtruoti | Pasirinktinį lauką |
| Matyti konkretaus darbo pelną | [Projektą](/accountants/divisions-and-projects/) |
| Matyti filialo pelno (nuostolių) ataskaitą ir balansą | [Skyrių](/accountants/divisions-and-projects/) |
| Matyti bendrą sumą finansinėse ataskaitose | Sąskaitą |

## Senesnės įmonės

Seniai sukurtų įmonių laukai gali būti skiltyje `Settings` → `Obsolete Features` → `Classic Custom Fields`. Naujus laukus kurkite skiltyje `Custom Fields`.
