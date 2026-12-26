---
title: "Integruotosios sąskaitos"
description: "Žinynas: visos sąskaitos, kurias Manager sukuria pati, kur jos yra, dėl ko atsiranda ir kam skirtos."
sourceHash: "1efad2ad0ded"
---
Kai pradedate naudotis funkcijomis, Manager pati prideda sąskaitų į jūsų [sąskaitų planą](/accountants/chart-of-accounts/). Jas galite pervadinti, suteikti joms kodą ir perkelti į kitą grupę. Ištrinti jų negalite, kol naudojama funkcija, kuriai jų reikia. Kai funkcija nebenaudojama, jos išnyksta.

## Balansas: turtas

| Sąskaita | Atsiranda, kai | Kas joje apskaitoma |
|---|---|---|
| `Cash & cash equivalents` | Pridedate banko arba grynųjų pinigų sąskaitą | Visų banko ir grynųjų pinigų sąskaitų suma |
| `Accounts receivable` | Pridedate klientą | Tai, ką jums skolingi klientai |
| `Inventory on hand` | Pridedate atsargų prekę | Jums priklausančių atsargų savikaina |
| `Negative inventory clearing` | Pridedate atsargų prekę | Savikaina, tenkanti prekėms, kurių priklausantis kiekis lygus nuliui arba neigiamas. Paprastai tuščia |
| `Fixed assets, at cost` | Pridedate ilgalaikio turto vienetą | Tai, kiek sumokėjote už ilgalaikį turtą |
| `Fixed assets, accumulated depreciation` | Pridedate ilgalaikio turto vienetą | Iki šiol priskaičiuotas nusidėvėjimas (neigiama suma) |
| `Intangible assets, at cost` | Pridedate nematerialiojo turto vienetą | Tai, kiek sumokėjote už nematerialųjį turtą |
| `Intangible assets, accumulated amortization` | Pridedate nematerialiojo turto vienetą | Iki šiol priskaičiuota amortizacija |
| `Investments` | Pridedate investiciją | Investicijos rinkos verte |
| `Special Accounts` | Pridedate specialią sąskaitą | Specialių sąskaitų, priskirtų numatytajai suminei sąskaitai, suma |
| `Billable time` | Užregistruojate apmokamą laiką | Atliktas darbas, už kurį sąskaita faktūra dar neišrašyta |
| `Billable expenses` | Įjungiate apmokestinamas išlaidas | Išlaidos, kurios bus perrašytos klientams |
| `Withholding tax receivable` | Įjungiate ją per `Settings` → `Withholding tax` | Klientų išskaičiuotas mokestis, kol laukiama pažymų |
| `Withholding tax` | Užregistruojate išskaičiuojamojo mokesčio kvitą | Pažymomis patvirtintas išskaičiuotas mokestis, kurį galite įskaityti |

## Balansas: įsipareigojimai

| Sąskaita | Atsiranda, kai | Kas joje apskaitoma |
|---|---|---|
| `Accounts payable` | Pridedate tiekėją | Tai, ką esate skolingi tiekėjams |
| `Tax payable` | Pridedate mokesčio kodą su tarifu, priskirtą numatytajai sąskaitai | Surinktas mokestis atėmus sumokėtą mokestį: tai, ką esate skolingi mokesčių administratoriui |
| `Employee clearing account` | Pridedate darbuotoją | Tai, ką esate skolingi darbuotojams arba jie skolingi jums |
| `Expense claims` | Pridedate išlaidų paraiškų mokėtoją | Tai, ką esate skolingi žmonėms, apmokėjusiems verslo išlaidas |
| `Withholding tax payable` | Įjungiate ją per `Settings` → `Withholding tax` | Mokestis, kurį išskaičiavote iš tiekėjų ir esate skolingi mokesčių administratoriui |
| `Interdivisional loan` | Pridedate skyrių | Tai, ką skyriai skolingi vieni kitiems. Visos įmonės mastu suma lygi nuliui |

## Balansas: nuosavas kapitalas

| Sąskaita | Atsiranda, kai | Kas joje apskaitoma |
|---|---|---|
| `Retained earnings` | Visada | Visas iki šiol sukauptas pelnas ir nuostoliai, taip pat pradinių likučių priešpriešiniai įrašai ir tiesioginiai įrašai |
| `Capital Accounts` | Pridedate kapitalo sąskaitą | Savininkų dalys |
| `Inter Account Transfers` | Pridedate banko arba grynųjų pinigų sąskaitą | Tarpinė sąskaita pervedimams, užregistruotiems kaip atskiri mokėjimai ir įplaukos. Jos likutis turi būti lygus nuliui |
| `Suspense` | Visada, bet rodoma tik tada, kai turi likutį | Sumos, kurių Manager negalėjo niekur priskirti. Jos likutis turi būti lygus nuliui |

## Pelnas ir nuostoliai: pajamos

| Sąskaita | Atsiranda, kai | Kas joje apskaitoma |
|---|---|---|
| `Inventory - sales` | Pridedate atsargų prekę | Atsargų prekių pardavimai |
| `Billable time - invoiced` | Užregistruojate apmokamą laiką | Laikas, už kurį išrašytos sąskaitos faktūros |
| `Billable time - movement` | Užregistruojate apmokamą laiką | Užregistruotas laikas atėmus laiką, už kurį išrašytos sąskaitos faktūros arba kuris nurašytas |
| `Billable expenses - invoiced` | Įjungiate apmokestinamas išlaidas | Klientams perrašytos išlaidos |
| `Late payment fees` | Užregistruojate delspinigius | Klientams priskaičiuoti delspinigiai |
| `Investment gains (losses)` | Pridedate investiciją | Investicijų rinkos vertės pokytis |

## Pelnas ir nuostoliai: išlaidos

| Sąskaita | Atsiranda, kai | Kas joje apskaitoma |
|---|---|---|
| `Inventory - cost` | Pridedate atsargų prekę | Parduotų atsargų prekių savikaina |
| Inventoriaus nurašymai | Užregistruojate atsargų nurašymą | Nurašytų atsargų savikaina |
| `Billable expenses - cost` | Įjungiate apmokestinamas išlaidas | Klientams perrašytų išlaidų savikaina |
| `Fixed assets - depreciation` | Pridedate ilgalaikio turto vienetą | Laikotarpio nusidėvėjimas |
| `Fixed assets - loss on disposal` | Perleidžiate arba nurašote ilgalaikio turto vienetą | Perleisto arba nurašyto turto balansinė vertė atėmus gautas pajamas |
| `Intangible assets - amortization` | Pridedate nematerialiojo turto vienetą | Laikotarpio amortizacija |
| `Intangible assets - loss on disposal` | Perleidžiate arba nurašote nematerialiojo turto vienetą | Perleisto arba nurašyto nematerialiojo turto balansinė vertė atėmus gautas pajamas |
| `Foreign exchange gains (losses)` | Pridedate užsienio valiutą | Valiutų kursų pelnas ir nuostoliai, realizuoti ir nerealizuoti |
| `Rounding expense` | Pardavimo sąskaitoje faktūroje naudojate parinktį `Rounding` | Apvalinimo skirtumai |

## Kontrolinės sąskaitos ir jų pasirinktiniai variantai

Daugelis anksčiau išvardytų balanso sąskaitų yra kontrolinės sąskaitos: viena eilutė, kurioje sumuojama pagalbinė knyga. Kiekvienos rūšies papildomų sąskaitų galite sukurti per `Settings` → `Control Accounts` ir priskirti joms įrašus. Kai numatytosios sąskaitos nebenaudoja niekas, ji išnyksta. Žr. [Suminės sąskaitos](/accountants/control-accounts/).

## Sąskaitos, kurias sukuriate patys

Visa kita: jūsų paslaugų pardavimo sąskaitos, visos įprastos išlaidos, paskolos, įstatinis kapitalas, sukauptos sąnaudos ir išankstiniai apmokėjimai. Žr. [Sąskaitų planas](/accountants/chart-of-accounts/).
