---
title: "Valiutos kurso pelnas ir nuostoliai"
description: "Iš kur atsiranda skaičius eilutėje „Valiutų išlošiai (praradimai)“, kuo realizuotas rezultatas skiriasi nuo nerealizuoto ir kaip jį patikrinti."
sourceHash: "4ab156596423"
---
Jei turite likučių užsienio valiuta, jūsų pelno (nuostolių) ataskaitoje yra eilutė `Foreign exchange gains (losses)`. Tai valiutos kurso pasikeitimo pelnas arba nuostoliai. Į šią sąskaitą jūs niekada nieko neregistruojate. Šiame puslapyje paaiškinama, kaip Manager gauna šį skaičių.

## Skaičiavimas

Kiekvieną kartą, kai tam tikrai datai sudaroma ataskaita, Manager kiekvienai užsienio valiuta tvarkomai banko sąskaitai, klientui, tiekėjui, darbuotojui ir specialiai sąskaitai atlieka šiuos veiksmus:

1. Susumuoja likutį **užsienio valiuta** iki ataskaitos datos.
2. Susumuoja, kokia verte **pagrindine valiuta** šis likutis užregistruotas, taikant kursą, kuriuo buvo įvesta kiekviena operacija.
3. Perskaičiuoja likutį užsienio valiuta **uždarymo kursu**: naujausiu valiutos kursu, kurio data yra ataskaitos data arba ankstesnė.
4. Skirtumas tarp 3 ir 2 veiksmų rezultatų yra pelnas arba nuostolis.

Balanse likutis rodomas verte, apskaičiuota uždarymo kursu. Pelnas arba nuostolis patenka į `Foreign exchange gains (losses)`.

Laikotarpio pelno (nuostolių) ataskaitoje rodomas šio skaičiaus **pokytis** nuo dienos prieš laikotarpio pradžią iki laikotarpio pabaigos dienos.

::: example
Banko sąskaitoje eurais yra 5,000 EUR. Eurai gauti, kai kursas buvo 1.08, todėl apskaitoje jie užregistruoti kaip 5,400 USD.

| Ataskaitos data | Uždarymo kursas | Vertė balanse | Pelnas (nuostolis) iki tos datos |
|---|--:|--:|--:|
| Kovo 31 d. | 1.10 | 5,500 | 100 |
| Balandžio 30 d. | 1.07 | 5,350 | (50) |

Balandžio pelno (nuostolių) ataskaitoje rodomas 150 nuostolis: pokytis nuo +100 iki −50.
:::

## Realizuotas ir nerealizuotas rezultatas

| | Reikšmė |
|---|---|
| **Nerealizuotas** | Likutis dar nepadengtas. Pelnas egzistuoja tik popieriuje ir pasikeis su kitu kursu |
| **Realizuotas** | Likutis padengtas arba konvertuotas. Pelnas galutinis |

Pelno (nuostolių) ataskaitoje šie du dydžiai **neatskiriami**. `Foreign exchange gains (losses)` yra bendra suma.

Jei norite pamatyti realizuotą dalį, naudokite `Reports` → `Realized Currency Gains and Losses`. Ataskaitoje išvardijami atsiskaitymai ir kiekvieno jų `Acquisition cost`, `Settlement amount` bei `Realized Gain`. Nerealizuota dalis yra pelno (nuostolių) ataskaitos skaičius, atėmus šios ataskaitos bendrą sumą.

::: accountant
Realizuoto rezultato ataskaitoje visi likučiai sujungiami į bendrą sumą **pagal valiutą**, o ne pagal sąskaitą, ir kiekvienas šios bendros sumos sumažėjimas įkainojamas jos vidutiniu kursu. Todėl pervedimas tarp dviejų sąskaitų ta pačia užsienio valiuta nėra realizavimas. Jei jūsų mokesčių taisyklės reikalauja kito metodo, pavyzdžiui, FIFO pagal sąskaitas, apskaičiuokite jį ne programoje Manager.
:::

## Svarbiausias kursas: uždarymo kursas

Kiekvieno likučio užsienio valiuta vertė balanse priklauso nuo naujausio valiutos kurso, kurio data yra ataskaitos data arba ankstesnė. Jei jūsų paskutinis euro kursas yra sausio mėnesio, o sudarote birželio balansą, eurai įvertinami sausio kursu.

Prieš sudarydami laikotarpio pabaigos ataskaitas, įveskite laikotarpio pabaigos datos kursą. Žr. [Valiutų nustatymas](/currencies/setup/).

Jei kurso visai nėra, Manager naudoja pradinį valiutos kursą, o jei nėra ir jo, tada 1.

## Kodėl skaičius keičiasi, nors nieko nekeičiu

Todėl, kad jis kaskart perskaičiuojamas iš naujo. Pridėjus naują valiutos kursą, pasikeičia uždarymo kursas kiekvienai ataskaitai, kurios data yra to kurso data arba vėlesnė. Taip ir turi būti: šitaip likučiai visada rodomi dabartine verte.

Praėjusio laikotarpio ataskaitos nesikeičia, nebent pridedate arba redaguojate kursą, kurio data patenka į tą laikotarpį arba yra ankstesnė, arba redaguojate to laikotarpio operacijas. Kad taip nenutiktų, naudokite [užrakinimo datą](/accountants/lock-date/).

## Likučio tikrinimas

1. Skirtuke `Summary` spustelėkite suminę sąskaitą, pavyzdžiui, `Accounts receivable`.
2. Spustelėkite užsienio kliento likutį.
3. Operacijų sąraše kiekviena suma rodoma kliento valiuta ir pagrindine valiuta, o perkainojimas rodomas atskira eilute.

Nulinis likutis užsienio valiuta, kai likutis pagrindine valiuta nelygus nuliui, yra normalu: ši suma pagrindine valiuta yra padengtų operacijų realizuotas pelnas arba nuostolis.

## Dažnos problemos

| Požymis | Tikėtina priežastis |
|---|---|
| Milžiniškas pelnas arba nuostolis | Valiutai nėra kurso (todėl naudotas 1), kursas įvestas atvirkščiai arba dokumentas išsaugotas su neteisingu kursu |
| Visiškai apmokėta sąskaita faktūra vis dar rodo nedidelį likutį | Įplaukoje nebuvo valiutos sumos, todėl naudotas lentelės kursas. Redaguokite įplauką ir įveskite sumą užsienio valiuta |
| Užsienio valiuta tvarkomos banko sąskaitos likutis programoje Manager skiriasi nuo banko rodomo | Lyginkite **užsienio** valiuta. Vertė pagrindine valiuta niekada nesutaps su niekuo, ką rodo bankas |
| Pelnas atsiranda sąskaitoje, kuri, jūsų manymu, yra pagrindine valiuta | Užpildytas jos laukas `Currency`. Patikrinkite įrašą |

## Ar man kada nors reikia registruoti perkainojimo žurnalo įrašą?

Ne. Ir neregistruokite jo „dėl visa ko“: Manager vis tiek atliktų savo perkainojimą, ir pelnas būtų įskaičiuotas du kartus.
