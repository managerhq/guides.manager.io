---
title: "Banko sąskaitos suderinimas"
description: "Įsitikinkite, kad jūsų įrašai sutampa su banko išrašu, o jei nesutampa, raskite skirtumą."
sourceHash: "27eb22e19144"
---
Suderinti reiškia patikrinti, ar likutis programoje Manager sutampa su tos pačios datos likučiu jūsų banko išraše. Taip aptinkamos trūkstamos operacijos, dublikatai, neteisingos sumos ir operacijos ne toje sąskaitoje. Derinkite kiekvieną sąskaitą kiekvieną kartą, kai gaunate išrašą.

## Esmė

Jūsų apskaita ir banko įrašai aprašo tą pačią sąskaitą su vienu skirtumu: **laiku**. Jūs mokėjimą užregistruojate tą dieną, kai jį atliekate. Bankas jį užregistruoja tą dieną, kai jį įvykdo.

Manager tai sprendžia kiekvienos operacijos įvykdymo banke data (žr. [Banko ir grynųjų pinigų sąskaitos](/banking/bank-accounts/)):

- **Įvykdytų operacijų likutis tam tikrą dieną** (ekrane jis vadinamas „Apyvartos balansas“) = viskas, ką bankas buvo įvykdęs iki tos dienos. Šis skaičius turi būti lygus išrašo likučiui.
- **Laukiančios** operacijos jau yra jūsų apskaitoje, bet išraše jų dar nėra.

Pasipraktikuokite su toliau pateiktu pavyzdžiu. Jo pradžioje apskaitoje yra viena klaida. Ją ištaisę, viršuje esančiu mygtuku „+ Pridėti“ išbandykite klaidingai įvestą sumą, o paskui čekį, kurio bankas dar neįvykdė.

<div data-widget="reconciliation"></div>

## Sąskaitos suderinimas

Mygtuku `Customize` įjunkite skirtuką `Bank Reconciliations`.

1. Atidarykite skirtuką `Bank Reconciliations` ir spustelėkite `New Bank Reconciliation`.
2. Įveskite:
   - `Date`: banko išrašo pabaigos data.
   - `Bank account`: sąskaita.
   - `Statement balance`: išraše nurodytas galutinis likutis.
3. Spustelėkite `Create`.

Manager palygina išrašo likutį su visų sąskaitos operacijų, kurias bankas buvo įvykdęs tą dieną arba anksčiau, suma.

| `Status` | Reikšmė |
|---|---|
| `Reconciled` | Abu skaičiai sutampa. Darbas baigtas |
| `Not reconciled` | Jie skiriasi. Stulpelis `Discrepancy` rodo, kiek |

Atskirų eilučių žymėti nereikia. Jei išrašo dieną sumos sutampa, sąskaita yra suderinta.

Prie suderinimo spustelėkite `View`, kad pamatytumėte skaičiavimą, kurį galite atsispausdinti ir pasilikti:

| Eilutė | Reikšmė |
|---|---|
| `Closing balance as per bank statement` | Jūsų įvestas skaičius |
| `Pending deposit`, `Pending withdrawal` | Po vieną eilutę kiekvienai operacijai, kuri iki tos dienos buvo jūsų apskaitoje, bet banko dar neįvykdyta |
| `Adjusted closing balance as per bank statement` | Išrašo likutis, pakoreguotas šiomis laukiančiomis operacijomis |
| `Closing balance as per balance sheet` | Sąskaitos likutis jūsų apskaitoje tą dieną |
| `Discrepancy` | Dviejų paskutinių skaičių skirtumas. Kai sąskaita suderinta, jis lygus nuliui |

## Skirtumo paieška

Spustelėkite sumą stulpelyje `Discrepancy`. Manager žingsnis po žingsnio padeda atlikti patikrą:

1. Jis parodo jūsų įvestą galutinį likutį ir ankstesnio suderinimo, jei toks yra, galutinį likutį. Įsitikinkite, kad įvedėte juos teisingai.
2. Jis išvardija operacijas, kurios vis dar laukia. Patikrinkite, ar kuri nors iš jų iš tikrųjų nebuvo pasiekusi banko iki išrašo datos. Jei taip, spustelėkite `Edit` ir įveskite įvykdymo banke datą.
3. Jis išvardija operacijas, įvykdytas po ankstesnio suderinimo, ir pateikia mygtukus `New Receipt` bei `New Payment` trūkstamoms eilutėms. Šių operacijų grynasis pokytis turi būti lygus dviejų galutinių likučių skirtumui.

Palyginkite sąrašą su išrašu.

| Ką randate | Kaip ištaisyti |
|---|---|
| Išraše yra eilutė, kurios nėra programoje Manager | Įveskite trūkstamą įplauką arba mokėjimą. Dažniausiai tai būna banko mokesčiai ir palūkanos |
| Programoje Manager yra operacija, kurios nėra išraše | Jei ji dar nepasiekė banko, redaguokite ją ir lauke `Cleared` pasirinkite `On a later date` be datos, kad ji taptų laukianti. Jei jos neturėtų būti, ištrinkite ją |
| Ta pati operacija įvesta du kartus | Vieną ištrinkite |
| Kitokia suma | Pataisykite sumą programoje Manager |
| Suma teisinga, sąskaita ne ta | Redaguokite operaciją ir pasirinkite teisingą banko sąskaitą |
| Įvykdymo banke data vėlesnė už išrašo datą arba ankstesnė už ją, nors išrašas rodo kitaip | Pataisykite įvykdymo banke datą |

Naudingos gudrybės:

- **Skirtumas lygus vienos operacijos sumai:** tos operacijos trūksta arba ji įvesta du kartus.
- **Skirtumas dvigubai didesnis už operacijos sumą:** įplauka įvesta kaip mokėjimas arba atvirkščiai.
- **Skirtumas dalijasi iš 9:** sukeisti vietomis du skaitmenys, pavyzdžiui, vietoj 540 įvesta 450.
- **Sąrašas ilgas:** Manager pasiūlo įvesti galutinį likutį laikotarpio vidurio dieną. Pasižiūrėkite tos dienos likutį išraše ir jį įveskite. Sutampanti pusė dabar yra suderinta, ir jums lieka tikrinti tik kitą pusę. Kartokite, ir netrukus tikrinsite kelias dienas, o ne visą mėnesį.
- **Skirtumas atsirado dar ankstesniame išraše:** pirmiausia suderinkite ankstesnę datą. Judėkite pirmyn nuo paskutinės datos, kurią sąskaita buvo suderinta.

Kai pašalinate priežastį, būsena pati pasikeičia į `Reconciled`. Suderinimo redaguoti nereikia.

## Čekiai ir įmokos kelyje

Čekis, išrašytas birželio 28 d., kurį bankas įvykdo liepos 3 d., yra teisingas abiejose vietose:

- Jūsų apskaitoje pinigai išėjo birželio 28 d. Jie įtraukti į birželio pelno (nuostolių) ataskaitą ir į birželio 30 d. balansą.
- Birželio 30 d. išraše jo nėra. Jo įvykdymo banke data yra liepos 3 d., todėl birželio 30 d. suderinimas jo neįtraukia.

Štai kodėl sąskaitoje turi būti pažymėta `Can have pending transactions`: tada kiekviena operacija turi įvykdymo banke datą, atskirą nuo jos pačios datos.

## Kaip dažnai

Bent kartą per mėnesį kiekvienai banko sąskaitai ir kredito kortelei. Jei išrašus importuojate kas savaitę, palyginti `Cleared balance` su likučiu banke kaskart užtrunka kelias sekundes.

## Po suderinimo

Skirtuko `Bank and Cash Accounts` stulpelyje `Last Bank Reconciliation` rodoma data. Kai visas laikotarpis suderintas ir patikrintas, apsvarstykite galimybę nustatyti [užrakinimo datą](/accountants/lock-date/).
