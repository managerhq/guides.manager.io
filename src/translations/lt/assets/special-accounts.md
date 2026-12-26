---
title: "Specialios sąskaitos"
description: "Lanksti vieta paskoloms, užstatams, sulaikytoms sumoms ir viskam kitam, kam reikia daug atskirų likučių."
sourceHash: "d98f10bb54f2"
---
Kartais reikia daug tos pačios rūšies sąskaitų, kurių kiekviena turi savo likutį ir kurios nėra nei klientai, nei tiekėjai, nei darbuotojai, nei banko sąskaitos. Jei kiekvienai sąskaitų plane kurtumėte atskirą sąskaitą, balansas būtų perkrautas. Šią problemą išsprendžia specialios sąskaitos.

Speciali sąskaita veikia kaip klientas arba tiekėjas: ji turi savo likutį, o visos vienos rūšies specialios sąskaitos balanse sudaro vieną eilutę.

## Kam jos tinka

| Paskirtis | Kiekviena speciali sąskaita yra | Suminė sąskaita grupėje |
|---|---|---|
| Jūsų gautos paskolos | Viena paskola | Įsipareigojimai |
| Jūsų suteiktos paskolos | Vienas paskolos gavėjas | Turtas |
| Užstatai, gauti iš klientų arba nuomininkų | Vienas klientas arba nuomininkas | Įsipareigojimai |
| Jūsų sumokėti užstatai | Vienas nuomotojas arba tiekėjas | Turtas |
| Pagal sutartis sulaikytos sumos | Viena sutartis | Turtas arba įsipareigojimai |
| Klientų pinigai, laikomi patikos teise | Vienas klientas | Įsipareigojimai |
| Direktorių arba akcininkų paskolų sąskaitos | Vienas asmuo | Įsipareigojimai arba turtas |
| Dovanų kortelės ir parduotuvės kreditas | Viena kortelė arba klientas | Įsipareigojimai |

Specialios sąskaitos yra tik balanso sąskaitos. Jų negalima naudoti pajamoms ar išlaidoms.

## Parengimas

1. Skirtuką `Special Accounts` įjunkite spustelėję `Customize`.
2. Nuspręskite, kurioje balanso vietoje jos turi būti. Pagal numatytuosius nustatymus visos specialios sąskaitos sumuojamos į vieną turto eilutę, pavadintą `Special Accounts`. Įsipareigojimams arba norėdami atskirti skirtingas rūšis, sukurkite savo sumines sąskaitas: `Settings` → `Control Accounts`, specialioms sąskaitoms, `New Control Account`, nurodydami pavadinimą, pavyzdžiui, „Gautos paskolos“, ir tinkamą balanso grupę. Žr. [Suminės sąskaitos](/accountants/control-accounts/).
3. Spustelėkite `New Special Account`.

| Laukas | Ką įvesti |
|---|---|
| `Name` | Pavyzdžiui, „Įrangos paskola, First Bank“ |
| `Code` | Neprivaloma |
| `Currency` | Jei likutis laikomas užsienio valiuta |
| `Tax Code` | Numatytasis sąskaitos operacijų mokesčio kodas, jei toks yra |
| `Division` | Jei naudojate skyrius |
| `Control account` | Suminė sąskaita, į kurią ši sąskaita sumuojama |

## Naudojimas

Bet kurioje įplaukos, mokėjimo, sąskaitos faktūros ar žurnalo įrašo eilutėje pasirinkite suminę sąskaitą (pavyzdžiui, „Gautos paskolos“), tada specialią sąskaitą.

::: example Paskola
1. Suminė sąskaita „Gautos paskolos“ įsipareigojimų grupėje. Joje yra speciali sąskaita „Įrangos paskola, First Bank“.
2. Paskola gaunama: 30,000 įplauka į „Gautos paskolos“ → „Įrangos paskola, First Bank“.
3. Kiekvieną mėnesį grąžinate 900, iš kurių 200 yra palūkanos: mokėjimas su dviem eilutėmis, 700 į specialią sąskaitą ir 200 į sąskaitą „Palūkanų išlaidos“.

Skirtukas `Special Accounts` rodo likutį, kurį dar esate skolingi.
:::

::: example Kliento užstatas
1. Suminė sąskaita „Gauti klientų užstatai“ įsipareigojimų grupėje. Kiekvienam klientui po vieną specialią sąskaitą.
2. Užstatas gautas: įplauka į specialią sąskaitą.
3. Užstatas grąžintas: mokėjimas į specialią sąskaitą.
:::

::: example Patikos teise laikomi pinigai
Nekilnojamojo turto administratorė renka nuomos mokestį savo prižiūrimų pastatų savininkams. Ji sukuria suminę sąskaitą „Mokėtinos patikos lėšos“ įsipareigojimų grupėje ir po vieną specialią sąskaitą kiekvienam objektui. Gauta nuoma registruojama į objekto specialią sąskaitą. Pinigai, pervesti savininkui arba išleisti objektui, iš jos nurašomi. Balanse rodoma viena eilutė, kad ir kiek objektų ji administruotų, o skirtukas `Special Accounts` rodo, kiek laikoma kiekvienam.
:::

::: example Parduotuvės kreditas
1. Suminė sąskaita „Parduotuvės kreditas“ įsipareigojimų grupėje. Po vieną specialią sąskaitą kiekvienai dovanų kortelei arba klientui.
2. Dovanų kortelė parduodama už 400: įplauka į specialią sąskaitą.
3. Klientas perka ką nors už 500 ir panaudoja kortelę: įplauka su dviem eilutėmis, 500 į jūsų pardavimų sąskaitą ir −400 į specialią sąskaitą. Likusius 100 klientas sumoka.

Specialios sąskaitos likutis vėl lygus nuliui, todėl to paties kredito negalima panaudoti du kartus. Kliento likutį galite pasižiūrėti skirtuke `Special Accounts`, net jei jis pamiršo kortelę.
:::

Kai speciali sąskaita nebereikalinga, pavyzdžiui, paskola grąžinta, redaguokite ją ir pažymėkite `Inactive`. Jos negalima ištrinti, kol į ją nurodo operacijos.

## Speciali sąskaita ar kas nors kita?

| Jums reikia | Naudokite |
|---|---|
| Vienos ar dviejų paskolų | Užtenka paprastos įsipareigojimų sąskaitos sąskaitų plane |
| Daug tos pačios rūšies likučių | Specialias sąskaitas |
| Likučio kiekvienam savininkui | [Kapitalo sąskaitas](/assets/capital-accounts/) |
| Likučio kiekvienam klientui už prekes ir paslaugas | [Klientus](/sales/customers/) |
| Kliento išankstinio apmokėjimo už sąskaitą faktūrą | Paties kliento sąskaitą: žr. [Klientų apmokėjimai](/sales/getting-paid/) |
