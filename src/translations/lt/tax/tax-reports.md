---
title: "Mokesčių ataskaitos ir mokesčio sumokėjimas"
navTitle: "Mokesčių ataskaitos"
description: "Gaukite skaičius mokesčių deklaracijai, patikrinkite juos ir užregistruokite mokėjimą mokesčių administratoriui."
sourceHash: "b35b156167b0"
---
Kiekvieno mokestinio laikotarpio pabaigoje jums reikia dviejų dalykų: skaičių, kuriuos įrašysite į deklaraciją, ir mokėjimo arba grąžinimo įrašo.

## Ataskaitos

Kai turite mokesčio kodą, jos yra skirtuke `Reports`, po antrašte `Tax Codes`.

| Ataskaita | Ką rodo | Kam ją naudoti |
|---|---|---|
| `Tax Summary` | Kiekvienam mokesčio kodui: pardavimų mokestį, pirkimų mokestį ir grynąją sumą | Pagrindiniai deklaracijos skaičiai |
| `Tax Audit` | Kiekvienam mokesčio kodui: pardavimus ir pirkimus be mokesčio ir mokestį, su galimybe pereiti prie kiekvienos operacijos | Skaičiams tikrinti ir atsakyti į klausimus apie juos |
| `Tax Totals` | Kiekvienam mokesčio kodui ir sudedamajai daliai: sumą be mokesčio, mokestį, sumą su mokesčiu | Deklaracijos, kuriose prašoma apmokestinamosios apyvartos |
| `Tax Transactions` | Kiekvieną apmokestintą laikotarpio eilutę | Visas sąrašas peržiūrai arba eksportui |
| `Tax Reconciliation` | Mokesčių sąskaitas: pradinį likutį, mokestį, susidariusį pagal mokesčių kodus, mokėjimus ir grąžinimus, galutinį likutį | Įrodyti, kad balansas sutampa su jūsų deklaracijomis |
| `Taxable Sales per Customer` | Apmokestinamus pardavimus, sugrupuotus pagal klientą | Deklaracijos, kuriose išvardijami klientai |
| `Taxable Purchases per Supplier` | Apmokestinamus pirkimus, sugrupuotus pagal tiekėją | Deklaracijos, kuriose išvardijami tiekėjai |

## Ataskaitos kūrimas

1. Spustelėkite ataskaitos pavadinimą, tada `New Report`.
2. Laukuose `From` ir `To` įveskite laikotarpį.
3. Lauke `Accounting method` pasirinkite apskaitos metodą:
   - `Accrual basis`: mokestis priskiriamas sąskaitos faktūros datai.
   - `Cash basis`: mokestis priskiriamas tada, kai sąskaita faktūra apmokama, proporcingai apmokėtai daliai.
4. Spustelėkite `Create`.

Ataskaitos išsaugomos. Kitą laikotarpį atidarykite praėjusio laikotarpio ataskaitą, spustelėkite `Clone` ir pakeiskite datas.

## Patikrinkite prieš pateikdami deklaraciją

1. **Ištuštinkite sąskaitą `Suspense`** ir priskirkite kategorijas visoms importuotoms banko operacijoms. Tai, kas nepriskirta, neturi mokesčio kodo.
2. **Atidarykite `Tax Audit`** ir peržvelkite kiekvieno kodo operacijas. Ieškokite pirkimų su pardavimams skirtu kodu ir didelių ar neįprastų sumų.
3. **Ieškokite trūkstamų kodų.** Ekrane `Summary` spustelėkite pajamų sąskaitos likutį ir patikrinkite, ar kiekviena eilutė, kuriai turi būti taikomas mokestis, turi kodą.
4. **Sutikrinkite.** Ataskaitoje `Tax Reconciliation` sąskaitos `Tax payable` galutinis likutis turi būti lygus sumai, kurią ketinate sumokėti, ir ankstesnių laikotarpių nesumokėtoms sumoms kartu.

## Mokėjimo registravimas

Kai mokate mokesčių administratoriui:

1. `Payments` → `New Payment`.
2. `Paid from`: jūsų banko sąskaita. `Payee`: `Other`, mokesčių administratorius.
3. Eilutė: `Account` – `Tax payable`. Suma: kiek sumokėjote. **Be mokesčio kodo.**

| Sąskaita | Debetas | Kreditas |
|---|--:|--:|
| Mokėtinas mokestis | 1,850.00 | |
| Pinigų ir pinigų ekvivalentai | | 1,850.00 |

Mokesčių administratoriaus grąžinta suma lygiai taip pat registruojama kaip įplauka į sąskaitą `Tax payable`.

Po mokėjimo sąskaitoje `Tax payable` turi likti tik mokestis, susidaręs po laikotarpio, už kurį sumokėjote, pabaigos.

## Apvalinimas ir koregavimai

Deklaracijose sumos dažnai apvalinamos iki sveikųjų skaičių. Jei sumokate 1,850, o apskaitoje yra 1,850.37, tie 0.37 lieka sąskaitoje `Tax payable`. Panaikinkite juos nedideliu žurnalo įrašu į išlaidų arba pajamų sąskaitą.

Mokesčių administratoriaus skirtos baudos ir delspinigiai nėra mokestis: registruokite juos išlaidų sąskaitoje, o ne sąskaitoje `Tax payable`.

## Laikotarpio užrakinimas

Pateikę deklaraciją, kaip [užrakinimo datą](/accountants/lock-date/) nustatykite paskutinę laikotarpio dieną, kad deklaruoti skaičiai nebegalėtų pasikeisti.

## Konkrečių šalių deklaracijos

Kai kurių šalių deklaracijose yra laukelių, kurie tiesiogiai neatitinka mokesčių kodų. Viršutinėje juostoje atidarykite `Extensions` ir patikrinkite, kas siūloma jūsų šaliai: keli plėtiniai pateikia darbo lapą arba deklaraciją oficialia forma. Žr. [Plėtiniai](/customize/extensions/).
