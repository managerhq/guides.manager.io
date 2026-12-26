---
title: "Naudotojai ir teisės"
description: "Serverio ir debesijos leidimuose kiekvienam žmogui suteikite atskirą prisijungimą ir nuspręskite, ką jis gali matyti ir daryti."
sourceHash: "51271923cc98"
---
Darbalaukio leidime yra vienas naudotojas, kuris gali viską, o prisijungti nereikia. Skirtukas `Users` ten tik praneša, kad darbui keliems naudotojams reikia serverio arba debesijos leidimo.

**Serverio ir debesijos leidimuose** kiekvienas žmogus turi savo naudotojo vardą ir slaptažodį, o jūs nusprendžiate, ką kiekvienas gali matyti.

## Du vaidmenys

| Vaidmuo | Gali |
|---|---|
| `Administrator` | Matyti visas įmones. Pridėti ir šalinti įmones. Pridėti, keisti ir šalinti naudotojus |
| `Restricted user` | Matyti tik jūsų priskirtas įmones, o kiekvienoje iš jų tik tai, ką leidžiate |

Administratorių turėkite kuo mažiau.

Naudotojas, kurio naudotojo vardas yra „administrator“, yra integruotas. Jis visada yra ir visada yra administratorius. Kiti administratoriai, kuriuos pridedate patys, turi tokias pačias galias.

::: warning Administratoriai mato visas įmones
Jei viename serveryje ar vienoje debesijos paskyroje tvarkote kelių tarpusavyje nesusijusių klientų apskaitą, nedarykite kliento darbuotojų administratoriais: jie matytų kitus jūsų klientus. Už įmonę atsakingam žmogui parinkite vaidmenį `Restricted user`, priskirkite tik tą įmonę ir suteikite jai prieigos tipą `Full access`.
:::

## Naudotojo pridėjimas

1. Viršutinėje juostoje spustelėkite `Users`.
2. Spustelėkite `New User`.

| Laukas | Ką įvesti |
|---|---|
| `Name` | Žmogaus vardas |
| `Email address` | Reikalingas slaptažodžiui atkurti el. paštu |
| `Username` | Tai, ką žmogus įveda prisijungdamas. Saugomas mažosiomis raidėmis |
| `Password` | Pirmasis slaptažodis. Naudotojas gali jį pasikeisti |
| `Role` | `Administrator` arba `Restricted user` |
| `Businesses` | Apribotam naudotojui: kurias įmones jis gali atverti |
| `Enforce multi-factor authentication` | Prisijungiant reikalaujama kodo iš autentifikavimo programėlės |

3. Spustelėkite `Create`.

Apribotas naudotojas, kuriam priskirta įmonė, gali ją atverti, bet viduje nieko nemato, kol nenustatote jo teisių.

Naudotojas nebūtinai yra vienas žmogus. Komanda, kuri dalijasi pareigomis, gali dalytis ir vienu prisijungimu, bet tada `History` neparodys, kuris iš jų padarė pakeitimą.

## Teisių nustatymas

Ekrane `Users` po naudotojo vardu spustelėkite įmonę. Arba pačioje įmonėje eikite į `Settings` → `User Permissions`.

Pasirinkite lauko `Access type` reikšmę:

| Prieigos tipas | Suteikia |
|---|---|
| `Full access` | Viską toje įmonėje, įskaitant `Backup`, `History`, `Rename` ir `Customize` |
| `Custom access` | Tik tai, ką pažymite |

Pasirinkę `Custom access`, žymite atskirus **skirtukus**, atskiras **ataskaitas** ir atskirus **nustatymus**. Kiekvienam skirtukui pasirenkate lygį:

| Lygis | Naudotojas gali |
|---|---|
| `View` | Žiūrėti |
| `View, Create` | Žiūrėti ir pridėti |
| `View, Create, Update` | Žiūrėti, pridėti ir keisti |
| `View, Create, Update, Delete` | Viską tame skirtuke |

Jei suteikiate prieigą prie skirtuko `Bank and Cash Accounts`, galite dar ir apriboti naudotoją tik tam tikromis sąskaitomis.

### Kas gali nustatyti teises

Administratoriai ir bet kuris apribotas naudotojas, kurio prieigos prie įmonės tipas yra `Full access`. Toks naudotojas valdo visą įmonę, taip pat ir kitų jos naudotojų teises, pasirinkęs `Settings` → `User Permissions`: reikia spustelėti `New User Permissions` ir lauke `Username` tiksliai įvesti žmogaus naudotojo vardą. Tačiau jis negali kurti naudotojų ir priskirti jiems įmonių. Tai gali tik administratorius.

Teisės laikomos pačioje įmonėje, susietos su naudotojo vardu. Galite jas parengti dar prieš priskiriant įmonę naudotojui. Jos įsigalioja, kai administratorius ją priskiria.

Naudotojas, kurio prieigos tipas yra `Custom access`, negali atverti ekrano `User Permissions`. Jei pilną prieigą turintis naudotojas pakeičia savo prieigą į `Custom access`, pats jos atgal pakeisti nebegali. Tai turi padaryti administratorius.

### Pavyzdžiai

| Asmuo | Teisės |
|---|---|
| Pardavimų asistentas, išrašantis sąskaitas faktūras | `Customers`: Peržiūra, Kurti, Atnaujinti. `Sales Invoices` ir `Sales Quotes`: Peržiūra, Kurti, Atnaujinti. Daugiau nieko |
| Sandėlio darbuotojas | `Inventory Items`: Peržiūra. `Delivery Notes`, `Goods Receipts`, `Inventory Transfers`: Peržiūra, Kurti |
| Gamybos vadovas | `Inventory Items`: Peržiūra. `Production Orders`: Peržiūra, Kurti |
| Skolų kontrolierius, besirūpinantis, kad būtų sumokėta | `Customers` ir `Sales Invoices`: Peržiūra. `Receipts`: Peržiūra, Kurti. `Credit Notes` ir `Late Payment Fees`: Peržiūra, Kurti, Atnaujinti. Gautinų sumų pagal senumą ataskaita. Be `Summary` |
| Žmogus, tvarkantis darbuotojų duomenis | Tik `Employees` |
| Buhalteris, vedantis kasdienę apskaitą | Dauguma skirtukų su teisėmis Peržiūra, Kurti, Atnaujinti, Panaikinti. Ataskaitos. Be `Settings` → `Lock Date` |
| Jūsų buhalteris | `Full access` |
| Savininkas, kuris nori tik pasižiūrėti | `Summary` ir ataskaitos: Peržiūra |

Lygis `View, Create` be teisės `Update` tinka įrašams, kurių įvedus nebederėtų keisti, pavyzdžiui, įplaukoms: žmogus gali pridėti įplauką, bet ją pataisyti turi paprašyti kito. Jautrius skirtukus, tokius kaip `Capital Accounts` ir `Payslips`, galima palikti savininkams.

Žmogus, neturintis prieigos prie skirtuko, to skirtuko nemato. Žmogus, neturintis prieigos prie `Summary` ir ataskaitų, negali matyti jūsų pelno.

## Patikrinkite, ką mato naudotojas

Ekrane `Users` mygtukas `Impersonate` prijungia jus kaip tą naudotoją, kad pamatytumėte lygiai tai, ką mato jis. Norėdami grįžti į savo paskyrą, atsijunkite.

## Prisijungimas

Naudotojai nueina jūsų serverio arba debesijos paskyros adresu, įveda naudotojo vardą, spustelėja `Next`, tada įveda slaptažodį ir spustelėja `Login`.

### Kelių veiksnių autentifikavimas

Kai pažymėta parinktis `Enforce multi-factor authentication`, kitą kartą prisijungiančiam naudotojui parodomas QR kodas. Jis nuskaito jį autentifikavimo programėle savo telefone. Nuo tada prisijungiant reikia ir šešiaženklio kodo iš programėlės.

Įjunkite jį bent administratoriams.

### Slaptažodžiai

- Naudotojai savo slaptažodį pasikeičia viršutinėje juostoje spustelėję savo vardą.
- Administratorius ekrane `Users` gali nustatyti naują slaptažodį bet kuriam naudotojui.
- Serverio leidime prisijungimo ekrane atsiranda nuoroda `Forgot password?`, jei serveris sukonfigūruotas siųsti el. laiškus. Žr. [Serverio leidimas](/admin/server-edition/).

## Kai kas nors išeina

Panaikinkite jo naudotoją ekrane `Users` arba pakeiskite jo slaptažodį. Tai, ką jis įvedė, lieka, o `History` prie tų įrašų ir toliau rodo jo vardą.

## Kas ką padarė

`History`, kurią rasite kiekvienos įmonės viršuje dešinėje, registruoja kiekvieną sukūrimą, pakeitimą ir panaikinimą su naudotojo vardu ir laiku. Žr. [Istorija, naujinimai ir priežiūra](/admin/history-and-updates/).

## Jūsų logotipas prisijungimo ekrane

Ekrane `Users` paveikslėlio mygtuku, esančiu šalia `New User`, galite įkelti logotipą, rodomą prisijungimo puslapyje. Failas turi būti PNG formato ir mažesnis nei 1 MB.

Visam diegimui skirtas vienas prisijungimo logotipas. Jį mato kiekvienas kiekvienos įmonės naudotojas, todėl apskaitos įmonė, kurios serveryje dirba jos klientai, gali ten rodyti savo logotipą. Jis niekaip nesusijęs su logotipu, spausdinamu įmonės dokumentuose: šis nustatomas pasirinkus `Settings` → `Business Details`.

## Klientai, peržiūrintys savo sąskaitas faktūras

Tai kita funkcija: klientų portalas. Žr. [Klientai](/sales/customers/).
