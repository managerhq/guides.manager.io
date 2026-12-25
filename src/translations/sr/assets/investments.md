---
title: "Investicije"
description: "Evidentirajte akcije i druge hartije od vrednosti koje preduzeće poseduje i prikažite ih po tržišnoj vrednosti."
sourceHash: "7a347889c95d"
---
Tab `Investments` služi za hartije od vrednosti koje preduzeće poseduje: akcije, investicione jedinice fondova, obveznice. Manager prati količinu svake od njih i u bilansu stanja ih prikazuje po tržišnoj vrednosti.

Nije namenjen oročenim depozitima ni štednim računima, koji su [računi u banci](/banking/bank-accounts/), niti sopstvenoj opremi preduzeća, koja je [stalna imovina](/assets/fixed-assets/).

## Podešavanje

1. Uključite `Investments` pomoću opcije `Customize`.
2. Kliknite na `New Investment`. Unesite `Name` i, po želji, `Code`, na primer berzansku oznaku.

Pojavljuju se dva konta: `Investments` (imovina) i `Investment gains (losses)` (prihod).

## Kupovina

Evidentirajte isplatu.

1. Uključite kolonu za količinu: označite `Column` → `Qty`.
2. U stavci izaberite konto `Investments`, a zatim investiciju.
3. Unesite kupljenu količinu u polje `Qty` i cenu.

## Prodaja

Evidentirajte uplatu na isti način: konto `Investments`, investicija, prodata količina u polju `Qty` i cena. Količinu unesite kao pozitivan broj. Isplata dodaje jedinice onome što posedujete, a uplata ih oduzima.

## Brokerske i druge provizije

Provizija pri prodaji smanjuje novac koji primate. Dodajte je na uplatu kao drugu stavku, na konto troškova kao što je „Brokerske provizije“, sa **negativnim** iznosom.

::: example
Prodajete 10 akcija po 75.00, a broker zadržava 15.00. Uplata ima stavku od 10 akcija po 75.00 na `Investments` i stavku od −15.00 na „Brokerske provizije“. Ukupan iznos, 735.00, jeste ono što stiže na vaš račun u banci.
:::

Provizija pri kupovini je druga, pozitivna stavka na isplati. Da li ide na konto troškova ili se dodaje nabavnoj vrednosti investicije, knjiženjem na `Investments` → investicija, zavisi od vaših poreskih i računovodstvenih propisa. Pitajte svog računovođu.

## Tržišne cene

Idite na `Settings` → `Investment Market Prices` i kliknite na `New Investment Market Price`. Unesite `Date`, `Investment` i cenu po jedinici. Ako je cena izražena u stranoj valuti, izaberite valutu.

Dodajte cenu kad god želite da se vrednovanje osveži: na kraju svakog meseca ili godine, na primer.

## Kako se investicije vrednuju

Bilans stanja prikazuje svaku investiciju po obrascu **količina × poslednja tržišna cena** na datum izveštaja ili pre njega.

Razlika između te vrednosti i onoga što ste platili ide na `Investment gains (losses)` u bilansu uspeha. Kao i kod stranih valuta, Manager to izračunava svaki put kada se izveštaj pokrene. Revalorizaciju nikada ne knjižite sami.

Tab `Investments` za svaku investiciju prikazuje `Qty`, `Market price` i `Market value`.

::: example
Kupujete 100 akcija po 20.00: nabavna vrednost 2,000. Na kraju godine tržišna cena je 23.00.

- Bilans stanja: `Investments` 2,300.
- Bilans uspeha: `Investment gains (losses)` 300.

Sledeće godine prodajete svih 100 po 22.00 i dobijate 2,200. Ta godina prikazuje gubitak od 100. Za obe godine zajedno dobitak je 200, a toliko ste zaista i zaradili.
:::

`Reports` → `Realized investment gains (losses)` prikazuje deo dobitaka koji potiče od stvarnih prodaja.

Dok za investiciju ne postoji tržišna cena sa datumom izveštaja ili ranijim, ona se vodi po iznosu koji ste za nju platili.

## Dividende i kamate

Evidentirajte uplatu na konto prihoda kao što je „Prihod od dividendi“. Ona ne menja ni količinu ni vrednost investicije.
