---
title: "Metų pabaiga ir nepaskirstytasis pelnas"
description: "Manager neturi uždarymo įrašo. Kaip veikia nepaskirstytasis pelnas, ką daryti finansinių metų pabaigoje, ir kontrolinis sąrašas."
navTitle: "Metų pabaiga"
sourceHash: "44fa56712d7b"
---
Daugelyje apskaitos sistemų metai „uždaromi“: tam tikra procedūra perkelia metų pelną į nepaskirstytąjį pelną ir nustato pajamų bei išlaidų sąskaitas į nulį. Manager tokios procedūros neturi, nes jai jos nereikia.

## Kaip tai veikia

Kiekviena suma, užregistruota pajamų arba išlaidų sąskaitoje, tą pačią akimirką įskaičiuojama ir į balanso eilutę `Retained earnings`, tai yra į nepaskirstytąjį pelną.

Taigi:

- **Balanse visada yra pelnas iki tos dienos.** Bet kurią dieną `Retained earnings` yra visas kada nors iki tos dienos užregistruotas pelnas ir nuostoliai bei viskas, kas užregistruota tiesiogiai sąskaitoje `Retained earnings`.
- **Pelno (nuostolių) ataskaita tiesiog susumuoja datų intervalą.** Nuo sausio 1 d. iki gruodžio 31 d. ji rodo tuos metus. Nauji metai prasideda nuo nulio todėl, kad paprašote kitų datų.

::: owner
Įsivaizduokite automobilį. Odometras rodo visus kada nors nuvažiuotus kilometrus: tai nepaskirstytasis pelnas. Kelionės skaitiklis rodo kilometrus nuo tada, kai paskutinį kartą nusprendėte pradėti skaičiuoti: tai pelno (nuostolių) ataskaita. Pradėti naujus metus – tai paspausti kelionės skaitiklio mygtuką. Odometrui nieko nenutinka.
:::

Skirtuke `Summary` dešinėje esanti eilutė `Net profit (loss)` jau yra kairėje esančios eilutės `Retained earnings` viduje.

## Ką Manager reiškia „perėjimas į naujus metus“

Tik viena: pakeisti datas, į kurias žiūrite.

1. Skirtuke `Summary` spustelėkite `Edit`.
2. Pažymėkite `Show balances for specified period`.
3. Lauke `From` nustatykite pirmąją naujų finansinių metų dieną.
4. Spustelėkite `Update`.

Ataskaitoms sukurkite naują ataskaitą arba nukopijuokite praėjusių metų ataskaitą ir pakeiskite jos datas.

## Kaip pamatyti metų pelną atskirai nuo ankstesnių metų

Balanse rodomas vienas `Retained earnings` skaičius. Norėdami pamatyti, iš ko jis susideda, naudokite `Reports` → `Statement of Changes in Equity`. Nepaskirstytajam pelnui ši ataskaita rodo likutį laikotarpio pradžioje, laikotarpio pelną arba nuostolį, kitus pokyčius ir likutį pabaigoje.

## Pelno perkėlimas savininkams

Kas nutinka pelnui, priklauso nuo įmonės rūšies. Niekas iš to nevyksta automatiškai.

| Įmonė | Kas paprastai vyksta | Kaip |
|---|---|---|
| Individuali veikla | Pelnas priklauso savininkui. Daugelis jį palieka sąskaitoje `Retained earnings`; kai kurie perkelia į savininko kapitalo sąskaitą | Žurnalo įrašas: debetas `Retained earnings`, kreditas `Capital Accounts` → savininkas |
| Partnerystė | Pelnas padalijamas partneriams pagal sutartį | Žurnalo įrašas: debetas `Retained earnings`, kreditas – kiekvieno partnerio kapitalo sąskaita |
| Bendrovė | Pelnas lieka sąskaitoje `Retained earnings`, kol paskelbiami dividendai | Žurnalo įrašas: debetas `Retained earnings`, kreditas – sąskaita „Mokėtini dividendai“ |

Pavyzdžiai su skaičiais pateikti vadove [Žurnalo įrašai](/accountants/journal-entries/).

## Paprastesnė sąranka individualiai veiklai

Jei esate vienintelis savininkas, visas pelnas yra jūsų, kaip ir viskas, kas yra sąskaitoje `Retained earnings`. Tada galite apsieiti visai be kapitalo sąskaitų ir metų pabaigos perkėlimų.

1. Eikite į `Settings` → `Chart of Accounts`, spustelėkite `Edit` šalia `Retained earnings` ir pervadinkite ją, pavyzdžiui, „Savininko kapitalas“.
2. Kai įnešate pinigų į įmonę, įplauką registruokite šioje sąskaitoje. Kai pinigų pasiimate, mokėjimą registruokite joje.
3. Šioms eilutėms duokite vienodą aprašymą, pavyzdžiui, „Išimtos lėšos“ ir „Įneštos lėšos“.

Tada balanse yra viena nuosavo kapitalo eilutė. Norėdami pamatyti, kiek šiais metais pasiėmėte, sukurkite metų ataskaitą `Statement of Changes in Equity`: sąskaitos pokyčiai sumuojami pagal aprašymą, todėl visos eilutės su aprašymu „Išimtos lėšos“ rodomos kaip vienas skaičius šalia metų pelno.

Tai tinka tik įmonei su vienu savininku. Kai yra partnerių ar akcininkų, reikia žinoti kiekvieno asmens dalį – tam ir skirtos [kapitalo sąskaitos](/assets/capital-accounts/).

## Metų pabaigos kontrolinis sąrašas

| Žingsnis | Vadovas |
|---|---|
| Suderinkite kiekvieną banko sąskaitą su jos išrašu metų pabaigos dieną | [Banko sąskaitos suderinimas](/banking/reconciliation/) |
| Išvalykite sąskaitą `Suspense` ir nesuskirstytas banko operacijas | [Tranzitinė sąskaita](/accountants/suspense/) |
| Peržiūrėkite ataskaitą `Aged Receivables`. Nurašykite skolas, kurios nebus sumokėtos | [Klientai](/sales/customers/) |
| Peržiūrėkite ataskaitą `Aged Payables`. Patikrinkite, ar nėra dar neįvestų tiekėjų sąskaitų faktūrų | [Tiekėjai](/purchases/suppliers/) |
| Suskaičiuokite atsargas. Nurašykite trūkumus. Paleiskite `Inventory Cost Correction` | [Atsargų savikainos skaičiavimas](/inventory/costing/) |
| Įveskite metų nusidėvėjimą | [Ilgalaikis turtas ir nusidėvėjimas](/assets/fixed-assets/) |
| Įveskite sukauptas sumas ir išankstinius apmokėjimus | [Žurnalo įrašai](/accountants/journal-entries/) |
| Įveskite metų pabaigos dienos valiutų kursus, jei turite užsienio valiutų | [Valiutų nustatymas](/currencies/setup/) |
| Sutikrinkite sąskaitą `Tax payable` su savo mokesčių deklaracijomis | [Mokesčių ataskaitos](/tax/tax-reports/) |
| Parenkite pelno (nuostolių) ataskaitą, balansą ir bandomąjį balansą | [Finansinės ataskaitos](/reports/financial-statements/) |
| Padarykite atsarginę kopiją ir ją išsaugokite | [Atsarginės kopijos ir atkūrimas](/admin/backup/) |
| Nustatykite užrakinimo datą – metų pabaigos dieną | [Užrakinimo data](/accountants/lock-date/) |
| Perkelkite skirtuko `Summary` laikotarpį į naujus metus | Aprašyta aukščiau |
