---
title: "Vraćene i stornirane uplate"
description: "Šta učiniti kada se ček kupca vrati nenaplaćen ili kada banka povuče polog koji ste već evidentirali."
navTitle: "Vraćene uplate"
sourceHash: "15e4fd83a520"
---
Evidentirali ste priznanicu od kupca. Zatim se ček vrati nenaplaćen ili banka stornira polog. Kupac vam i dalje duguje, a vaše knjige to moraju pokazati.

Koje ćete od tri rješenja upotrijebiti zavisi od jednog pitanja: **da li se novac ikada pojavio na vašem bankovnom izvodu?**

| Šta se dogodilo u banci | Šta uraditi u Manageru |
|---|---|
| Još ništa. Ček će biti ponovo podnesen na naplatu | Ostavite priznanicu na čekanju |
| Ništa. Ček je bezvrijedan i nikada nije stigao na vaš izvod | Izbrišite priznanicu |
| Polog se pojavio na izvodu, a zatim je povučen | Evidentirajte storno kao isplatu |

## Ostavite je na čekanju

Ovo koristite kada je problem privremen i banka će ček ponovo prihvatiti.

Uredite priznanicu, postavite `Cleared` na `On a later date` i ostavite datum prazan. Priznanica sada ima status `Pending`. Kada ček konačno prođe, unesite datum.

Ovo funkcioniše samo za bankovni račun na kojem je označeno `Can have pending transactions`. Pogledajte [Bankovni i gotovinski računi](/banking/bank-accounts/).

## Izbrišite priznanicu

Ček koji nikada nije isplaćen isto je što i nikakvo plaćanje. Ako se nikada nije pojavio na vašem bankovnom izvodu, izbrišite priznanicu. Faktura ponovo postaje neplaćena.

::: warning Ne za gotovinsku prodaju
Ako je priznanica bila gotovinska prodaja, bez prodajne fakture iza sebe, ta priznanica je jedini zapis o prodaji i o zalihama koje su izašle. Njenim brisanjem briše se i prodaja. Umjesto toga je stornirajte, kako je opisano u nastavku.
:::

## Evidentirajte storno

Ako je banka proknjižila polog, a zatim ga povukla, na vašem izvodu su dvije stavke: novac koji je ušao i novac koji je izašao. Vašim knjigama trebaju obje, inače se račun neće moći [usaglasiti s bankom](/banking/reconciliation/).

Zadržite prvobitnu priznanicu. Za novac koji je izašao evidentirajte isplatu:

| Polje | Šta unijeti |
|---|---|
| `Date` | Datum kada je banka stornirala polog |
| `Paid from` | Bankovni račun |
| `Payee` | `Customer`, pa odaberite kupca |
| `Account` | `Accounts receivable`, zatim kupac, zatim ista faktura na koju je priznanica bila raspoređena |
| Iznos | Iznos čeka |
| `Description` | Na primjer „Ček 1234 vraćen nenaplaćen“ |

| Konto | Duguje | Potražuje |
|---|--:|--:|
| Potraživanja (kupac) | 550.00 | |
| Novac i novčani ekvivalenti (bankovni račun) | | 550.00 |

Faktura je ponovo neplaćena i prikazuje se kao dospjela ako joj je rok plaćanja prošao.

Ako uvozite bankovne izvode, storno stiže samo od sebe kao nekategorizirana isplata. Kategorizirajte ga na isti način.

### Ako nije bilo fakture

Kod gotovinske prodaje nema fakture koju bi trebalo ponovo otvoriti, a možda nema ni kupca u evidenciji. Izradite kupca, a zatim evidentirajte isplatu na `Accounts receivable` i tog kupca, bez fakture. Prodaja i kretanje zaliha ostaju kakvi su bili, a kupac vam sada duguje novac.

Kada uredno plati, evidentirajte priznanicu na `Accounts receivable` i tog kupca. Ako nikada ne plati, otpišite saldo kao nenaplativo potraživanje: pogledajte [Unosi u dnevnik](/accountants/journal-entries/#write-off-a-bad-debt).

## Naknada banke

Naknada koju vam banka naplati za vraćeni ček posebna je isplata: `Payee` je banka, a konto je vaš konto rashoda za bankarske provizije.

Ako naknadu prenosite na kupca, izdajte za nju posebnu prodajnu fakturu. Ne dodajte je stornu.
