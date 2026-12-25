---
title: "Conturi speciale"
description: "Un loc flexibil pentru împrumuturi, garanții, rețineri de bună execuție și orice altceva pentru care aveți nevoie de multe solduri separate."
sourceHash: "d98f10bb54f2"
---
Uneori aveți nevoie de multe conturi de același fel, fiecare cu soldul lui, care nu sunt nici clienți, nici furnizori, nici angajați, nici conturi bancare. Dacă ați crea în planul de conturi câte un cont separat pentru fiecare, v-ați aglomera bilanțul. Conturile speciale rezolvă această problemă.

Un cont special funcționează ca un client sau ca un furnizor: are soldul lui, iar toate conturile speciale de un anumit fel se însumează într-o singură linie din bilanț.

## La ce sunt bune

| Utilizare | Fiecare cont special este | Contul de control se află la |
|---|---|---|
| Împrumuturi pe care le-ați primit | Un împrumut | Datorii |
| Împrumuturi pe care le-ați acordat | Un împrumutat | Active |
| Garanții pe care le dețineți de la clienți sau chiriași | Un client sau un chiriaș | Datorii |
| Garanții pe care le-ați plătit | Un proprietar de spațiu sau un furnizor | Active |
| Rețineri de bună execuție la contracte | Un contract | Active sau datorii |
| Bani deținuți în numele clienților | Un client | Datorii |
| Conturi de împrumut ale administratorilor sau ale acționarilor | O persoană | Datorii sau active |
| Carduri cadou și credit de magazin | Un card sau un client | Datorii |

Conturile speciale sunt numai conturi de bilanț. Nu pot fi folosite pentru venituri sau cheltuieli.

## Configurare

1. Activați `Special Accounts` cu `Customize`.
2. Hotărâți unde le este locul în bilanț. Implicit, toate conturile speciale se însumează într-o singură linie numită `Special Accounts`, la active. Pentru datorii, sau ca să separați feluri diferite, creați conturi de control personalizate: `Settings` → `Control Accounts`, pentru conturi speciale, `New Control Account`, cu un nume cum ar fi „Împrumuturi de rambursat” și cu grupa corectă din bilanț. Vedeți [Conturi de control](/accountants/control-accounts/).
3. Faceți clic pe `New Special Account`.

| Câmp | Ce introduceți |
|---|---|
| `Name` | De exemplu „Împrumut pentru echipamente, First Bank” |
| `Code` | Opțional |
| `Currency` | Dacă soldul este ținut într-o valută străină |
| `Tax Code` | Un cod de taxă implicit pentru tranzacțiile din cont, dacă este cazul |
| `Division` | Dacă folosiți divizii |
| `Control account` | Contul de control în care se însumează |

## Utilizare

Pe orice linie de chitanță, plată, factură sau înregistrare în jurnal, alegeți contul de control (de exemplu „Împrumuturi de rambursat”) și apoi contul special.

::: example Un împrumut
1. Contul de control „Împrumuturi de rambursat”, la datorii. În el, contul special „Împrumut pentru echipamente, First Bank”.
2. Sosește împrumutul: chitanță de 30,000 în „Împrumuturi de rambursat” → „Împrumut pentru echipamente, First Bank”.
3. În fiecare lună rambursați 900, din care 200 sunt dobândă: plată cu două linii, 700 în contul special și 200 pe un cont „Cheltuieli cu dobânzile”.

Tabul `Special Accounts` arată soldul rămas de plată.
:::

::: example Garanția unui client
1. Contul de control „Garanții primite de la clienți”, la datorii. Câte un cont special pentru fiecare client.
2. Garanția este primită: chitanță în contul special.
3. Garanția este restituită: plată în contul special.
:::

::: example Bani deținuți în numele altora
O administratoare de imobile încasează chiria pentru proprietarii clădirilor de care se ocupă. Ea creează un cont de control „Fonduri deținute în numele clienților”, la datorii, și câte un cont special pentru fiecare imobil. Chiria încasată merge în contul special al imobilului. Banii plătiți mai departe proprietarului sau cheltuiți pentru imobil ies din el. Bilanțul arată o singură linie, oricâte imobile ar administra ea, iar tabul `Special Accounts` arată ce se deține pentru fiecare.
:::

::: example Credit de magazin
1. Contul de control „Credit de magazin”, la datorii. Câte un cont special pentru fiecare card cadou sau client.
2. Se vinde un card cadou de 400: chitanță în contul special.
3. Clientul cumpără ceva de 500 și folosește cardul: o chitanță cu două linii, 500 în contul dumneavoastră de vânzări și −400 în contul special. Clientul plătește restul de 100.

Contul special a revenit la zero, deci același credit nu poate fi folosit de două ori. Puteți verifica soldul unui client în tabul `Special Accounts` chiar dacă își uită cardul.
:::

Când un cont special nu mai este necesar, de exemplu un împrumut care a fost rambursat, editați-l și bifați `Inactive`. Nu poate fi șters cât timp există tranzacții care se referă la el.

## Cont special sau altceva?

| Aveți nevoie de | Folosiți |
|---|---|
| Unul sau două împrumuturi | Un simplu cont de datorii în planul de conturi este de ajuns |
| Multe solduri de același fel | Conturi speciale |
| Un sold pentru fiecare proprietar | [Conturi de capital](/assets/capital-accounts/) |
| Un sold pentru fiecare client, pentru bunuri și servicii | [Clienți](/sales/customers/) |
| O plată în avans de la un client, în contul unei facturi | Contul propriu al clientului: vedeți [Încasarea facturilor](/sales/getting-paid/) |
