---
title: "Vraćene i stornirane uplate"
navTitle: "Vraćene uplate"
description: "Šta da uradite kada se ček kupca vrati nenaplaćen ili kada banka povuče uplatu koju ste već evidentirali."
sourceHash: "15e4fd83a520"
---
Evidentirali ste uplatu od kupca. Zatim se ček vrati nenaplaćen ili banka stornira uplatu. Kupac vam i dalje duguje, i vaše knjige to moraju da pokažu.

Koje ćete od tri rešenja upotrebiti zavisi od jednog pitanja: **da li se novac ikada pojavio na vašem izvodu banke?**

| Šta se desilo u banci | Šta da uradite u Manageru |
|---|---|
| Još ništa. Ček će biti ponovo podnet na naplatu | Ostavite uplatu na čekanju |
| Ništa. Ček je bezvredan i nikada nije stigao na vaš izvod | Izbrišite uplatu |
| Uplata se pojavila na izvodu, a zatim je povučena | Evidentirajte storno kao isplatu |

## Ostavite je na čekanju

Ovo koristite kada je problem privremen i banka će ponovo prihvatiti ček.

Otvorite uplatu za izmenu, postavite polje `Cleared` na `On a later date` i ostavite datum prazan. Uplata sada ima status `Pending`. Kada ček konačno bude naplaćen, unesite datum.

Ovo je moguće samo za bankarski račun na kome je označeno polje `Can have pending transactions`. Pogledajte [Bankarski i gotovinski računi](/banking/bank-accounts/).

## Izbrišite uplatu

Ček koji nikada nije isplaćen isto je što i da plaćanja nije ni bilo. Ako se nikada nije pojavio na vašem izvodu banke, izbrišite uplatu. Faktura se vraća u neplaćene.

::: warning Ne za gotovinsku prodaju
Ako je uplata bila gotovinska prodaja, bez izlazne fakture iza nje, ta uplata je jedini zapis o prodaji i o robi koja je izašla sa zaliha. Brisanjem uplate briše se i prodaja. Umesto toga je stornirajte, kako je opisano u nastavku.
:::

## Evidentirajte storno

Ako je banka evidentirala uplatu, a zatim je povukla, vaš izvod prikazuje dve stavke: ulaz novca i izlaz novca. Vašim knjigama su potrebne obe, inače račun neće moći da se [usaglasi](/banking/reconciliation/).

Zadržite prvobitnu uplatu. Evidentirajte isplatu za novac koji je otišao:

| Polje | Šta se unosi |
|---|---|
| `Date` | Datum kada je banka stornirala uplatu |
| `Paid from` | Bankarski račun |
| `Payee` | `Customer`, pa izaberite kupca |
| `Account` | `Accounts receivable`, zatim kupac, zatim ista faktura za koju je uplata bila vezana |
| Iznos | Iznos čeka |
| `Description` | Na primer „Ček 1234 vraćen nenaplaćen“ |

| Konto | Duguje | Potražuje |
|---|--:|--:|
| Računi Potraživanja (kupac) | 550.00 | |
| Gotovina i Gotovinski Ekvivalenti (bankarski račun) | | 550.00 |

Faktura je ponovo neplaćena i prikazuje se kao dospela ako joj je rok plaćanja prošao.

Ako uvozite izvode banke, storno stiže sam, kao nekategorisana isplata. Kategorišite ga na isti način.

### Ako nije bilo fakture

Kod gotovinske prodaje nema fakture koja bi se ponovo otvorila, a možda nema ni kupca u evidenciji. Napravite kupca, a zatim evidentirajte isplatu na konto `Accounts receivable` i tog kupca, bez fakture. Prodaja i promena na zalihama ostaju kakve su bile, a kupac vam sada duguje novac.

Kada kupac uredno plati, evidentirajte uplatu na konto `Accounts receivable` i tog kupca. Ako ne plati nikada, otpišite saldo kao nenaplativo potraživanje: pogledajte [Nalozi za knjiženje](/accountants/journal-entries/#write-off-a-bad-debt).

## Naknada banke

Naknada koju vam banka naplati za vraćeni ček je posebna isplata: `Payee` je banka, a konto je vaš konto bankarskih troškova.

Ako naknadu prenosite na kupca, izdajte za nju posebnu izlaznu fakturu. Nemojte je dodavati stornu.
