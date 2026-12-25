---
title: "Transakcije v tuji valuti"
description: "Računi, prejemi, plačila in prenosi v tuji valuti, vključno s plačilom tujega računa z bančnega računa v valuti poslovanja."
sourceHash: "0b6732fe6993"
---
Transakcijo v tuji valuti vnesete enako kot vsako drugo, le z enim ali dvema dodatnima poljema. Katera polja se pojavijo, je odvisno od valut vsega, kar je v transakcijo vključeno.

## Enaka valuta na obeh straneh

Stranka v evrih plača na vaš evrski bančni račun. Dobavitelju v evrih plačate z njega.

Dokument je v evrih. Na vrhu se pojavi polje `Exchange rate`.

- Pustite ga prazno in Manager vpiše zadnji tečaj iz vaše tabele `Exchange Rates` na datum dokumenta ali pred njim.
- Ali pa vpišite dejanski tečaj.

Tečaj se shrani na dokumentu in ostane z njim. Če tabelo pozneje spremenite, se shranjeni dokumenti ne spremenijo.

Enako velja za račune: izdani račun stranki v evrih je v evrih in ima polje `Exchange rate`.

## Različni valuti: polje z zneskom v valuti

Pogosto sta strani v različnih valutah. Stranka v evrih plača, denar pa na vaš dolarski bančni račun prispe v dolarjih.

Kadar konto v vrstici pripada nekomu, čigar valuta se razlikuje od valute dokumenta, se v tej vrstici pojavi dodatno polje, označeno s kodo druge valute. Imenujmo ga **znesek v valuti**.

Takrat vnesete oba zneska, torej natanko podatka z bančnega izpiska in z računa:

| Polje | Vnesite |
|---|---|
| Znesek vrstice | Koliko se je premaknilo na bančnem računu, v valuti bančnega računa |
| Znesek v valuti | Koliko se s tem poravna, v valuti stranke ali dobavitelja |

Menjalni tečaj izhaja iz obeh zneskov. Nikoli vam ga ni treba računati.

Polje se pojavi v vrsticah na `Accounts receivable`, `Accounts payable`, `Employee clearing account`, razčlenitvene konte in bančne račune.

### Primer: račun v evrih, plačan na dolarski račun

Stranki v evrih ste izdali račun za 1,000 EUR. Banka vam odobri 1,150 USD.

Na prejemu:

- `Received in`: bančni račun v USD.
- Vrstica: `Accounts receivable` → stranka → račun.
- Znesek: 1,150.00.
- Znesek v valuti (EUR): 1,000.00.

Račun je v celoti plačan, v evrih. Vaš bančni račun se poveča za 1,150 dolarjev.

### Primer: plačilo dobavitelju v evrih z dolarskega računa

Dobaviteljev račun znaša 2,000 EUR. Banka vaš račun bremeni za 2,240 USD.

Na plačilu:

- `Paid from`: bančni račun v USD.
- Vrstica: `Accounts payable` → dobavitelj → račun.
- Znesek: 2,240.00.
- Znesek v valuti (EUR): 2,000.00.

### Primer: stranka v valuti poslovanja plača na račun v tuji valuti

Stranka v dolarjih plača 500 USD svojega računa na vaš evrski račun, ki mu banka odobri 455 EUR.

- `Received in`: bančni račun v EUR. Znesek: 455.00.
- Znesek v valuti (USD): 500.00.

### Če pustite znesek v valuti prazen

Manager preračuna po tabeli `Exchange Rates` na datum dokumenta. Rezultat se bo le redko natanko ujemal z računom, zato na njem ostane majhen saldo. Znesek v valuti vnesite vedno, kadar ga poznate.

## Prenosi med vašimi računi

Pri [prenosu sredstev med računi](/banking/transfers/) v različnih valutah se ob polju `Received in` pojavi še drugo polje `Amount`. Vnesite, koliko je odšlo z enega računa in koliko je prispelo na drugega.

| Računa | Vnesete |
|---|---|
| Valuta poslovanja ↔ tuja valuta | Oba zneska. Tečaj izhaja iz njiju |
| Tuja valuta ↔ druga tuja valuta | Oba zneska in še `Exchange rate` za valuto računa, s katerega plačujete, da je prenos mogoče ovrednotiti v valuti poslovanja |

## Bančne provizije in marža banke

Tečaj vaše banke je običajno slabši od tržnega, banka pa lahko zaračuna še provizijo. Evidentirajte, kar se je dejansko zgodilo: znesek, ki je v resnici prispel na vaš račun ali z njega odšel. Marža banke brez dodatnega dela konča na kontu `Foreign exchange gains (losses)`. Ločena provizija, prikazana na izpisku, je ločeno plačilo ali druga vrstica na istem plačilu, na konto bančnih stroškov.

## Temeljnice in zahtevki za povračilo stroškov

Ta dva dokumenta (zahtevek Manager na zaslonu imenuje »plačani izdatek«) imata svoje polje `Currency`. Izberite tujo valuto in vsi zneski na dokumentu so v njej, preračunani po vrednosti v polju `Exchange rate` na dokumentu.

## Zaloge in opredmetena sredstva, kupljena v tuji valuti

Zaloge in opredmetena sredstva se vedno vodijo v valuti poslovanja. Prejeti račun v tuji valuti se preračuna po svojem menjalnem tečaju in ta vrednost v valuti poslovanja postane nabavna vrednost artikla oziroma sredstva. Pozneje se ne prevrednoti. Poskrbite, da je menjalni tečaj na takem računu pravilen, saj določa vašo nabavno vrednost.

## Tiskanje računa v tuji valuti s skupnim zneskom v valuti poslovanja

Na izdanem računu tuji stranki označite `Total amount in base currency`, da se skupni znesek natisne tudi v vaši valuti. Nekateri davčni organi to zahtevajo.
