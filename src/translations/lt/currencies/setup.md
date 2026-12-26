---
title: "Valiutų nustatymas"
description: "Nustatykite pagrindinę valiutą, pridėkite užsienio valiutas ir įveskite valiutų kursus."
sourceHash: "679d68fe80f9"
---
Valiutų nustatymai yra `Settings` → `Currencies`. Juos sudaro trys dalys: `Base Currency`, `Foreign Currencies` ir `Exchange Rates`.

## Pagrindinė valiuta

Valiuta, kuria tvarkoma jūsų apskaita ir sudaromos ataskaitos. Paprastai tai šalies, kurioje veikiate ir mokate mokesčius, valiuta.

Atidarykite `Base Currency` ir užpildykite:

| Laukas | Pavyzdys |
|---|---|
| `Code` | USD |
| `Name` | JAV doleris |
| Simbolis prieš sumą | $ |
| Simbolis po sumos | (tuščia) |
| Skaitmenų po kablelio skaičius | 2 |

::: warning Nustatykite vieną kartą
Pagrindinę valiutą pasirinkite prieš pradėdami vesti operacijas ir vėliau jos nebekeiskite. Vėliau pakeitus kodą arba skaitmenų po kablelio skaičių, jokios sumos neperskaičiuojamos.
:::

## Užsienio valiutos

Atidarykite `Foreign Currencies` ir kiekvienai valiutai, kuria dirbate, spustelėkite `New Foreign Currency`. Laukai tokie patys kaip pagrindinės valiutos.

Kai valiutos nebenaudojate, pažymėkite jai `Inactive`.

Pridėjus pirmąją užsienio valiutą, sukuriama sąskaita `Foreign exchange gains (losses)`, o banko sąskaitose, klientų, tiekėjų, darbuotojų ir specialių sąskaitų formose atsiranda valiutos laukai.

## Valiutų kursai

Atidarykite `Exchange Rates` ir spustelėkite `New Exchange Rate`.

| Laukas | Ką įvesti |
|---|---|
| `Date` | Data, nuo kurios kursas galioja |
| `Currency` | Užsienio valiuta |
| `Exchange rate` | Kiek pagrindinės valiutos vienetų vertas vienas užsienio valiutos vienetas |

Formoje rašoma, pavyzdžiui, `1 EUR = [ ] USD`. Jei turite atvirkštinį kursą, šalia lauko esančiu mygtuku jį apverskite, kad būtų rašoma `1 USD = [ ] EUR`.

### Kaip naudojami kursai

- Kursas galioja **nuo savo datos iki kito kurso**, kurį įvedate tai valiutai. Kurso kiekvienai dienai nereikia.
- Kai dokumentui reikia kurso, Manager paima naujausią, kurio data yra dokumento data arba ankstesnė.
- Kai ataskaita vertina likutį užsienio valiuta, ji paima naujausią kursą, kurio data yra ataskaitos data arba ankstesnė.

### Kaip dažnai įvesti kursus

| Jūsų situacija | Kada įvesti kursus |
|---|---|
| Kelios operacijos užsienio valiuta per metus | Kiekvienos operacijos dieną ir metų pabaigoje |
| Nuolatinė prekyba su užsieniu | Bent kartą per mėnesį, mėnesio pabaigoje |
| Banko likučiai užsienio valiuta, reikšmingi jūsų rezultatams | Kaskart, kai sudarote ataskaitas |

Visada įveskite kursą **finansinių metų pabaigos datai**, kad balanse likučiai užsienio valiuta būtų įvertinti uždarymo kursu.

::: warning Trūkstamas kursas reiškia 1
Jei Manager neranda jokio valiutos kurso, jis naudoja 1: vienas euras laikomas vienu doleriu. Niekas jūsų neįspėja. Jei likutis užsienio valiuta atrodo visiškai neteisingas, patikrinkite, ar tai valiutai įvesti kursai.
:::

### Kursų gavimas internetu

Eikite į `Settings` → `Web Services` ir įjunkite valiutų kursų paslaugą. Tada šalia valiutos kurso laukų atsiranda atnaujinimo mygtukas, kuris gauna tos dienos kursą.

### Dokumentų kursų tikrinimas

Kiekvienas dokumentas išsaugo kursą, su kuriuo buvo įrašytas. Sąraše `Exchange Rates` yra stulpelis `Transactions`, rodantis, kiek operacijų patenka į kiekvieno kurso galiojimo laikotarpį. Spustelėkite jį, kad palygintumėte kiekvienos operacijos kursą su kursu lentelėje ir, jei kursus įvedėte pavėluotai, atnaujintumėte juos visus iš karto.

## Nurodykite, kas yra užsienio valiuta

Kiekviename iš šių įrašų lauke `Currency` pasirinkite valiutą:

- [Banko ir grynųjų pinigų sąskaitos](/banking/bank-accounts/)
- [Klientai](/sales/customers/)
- [Tiekėjai](/purchases/suppliers/)
- [Darbuotojai](/payroll/employees/)
- [Specialios sąskaitos](/assets/special-accounts/)

Jei valiuta pagrindinė, lauką palikite tuščią.

::: warning Valiutą pasirinkite prieš pirmąją operaciją
Kliento, tiekėjo arba banko sąskaitos valiutą nustatykite juos kurdami. Vėliau ją pakeitus, visos esamos to įrašo sumos imamos laikyti sumomis nauja valiuta.
:::

Klientui, kuriam sąskaitos faktūros išrašomos dviem valiutomis, reikia dviejų kliento įrašų, po vieną kiekvienai valiutai.

## Pradiniai likučiai

Jei pradedate turėdami likučių užsienio valiuta, kiekvienos valiutos kursą įveskite `Settings` → `Starting Balances` → `Exchange Rates`. Juo perskaičiuojami pradiniai likučiai užsienio valiuta, ir šis kursas naudojamas tol, kol įvedate kursą su data. Žr. [Pradiniai likučiai](/accountants/starting-balances/).
