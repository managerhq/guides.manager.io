---
title: "Banko ir grynųjų pinigų sąskaitos"
description: "Įtraukite savo banko sąskaitas, kasas ir kredito korteles ir išsiaiškinkite, ką reiškia kiekvienos sąskaitos likučiai, kuriuos rodo Manager."
sourceHash: "cf1b30d7cb99"
---
Banko arba grynųjų pinigų sąskaita programoje Manager yra bet kuri vieta, kurioje įmonė laiko pinigus: atsiskaitomoji sąskaita, taupomoji sąskaita, parduotuvės kasa, smulkių išlaidų kasa, mokėjimo paslauga, pavyzdžiui, PayPal, arba kredito kortelė. Manager su visomis jomis elgiasi vienodai.

Jei dar to nepadarėte, mygtuku `Customize` įjunkite skirtuką `Bank and Cash Accounts`.

## Sąskaitos pridėjimas

1. Atidarykite skirtuką `Bank and Cash Accounts` ir spustelėkite `New Bank or Cash Account`.
2. Užpildykite formą ir spustelėkite `Create`.

| Laukas | Ką įvesti |
|---|---|
| `Name` | Kaip jūs vadinate sąskaitą, pavyzdžiui, „ANZ verslo sąskaita“ arba „Parduotuvės kasa“ |
| `Code` | Trumpas kodas, neprivalomas |
| `Currency` | Rodoma tik tada, kai turite užsienio valiutų. Palikite tuščią, jei sąskaita yra pagrindine valiuta |
| `Division` | Rodoma tik tada, kai naudojate skyrius |
| `Control account` | Rodoma tik tada, kai banko sąskaitoms sukūrėte savo sumines sąskaitas. Naudokite, kad kredito kortelė būtų rodoma kaip įsipareigojimas: žr. [Suminės sąskaitos](/accountants/control-accounts/) |
| `International Bank Account Number (IBAN)` | Pažymėkite, kad galėtumėte įrašyti IBAN |
| `Can have pending transactions` | Pažymėkite sąskaitoms, kuriose mokėjimas gali būti užregistruotas anksčiau, nei jį įvykdo bankas. Paaiškinta toliau |
| `Credit limit` | Pažymėkite, kad galėtumėte įrašyti sąskaitos kredito (overdrafto) arba kortelės limitą |
| `Inactive` | Paslepia uždarytą sąskaitą iš sąrašų |

Naujos sąskaitos likutis lygus nuliui. Jei norite įvesti joje jau esančius pinigus, eikite į `Settings` → `Starting Balances` → `Bank and Cash Accounts`. Žr. [Pradiniai likučiai](/accountants/starting-balances/).

::: note Pridėkite tik įmonei priklausančias sąskaitas
Nepridėkite asmeninės banko sąskaitos ar asmeninės kortelės, kuri įmonės reikalams naudojama tik retkarčiais. Tai, kas ja nupirkta, registruokite kaip [avanso apyskaitą](/purchases/expense-claims/).
:::

Pridėjus pirmąją sąskaitą, jūsų sąskaitų plane atsiranda dvi sąskaitos: `Cash & cash equivalents`, kurioje balanse susumuojamos visos jūsų banko ir grynųjų pinigų sąskaitos, ir `Inter Account Transfers`, paaiškinta vadove [Pervedimai tarp sąskaitų](/banking/transfers/).

## Gaunami ir išleidžiami pinigai

Pinigų judėjimas banko arba grynųjų pinigų sąskaitoje registruojamas trijuose skirtukuose:

| Skirtukas | Kas registruojama |
|---|---|
| `Receipts` | Gauti pinigai |
| `Payments` | Sumokėti pinigai |
| `Inter Account Transfers` | Pinigai, perkelti iš vienos jūsų sąskaitos į kitą |

Žr. [Įplaukos ir mokėjimai](/banking/receipts-and-payments/).

## Stulpeliai

| Stulpelis | Reikšmė |
|---|---|
| `Uncategorized Receipts`, `Uncategorized Payments` | Importuotos operacijos, kurioms dar reikia nurodyti sąskaitą. Spustelėkite skaičių, kad jas sutvarkytumėte |
| `Cleared balance` | Banko jau įvykdytų operacijų suma. Ji turi sutapti su jūsų banko išrašu |
| `Pending deposits` | Pinigai, kuriuos užregistravote kaip gautus, bet bankas jų dar neįskaitė |
| `Pending withdrawals` | Mokėjimai, kuriuos užregistravote, bet bankas jų dar neįvykdė |
| `Actual balance` | `Cleared balance` + `Pending deposits` − `Pending withdrawals`. Tiek sąskaitoje bus, kai viskas bus įvykdyta. Tai likutis jūsų apskaitoje |
| `Last Bank Reconciliation` | Paskutinio šios sąskaitos suderinimo data |

Mygtuku `Edit columns` pasirinkite, kurie stulpeliai rodomi.

## Laukiančios ir įvykdytos operacijos

Kai kurios operacijos užtrunka. Čekį išrašote 28 dieną, o tiekėjas jį pateikia bankui 4 dieną. Mokėjimus kortelėmis priimate penktadienį, o pinigai jūsų sąskaitą pasiekia pirmadienį.

Jei sąskaitoje pažymėta `Can have pending transactions`, kiekviena šios sąskaitos įplauka, mokėjimas ir pervedimas turi lauką `Cleared` (juo nurodoma, kada operaciją įvykdė bankas):

| Pasirinkimas | Reikšmė |
|---|---|
| `On the same date` | Bankas operaciją įvykdė jos datos dieną |
| `On a later date` | Įveskite datą, kurią operacija atsirado banko išraše. Kol dar laukiate, datą palikite tuščią: tada operacijos būsena yra `Pending`, tai yra ji laukia įvykdymo |

Jūsų apskaitoje operacija įskaitoma nuo jos pačios datos. Derinant su banko išrašu, ji įskaitoma nuo įvykdymo banke datos. Būtent šis skirtumas ir leidžia atlikti [banko sąskaitos suderinimą](/banking/reconciliation/).

Kasos sąskaitoje `Can have pending transactions` palikite nepažymėtą. Grynieji pinigai niekada nelaukia įvykdymo. Šio langelio galite nežymėti ir banko sąskaitoje, kurią pildote vien importuodami išrašus: importuotos operacijos visada laikomos įvykdytomis jų pačių datos dieną.

### Kai laukianti operacija įvykdoma

Skirtuke `Bank and Cash Accounts` spustelėkite sąskaitos skaičių stulpelyje `Pending deposits` arba `Pending withdrawals`. Manager parodys operacijas, kurios dar laukia. Prie tos, kuri jau pasiekė banką, spustelėkite `Edit` ir įveskite datą iš išrašo.

## Grynųjų pinigų sąskaitos

Sukurkite grynųjų pinigų sąskaitą kiekvienai vietai, kurioje laikote grynuosius pinigus: „Parduotuvės kasa“, „Smulkių išlaidų kasa“. Pardavimus už grynuosius registruokite kaip įplaukas į kasą, o dienos įplaukų įnešimą į banką kaip pervedimą tarp sąskaitų iš kasos į banko sąskaitą.

Reguliariai suskaičiuokite grynuosius pinigus ir palyginkite su likučiu programoje Manager. Jei jie skiriasi, užregistruokite mokėjimą (kasos trūkumas) arba įplauką (kasos perteklius), priskirdami tokiai sąskaitai kaip „Kasos perteklius ir trūkumas“.

## Kredito kortelės

Įmonei priklausanti kredito kortelė yra banko sąskaita su neigiamu likučiu. Pirkiniai yra mokėjimai iš kortelės, todėl likutis mažėja. Grąžinti pinigai ir kortelės skolos apmokėjimas jį vėl padidina.

1. Pridėkite kortelę kaip banko sąskaitą. Pažymėkite `Credit limit`, kad galėtumėte įrašyti kortelės limitą.
2. Kiekvieną pirkinį registruokite kaip mokėjimą iš kortelės.
3. Kortelės skolos apmokėjimą registruokite kaip pervedimą tarp sąskaitų iš savo banko sąskaitos į kortelę.

Jei pradėdami naudoti Manager jau buvote skolingi pagal kortelę, jos pradinį likutį įveskite kaip neigiamą sumą.

Kortelę balanse galite rodyti dviem būdais. Abu yra teisingi.

| Kur rodoma kortelė | Kaip | Kam tinka |
|---|---|---|
| Sąskaitoje `Cash & cash equivalents`, ją mažinant | Nieko nedarykite. Taip yra numatyta | Iš karto matote, kiek pinigų jums liks apmokėjus kortelę |
| Kaip įsipareigojimas | Prie įsipareigojimų sukurkite savo suminę sąskaitą banko sąskaitoms, pavadintą, pavyzdžiui, „Kredito kortelės“, ir pasirinkite ją kortelės lauke `Control account`. Žr. [Suminės sąskaitos](/accountants/control-accounts/) | Atskirai matote, ką turite ir ką esate skolingi. Geriau, jei kortelės skolos nepadengiate kiekvieną mėnesį |

Skirtuke `Bank and Cash Accounts` kortelės likutis bet kuriuo atveju yra neigiamas. Skirtuke `Summary` prie įsipareigojimų tas pats likutis rodomas kaip teigiama skolos suma.

## Išrašų importavimas vietoj rašymo ranka

Jei jūsų bankas leidžia atsisiųsti išrašus, galite juos importuoti ir kategorizuoti eilutes, užuot kiekvieną įplauką ir mokėjimą įvedę ranka. Žr. [Banko išrašų importavimas](/banking/import-bank-statements/).
