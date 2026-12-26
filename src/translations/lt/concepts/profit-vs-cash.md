---
title: "Pelnas nėra pinigai"
description: "Kodėl pelningai įmonei gali pritrūkti pinigų, ką reiškia kaupimo ir pinigų principai ir kaip Manager leidžia matyti abu."
sourceHash: "eaab2c916b02"
---
Nauji verslo savininkai dažnai žiūri į banko likutį, norėdami įvertinti, kaip sekasi įmonei. Tam šis skaičius netinka. Įmonė gali būti pelninga ir stokoti pinigų arba dirbti nuostolingai, nors banko likutis geras.

## Kodėl jie skiriasi

Keturi dalykai keičia pinigus nepaliesdami pelno arba keičia pelną nepaliesdami pinigų:

| Įvykis | Pinigai | Pelnas |
|---|---|---|
| Išrašote sąskaitą faktūrą klientui, kuris sumokės kitą mėnesį | Kol kas nesikeičia | Padidėja dabar |
| Tiekėjas išrašo jums sąskaitą faktūrą, o jūs sumokėsite kitą mėnesį | Kol kas nesikeičia | Sumažėja dabar |
| Perkate įrangą arba atsargas | Sumažėja dabar | Kol kas nesikeičia (išlaidomis tai tampa vėliau, kaip nusidėvėjimas arba kai atsargos parduodamos) |
| Imate paskolą, grąžinate paskolą arba savininkas įneša ar pasiima pinigų | Keičiasi | Niekada nesikeičia |

## Du skaičiavimo būdai

Taikant **kaupimo principą**, pajamos skaičiuojamos tada, kai jas uždirbate (sąskaitos faktūros data), o išlaidos tada, kai jas patiriate (tiekėjo sąskaitos faktūros data). Taip buhalteriai vertina veiklos rezultatus, ir taip Manager tvarko jūsų apskaitą.

Taikant **pinigų principą**, pajamos skaičiuojamos tada, kai pinigai gaunami, o išlaidos tada, kai pinigai išmokami. Kai kurių šalių mokesčių administratoriai leidžia mažoms įmonėms atsiskaityti šiuo būdu.

Toliau pateiktame pavyzdyje ta pati įmonė apskaičiuota abiem būdais. Pradedama nuo vienos sąskaitos faktūros: pakeiskite mėnesį, kurį ji išrašoma, ir mėnesį, kurį ji apmokama. Tada viršuje esančiu mygtuku „+ Pridėti“ pridėkite dalinius mokėjimus, o po to tiekėjo sąskaitą faktūrą ir nuomą.

<div data-widget="cash-accrual"></div>

## Tas pats pavyzdys lentelėje

Klientui sausį išrašoma 4,000 sąskaita faktūra, pusę jis sumoka vasarį, o likusią dalį kovą. Tiekėjo 1,500 sąskaita faktūra išrašyta sausį ir apmokėta vasarį. Nuoma yra 500 per mėnesį.

| Mėnuo | Kaupimo principas: pajamos | Kaupimo principas: išlaidos | Kaupimo principas: pelnas | Pinigų principas: pajamos | Pinigų principas: išlaidos | Pinigų principas: pelnas |
|---|--:|--:|--:|--:|--:|--:|
| Sausis | 4,000 | 2,000 | 2,000 | 0 | 500 | (500) |
| Vasaris | 0 | 500 | (500) | 2,000 | 2,000 | 0 |
| Kovas | 0 | 500 | (500) | 2,000 | 500 | 1,500 |
| Balandis | 0 | 500 | (500) | 0 | 500 | (500) |
| **Iš viso** | **4,000** | **3,500** | **500** | **4,000** | **3,500** | **500** |

Bendros sumos sutampa. Skiriasi tik laikas.

## Programoje Manager pasirenkate kiekvienai ataskaitai atskirai

Niekada nenurodote programai Manager, kad „šios įmonės apskaita tvarkoma pinigų principu“. Sąskaitas faktūras visada įvedate jų išrašymo data, o įplaukas ta data, kai gauti pinigai. Tada kiekvienoje ataskaitoje pasirenkate `Accounting method`: `Accrual basis` (kaupimo principas) arba `Cash basis` (pinigų principas).

- Šią parinktį turi `Profit and Loss Statement`, `Balance Sheet`, `Trial Balance` ir mokesčių ataskaitos.
- Skirtuko `Summary` formoje `Edit` yra žymimasis langelis `Show balances on cash basis`.

Taikydamas pinigų principą, Manager kiekvieną sąskaitą faktūrą įskaičiuoja proporcingai tam, kokia jos dalis apmokėta. Pusiau apmokėtos sąskaitos faktūros rodoma pusė pajamų ir pusė mokesčio. Neapmokėtos sąskaitos faktūros į `Accounts receivable` ir `Accounts payable` nepatenka.

::: tip Kurį naudoti?
Įmonei valdyti naudokite kaupimo principą: jis parodo, ar iš tikrųjų uždirbate. Pinigų principą naudokite tik ten, kur to reikalauja jūsų mokesčių taisyklės. Jei nesate tikri, kuris jums taikomas, paklauskite savo buhalterio arba mokesčių administratoriaus.
:::

## Pinigų stebėjimas

Norėdami pamatyti, kur dingo pinigai, naudokite šiuos įrankius:

- Skirtukas `Bank and Cash Accounts` rodo kiekvienos sąskaitos likutį.
- Ataskaita `Cash Flow Statement` paaiškina pinigų pokytį per laikotarpį, suskirstytą į pagrindinę, investicinę ir finansinę veiklą.
- Ataskaita `Aged Receivables` rodo, kas jums skolingas pinigų ir kiek laiko. Neapmokėtos sąskaitos faktūros yra pelnas, kurio dar negalite išleisti.

Daugiau skaitykite vadove [Finansinės ataskaitos](/reports/financial-statements/).
