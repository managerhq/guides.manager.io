---
title: "Pervedimai tarp sąskaitų"
description: "Perkelkite pinigus tarp savo banko ir grynųjų pinigų sąskaitų taip, kad tai neatrodytų kaip pajamos ar išlaidos."
sourceHash: "5e8de1d3eefe"
---
Perkėlus pinigus iš vienos savo sąskaitos į kitą, įmonė netampa nei turtingesnė, nei neturtingesnė. Tai neturi būti rodoma kaip pajamos vienoje sąskaitoje ir išlaidos kitoje. Manager tam turi atskirą dokumentą: pervedimą tarp sąskaitų.

Tipiški pervedimai:

- Kasos grynųjų pinigų įnešimas į banką
- Smulkių išlaidų kasos papildymas
- Pinigų perkėlimas į taupomąją sąskaitą
- Kredito kortelės skolos apmokėjimas
- Lėšų perkėlimas tarp sąskaitos užsienio valiuta ir pagrindinės sąskaitos

## Pervedimo registravimas

Mygtuku `Customize` įjunkite skirtuką `Inter Account Transfers`. Atidarykite jį ir spustelėkite `New Inter Account Transfer`.

| Laukas | Ką įvesti |
|---|---|
| `Date` | Diena, kurią pinigai buvo perkelti |
| `Reference` | Neprivaloma |
| `Description` | Neprivaloma |
| `Paid from` | Sąskaita, iš kurios pinigai išėjo |
| `Amount` | Kiek |
| `Received in` | Sąskaita, į kurią pinigai atėjo |

Jei kurioje nors iš sąskaitų gali būti laukiančių operacijų, kiekviena pusė turi savo lauką `Cleared`, nes pinigai iš vieno banko gali išeiti pirmadienį, o kitą pasiekti trečiadienį.

Spustelėkite `Create`. Viena sąskaita sumažėja, o kita padidėja ta pačia suma.

Skirtukuose `Receipts` ir `Payments` pervedimas nerodomas. Jį matote skirtuke `Inter Account Transfers` ir kiekvienos iš dviejų sąskaitų operacijose.

Užregistravus pervedimą, jokie pinigai nepajuda. Pervedimą vis tiek turite atlikti banke arba nunešti grynuosius pinigus.

## Pervedimai tarp valiutų

Jei abi sąskaitos yra skirtingomis valiutomis, šalia lauko `Received in` atsiranda antras laukas `Amount`. Įveskite, kiek išėjo iš pirmosios sąskaitos ir kiek atėjo į antrąją. Banko jums pritaikytas valiutos kursas išplaukia iš šių dviejų sumų.

Jei abi sąskaitos yra užsienio valiutomis, ir dar skirtingomis, atsiranda ir laukas `Exchange rate`, kad Manager galėtų įvertinti pervedimą jūsų pagrindine valiuta. Žr. [Operacijos užsienio valiuta](/currencies/transactions/).

## Pervedimai ir importuoti banko išrašai

Kai importuojate abiejų sąskaitų išrašus, pervedimas atsiranda du kartus: kaip mokėjimas vienos sąskaitos išraše ir kaip įplauka kitos. Jei vieną kategorizuotumėte kaip išlaidas, o kitą kaip pajamas, abu būtų neteisingi.

Abu kategorizuokite į sąskaitą `Inter Account Transfers` ir kiekviename pasirinkite kitą banko sąskaitą:

| Importuota eilutė | Sąskaita | Tada pasirinkite |
|---|---|---|
| 2,000 mokėjimas iš pagrindinės sąskaitos | `Inter Account Transfers` | Taupomoji sąskaita |
| 2,000 įplauka į taupomąją sąskaitą | `Inter Account Transfers` | Pagrindinė sąskaita |

Abu įrašai vienas kitą panaikina. `Inter Account Transfers` yra tarpinė sąskaita: pinigai per ją tik pereina, ir jos likutis galiausiai turi būti lygus nuliui.

Jei importuojate tik vienos iš dviejų sąskaitų išrašus, pervedimą užregistruokite ranka kaip pervedimą tarp sąskaitų, o importuotą eilutę praleiskite, kitaip kita sąskaita niekada negaus savo pusės.

::: warning Likutis sąskaitoje „Pervedimai tarp sąskaitų“
Jei skirtuke `Summary` sąskaita `Inter Account Transfers` rodo likutį, trūksta vienos pervedimo pusės: mokėjimas buvo kategorizuotas į ją, o atitinkama įplauka ne, arba skiriasi sumos. Spustelėkite likutį, kad pamatytumėte operacijas ir rastumėte tą, kuri neturi poros.
:::

Tai už jus gali atlikti [banko taisyklė](/banking/bank-rules/). Pavyzdžiui: aprašyme yra `TRANSFER TO SAVINGS`, sąskaita `Inter Account Transfers`.
