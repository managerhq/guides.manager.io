---
title: "Odbijene i stornirane uplate"
navTitle: "Odbijene uplate"
description: "Što učiniti kada je kupčev ček vraćen nenaplaćen ili kada banka povuče polog koji ste već evidentirali."
sourceHash: "15e4fd83a520"
---
Evidentirali ste uplatnicu od kupca. Zatim je ček vraćen nenaplaćen ili je banka stornirala polog. Kupac vam i dalje duguje i vaše knjige to moraju pokazati.

Koji ćete od tri načina ispravka upotrijebiti ovisi o jednom pitanju: **je li se novac ikada pojavio na vašem bankovnom izvodu?**

| Što se dogodilo u banci | Što učiniti u Manageru |
|---|---|
| Još ništa. Ček će se ponovno podnijeti na naplatu | Ostavite uplatnicu na čekanju |
| Ništa. Ček je bezvrijedan i nikada nije stigao na vaš izvod | Izbrišite uplatnicu |
| Polog se pojavio na izvodu, a zatim je povučen | Evidentirajte storno kao isplatnicu |

## Ostavite je na čekanju

Ovo upotrijebite kada je problem privremen i banka će ček ponovno prihvatiti.

Uredite uplatnicu, u polju `Cleared` odaberite `On a later date` i datum ostavite prazan. Uplatnica sada ima status `Pending`. Kada ček napokon bude naplaćen, unesite datum.

To je moguće samo za bankovni račun na kojem je označena opcija `Can have pending transactions`. Pogledajte [Bankovni i gotovinski računi](/banking/bank-accounts/).

## Izbrišite uplatnicu

Ček koji nikada nije isplaćen isto je što i nikakvo plaćanje. Ako se nikada nije pojavio na vašem bankovnom izvodu, izbrišite uplatnicu. Račun ponovno postaje neplaćen.

::: warning Ne za gotovinsku prodaju
Ako je uplatnica bila gotovinska prodaja, bez izlaznog računa iza nje, ta je uplatnica jedini zapis o prodaji i o zalihama koje su pritom izašle. Brisanjem uplatnice briše se i prodaja. Umjesto toga stornirajte je, kako je opisano u nastavku.
:::

## Evidentirajte storno

Ako je banka proknjižila polog i zatim ga povukla, vaš izvod prikazuje dvije stavke: novac koji je ušao i novac koji je izašao. Vašim knjigama trebaju obje, inače se račun neće moći [uskladiti](/banking/reconciliation/).

Zadržite izvornu uplatnicu. Za novac koji je izašao evidentirajte isplatnicu:

| Polje | Što unijeti |
|---|---|
| `Date` | Datum kada je banka stornirala polog |
| `Paid from` | Bankovni račun |
| `Payee` | `Customer`, zatim odaberite kupca |
| `Account` | `Accounts receivable`, zatim kupac, zatim isti račun po kojem je uplatnica bila evidentirana |
| Iznos | Iznos čeka |
| `Description` | Na primjer „Ček 1234 vraćen nenaplaćen” |

| Konto | Duguje | Potražuje |
|---|--:|--:|
| Potraživanja od kupaca (kupac) | 550.00 | |
| Novac i novčani ekvivalenti (bankovni račun) | | 550.00 |

Račun je ponovno neplaćen i prikazuje se kao dospio ako mu je datum dospijeća prošao.

Ako uvozite bankovne izvode, storno stiže samo od sebe kao nekategorizirana isplatnica. Kategorizirajte ga na isti način.

### Ako nije bilo računa

Kod gotovinske prodaje nema računa koji bi se ponovno otvorio, a možda ni zapisa o kupcu. Izradite kupca, a zatim evidentirajte isplatnicu na `Accounts receivable` i kupca, bez računa. Prodaja i kretanje zaliha ostaju kakvi su bili, a kupac vam sada duguje novac.

Kada kupac uredno plati, evidentirajte uplatnicu na `Accounts receivable` i kupca. Ako to nikada ne učini, otpišite saldo kao nenaplativo potraživanje: pogledajte [Temeljnice](/accountants/journal-entries/#write-off-a-bad-debt).

## Bankovna naknada

Naknada koju vam banka zaračuna za vraćeni ček zasebna je isplatnica: `Payee` je banka, a konto je vaš konto troška bankovnih naknada.

Ako naknadu prenosite na kupca, izdajte mu za nju zaseban izlazni račun. Ne dodajte je stornu.
