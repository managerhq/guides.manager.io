---
title: "Operacijos užsienio valiuta"
description: "Sąskaitos faktūros, įplaukos, mokėjimai ir pervedimai užsienio valiuta, taip pat užsienio valiuta išrašytos sąskaitos faktūros apmokėjimas iš banko sąskaitos pagrindine valiuta."
sourceHash: "0b6732fe6993"
---
Operacija užsienio valiuta įvedama taip pat kaip bet kuri kita, tik atsiranda vienas ar du papildomi laukai. Kurie laukai atsiranda, priklauso nuo operacijos dalyvių ir sąskaitų valiutų.

## Ta pati valiuta abiejose pusėse

Klientas, kurio valiuta yra euras, moka į jūsų banko sąskaitą eurais. Tiekėjui, kurio valiuta yra euras, mokama iš jos.

Dokumentas yra eurais. Viršuje atsiranda laukas `Exchange rate`.

- Palikite jį tuščią, ir Manager įrašys naujausią kursą iš jūsų lentelės `Exchange Rates`, kurio data yra dokumento data arba ankstesnė.
- Arba įrašykite faktinį kursą.

Kursas išsaugomas dokumente ir lieka su juo. Vėliau pakeitus lentelę, išsaugoti dokumentai nepasikeičia.

Tas pats galioja sąskaitoms faktūroms: pardavimo sąskaita faktūra klientui, kurio valiuta yra euras, yra eurais ir turi lauką `Exchange rate`.

## Skirtingos valiutos: valiutos sumos laukas

Dažnai abi pusės būna skirtingomis valiutomis. Klientas, kurio valiuta yra euras, sumoka, o pinigai į jūsų banko sąskaitą doleriais patenka kaip doleriai.

Kai eilutės sąskaita priklauso tam, kieno valiuta skiriasi nuo dokumento valiutos, toje eilutėje atsiranda papildomas laukas, pavadintas kitos valiutos kodu. Vadinkime jį **valiutos suma**.

Tada įvedate abi sumas, o tai lygiai ta informacija, kuri yra jūsų banko išraše ir sąskaitoje faktūroje:

| Laukas | Ką įvesti |
|---|---|
| Eilutės suma | Kiek pajudėjo banko sąskaitoje, banko sąskaitos valiuta |
| Valiutos suma | Kokią sumą tai padengia, kliento arba tiekėjo valiuta |

Valiutos kursas išplaukia iš šių dviejų sumų. Jums niekada nereikia jo skaičiuoti.

Šis laukas atsiranda eilutėse, priskirtose sąskaitoms `Accounts receivable`, `Accounts payable`, `Employee clearing account`, specialioms sąskaitoms ir banko sąskaitoms.

### Pavyzdys: sąskaita faktūra eurais, apmokėta į sąskaitą doleriais

Klientui, kurio valiuta yra euras, išrašėte sąskaitą faktūrą už 1,000 EUR. Jūsų bankas įskaito 1,150 USD.

Įplaukoje:

- `Received in`: banko sąskaita USD.
- Eilutė: `Accounts receivable` → klientas → sąskaita faktūra.
- Suma: 1,150.00.
- Valiutos suma (EUR): 1,000.00.

Sąskaita faktūra visiškai apmokėta, eurais. Jūsų banko sąskaita padidėjo 1,150 dolerių.

### Pavyzdys: mokėjimas tiekėjui eurais iš sąskaitos doleriais

Tiekėjo sąskaita faktūra yra 2,000 EUR. Jūsų bankas nurašo 2,240 USD.

Mokėjime:

- `Paid from`: banko sąskaita USD.
- Eilutė: `Accounts payable` → tiekėjas → sąskaita faktūra.
- Suma: 2,240.00.
- Valiutos suma (EUR): 2,000.00.

### Pavyzdys: klientas pagrindine valiuta moka į sąskaitą užsienio valiuta

Klientas, kurio valiuta yra doleris, 500 USD savo sąskaitos faktūros sumoka į jūsų sąskaitą eurais, į kurią įskaitoma 455 EUR.

- `Received in`: banko sąskaita EUR. Suma: 455.00.
- Valiutos suma (USD): 500.00.

### Jei valiutos sumą paliekate tuščią

Manager perskaičiuoja pagal lentelės `Exchange Rates` kursą dokumento dieną. Rezultatas retai tiksliai sutaps su sąskaita faktūra, todėl joje liks nedidelis likutis. Valiutos sumą įveskite visada, kai ją žinote.

## Pervedimai tarp savo sąskaitų

[Pervedime tarp sąskaitų](/banking/transfers/), kai sąskaitos yra skirtingomis valiutomis, šalia lauko `Received in` atsiranda antras laukas `Amount`. Įveskite, kiek išėjo iš vienos sąskaitos ir kiek atėjo į kitą.

| Sąskaitos | Ką įvedate |
|---|---|
| Pagrindinė valiuta ↔ užsienio valiuta | Abi sumas. Kursas išplaukia iš jų |
| Užsienio valiuta ↔ kita užsienio valiuta | Abi sumas ir `Exchange rate` valiutai, iš kurios mokama, kad pervedimą būtų galima įvertinti pagrindine valiuta |

## Banko mokesčiai ir banko marža

Jūsų banko kursas paprastai blogesnis už rinkos kursą, be to, bankas gali imti mokestį. Registruokite tai, kas iš tikrųjų įvyko: sumą, kuri iš tiesų pasiekė jūsų sąskaitą arba iš jos išėjo. Banko marža be jokio papildomo darbo atsiduria sąskaitoje `Foreign exchange gains (losses)`. Atskiras išraše parodytas mokestis yra atskiras mokėjimas arba antra to paties mokėjimo eilutė, priskirta banko mokesčių sąskaitai.

## Žurnalo įrašai ir avanso apyskaitos

Šie du dokumentai turi savo lauką `Currency`. Pasirinkite užsienio valiutą, ir visos dokumento sumos bus ja, perskaičiuojamos pagal dokumento lauką `Exchange rate`.

## Atsargos ir ilgalaikis turtas, pirkti užsienio valiuta

Atsargos ir ilgalaikis turtas visada apskaitomi pagrindine valiuta. Pirkimo sąskaita faktūra užsienio valiuta perskaičiuojama jos pačios valiutos kursu, ir ši vertė pagrindine valiuta tampa prekės arba turto savikaina. Vėliau ji neperkainojama. Įsitikinkite, kad valiutos kursas tokioje sąskaitoje faktūroje yra teisingas, nes jis nulemia jūsų savikainą.

## Užsienio valiuta išrašytos sąskaitos faktūros spausdinimas su bendra suma pagrindine valiuta

Pardavimo sąskaitoje faktūroje užsienio klientui pažymėkite `Total amount in base currency`, kad bendra suma būtų išspausdinta ir jūsų valiuta. Kai kurios mokesčių administravimo institucijos to reikalauja.
