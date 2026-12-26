---
title: "Kapitalo sąskaitos"
description: "Sekite, kiek kiekvienas savininkas įnešė į verslą, kiek iš jo pasiėmė ir kiek uždirbo."
sourceHash: "7187821dab87"
---
Kapitalo sąskaitoje registruojama vieno savininko dalis versle. Naudokite ją individualių įmonių savininkams, bendrijų partneriams ir panašių savininkų valdomų verslų nariams.

::: owner
Apskaitoje verslas ir jo savininkas yra atskirti, net jei pagal įstatymus jie laikomi vienu asmeniu. Kai pervedate savo pinigus į verslo banko sąskaitą, verslas jų neuždirbo: jis lieka juos skolingas jums. Kai pasiimate pinigų sau, verslas jų neišleido: jis grąžino jums dalį jūsų dalies. Ir viena, ir kita registruojama kapitalo sąskaitoje.
:::

## Parengimas

1. Skirtuką `Capital Accounts` įjunkite spustelėję `Customize`.
2. Spustelėkite `New Capital Account` ir įveskite savininko vardą. Pridėkite po vieną sąskaitą kiekvienam savininkui.

Visų kapitalo sąskaitų suma sudaro balanso eilutę `Capital Accounts` nuosavo kapitalo dalyje. Kiekvienos sąskaitos likutis matomas skirtuke `Capital Accounts`.

Kiek sąskaitų reikia, priklauso nuo verslo: viena individualios įmonės savininkui, po vieną kiekvienam bendrijos partneriui, po vieną kiekvienam patikos fondo naudos gavėjui, po vieną kiekvienam fondo dalyviui.

Balanso eilutę galite pervadinti, pavyzdžiui, individualios įmonės atveju į „Savininko kapitalas“. Redaguokite sąskaitą skiltyje `Settings` → `Chart of Accounts`.

Kai savininkas pasitraukia, jo kapitalo sąskaitos ištrinti negalima, nes į ją nurodo operacijos. Redaguokite ją ir pažymėkite `Inactive`.

## Savininko operacijų registravimas

| Kas įvyko | Ką registruoti | Eilutė |
|---|---|---|
| Savininkas įneša pinigų į verslą | Įplauka | `Capital Accounts` → savininkas |
| Savininkas pasiima pinigų | Mokėjimas | `Capital Accounts` → savininkas |
| Verslas apmoka asmeninę savininko sąskaitą faktūrą | Mokėjimas | `Capital Accounts` → savininkas |
| Savininkas verslo išlaidas apmoka iš savo kišenės | [Avanso apyskaita](/purchases/expense-claims/), lauke `Paid by` nurodant savininką | Išlaidų sąskaita |
| Savininkas pasiima atsargų sau | [Atsargų nurašymas](/inventory/locations-and-write-offs/) | Sąskaita: `Capital Accounts` → savininkas |
| Mokėjimas iš dalies asmeninis, pavyzdžiui, telefono sąskaita faktūra | Mokėjimas su dviem eilutėmis | Išlaidų sąskaita verslo daliai, `Capital Accounts` → savininkas likusiai daliai |

Nė viena iš šių operacijų nėra nei pajamos, nei išlaidos, todėl nė viena nekeičia pelno.

## Subsąskaitos: iš ko susideda likutis

Kapitalo sąskaitos likutis yra vienas skaičius. Kad matytumėte, iš ko jis susideda, naudokite subsąskaitas. Eikite į `Settings` → `Capital subaccounts` ir sukurkite, pavyzdžiui:

- Įneštos lėšos
- Išėmimai
- Pelno dalis

Tos pačios subsąskaitos taikomos visoms kapitalo sąskaitoms. Tada, registruodami įrašą į `Capital Accounts`, pasirenkate savininką ir subsąskaitą.

`Reports` → `Capital Accounts Summary` rodo kiekvieno savininko likutį laikotarpio pradžioje, judėjimą pagal subsąskaitas ir likutį laikotarpio pabaigoje.

## Pelnas

Pelnas į kapitalo sąskaitas automatiškai nepridedamas. Jis kaupiasi sąskaitoje `Retained earnings`.

- **Individuali įmonė:** galite jį ten ir palikti. Nuosavas kapitalas yra `Capital Accounts` plius `Retained earnings`, ir abu priklauso jums.
- **Bendrija:** metų pabaigoje žurnalo įrašu paskirstykite pelną partneriams. Taip pelnas nesikaupia sąskaitoje `Retained earnings` metai iš metų ir matyti, kokia jo dalis dabar priklauso kiekvienam partneriui.

| Sąskaita | Debetas | Kreditas |
|---|--:|--:|
| Nepaskirstytosios pajamos | 60,000.00 | |
| Investuotojų sąskaitos → Partneris A → Pelno dalis | | 36,000.00 |
| Investuotojų sąskaitos → Partneris B → Pelno dalis | | 24,000.00 |

Žr. [Metų pabaiga](/accountants/year-end/).

## Savininko darbo užmokestis

Daugelyje šalių individualios įmonės savininkas arba partneris negali būti savo verslo darbuotojas, o pinigai, kuriuos jis pasiima, yra išėmimai, ne darbo užmokestis. Registruokite juos į jo kapitalo sąskaitą. Bendrovės direktorius, kuriam skaičiuojamas darbo užmokestis, yra [darbuotojas](/payroll/employees/). Pasiteiraukite savo buhalterio, kuris atvejis jums taikomas.

## Bendrovės

Bendrovės nuosavą kapitalą paprastai sudaro įstatinis kapitalas ir nepaskirstytasis pelnas, o ne kapitalo sąskaitos. Sąskaitų plane, grupėje `Equity`, sukurkite sąskaitą „Įstatinis kapitalas“. Direktoriaus ar akcininko paskolos sąskaitai naudokite [specialią sąskaitą](/assets/special-accounts/) arba įsipareigojimų sąskaitą.
