---
title: "Darbuotojai"
description: "Pridėkite žmones, kuriems mokate atlyginimą, ir supraskite likutį, kurį Manager seka kiekvienam iš jų."
sourceHash: "8b2e4ff1237c"
---
Skirtuke `Employees` laikomi žmonės, kuriems skaičiuojate darbo užmokestį. Kiekvienam iš jų Manager seka einamąjį likutį: kiek įmonė skolinga darbuotojui arba kiek darbuotojas skolingas įmonei.

Įjunkite skirtuką `Employees` per `Customize`.

## Ar jums reikia šio skirtuko?

::: note Kas laikomas darbuotoju
Tai lemia vietos įstatymai. Asmuo, kuriam mokama reguliariai, vis tiek gali būti partneris arba individualios įmonės savininkas, kurio išmokos yra [savininko išėmimai](/assets/capital-accounts/), arba subrangovas, kuris yra [tiekėjas](/purchases/suppliers/). Asmenį kaip darbuotoją įveskite tada, kai tai, ką jam mokate, yra darbo užmokestis.
:::

Jei darbo užmokestį apskaičiuoja ir kiekvieno asmens įrašus tvarko darbo užmokesčio apskaitos paslaugų teikėjas arba jūsų buhalteris, skirtukų `Employees` ir `Payslips` jums gali visai nereikėti. Tada kiekvieną atlyginimų išmokėjimą registruokite keliomis bendromis sumomis pagal paslaugų teikėjo pateiktus skaičius: išmokėtas darbo užmokestis ir pervesti mokesčiai bei kitos sumos. Tai paprastesnis pasirinkimas ten, kur darbo užmokesčio taisyklės sudėtingos arba dažnai keičiasi.

Šiuos skirtukus naudokite, kai norite, kad Manager rengtų algalapius ir sektų kiekvieno asmens likutį.

## Darbuotojo pridėjimas

Atidarykite `Employees`, spustelėkite `New Employee`, užpildykite formą ir spustelėkite `Create`.

| Laukas | Paskirtis |
|---|---|
| `Name` | Spausdinamas algalapiuose |
| `Code` | Neprivaloma: darbuotojo numeris |
| `Address` | Spausdinamas algalapiuose |
| `Email` | Naudojamas, kai algalapius siunčiate el. paštu |
| `Currency` | Jei darbuotojui mokama užsienio valiuta |
| `Division` | Jei naudojate skyrius |
| `Control account` | Jei darbuotojams sukūrėte savo sumines sąskaitas |
| `Inactive` | Paslepia išėjusį darbuotoją. Jo istorija išlieka. Jei jis grįžta, žymėjimą nuimkite |

Jei tą dieną, kai pradėjote naudoti Manager, buvote skolingi darbuotojui darbo užmokestį arba jis buvo skolingas jums, įveskite tai per `Settings` → `Starting Balances` → `Employees`. Žr. [Pradiniai likučiai](/accountants/starting-balances/).

## Darbuotojo likutis

Kiekvieno darbuotojo likutis laikomas sąskaitoje, pavadintoje `Employee clearing account`, kuri jūsų balanse rodoma prie įsipareigojimų.

| Kas įvyksta | Poveikis likučiui |
|---|---|
| Išrašote algalapį | Padidėja grynojo atlyginimo suma: esate skolingi darbuotojui |
| Išmokate darbo užmokestį | Sumažėja |
| Darbuotojas pateikia išlaidas, kurias apmokėjo pats | Padidėja |
| Išmokate darbuotojui avansą | Sumažėja, galbūt žemiau nulio: darbuotojas skolingas jums |

Sąraše rodomas likutis ir būsena:

| `Status` | Reikšmė |
|---|---|
| `Paid` | Likutis lygus nuliui |
| `Unpaid` | Esate skolingi darbuotojui |
| `Paid in advance` | Darbuotojas skolingas jums arba jam sumokėta anksčiau, nei išrašytas algalapis |

Spustelėkite likutį, kad pamatytumėte jį sudarančius algalapius ir mokėjimus.

Mygtukas `Amount to pay` išvardija visus darbuotojus, kuriems esate skolingi, ir tai patogu atlyginimų mokėjimo dieną.

## Įprasta tvarka

1. **Sukurkite algalapį** kiekvienam darbuotojui už atlyginimo laikotarpį. Juo užregistruojamos darbo užmokesčio išlaidos ir tai, kiek esate skolingi. Žr. [Algalapiai](/payroll/payslips/).
2. **Sumokėkite** kiekvienam darbuotojui. Užregistruokite mokėjimą, kurio eilutėje nurodyta `Employee clearing account` ir darbuotojas.
3. **Sumokėkite mokesčių administratoriui** ir pensijų fondams sumas, kurias išskaitėte.

## Avansai ir paskolos darbuotojams

Norėdami išmokėti avansą, užregistruokite mokėjimą į `Employee clearing account` → darbuotojas. Jo būsena tampa `Paid in advance`. Kitas algalapis ją sumažina.

Ilgesnei paskolai, grąžinamai per daugelį mėnesių, galbūt verčiau sukurti atskirą savo suminę sąskaitą darbuotojams, pavadintą, pavyzdžiui, „Paskolos darbuotojams“, kad paskolos nesusimaišytų su mokėtinu darbo užmokesčiu. Žr. [Suminės sąskaitos](/accountants/control-accounts/).

Kitas būdas yra paskolos neįtraukti į darbuotojo likutį, o grąžinamas sumas išskaityti iš jo atlyginimo:

1. Sąskaitų plane sukurkite turto sąskaitą, pavyzdžiui, „Paskolos darbuotojams“.
2. Išduodami paskolą, užregistruokite mokėjimą į tą sąskaitą.
3. Sukurkite atskaitymo [algalapio įrašą](/payroll/payslips/), pavyzdžiui, „Paskolos grąžinimas“, kurio sąskaita būtų „Paskolos darbuotojams“.
4. Šį atskaitymą pridėkite prie kiekvieno algalapio, kol paskola bus grąžinta.

Tada kiekvienas algalapis ta pačia suma sumažina ir paskolą, ir darbuotojo grynąjį atlyginimą. Paprastoje sąskaitoje laikoma viena bendra visų darbuotojų suma, todėl šis būdas tinka įmonei, kuriai reikia sekti tik kelias paskolas.

## Ataskaitos

| Ataskaita | Ką rodo |
|---|---|
| `Employee Summary` | Kiekvieno darbuotojo algalapių sumas per laikotarpį |
| `Employee Statements (Transactions)` | Visus darbuotojo algalapius ir mokėjimus |
| `Payslip Summary` | Kiekvieno algalapio įrašo sumas per laikotarpį |
| `Payslip Totals per Item and Employee` | Tą patį, išskaidytą pagal darbuotojus |
