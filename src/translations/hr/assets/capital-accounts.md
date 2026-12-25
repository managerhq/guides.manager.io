---
title: "Kapitalni računi"
description: "Pratite koliko je svaki vlasnik uložio u tvrtku, koliko je iz nje povukao i koliko je zaradio."
sourceHash: "7187821dab87"
---
Kapitalni račun bilježi udio jednog vlasnika u poslovanju. Koristite ga za obrtnike, partnere i članove sličnih poslovnih subjekata koje vode sami vlasnici.

::: owner
Tvrtka i njezin vlasnik u knjigama su odvojeni, čak i ako ih zakon smatra jednim. Kad vlastiti novac prebacite na poslovni bankovni račun, tvrtka ga nije zaradila: ona ga duguje vama. Kad novac uzmete za sebe, tvrtka ga nije potrošila: vratila vam je dio vašeg udjela. Kapitalni račun je mjesto gdje se bilježi i jedno i drugo.
:::

## Postavljanje

1. Karticu `Capital Accounts` uključite pomoću opcije `Customize`.
2. Kliknite `New Capital Account` i unesite ime vlasnika. Dodajte po jedan za svakog vlasnika.

Svi kapitalni računi zbrajaju se u stavku `Capital Accounts` u okviru kapitala u bilanci. Saldo svakog od njih vidi se na kartici `Capital Accounts`.

Koliko ih trebate, ovisi o poslovnom subjektu: jedan za obrtnika, po jedan za svakog partnera u partnerstvu, po jedan za svakog korisnika trusta, po jedan za svakog člana fonda.

Stavku u bilanci možete preimenovati, na primjer u „Vlasnički kapital” za obrtnika. Uredite konto u `Settings` → `Chart of Accounts`.

Kad vlasnik ode, njegov kapitalni račun nije moguće izbrisati jer se na njega pozivaju transakcije. Uredite ga i označite `Inactive`.

## Evidentiranje transakcija s vlasnikom

| Što se dogodilo | Evidentirajte | Redak |
|---|---|---|
| Vlasnik ulaže novac u tvrtku | Uplatnica | `Capital Accounts` → vlasnik |
| Vlasnik uzima novac | Isplatnica | `Capital Accounts` → vlasnik |
| Tvrtka plaća privatni račun vlasnika | Isplatnica | `Capital Accounts` → vlasnik |
| Vlasnik plaća poslovni trošak iz vlastitog džepa | [Potraživanje za troškove](/purchases/expense-claims/) s vlasnikom u polju `Paid by` | Konto troškova |
| Vlasnik uzima zalihe za sebe | [Otpis trgovačke robe](/inventory/locations-and-write-offs/) | Konto: `Capital Accounts` → vlasnik |
| Plaćanje je djelomično privatno, na primjer račun za telefon | Isplatnica s dva retka | Konto troškova za poslovni dio, `Capital Accounts` → vlasnik za ostatak |

Ništa od toga nije ni prihod ni trošak, pa ništa od toga ne mijenja dobit.

## Podračuni: od čega se saldo sastoji

Saldo kapitalnog računa jedan je iznos. Da biste vidjeli od čega se sastoji, koristite podračune. Otvorite `Settings` → `Capital subaccounts` i izradite, na primjer:

- Uložena sredstva
- Povlačenja
- Udio u dobiti

Isti podračuni vrijede za svaki kapitalni račun. Kad knjižite na `Capital Accounts`, tada birate vlasnika i podračun.

`Reports` → `Capital Accounts Summary` prikazuje početno stanje svakog vlasnika, promete po podračunima i završno stanje.

## Dobit

Dobit se kapitalnim računima ne dodaje automatski. Ona se nakuplja na kontu `Retained earnings`.

- **Obrtnik:** možete je ondje ostaviti. Kapital čine `Capital Accounts` i `Retained earnings`, a oboje pripada vama.
- **Partnerstvo:** na kraju godine temeljnicom raspodijelite dobit među partnerima. Tako se dobit ne gomila iz godine u godinu na kontu `Retained earnings` i vidi se koliko je sada pripada kojem partneru.

| Konto | Duguje | Potražuje |
|---|--:|--:|
| Zadržana dobit | 60,000.00 | |
| Kapitalni računi → Partner A → Udio u dobiti | | 36,000.00 |
| Kapitalni računi → Partner B → Udio u dobiti | | 24,000.00 |

Pogledajte [Kraj godine](/accountants/year-end/).

## Plaća vlasnika

U mnogim zemljama obrtnik ili partner ne može biti zaposlenik vlastite tvrtke, a novac koji uzima je povlačenje, a ne plaća. Evidentirajte ga na njegovu kapitalnom računu. Direktor društva koji je na platnom popisu jest [zaposlenik](/payroll/employees/). Pitajte svog računovođu što vrijedi za vas.

## Trgovačka društva

Kapital trgovačkog društva obično čine temeljni kapital i zadržana dobit, a ne kapitalni računi. U kontnom planu izradite konto „Temeljni kapital” u skupini `Equity`. Za konto zajma direktora ili člana društva upotrijebite [analitički konto](/assets/special-accounts/) ili konto obveza.
