---
title: "Tabul Total"
description: "Cum citiți primul ecran al fiecărei companii, cum stabiliți perioada pe care o acoperă și cum îl folosiți pentru a găsi probleme."
sourceHash: "8e867a6b164a"
---
`Summary` este primul tab al fiecărei companii. Arată alăturat cele două situații financiare principale, mereu la zi:

| Stânga: `Balance Sheet` | Dreapta: `Profit and Loss Statement` |
|---|---|
| Ce are și ce datorează compania | Ce a câștigat și ce a cheltuit |
| `Assets`, `Liabilities`, `Equity` | Venituri, cheltuieli, `Net profit (loss)` |
| O poziție la o dată | Un total pe o perioadă |

Conturile și ordinea lor vin din [planul de conturi](/accountants/chart-of-accounts/).

## Cum îl citiți

Începeți cu cinci cifre.

| Uitați-vă la | Vă spune |
|---|---|
| `Net profit (loss)` | Dacă în perioadă compania a câștigat sau a pierdut bani |
| `Cash & cash equivalents` | Câți bani aveți |
| `Accounts receivable` | Cât vă datorează clienții |
| `Accounts payable` | Cât le datorați furnizorilor |
| Totalul `Equity` | Ce le-ar rămâne proprietarilor dacă totul ar fi vândut și fiecare datorie ar fi plătită la valoarea contabilă |

Două verificări că evidențele sunt în ordine:

- Active = Datorii + Capitaluri proprii. În Manager acest lucru este adevărat întotdeauna.
- Nu există niciun rând `Suspense`. Dacă există, ceva este neterminat: vedeți [Contul pentru sume tranzitorii](/accountants/suspense/).

Dacă termenii vă sunt necunoscuți, citiți [Contabilitatea în zece minute](/concepts/the-big-picture/).

## Fiecare cifră este un link

Faceți clic pe orice sold pentru a vedea din ce este alcătuit.

- `Accounts receivable` → lista clienților cu sold → facturile și plățile unui client → documentul.
- Un cont de cheltuieli → fiecare tranzacție înregistrată în el.
- `Retained earnings` → înregistrările de venituri și cheltuieli din spatele lui.

Butonul `Transactions` afișează toate înregistrările din companie.

## Stabilirea perioadei

O companie nouă arată tot ce s-a introdus vreodată. Pentru primul an este în regulă. După aceea, partea de profit și pierdere ar arăta toți anii adunați, așa că stabiliți o perioadă.

1. În tabul `Summary`, faceți clic pe `Edit`, lângă titlu.
2. Bifați `Show balances for specified period`.
3. Completați `From`: prima zi a exercițiului financiar curent.
4. Lăsați `To` pe data de azi sau alegeți o dată. Cu data de azi, ecranul este mereu la zi, iar tranzacțiile datate în viitor sunt lăsate deoparte până le vine ziua.
5. Faceți clic pe `Update`.

Bilanțul este afișat apoi la data din `To`, iar contul de profit și pierdere acoperă perioada de la `From` până la `To`.

La începutul fiecărui exercițiu financiar, reveniți și mutați înainte data din `From`. Doar atât înseamnă începerea unui an nou în Manager: vedeți [Închiderea anului](/accountants/year-end/).

::: tip Ați trecut de la alt sistem?
Dacă ați introdus facturi vechi neplătite, datate înainte de data de început, stabiliți perioada imediat. Altfel, veniturile din acele facturi vechi sunt incluse în profitul afișat.
:::

## Alte opțiuni din formularul de editare

| Opțiune | Ce face |
|---|---|
| `Show balances on cash basis` | Omite facturile neplătite, astfel încât veniturile și cheltuielile se socotesc la plată. Numai pentru afișare. Vedeți [Profitul nu înseamnă bani în cont](/concepts/profit-vs-cash/) |
| `Show account codes` | Afișează codul fiecărui cont lângă numele lui |
| `Exclude zero balances` | Ascunde conturile în care nu se află nimic |
| `Groups to collapse` | Afișează fiecare grup ales ca un singur rând, pentru un ecran mai scurt |

## Rezultatul reportat și profitul net

`Retained earnings` din stânga include deja `Net profit (loss)` afișat în dreapta. Profitul aparține proprietarilor, deci face parte din capitalurile proprii din clipa în care este obținut. Manager nu are niciun pas care să îl „transfere” la sfârșitul anului.

## Tabul Total nu este un raport de trimis

Este un ecran de lucru. Pentru o situație de tipărit, de trimis prin e-mail sau de dat unei bănci, folosiți tabul `Reports`: vedeți [Situații financiare](/reports/financial-statements/).

## Ascunderea cifrelor

Două pictograme mici, aproape de marginea de sus a zonei de lucru, sunt utile când cineva se uită peste umărul dumneavoastră sau când vă partajați ecranul: una restrânge lista de taburi, cealaltă ascunde cifrele financiare.
