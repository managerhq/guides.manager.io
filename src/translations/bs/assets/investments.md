---
title: "Investicije"
description: "Evidentirajte dionice i druge vrijednosne papire koje firma posjeduje i prikažite ih po tržišnoj vrijednosti."
sourceHash: "7a347889c95d"
---
Kartica `Investments` služi za vrijednosne papire koje firma posjeduje: dionice, udjele u fondovima, obveznice. Manager prati količinu svakog od njih i prikazuje ih u bilansu stanja po tržišnoj vrijednosti.

Nije namijenjena za oročene depozite ni štedne račune, koji su [bankovni računi](/banking/bank-accounts/), niti za vlastitu opremu firme, koja je [stalno sredstvo](/assets/fixed-assets/).

## Postavljanje

1. Uključite `Investments` preko opcije `Customize`.
2. Kliknite `New Investment`. Unesite `Name` i, po želji, `Code`, na primjer berzansku oznaku.

Pojavljuju se dva konta: `Investments` (imovina) i `Investment gains (losses)` (prihod).

## Kupovina

Evidentirajte isplatu.

1. Uključite kolonu za količinu: označite `Column` → `Qty`.
2. U redu izaberite konto `Investments`, a zatim investiciju.
3. Unesite kupljenu količinu u polje `Qty` i cijenu.

## Prodaja

Evidentirajte priznanicu na isti način: konto `Investments`, investicija, prodana količina u polju `Qty` i cijena. Količinu unesite kao pozitivan broj. Isplata dodaje jedinice onome što posjedujete, a priznanica ih oduzima.

## Brokerske i druge provizije

Provizija pri prodaji smanjuje novac koji primate. Dodajte je na priznanicu kao drugi red, na konto rashoda kao što je „Brokerske provizije“, s **negativnim** iznosom.

::: example
Prodate 10 dionica po 75.00, a broker zadrži 15.00. Priznanica ima red od 10 dionica po 75.00 na `Investments` i red od −15.00 na „Brokerske provizije“. Ukupan iznos, 735.00, jeste ono što stigne na vaš bankovni račun.
:::

Provizija pri kupovini je drugi, pozitivan red na isplati. Da li ide na konto rashoda ili se dodaje nabavnoj vrijednosti investicije, knjiženjem na `Investments` → investicija, zavisi od vaših poreznih i računovodstvenih propisa. Pitajte svog računovođu.

## Tržišne cijene

Idite na `Settings` → `Investment Market Prices` i kliknite `New Investment Market Price`. Unesite `Date`, `Investment` i cijenu po jedinici. Ako je cijena izražena u stranoj valuti, izaberite valutu.

Dodajte cijenu kad god želite osvježiti vrednovanje: na primjer, na kraju svakog mjeseca ili godine.

## Kako se investicije vrednuju

Bilans stanja prikazuje svaku investiciju po vrijednosti **količina × posljednja tržišna cijena** na datum izvještaja ili prije njega.

Razlika između te vrijednosti i onoga što ste platili ide na `Investment gains (losses)` u bilansu uspjeha. Kao i kod stranih valuta, Manager to izračunava svaki put kada se izvještaj pokrene. Revalorizaciju nikada ne knjižite sami.

Kartica `Investments` za svaku investiciju prikazuje `Qty`, `Market price` i `Market value`.

::: example
Kupite 100 dionica po 20.00: nabavna vrijednost 2,000. Na kraju godine tržišna cijena je 23.00.

- Bilans stanja: `Investments` 2,300.
- Bilans uspjeha: `Investment gains (losses)` 300.

Sljedeće godine prodate svih 100 po 22.00 i primite 2,200. Ta godina pokazuje gubitak od 100. Za dvije godine dobitak je 200, a toliko ste stvarno i zaradili.
:::

`Reports` → `Realized investment gains (losses)` prikazuje dio dobitaka koji potiče od stvarnih prodaja.

Dok za investiciju ne postoji tržišna cijena s datumom izvještaja ili ranijim, ona se vodi po iznosu koji ste za nju platili.

## Dividende i kamate

Evidentirajte priznanicu na konto prihoda kao što je „Prihod od dividendi“. Ona ne mijenja količinu ni vrijednost investicije.
