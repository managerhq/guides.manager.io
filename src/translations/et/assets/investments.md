---
title: "Investeeringud"
description: "Kirjenda aktsiad ja muud väärtpaberid, mis ettevõttele kuuluvad, ja näita neid turuväärtuses."
sourceHash: "7a347889c95d"
---
Vahekaart `Investments` on ettevõttele kuuluvate väärtpaberite jaoks: aktsiad, fondiosakud, võlakirjad. Manager peab arvet igaühe koguse üle ja näitab neid bilansis turuväärtuses.

See ei ole mõeldud tähtajaliste hoiuste ega säästukontode jaoks, mis on [pangakontod](/banking/bank-accounts/), ega ettevõtte enda seadmete jaoks, mis on [põhivara](/assets/fixed-assets/).

## Seadistamine

1. Lülita vahekaart `Investments` sisse valiku `Customize` alt.
2. Klõpsa nuppu `New Investment`. Sisesta `Name` ja soovi korral `Code`, näiteks börsisümbol.

Ilmub kaks kontot: `Investments` (vara) ja `Investment gains (losses)` (tulu).

## Ostmine

Kirjenda tasumine.

1. Lülita sisse koguse veerg: märgi `Column` → `Qty`.
2. Vali real konto `Investments` ja seejärel investeering.
3. Sisesta ostetud `Qty` ja hind.

## Müümine

Kirjenda laekumine samal viisil: konto `Investments`, investeering, müüdud `Qty` ja hind. Sisesta kogus positiivse arvuna. Tasumine lisab sinu osalusse ühikuid ja laekumine võtab neid sealt välja.

## Maakleritasud ja muud tasud

Müügilt võetav tasu vähendab raha, mille saad. Lisa see laekumisele teise reana, kulukontole, näiteks „Maakleritasud“, **negatiivse** summaga.

::: example
Müüd 10 aktsiat hinnaga 75.00 ja maakler jätab endale 15.00. Laekumisel on rida 10 aktsiaga hinnaga 75.00 kontole `Investments` ja rida summaga −15.00 kontole „Maakleritasud“. Kogusumma 735.00 on see, mis jõuab sinu pangakontole.
:::

Ostult võetav tasu on tasumisel teine, positiivne rida. Kas see läheb kulukontole või lisatakse investeeringu soetusmaksumusele, kandes selle kontole `Investments` → investeering, sõltub sinu maksu- ja raamatupidamisreeglitest. Küsi oma raamatupidajalt.

## Turuhinnad

Ava `Settings` → `Investment Market Prices` ja klõpsa nuppu `New Investment Market Price`. Sisesta `Date`, `Investment` ja ühe ühiku hind. Kui hind on noteeritud välisvaluutas, vali valuuta.

Lisa hind alati, kui soovid hinnangut värskendada: näiteks iga kuu või aasta lõpus.

## Kuidas investeeringuid hinnatakse

Bilanss näitab iga investeeringut väärtuses **kogus × viimane turuhind**, mis kehtib aruande kuupäeval või enne seda.

Selle väärtuse ja sinu makstud summa vahe läheb kasumiaruandes kontole `Investment gains (losses)`. Nagu välisvaluutade puhul, arvutab Manager selle välja iga kord, kui aruanne koostatakse. Ümberhindluse kannet ei tee sa kunagi.

Vahekaart `Investments` näitab iga investeeringu kohta veerge `Qty`, `Market price` ja `Market value`.

::: example
Ostad 100 aktsiat hinnaga 20.00: soetusmaksumus on 2,000. Aasta lõpus on turuhind 23.00.

- Bilanss: `Investments` 2,300.
- Kasumiaruanne: `Investment gains (losses)` 300.

Järgmisel aastal müüd kõik 100 aktsiat hinnaga 22.00 ja saad 2,200. See aasta näitab kahjumit 100. Kahe aasta peale kokku on kasum 200, mis ongi see, mille tegelikult teenisid.
:::

`Reports` → `Realized investment gains (losses)` näitab seda osa kasumist, mis tuli tegelikest müükidest.

Kuni investeeringul ei ole turuhinda, mille kuupäev on aruande kuupäev või varasem, kajastatakse seda summas, mille selle eest maksid.

## Dividendid ja intressid

Kirjenda laekumine tulukontole, näiteks „Dividenditulu“. See ei muuda investeeringu kogust ega väärtust.
