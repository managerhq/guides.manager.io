---
title: "Investicije"
description: "Evidentirajte dionice i druge vrijednosne papire koje tvrtka drži i iskažite ih po tržišnoj vrijednosti."
sourceHash: "7a347889c95d"
---
Kartica `Investments` namijenjena je vrijednosnim papirima u vlasništvu tvrtke: dionicama, udjelima u fondovima, obveznicama. Manager prati količinu svakog od njih i u bilanci ih iskazuje po tržišnoj vrijednosti.

Nije namijenjena oročenim depozitima ni štednim računima, koji su [bankovni računi](/banking/bank-accounts/), ni vlastitoj opremi tvrtke, koja je [osnovno sredstvo](/assets/fixed-assets/).

## Postavljanje

1. Karticu `Investments` uključite pomoću opcije `Customize`.
2. Kliknite `New Investment`. Ispunite polje `Name` i, ako želite, polje `Code`, na primjer burzovnom oznakom.

Pojavljuju se dva konta: `Investments` (imovina) i `Investment gains (losses)` (prihod).

## Kupnja

Evidentirajte isplatnicu.

1. Uključite stupac za količinu: označite `Column` → `Qty`.
2. Na retku odaberite konto `Investments`, a zatim investiciju.
3. U polje `Qty` unesite kupljenu količinu te unesite cijenu.

## Prodaja

Na isti način evidentirajte uplatnicu: konto `Investments`, investicija, prodana količina u polju `Qty` i cijena. Količinu unesite kao pozitivan broj. Isplatnica dodaje jedinice vašem ulaganju, a uplatnica ih oduzima.

## Brokerske i druge naknade

Naknada pri prodaji smanjuje novac koji primate. Dodajte je na uplatnicu kao drugi redak, na konto troškova poput „Brokerske naknade”, s **negativnim** iznosom.

::: example
Prodate 10 dionica po 75.00, a broker zadrži 15.00. Uplatnica ima redak s 10 dionica po 75.00 na konto `Investments` i redak od −15.00 na „Brokerske naknade”. Ukupni iznos, 735.00, ono je što stiže na vaš bankovni račun.
:::

Naknada pri kupnji drugi je, pozitivan redak na isplatnici. Hoće li ići na konto troškova ili će se dodati trošku nabave investicije, knjiženjem na `Investments` → investicija, ovisi o vašim poreznim i računovodstvenim propisima. Pitajte svog računovođu.

## Tržišne cijene

Otvorite `Settings` → `Investment Market Prices` i kliknite `New Investment Market Price`. Ispunite polja `Date` i `Investment` te unesite cijenu po jedinici. Ako je cijena izražena u stranoj valuti, odaberite valutu.

Cijenu dodajte kad god želite osvježiti vrednovanje: na primjer na kraju svakog mjeseca ili godine.

## Kako se investicije vrednuju

Bilanca svaku investiciju iskazuje kao **količina × posljednja tržišna cijena** na datum izvještaja ili prije njega.

Razlika između te vrijednosti i onoga što ste platili ide na konto `Investment gains (losses)` u računu dobiti i gubitka. Kao i kod stranih valuta, Manager to izračunava pri svakom pokretanju izvještaja. Revalorizaciju nikad ne knjižite.

Kartica `Investments` za svaku investiciju prikazuje stupce `Qty`, `Market price` i `Market value`.

::: example
Kupite 100 dionica po 20.00: trošak nabave 2,000. Na kraju godine tržišna cijena je 23.00.

- Bilanca: `Investments` 2,300.
- Račun dobiti i gubitka: `Investment gains (losses)` 300.

Sljedeće godine prodate svih 100 po 22.00 i primite 2,200. Ta godina pokazuje gubitak od 100. U te dvije godine dobitak je 200, a toliko ste stvarno i zaradili.
:::

`Reports` → `Realized investment gains (losses)` prikazuje dio dobitaka koji potječe od stvarnih prodaja.

Dok za investiciju ne postoji tržišna cijena s datumom izvještaja ili ranijim, ona se iskazuje po onome što ste za nju platili.

## Dividende i kamate

Evidentirajte uplatnicu na konto prihoda poput „Prihodi od dividendi”. Ona ne mijenja količinu ni vrijednost investicije.
