---
title: "Panga saldeerimine"
description: "Tõenda, et sinu kirjed ühtivad pangakonto väljavõttega, ja leia erinevus, kui need ei ühti."
sourceHash: "27eb22e19144"
---
Saldeerimine tähendab kontrollimist, et saldo Manageris ühtib samal kuupäeval sinu pangakonto väljavõtte saldoga. Nii tulevad välja puuduvad tehingud, duplikaadid, valed summad ja valele kontole sattunud tehingud. Tee seda iga konto puhul iga kord, kui saabub väljavõte.

## Põhimõte

Sinu raamatupidamine ja panga kirjed kirjeldavad sama kontot ühe erinevusega: **ajastus**. Sina kirjendad makse päeval, mil selle teed. Pank kirjendab selle päeval, mil ta makse töötleb.

Manager lahendab selle iga tehingu pangas kajastumise kuupäevaga, mille juures ta kasutab sõna „korrastatud“ (vaata [Panga- ja kassakontod](/banking/bank-accounts/)):

- **Pangas kajastunud tehingute saldo mingil kuupäeval** = kõik, mille pank oli selleks kuupäevaks töödelnud. See on arv, mis peab võrduma väljavõttega.
- **Ootel** tehingud on sinu raamatupidamises, kuid mitte veel väljavõttel.

Harjuta alloleva näite peal. Alguses on raamatupidamises üks viga. Kui oled selle parandanud, proovi ülal oleva nupuga „+ Lisa“ valesti sisestatud summat ja seejärel tšekki, mida pank pole veel töödelnud.

<div data-widget="reconciliation"></div>

## Konto saldeerimine

Lülita vahekaart `Bank Reconciliations` sisse nupuga `Customize`.

1. Ava `Bank Reconciliations` ja klõpsa `New Bank Reconciliation`.
2. Sisesta:
   - `Date`: pangakonto väljavõtte lõppkuupäev.
   - `Bank account`: konto.
   - `Statement balance`: väljavõttele trükitud lõppsaldo.
3. Klõpsa `Create`.

Manager võrdleb väljavõtte saldot kõigi nende konto tehingute kogusummaga, mis olid sel kuupäeval või varem pangas kajastunud.

| `Status` | Tähendus |
|---|---|
| `Reconciled` | Need kaks ühtivad. Oled valmis |
| `Not reconciled` | Need erinevad. Veerg `Discrepancy` näitab, kui palju |

Üksikuid ridu ükshaaval ära märkida ei tule. Kui kogusummad väljavõtte kuupäeval ühtivad, on konto saldeeritud.

Klõpsa saldeerimise juures `View`, et näha arvutuskäiku, mille saad oma dokumentide jaoks välja printida:

| Rida | Tähendus |
|---|---|
| `Closing balance as per bank statement` (lõppsaldo väljavõtte järgi) | Arv, mille sisestasid |
| `Pending deposit`, `Pending withdrawal` | Üks rida iga tehingu kohta, mis oli selleks kuupäevaks sinu raamatupidamises, kuid mida pank polnud veel töödelnud |
| `Adjusted closing balance as per bank statement` | Väljavõtte saldo pärast nende ootel tehingute arvessevõtmist |
| `Closing balance as per balance sheet` (lõppsaldo bilansi järgi; Manager näitab mõlemal real sama nime) | Konto saldo sinu raamatupidamises sel kuupäeval |
| `Discrepancy` | Kahe viimase vahe. Null, kui konto on saldeeritud |

## Erinevuse leidmine

Klõpsa veeru `Discrepancy` summal. Manager juhatab sind läbi kontrolli:

1. Ta näitab lõppsaldot, mille sisestasid, ja eelmise saldeerimise lõppsaldot, kui selline on olemas. Veendu, et sisestasid need õigesti.
2. Ta loetleb tehingud, mis on veel ootel. Kontrolli, kas mõni neist oli väljavõtte kuupäevaks tegelikult panka jõudnud. Kui jah, klõpsa `Edit` ja sisesta pangas kajastumise kuupäev.
3. Ta loetleb pärast eelmist saldeerimist pangas kajastunud tehingud ning puuduvate ridade jaoks on nupud `New Receipt` ja `New Payment`. Nende tehingute netomuutus peab võrduma kahe lõppsaldo vahega.

Võrdle loendit väljavõttega.

| Mida leiad | Lahendus |
|---|---|
| Väljavõttel on rida, mida Manageris ei ole | Sisesta puuduv laekumine või tasumine. Enamasti on need panga teenustasud ja intressid |
| Manageris on tehing, mida väljavõttel ei ole | Kui see pole veel panka jõudnud, ava tehing muutmiseks ja vali väljal `Cleared` väärtus `On a later date` ilma kuupäevata, nii et tehing on ootel. Kui seda ei peaks olemas olema, kustuta see |
| Sama tehing kaks korda | Kustuta üks |
| Teistsugune summa | Paranda summa Manageris |
| Õige summa, vale konto | Ava tehing muutmiseks ja vali õige pangakonto |
| Pangas kajastumise kuupäev on pärast väljavõtte kuupäeva või enne seda, kuigi väljavõte näitab teisiti | Paranda pangas kajastumise kuupäev |

Kasulikud võtted:

- **Erinevus võrdub ühe tehingu summaga:** see tehing on puudu või on sisestatud kaks korda.
- **Erinevus on kaks korda suurem kui ühe tehingu summa:** laekumine sisestati tasumisena või vastupidi.
- **Erinevus jagub 9-ga:** kaks numbrit on vahetusse läinud, näiteks 540 asemel sisestati 450.
- **Loend on pikk:** Manager pakub võimalust sisestada lõppsaldo perioodi keskel oleva kuupäeva kohta. Vaata selle päeva saldo oma väljavõttelt ja sisesta see. Pool, mis ühtib, on nüüd saldeeritud ja sul tuleb kontrollida ainult teist poolt. Korda seda ja peagi on sul kuu asemel vaadata vaid mõni päev.
- **Erinevus on olemas juba varasemast väljavõttest alates:** saldeeri kõigepealt varasem kuupäev. Liigu edasi viimasest kuupäevast, mil saldod ühtisid.

Kui oled põhjuse kõrvaldanud, muutub staatus iseenesest väärtuseks `Reconciled`. Saldeerimist ennast pole vaja muuta.

## Teel olevad tšekid ja sissemaksed

Tšekk, mis kirjutati välja 28. juunil ja mille pank töötleb 3. juulil, on mõlemas kohas õige:

- Sinu raamatupidamises lahkus raha 28. juunil. Juuni kasumiaruanne ja 30. juuni bilanss sisaldavad seda.
- Väljavõttel seisuga 30. juuni seda ei ole. Selle pangas kajastumise kuupäev on 3. juuli, seega jätab 30. juuni saldeerimine selle välja.

Sellepärast peabki kontol olema märgitud `Can have pending transactions`: see annab igale tehingule pangas kajastumise kuupäeva, mis on tehingu enda kuupäevast eraldi.

## Kui sageli

Vähemalt kord kuus iga pangakonto ja krediitkaardi puhul. Kui impordid väljavõtteid kord nädalas, võtab veeru `Cleared balance` summa võrdlemine panga saldoga iga kord vaid mõne sekundi.

## Pärast saldeerimist

Vahekaart `Bank and Cash Accounts` näitab kuupäeva veerus `Last Bank Reconciliation`. Kui terve periood on saldeeritud ja kontrollitud, kaalu [perioodi lukustamise kuupäeva](/accountants/lock-date/) määramist.
