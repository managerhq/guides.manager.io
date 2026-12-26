---
title: "Neapmokėti čekiai ir atšaukti mokėjimai"
navTitle: "Atšaukti mokėjimai"
description: "Ką daryti, kai kliento čekis grąžinamas neapmokėtas arba bankas atsiima įmoką, kurią jau buvote užregistravę."
sourceHash: "15e4fd83a520"
---
Užregistravote įplauką iš kliento. Paskui čekis grąžinamas neapmokėtas arba bankas įmoką atšaukia. Klientas vis dar jums skolingas, ir jūsų apskaita turi tai rodyti.

Kurį iš trijų sprendimų rinktis, priklauso nuo vieno klausimo: **ar pinigai apskritai buvo atsiradę jūsų banko išraše?**

| Kas įvyko banke | Ką daryti programoje Manager |
|---|---|
| Kol kas nieko. Čekis bus pateiktas dar kartą | Palikite įplauką laukiančią |
| Nieko. Čekis bevertis ir jūsų išrašo taip ir nepasiekė | Ištrinkite įplauką |
| Įmoka atsirado išraše, o paskui buvo atsiimta | Užregistruokite atšaukimą kaip mokėjimą |

## Palikite įplauką laukiančią

Taip darykite, kai problema laikina ir bankas čekį priims pakartotinai.

Redaguokite įplauką, lauke `Cleared` pasirinkite `On a later date`, o datą palikite tuščią. Dabar įplaukos būsena yra `Pending`, tai yra ji laukia įvykdymo. Kai čekis pagaliau bus apmokėtas, įveskite datą.

Tai veikia tik banko sąskaitoje, kurioje pažymėta `Can have pending transactions`. Žr. [Banko ir grynųjų pinigų sąskaitos](/banking/bank-accounts/).

## Ištrinkite įplauką

Čekis, kuris taip ir nebuvo apmokėtas, yra tas pats, kas jokio mokėjimo. Jei jis niekada nebuvo atsiradęs jūsų banko išraše, įplauką ištrinkite. Sąskaita faktūra vėl tampa neapmokėta.

::: warning Netinka pardavimui už grynuosius
Jei įplauka buvo pardavimas už grynuosius, be pardavimo sąskaitos faktūros, ši įplauka yra vienintelis įrašas apie pardavimą ir apie išduotas atsargas. Ją ištrynę ištrinsite ir pardavimą. Geriau užregistruokite atšaukimą, kaip aprašyta toliau.
:::

## Užregistruokite atšaukimą

Jei bankas įmoką užregistravo, o paskui ją atsiėmė, jūsų išraše yra dvi eilutės: gauti pinigai ir nurašyti pinigai. Jūsų apskaitoje turi būti abi, kitaip sąskaitos [suderinti](/banking/reconciliation/) nepavyks.

Pradinę įplauką palikite. Išėjusiems pinigams užregistruokite mokėjimą:

| Laukas | Ką įvesti |
|---|---|
| `Date` | Data, kurią bankas atšaukė įmoką |
| `Paid from` | Banko sąskaita |
| `Payee` | `Customer`, ir pasirinkite klientą |
| `Account` | `Accounts receivable`, tada klientas, tada ta pati sąskaita faktūra, kuriai buvo priskirta įplauka |
| Suma | Čekio suma |
| `Description` | Pavyzdžiui, „Čekis 1234 grąžintas neapmokėtas“ |

| Sąskaita | Debetas | Kreditas |
|---|--:|--:|
| Gautinos sumos (klientas) | 550.00 | |
| Pinigų ir pinigų ekvivalentai (banko sąskaita) | | 550.00 |

Sąskaita faktūra vėl neapmokėta ir, jei jos apmokėjimo terminas jau praėjęs, rodoma kaip pradelsta.

Jei importuojate banko išrašus, atšaukimas atkeliauja pats kaip nekategorizuotas mokėjimas. Kategorizuokite jį taip pat.

### Jei sąskaitos faktūros nebuvo

Kai pardavimas buvo už grynuosius, nėra sąskaitos faktūros, kurią būtų galima vėl atverti, o gal nėra ir kliento įrašo. Sukurkite klientą, tada užregistruokite mokėjimą, priskirdami jį sąskaitai `Accounts receivable` ir klientui, be sąskaitos faktūros. Pardavimas ir atsargų judėjimas lieka tokie, kokie buvo, o klientas dabar jums skolingas šiuos pinigus.

Kai klientas sumokės kaip reikiant, užregistruokite įplauką, priskirdami ją sąskaitai `Accounts receivable` ir klientui. Jei jis taip ir nesumokės, nurašykite likutį kaip beviltišką skolą: žr. [Žurnalo įrašai](/accountants/journal-entries/#write-off-a-bad-debt).

## Banko mokestis

Mokestis, kurį bankas jums priskaičiuoja už grąžintą čekį, yra atskiras mokėjimas: lauke `Payee` nurodomas bankas, o sąskaita yra jūsų banko mokesčių išlaidų sąskaita.

Jei mokestį perkeliate klientui, išrašykite jam atskirą pardavimo sąskaitą faktūrą. Nepridėkite jo prie atšaukimo.
