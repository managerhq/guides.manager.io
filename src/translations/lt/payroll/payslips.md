---
title: "Algalapiai"
description: "Nustatykite algalapio įrašus, sukurkite algalapį, sumokėkite darbuotojui ir pervesdami sumokėkite tai, ką išskaitėte. Su išnagrinėtu pavyzdžiu."
sourceHash: "594e5123bd7a"
---
Algalapyje nurodoma, kiek darbuotojas uždirbo per atlyginimo laikotarpį, kiek buvo išskaityta ir kiek jis gauna. Jūsų apskaitoje juo užregistruojamos darbo užmokesčio išlaidos ir tai, kiek esate skolingi darbuotojui, mokesčių administratoriui ir kitiems.

Algalapis pinigų neperkelia. Mokėjimas darbuotojui yra atskiras veiksmas.

::: note Manager mokesčių neskaičiuoja
Manager nežino jūsų šalies pajamų mokesčio tarifų lentelių ir socialinio draudimo įmokų tarifų. Atskaitymus apskaičiuojate patys arba pasinaudojate mokesčių administratoriaus skaičiuokle ir įvedate sumas. Patikrinkite `Extensions` viršutinėje juostoje: kai kurioms šalims yra darbo užmokesčio priedas.
:::

## 1. Algalapio įrašų nustatymas

Algalapio įrašai yra sudedamosios dalys: priskaitymų, atskaitymų ir darbdavio įmokų rūšys, rodomos jūsų algalapiuose. Nustatykite juos vieną kartą per `Settings` → `Payslip Items`.

| Rūšis | Kas tai | Pavyzdžiai | Ką pasirenkate |
|---|---|---|---|
| Priskaitymai (ekrane – „Pelnas“) | Ką darbuotojas uždirba | Alga, valandinis atlygis, viršvalandžiai, premija, komisinis atlygis | Išlaidų sąskaitą, pavyzdžiui, „Algos“ |
| Atskaitymai | Išskaitoma iš darbuotojo atlyginimo | Išskaitytas pajamų mokestis, darbuotojo pensijų įmoka, paskolos grąžinimas | Paprastai įsipareigojimų sąskaitą, pavyzdžiui, „Mokėtini darbo užmokesčio mokesčiai“ |
| Darbdavio įmokos (ekrane – „Indėliai“) | Ką mokate jūs papildomai prie darbuotojo atlyginimo | Darbdavio pensijų įmoka, darbdavio socialinio draudimo įmokos | Išlaidų sąskaitą ir įsipareigojimų sąskaitą |

Pirmiausia sukurkite sąskaitas savo [sąskaitų plane](/accountants/chart-of-accounts/). Tipinės sąskaitos:

- Išlaidos: „Darbo užmokestis“, „Darbdavio pensijų įmokos“
- Įsipareigojimai: „Mokėtini darbo užmokesčio mokesčiai“, „Mokėtinos pensijų įmokos“

Įrašas be sąskaitos savo sumas nukreipia į `Suspense`.

Keli dalykai, kurie padeda apsispręsti dėl įrašų ir sąskaitų:

- **Įrašai yra tai, ką mato darbuotojas. Sąskaitos yra tai, ką matote jūs.** Keli įrašai gali naudoti vieną sąskaitą. „Įprastas darbo užmokestis“, „Atostoginiai“ ir „Viršvalandžiai“ gali visi būti registruojami sąskaitoje „Darbo užmokestis“ arba kiekvienas savo sąskaitoje, jei norite juos atskirai matyti pelno (nuostolių) ataskaitoje. Pasitikrinkite, ar jūsų mokesčių administratorius nereikalauja kai kurių rūšių išmokų deklaruoti atskirai.
- **Atskaitymo sąskaitą rinkitės klausdami, kas gauna pinigus.** Mokesčiai atitenka mokesčių administratoriui, o profesinės sąjungos nario mokesčiai – profesinei sąjungai, todėl tai įsipareigojimų sąskaitos. Atskaitymas, kuris lieka pačiai įmonei, pavyzdžiui, darbuotojui suteiktos paskolos grąžinimas, registruojamas turto sąskaitoje, kurioje apskaitoma paskola. Žr. [Avansai ir paskolos darbuotojams](/payroll/employees/#advances-and-loans-to-staff).
- **Darbdavio įmoka yra ir išlaidos, ir skola.** Ją mokate papildomai prie darbuotojo atlyginimo, todėl tai išlaidos. Jos dar nepervedėte, todėl tai ir įsipareigojimas. Štai kodėl darbdavio įmokos įrašas turi dvi sąskaitas. Darbdavio ir darbuotojo pensijų įmokos gali naudoti vieną įsipareigojimų sąskaitą, nes abi keliauja į tą patį fondą.
- **Seni įrašai.** Įraše, kurio nebenaudojate, pažymėkite `Inactive`. Ankstesniuose algalapiuose jis lieka.

## 2. Algalapio kūrimas

Įjunkite skirtuką `Payslips` per `Customize`. Spustelėkite `New Payslip`.

| Laukas | Ką įvesti |
|---|---|
| `Date` | Atlyginimo mokėjimo data arba paskutinė atlyginimo laikotarpio diena |
| `Reference` | Neprivaloma |
| `Employee` | Kam jis skirtas |
| `Description` | Pavyzdžiui, „Darbo užmokestis už kovą“ |
| `Earnings` eilutės | `Item`, neprivalomas `Description`, `Units` ir tarifas (pavyzdžiui, valandos × valandinis tarifas; algai 1 × suma) |
| `Deductions` eilutės | `Item`, `Amount` |
| `Contributions` eilutės | `Item`, `Amount` |
| `Show totals for the period` | Algalapyje spausdina sumas nuo metų pradžios. Įveskite datą, nuo kurios sumos pradedamos skaičiuoti |

Spustelėkite `Create`. Algalapyje rodoma `Gross pay`, `Deduction`, `Net pay` ir `Contribution`.

- **Užmokestis neatskaičius mokesčių** = visų priskaitymų suma
- **Grynasis atlyginimas** = užmokestis neatskaičius mokesčių − atskaitymai. Tiek darbuotojas gauna.
- **Darbdavio įmokos** grynojo atlyginimo nekeičia.

## 3. Išnagrinėtas pavyzdys

Maria uždirba 3,000 per mėnesį. Išskaitote 450 pajamų mokesčio ir 150 jos pensijai. Papildomai į jos pensiją įmokate 240.

| | Suma |
|---|--:|
| Priskaitymas: alga | 3,000.00 |
| Atskaitymas: pajamų mokestis | 450.00 |
| Atskaitymas: pensija (darbuotojo) | 150.00 |
| **Grynasis atlyginimas** | **2,400.00** |
| Darbdavio įmoka: pensija (darbdavio) | 240.00 |

Ką algalapis padaro jūsų sąskaitose:

| Sąskaita | Debetas | Kreditas |
|---|--:|--:|
| Darbo užmokestis | 3,000.00 | |
| Darbdavio pensijų įmokos | 240.00 | |
| Mokėtini darbo užmokesčio mokesčiai | | 450.00 |
| Mokėtinos pensijų įmokos | | 390.00 |
| Darbuotojo sąskaita (Maria) | | 2,400.00 |

Jūsų mėnesio darbo užmokesčio išlaidos yra 3,240. Esate skolingi 2,400 Mariai, 450 mokesčių administratoriui ir 390 pensijų fondui.

## 4. Mokėjimas darbuotojui

Mokėjimą galima pradėti trimis būdais. Visi jie baigiasi tuo pačiu apskaitos įrašu.

| Situacija | Ką daryti |
|---|---|
| Vienas algalapis vienam darbuotojui | Atidarykite algalapį ir spustelėkite `Copy to` → `New Payment`. Eilutė užpildoma: `Employee clearing account`, darbuotojas ir grynasis atlyginimas. Lauke `Paid from` pasirinkite banko sąskaitą |
| Visiems iš karto, atlyginimų mokėjimo dieną | Skirtuke `Employees` atidarykite `Amount to pay` ir spustelėkite `New Payment`. Mokėjime yra po vieną eilutę kiekvienam darbuotojui, kuriam esate skolingi, su mokėtina suma. Lauke `Payee` įveskite ką nors panašaus į „Atlyginimai“ |
| Ranka | `Payments` → `New Payment`. `Paid from`: jūsų banko sąskaita. Eilutė: `Account` `Employee clearing account`, tada darbuotojas. Suma: kiek mokate |

Jei darbuotojui esate skolingi pagal daugiau nei vieną algalapį arba dar ir pagal avanso apyskaitas, visą jo likutį sumokėkite viena eilute. Spustelėkite likutį skirtuke `Employees`, kad pamatytumėte, iš ko jis susideda.

Mokėjimo užregistravimas pinigų neišsiunčia. Taip pat atlikite banko pavedimus, išrašykite čekius arba pripildykite atlyginimų vokus.

| Sąskaita | Debetas | Kreditas |
|---|--:|--:|
| Darbuotojo sąskaita (Maria) | 2,400.00 | |
| Pinigų ir pinigų ekvivalentai | | 2,400.00 |

Marios likutis vėl lygus nuliui.

::: warning Išmokėto darbo užmokesčio neregistruokite kaip išlaidų
Išlaidas užregistravo algalapis. Jei mokėjimas taip pat priskiriamas sąskaitai „Algos“, jūsų darbo užmokesčio išlaidos padvigubėja, o `Employee clearing account` vis auga. Mokėjimai darbuotojams registruojami sąskaitoje `Employee clearing account`.
:::

## 5. Atskaitymų pervedimas

Kai mokate mokesčių administratoriui, užregistruokite mokėjimą į sąskaitą „Mokėtini darbo užmokesčio mokesčiai“. Kai mokate pensijų fondui, užregistruokite mokėjimą į sąskaitą „Mokėtinos pensijų įmokos“. Po kiekvieno mokėjimo šių sąskaitų likutis turėtų grįžti į nulį.

## Pasikartojantys algalapiai

Algą gaunantiems darbuotojams, kurių algalapis kiekvieną mėnesį toks pat, nustatykite pasikartojantį algalapį per `Settings` → `Recurring Transactions`. Žr. [Pasikartojančios operacijos](/customize/recurring-transactions/).

## Algalapių siuntimas

Algalapio peržiūros lange naudokite `Print`, `PDF` arba `Email`. Norėdami iš karto išspausdinti visus vieno atlyginimų mokėjimo lapelius, naudokite `Batch View` skirtuke `Payslips`.

## Projektai ir skyriai

Priskaitymų eilutėse galima nurodyti `Project` ir `Division`, kad darbo užmokesčio išlaidas būtų galima priskirti darbui arba skyriui.

## Dažni klausimai

**Darbuotojui išmokėta neteisinga suma.** Pataisykite algalapį. Darbuotojo likutis rodo skirtumą, kurį padengsite kitu mokėjimu.

**Atostoginiai, ligos išmokos, priedai.** Kiekvienai rūšiai, kurią norite atskirai matyti algalapiuose ir ataskaitoje `Payslip Summary`, sukurkite priskaitymo įrašą.

**Apmokestinamos naudos, kurios nemokamos pinigais.** Pridėkite jas kaip priskaitymo įrašą ir tą pačią sumą išskaitykite atskaitymo įrašu, kad grynasis atlyginimas nepasikeistų, o mokesčiams skirtos sumos būtų teisingos.

**Rangovai.** Rangovas, kuris jums išrašo sąskaitą faktūrą, yra tiekėjas, o ne darbuotojas.
