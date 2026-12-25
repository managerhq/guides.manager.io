---
title: "Valuutade seadistamine"
description: "Määra baasvaluuta, lisa välisvaluutad ja sisesta vahetuskursid."
sourceHash: "679d68fe80f9"
---
Valuutaseaded asuvad kohas `Settings` → `Currencies` (Manager nimetab valuutat kohati ka vääringuks). Seal on kolm osa: `Base Currency`, `Foreign Currencies` ja `Exchange Rates`.

## Baasvaluuta

Valuuta, milles on sinu raamatupidamine ja aruanded. Tavaliselt selle riigi valuuta, kus sa tegutsed ja makse maksad.

Ava `Base Currency` ja täida:

| Väli | Näide |
|---|---|
| `Code` | USD |
| `Name` | USA dollar |
| Sümbol summa ees | $ |
| Sümbol summa järel | (tühi) |
| Kümnendkohad | 2 |

::: warning Määra see üks kord
Vali baasvaluuta enne tehingute sisestamist ja ära seda hiljem muuda. Koodi või kümnendkohtade arvu hilisem muutmine ei arvesta ühtki summat ümber.
:::

## Välisvaluutad

Ava `Foreign Currencies` ja klõpsa `New Foreign Currency` iga valuuta puhul, millega tegeled. Väljad on samad mis baasvaluutal.

Kui lõpetad valuuta kasutamise, märgi sellel `Inactive`.

Esimese välisvaluuta lisamisel luuakse konto `Foreign exchange gains (losses)` ning pangakontodele, klientidele, tarnijatele, töötajatele ja erikontodele ilmuvad valuutaväljad.

## Vahetuskursid

Ava `Exchange Rates` ja klõpsa `New Exchange Rate`.

| Väli | Mida sisestada |
|---|---|
| `Date` | Kuupäev, millest alates kurss kehtib |
| `Currency` | Välisvaluuta |
| `Exchange rate` | Mitu baasvaluuta ühikut on väärt üks välisvaluuta ühik |

Vormil on näiteks `1 EUR = [ ] USD`. Kui sul on kurss vastupidisel kujul, pööra see välja kõrval oleva nupuga ümber, nii et vormil oleks `1 USD = [ ] EUR`.

### Kuidas kursse kasutatakse

- Kurss kehtib **oma kuupäevast kuni järgmise kursini**, mille selle valuuta kohta sisestad. Iga päeva kohta pole kurssi vaja.
- Kui dokument vajab kurssi, võtab Manager kõige hilisema kursi, mis kehtib dokumendi kuupäeval või enne seda.
- Kui aruanne hindab välisvaluutasaldot, võtab see kõige hilisema kursi, mis kehtib aruande kuupäeval või enne seda.

### Kui sageli kursse sisestada

| Sinu olukord | Sisesta kursid |
|---|---|
| Käputäis välisvaluutatehinguid aastas | Iga tehingu kuupäeval ja aasta lõpus |
| Regulaarne väliskaubandus | Vähemalt kord kuus, kuu lõpus |
| Välisvaluutas pangasaldod, mis mõjutavad sinu tulemust | Iga kord, kui koostad aruandeid |

Sisesta alati kurss **majandusaasta lõpu kuupäeva** kohta, et bilanss hindaks välisvaluutasaldosid bilansipäeva kursiga.

::: warning Puuduv kurss tähendab 1
Kui Manager ei leia valuuta kohta ühtki kurssi, kasutab ta kurssi 1: üks euro loetakse üheks dollariks. Mingit hoiatust ei kuvata. Kui välisvaluutasaldo tundub täiesti vale, kontrolli, kas valuutal on vahetuskursid olemas.
:::

### Kursside allalaadimine

Ava `Settings` → `Web Services` ja lülita sisse vahetuskursside teenus. Vahetuskursi väljade kõrvale ilmub siis värskendusnupp, mis laadib alla selle kuupäeva kursi.

### Dokumentidel olevate kursside kontrollimine

Iga dokument säilitab kursi, millega see salvestati. Loendis `Exchange Rates` on veerg `Transactions`, mis näitab, mitu tehingut iga kursi kehtivusperioodi jääb. Klõpsa sellel, et võrrelda iga tehingu enda kurssi tabelis oleva kursiga ja uuendada neid hulgi, kui sisestasid kursid hilinemisega.

## Märgi, kes ja mis on välisvaluutas

Vali igaühel neist valuuta väljal `Currency`:

- [Panga- ja kassakontod](/banking/bank-accounts/)
- [Kliendid](/sales/customers/)
- [Tarnijad](/purchases/suppliers/)
- [Töötajad](/payroll/employees/)
- [Erikontod](/assets/special-accounts/)

Baasvaluuta puhul jäta väli tühjaks.

::: warning Vali valuuta enne esimest tehingut
Määra kliendi, tarnija või pangakonto valuuta siis, kui selle lood. Hilisem muutmine tõlgendab selle kirje kõiki olemasolevaid summasid ümber nii, nagu need oleksid uues valuutas.
:::

Klient, kellele esitatakse arveid kahes valuutas, vajab kaht kliendikirjet, ühte kummagi valuuta jaoks.

## Algsaldod

Kui alustad välisvaluutasaldodega, sisesta iga valuuta kurss kohas `Settings` → `Starting Balances` → `Exchange Rates`. Selle kursiga arvestatakse ümber välisvaluutas algsaldod ja seda kasutatakse seni, kuni sisestad kuupäevaga kursi. Vaata [Algsaldod](/accountants/starting-balances/).
