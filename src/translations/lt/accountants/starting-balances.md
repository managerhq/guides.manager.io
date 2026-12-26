---
title: "Pradiniai likučiai"
description: "Kaip perkelti jau veikiančią įmonę į Manager. Pradžios datos pasirinkimas ir to, ką tą dieną turėjote ir buvote skolingi, įvedimas."
sourceHash: "54928ee58f72"
---
Visiškai nauja įmonė neturi ko perkelti: šį vadovą praleiskite. Jau veikianti įmonė tą dieną, kai pradeda naudoti Manager, turi banko likučių, neapmokėtų sąskaitų faktūrų, atsargų, įrangos ir skolų. Tai jos pradiniai likučiai. Manager ekrane jie vadinami „Pradiniai balansai“.

## Pasirinkite pradžios datą

Pasirinkite dieną, nuo kurios visos operacijos bus vedamos į Manager. Lengviausia rinktis pirmąją finansinių metų dieną, nes skaičius galite paimti iš praėjusių metų baigiamojo balanso. Tinka ir pirmoji bet kurio mėnesio diena.

Jūsų pradiniai likučiai yra likučiai **ankstesnės dienos pabaigoje**.

Lauko pradžios datai Manager neturi. Pradiniai likučiai tiesiog dedami anksčiau už visas datuotas operacijas. Pradžios datos laikotės neįvesdami įprastų operacijų, datuotų anksčiau už ją.

## Kur įvedami pradiniai likučiai

Eikite į `Settings` → `Starting Balances`. Ekrane išvardytos skiltys kiekvienai sąskaitų rūšiai, kuri gali turėti pradinį likutį. Atverkite skiltį ir spustelėkite `New Starting Balance`.

| Skiltis | Ką įvedate |
|---|---|
| `Bank and Cash Accounts` | Sąskaitą ir jos `Cleared balance`: banko išrašo likutį pradžios momentu |
| `Sales Invoices` | Sąskaitai faktūrai, kuri iki pradžios buvo iš dalies apmokėta: sąskaitą faktūrą ir `Partial payment` |
| `Purchase Invoices` | Tą patį tiekėjų sąskaitoms faktūroms |
| `Inventory Items` | Kiekvienos prekės kiekius ir `Average cost` |
| `Fixed Assets` | Kiekvieno turto vieneto `Acquisition cost` ir `Accumulated depreciation` |
| `Intangible Assets` | Įsigijimo kainą ir sukauptą amortizaciją |
| `Investments` | Kiekį ir `Market price` |
| `Employees` | Ar likutis yra `Debit`, ar `Credit`, ir sumą |
| `Capital Accounts` | `Debit` arba `Credit` ir sumą |
| `Special Accounts` | `Debit` arba `Credit` ir sumą |
| `Balance Sheet Accounts` | Sąskaitoms, kurias sukūrėte patys: `Debit` arba `Credit` ir sumą |
| `Exchange Rates` | Kiekvienos užsienio valiutos kursą pradžios momentu |

Pajamų ir išlaidų sąskaitos pradinių likučių neturi. Jos prasideda nuo nulio.

::: tip Debetas ar kreditas?
Turtas yra debetas. Įsipareigojimai ir nuosavas kapitalas yra kreditas. Taigi paskola, kurią esate skolingi, yra kreditas. Darbo užmokestis, kurį esate skolingi darbuotojui, yra kreditas. Pinigai, kuriuos darbuotojas skolingas jums, yra debetas.
:::

## Banko sąskaitos

Lauke `Cleared balance` įveskite likutį, rodomą banko išraše dienos prieš jūsų pradžios datą pabaigoje.

Jei jūsų išrašyti čekiai ar įnešti pinigai išraše dar nebuvo matomi, kiekvieną įveskite kaip įprastą mokėjimą arba įplauką, datuotą jo išrašymo ar įnešimo dieną, ir palikite laukiantį. Žr. [Banko sąskaitos suderinimas](/banking/reconciliation/).

Kad pasitikrintumėte, pažiūrėkite į skirtuką `Bank and Cash Accounts`. Stulpelis `Cleared balance` turi sutapti su išrašu, o stulpelis `Actual balance` – su likučiu jūsų senojoje apskaitoje; skirtumą sudaro stulpeliai `Pending deposits` ir `Pending withdrawals`.

## Klientai ir tiekėjai

Vieno bendro kliento „pradinio likučio“ nėra. Manager turi žinoti, kurios sąskaitos faktūros neapmokėtos, kad būtų galima sugretinti mokėjimus ir kad išrašai bei skolų senėjimo ataskaitos būtų teisingi.

1. Kiekvieną sąskaitą faktūrą, kuri pradžios momentu buvo neapmokėta, sukurkite skirtuke `Sales Invoices` su jos **pirmine** išrašymo data, apmokėjimo terminu ir numeriu.
2. Jei sąskaita faktūra buvo iš dalies apmokėta, eikite į `Settings` → `Starting Balances` → `Sales Invoices`, spustelėkite `New Starting Balance`, pasirinkite sąskaitą faktūrą ir lauke `Partial payment` įveskite jau gautą sumą.

Tą patį padarykite tiekėjams skirtuke `Purchase Invoices`.

Klientas, kuris buvo sumokėjęs jums iš anksto arba kuriam buvote skolingi grąžinti pinigus, įvedamas kaip kreditinė sąskaita.

::: warning Senos sąskaitos faktūros ir šių metų pelnas
Sąskaitos faktūros, datuotos anksčiau už jūsų pradžios datą, pajamos priskiriamos tai ankstesnei datai. Jei jūsų skirtukas `Summary` rodo visą laiką, šios pajamos įskaičiuojamos į pelno skaičių. Kad jų nebūtų, nustatykite santraukos laikotarpį pagal dabartinius finansinius metus: skirtuke `Summary` spustelėkite `Edit`, pažymėkite `Show balances for specified period` ir nustatykite datas. Žr. [Skirtukas „Santrauka“](/reports/summary/).
:::

## Atsargos

Kiekvienai prekei skiltyje `Settings` → `Starting Balances` → `Inventory Items`:

1. Pasirinkite prekę lauke `Inventory Item`.
2. Pažymėkite `Qty on hand` ir įveskite kiekį kiekvienoje vietoje.
3. Jei buvote nupirkę prekių, kurios dar nebuvo atvežtos, pažymėkite `Qty to receive` ir įveskite jas pagal tiekėją. Jei buvote pardavę prekių, kurių dar nebuvote perdavę, pažymėkite `Qty to deliver` ir įveskite jas pagal klientą.
4. Lauke `Average cost` įveskite vidutinę vieneto kainą. Manager parodo reikšmes `Qty owned` ir `Total cost`.

Tada pridėkite prekei vieneto kainą, kad pirmieji pardavimai turėtų savikainą: žr. [Atsargų savikainos skaičiavimas](/inventory/costing/).

::: warning Senos sąskaitos faktūros taip pat keičia atsargas
Neapmokėta sąskaita faktūra, kurią įvedate su pirmine data, vis tiek įskaičiuoja savo atsargų prekes. Sena pardavimo sąskaita faktūra savo vienetus iš atsargų išima, o sena pirkimo sąskaita faktūra savo vienetus į atsargas įdeda – papildomai prie pradinio likučio. Todėl prekės pradinis kiekis yra kiekis **iki** šių sąskaitų faktūrų:

- prie suskaičiuoto kiekio pridėkite vienetus iš senų neapmokėtų pardavimo sąskaitų faktūrų ir
- neįtraukite vienetų iš senų neapmokėtų pirkimo sąskaitų faktūrų.

Jei prekės jau buvo perduotos arba gautos, senoje sąskaitoje faktūroje pažymėkite `Also acts as delivery note` arba `Also acts as goods receipt`. Tada patikrinkite, ar `Qty on hand` skirtuke `Inventory Items` sutampa su tuo, kas pradžios dieną iš tikrųjų buvo lentynoje.
:::

## Ilgalaikis turtas

Pirmiausia sukurkite kiekvieną turto vienetą skirtuke `Fixed Assets`. Tada skiltyje `Starting Balances` → `Fixed Assets` įveskite jo pirminę įsigijimo kainą (`Acquisition cost`) ir iki pradžios datos sukauptą nusidėvėjimą (`Accumulated depreciation`). Skirtumas yra jo balansinė vertė.

## Visa kita balanse

Paskolos, mokėtini mokesčiai, sukauptos sąnaudos, išankstiniai apmokėjimai: sukurkite sąskaitą sąskaitų plane, tada įveskite jos likutį skiltyje `Balance Sheet Accounts`.

Sąskaitai `Tax payable` paprasčiausia įvesti tai, ką pradžios momentu buvote skolingi mokesčių administratoriui, kaip šios sąskaitos kreditą.

## Kaip viskas subalansuojama

Kiekvienas pradinis likutis savo kitą pusę automatiškai užregistruoja sąskaitoje `Retained earnings`. Jums niekada nereikia įvesti balansuojančios sumos, ir niekas nėra „nesubalansuota“, kol esate pusiaukelėje.

Kai viską įvedate, `Retained earnings` yra lygi turtui, atėmus įsipareigojimus ir savininkų kapitalą pradžios momentu, – taip ir turi būti.

## Patikrinkite savo darbą

1. Atverkite `Reports` → `Balance Sheet` ir sukurkite ataskaitą, datuotą diena prieš jūsų pradžios datą.
2. Eilutė po eilutės palyginkite ją su baigiamuoju balansu iš savo senosios sistemos.
3. Palyginkite sąskaitos `Accounts receivable` sumą su savo senuoju neapmokėtų klientų sąskaitų faktūrų sąrašu, o sąskaitos `Accounts payable` – su neapmokėtomis tiekėjų sąskaitomis faktūromis.

Jei `Retained earnings` skiriasi nuo senosios sistemos, kažko trūksta arba kažkas įvesta ne toje pusėje, arba senasis balansas nesutapo. Raskite priežastį ir pataisykite tą pradinį likutį. Neregistruokite koregavimo sąskaitoje `Retained earnings`, kad priverstumėte skaičius sutapti: tai paslepia klaidą ir palieka neteisingą kitą sąskaitą.

## Jei jūsų senoji sistema gali eksportuoti bandomąjį balansą

Naudokite jį kaip kontrolinį sąrašą. Kiekviena jo balanso eilutė turi patekti į Manager per vieną iš aukščiau išvardytų skilčių. Metų pabaigos bandomojo balanso pelno (nuostolių) eilutės jau yra nepaskirstytojo pelno viduje ir neįvedamos.

Jei pradedate metų viduryje ir norite, kad šių metų pajamos ir išlaidos iki šios dienos būtų Manager, arba įveskite operacijas nuo metų pradžios, arba užregistruokite vieną žurnalo įrašą, datuotą diena prieš jūsų pradžios datą, su kiekvienos pajamų ir išlaidų sąskaitos sumomis nuo metų pradžios, subalansuotą su sąskaita `Retained earnings`.
