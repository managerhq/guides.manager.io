---
title: "Atsargų problemos ir kaip jas išspręsti"
navTitle: "Atsargų problemos"
description: "Neigiami kiekiai, nulinė pardavimo savikaina, likutis sąskaitoje „Neigiamos atsargos išvalymas“ ir kiekiai, kurie niekada nemažėja."
sourceHash: "2d39c5898243"
---
Dauguma atsargų problemų kyla dėl vienos iš trijų priežasčių: dokumentai įvesti netinkama tvarka, žymimasis langelis „taip pat veikia kaip“ arba pasenusios vieneto savikainos. Šiame puslapyje išvardyti požymiai ir kiekvieno jų sprendimas.

## „Turimas kiekis“ niekada nemažėja (arba niekada nedidėja)

**Požymis.** Parduodate jau kelis mėnesius, o `Qty on hand` nesikeičia. `Qty to deliver` yra didelis.

**Priežastis.** Jūsų pardavimo sąskaitose faktūrose nepažymėta `Also acts as delivery note`, o pristatymo aktų neįvedate. Tas pats pirkimų pusėje: `Qty to receive` yra didelis, nes pirkimo sąskaitose faktūrose nepažymėta `Also acts as goods receipt`.

**Sprendimas.**

1. Ateičiai pažymėkite langelį lange `Form Defaults` skirtukuose `Sales Invoices` ir `Purchase Invoices`.
2. Esamoms sąskaitoms faktūroms tuose skirtukuose naudokite `Batch Update`, kad langelį pažymėtumėte visose iš karto. Žr. [Sąrašai ir masiniai įrankiai](/customize/lists-and-bulk-tools/).

Žr. [Kiekiai, kuriuos seka Manager](/inventory/quantities/).

## Pardavimo savikaina lygi nuliui arba pelnas atrodo per didelis

**Požymis.** `Inventory - cost` lygi nuliui arba gerokai per maža. `Inventory Profit Margin` rodo beveik 100% maržą.

**Priežastis.** Prekės neturi vieneto savikainos arba vieneto savikainos pasenusios.

**Sprendimas.** Paleiskite `Inventory Cost Correction`: `Settings` → `Inventory Unit Costs` → `Inventory Cost Correction`, tada `Apply Changes`. Žr. [Atsargų savikainos skaičiavimas](/inventory/costing/).

## „Priklausantis kiekis“ arba „Turimas kiekis“ yra neigiamas

**Požymis.** Kiekis yra mažesnis už nulį ir rodomas raudonai.

**Priežastis.** Pagal jūsų įrašus pardavėte arba pristatėte daugiau, nei kada nors pirkote ar gavote. Manager tai leidžia, nes gyvenime pardavimas dažnai įvedamas anksčiau už pirkimą. Įprastos priežastys:

| Priežastis | Sprendimas |
|---|---|
| Pirkimas dar neįvestas | Įveskite jį |
| Pirkimo data vėlesnė už pardavimo datą | Pataisykite datą |
| Pirkimas įvestas kitai prekei | Atidarykite pirkimą redaguoti ir pasirinkite tinkamą prekę |
| Pardavimas įvestas du kartus | Ištrinkite dublikatą |
| Atsargų buvo dar prieš pradedant naudoti Manager | Įveskite prekės pradinį likutį |
| Nesutampa vienetai: pirkta dėžėmis, parduota po vieną | Nuosekliai naudokite vieną vienetą arba perskaičiuokite gamybos užsakymu |

Spustelėkite kiekį, kad pamatytumėte operacijas datų tvarka ir rastumėte, kur jis pirmą kartą tapo neigiamas.

::: note Prekių, kurių dar neturite, pardavimas už grynuosius
Įplauka visada iš karto nuima prekes nuo lentynos. Jei priimate apmokėjimą už tai, ko atsargose nėra, prekės kiekis tampa neigiamas, o stulpelyje `Qty to deliver` neatsiranda nieko, kas primintų, kad klientas vis dar laukia. Patys pasižymėkite, ką esate skolingi. Arba pardavimą užregistruokite kaip pardavimo sąskaitą faktūrą be `Also acts as delivery note` ir tos sąskaitos faktūros įplauką: tada prekės rodomos stulpelyje `Qty to deliver`, kol jas perduosite.
:::

## Likutis sąskaitoje „Neigiamos atsargos išvalymas“

**Požymis.** Skirtuke `Summary` rodomas sąskaitos, pavadintos `Negative inventory clearing`, likutis.

**Kas tai.** Kai prekės priklausantis kiekis yra nulinis arba neigiamas, lentynoje nėra nieko, ką sąskaita `Inventory on hand` galėtų įvertinti. Bet kokia savikainos suma, vis dar priskirta prekei, rodoma sąskaitoje `Negative inventory clearing`, kad `Inventory on hand` visada rodytų tik tų atsargų vertę, kurios jums iš tikrųjų priklauso.

Likutis joje reiškia: šių prekių kiekis yra nulinis arba mažesnis, o jų savikaina dar nesutvarkyta.

**Sprendimas.**

1. Spustelėkite likutį. Manager išvardija susijusias prekes.
2. Pašalinkite priežastį: paprastai tai trūkstamas arba pavėluotas pirkimas, kaip lentelėje aukščiau.
3. Spustelėkite `Recalculate`, kad paleistumėte `Inventory Cost Correction`.

Kai prekės atsargų vėl yra ir jos savikaina perskaičiuota, likutis išnyksta savaime.

Jei lieka nedidelė suma prekės, kurios nebelaikote, tame pačiame lange yra mygtukas `New Journal Entry`. Jis parengia įrašą, kuriuo pasirinkti likučiai perkeliami į `Inventory - cost`.

## „Iš viso, galutinė suma“ skirtuke „Inventorius“ nesutampa su balansu

**Patikrinkite.**

- `Negative inventory clearing`: ten esančios sumos neįeina į `Inventory on hand`.
- Savo sukurtos suminės sąskaitos: kitai suminei sąskaitai priskirtos prekės yra kitoje balanso eilutėje.
- Datos: skirtukas rodo šiandienos padėtį, o jūsų balansas gali būti sudarytas kitai datai.

`Reports` → `Inventory Value Summary` suderina kiekvienos prekės vertę laikotarpio pradžioje, judėjimą ir vertę laikotarpio pabaigoje.

## Prekės vidutinė savikaina atrodo neteisinga

Spustelėkite prekės `Total cost` arba `Qty owned`, kad pamatytumėte visas operacijas su jų sumomis.

| Ką matote | Reikšmė |
|---|---|
| Pirkimas su kiekiu, bet be sumos, arba su suma, bet be kiekio | Neteisingai įvesta eilutė. Pataisykite dokumentą |
| Pirkimas užsienio valiuta su keista verte | Tos sąskaitos faktūros valiutos kursas neteisingas |
| Pirkimo sąskaita faktūra, kurioje kainos nurodytos su mokesčiu, bet nėra mokesčio kodo | Mokestis įtrauktas į savikainą |
| Artimomis datomis pardavimai įkainoti labai skirtingomis vieneto savikainomis | Vieneto savikainos buvo įvestos ranka arba seniai reikėjo paleisti koregavimą. Paleiskite `Inventory Cost Correction` |

## Pakeičiau seną pirkimą, o pardavimo savikaina nepasikeitė

Vieneto savikainos atnaujinamos tik tada, kai paleidžiate `Inventory Cost Correction`. Paleiskite.

Jei laikotarpis užrakintas, jo vieneto savikainos nebus pakeistos. Žr. [Užrakinimo data](/accountants/lock-date/).

## Negaliu ištrinti atsargų prekės

Ji naudojama bent viename dokumente. Manager juos išvardija. Vietoj to prekėje pažymėkite `Inactive`: ji dingsta iš sąrašų, o jos istorija išlieka.
