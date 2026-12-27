---
title: "Klientai"
description: "Įtraukite asmenis ir įmones, kuriems parduodate skolon, sužinokite, kiek kiekvienas iš jų skolingas, ir siųskite ataskaitas klientams."
sourceHash: "810b109ce1fd"
---
Klientas programoje Manager yra tas, kuriam išrašote sąskaitas faktūras ir kuris sumoka vėliau. Tam, kas sumoka iš karto, kliento kortelės nereikia: užregistruokite [įplauką](/banking/receipts-and-payments/) ir įrašykite mokėtojo vardą.

Skirtuką `Customers` įjunkite spustelėję `Customize`.

## Kliento įtraukimas

Atidarykite skirtuką `Customers`, spustelėkite `New Customer`, užpildykite formą ir spustelėkite `Create`.

| Laukas | Paskirtis |
|---|---|
| `Name` | Kliento vardas arba pavadinimas, spausdinamas dokumentuose |
| `Code` | Neprivalomas. Rinkdamiesi klientą galite įvesti kodą vietoj pavadinimo |
| `Credit limit` | Didžiausia suma, kurią sutinkate leisti klientui būti skolingam. Manager rodo, kiek kredito dar liko. Išrašyti sąskaitų faktūrų virš limito programa netrukdo |
| `Currency` | Rodomas, jei naudojate užsienio valiutas. Tada visi šio kliento pasiūlymai, užsakymai, sąskaitos faktūros ir kreditinės sąskaitos būna ta valiuta |
| `Billing address` | Automatiškai įrašomas į pasiūlymus, užsakymus, sąskaitas faktūras ir kreditines sąskaitas |
| `Delivery address` | Įrašomas į pristatymo aktus. Rodomas, jei naudojate skirtuką `Delivery Notes` |
| `Email` | Naudojamas, kai dokumentą klientui siunčiate el. paštu |
| `Division` | Rodomas, jei naudojate skyrius |
| `Control account` | Rodomas, jei klientams sukūrėte savo sumines sąskaitas |
| `Autofill` → `Sales Invoice` → `Due date` | Mokėjimo sąlygos šiam klientui, pavyzdžiui, `Net` 30 `Days`. Naujos šio kliento sąskaitos faktūros iš karto turi šias sąlygas |
| `Autofill` → `Billable Time` → `Hourly rate` | Rodomas, jei naudojate apmokamą laiką |
| `Inactive` | Paslepia klientą sąrašuose. Istorija išsaugoma |

::: tip Kam praverčia kodai
Laukas `Code` padeda atskirti du klientus tuo pačiu pavadinimu. Be to, kiekvieną didelio kliento padalinį ar filialą galite sukurti kaip atskirą klientą, turintį savo sąskaitas faktūras ir savo likutį.
:::

Visa kita, ką norite žinoti apie klientą, pavyzdžiui, pristatymo maršrutą ar pardavimo regioną, saugokite [pasirinktiniame lauke](/customize/custom-fields/).

Naujas klientas nieko neskolingas. Jei klientas jau buvo jums skolingas, kai pradėjote naudoti Manager, įveskite jo neapmokėtas sąskaitas faktūras: žr. [Pradiniai likučiai](/accountants/starting-balances/).

## Kliento pašalinimas

Klientą galima ištrinti tik tol, kol su juo niekas nesusieta: spustelėkite `Edit`, tada `Delete`. Kai klientas jau turi sąskaitų faktūrų ar kitų operacijų, Manager atsisako jį ištrinti ir išvardija, kas su juo susieta. Tokiu atveju pažymėkite `Inactive`. Jei klientas sugrįžta, žymėjimą nuimkite.

## Kaip skaityti sąrašą

Stulpelius pasirinkite spustelėję `Edit columns`. Naudingiausi:

| Stulpelis | Reikšmė |
|---|---|
| `Accounts receivable` | Kiek klientas jums skolingas dabar, jo valiuta. Spustelėję pamatysite operacijas, iš kurių susidaro ši suma |
| `Status` | `Paid`, kai likutis lygus nuliui, `Unpaid`, kai klientas skolingas jums, `Overpaid`, kai jūs skolingi klientui |
| `Available credit` | `Credit limit` minus `Accounts receivable`. Tuščias, jei limitas nenustatytas |
| `Uninvoiced` | Klientui skirtas apmokamas laikas ir jam perrašomos išlaidos, už kuriuos sąskaitos faktūros dar neišrašėte. Spustelėkite, kad ją išrašytumėte |
| `Qty to deliver` | Prekės, už kurias klientui išrašėte sąskaitą faktūrą, bet kurių dar nepristatėte |
| `Qty to invoice` | Prekės, kurias klientui pristatėte, bet už kurias sąskaitos faktūros dar neišrašėte |
| `Withholding tax receivable` | Mokestis, kurį klientas išskaičiavo iš mokėjimų ir dėl kurio dar laukiate pažymos |
| `Sales Invoices`, `Sales Orders`, `Sales Quotes`, `Credit Notes`, `Delivery Notes`, `Receipts` | Kiek kiekvienos rūšies dokumentų turi klientas. Spustelėję skaičių pamatysite juos |

Stulpelio `Accounts receivable` suma yra jūsų balanso eilutė `Accounts receivable`.

## Klientas, kuriam esate skolingi

`Overpaid` ir neigiama suma stulpelyje `Accounts receivable` reiškia, kad jūs esate skolingi klientui. Taip nutinka, kai:

- klientas sumokėjo avansą anksčiau, nei išrašėte sąskaitą faktūrą,
- klientas sumokėjo du kartus arba per daug, arba
- kreditinę sąskaitą išrašėte jau po to, kai klientas sumokėjo.

Ši permoka automatiškai panaudojama kitai kliento sąskaitai faktūrai. Jei norite pinigus grąžinti, žr. [Kreditinės sąskaitos ir pinigų grąžinimas](/sales/credit-notes/).

## Ataskaitos klientams

Kliento ataskaita yra suvestinė, kurią siunčiate klientui, kad primintumėte, kiek jis skolingas. Jų yra dvi rūšys, abi rasite skirtuke `Reports`:

| Ataskaita | Ką rodo | Kada naudoti |
|---|---|---|
| `Customer Statements (Unpaid Invoices)` | Kiekvieną neapmokėtą sąskaitą faktūrą su apmokėjimo terminu ir likučiu | Kai raginate sumokėti |
| `Customer Statements (Transactions)` | Visas laikotarpio sąskaitas faktūras, kreditines sąskaitas ir mokėjimus su kaupiamuoju likučiu | Kai klientas nori sutikrinti savo įrašus su jūsiškiais |

Spustelėkite ataskaitą, tada `New Report`, pasirinkite klientą ir datas ir spustelėkite `Create`. Ataskaitą galite išspausdinti (`Print`), išsaugoti kaip `PDF` arba išsiųsti el. paštu (`Email`).

Kliento ataskaita jūsų apskaitai neturi jokios įtakos. Sandorių ataskaitoje sąskaitos faktūros rodomos debete (kliento skola didėja), o mokėjimai rodomi kredite (kliento skola mažėja).

::: note Iš karto apmokėtų pardavimų ataskaitose nėra
Kliento ataskaita rodo tai, kas perėjo per kliento `Accounts receivable` likutį. Pardavimas, užregistruotas tik kaip įplauka į pajamų sąskaitą, šio likučio niekada nepalietė, todėl ataskaitoje jo nėra, net jei lauke `Paid by` pasirinkote šį klientą.
:::

## Kas jums skolingas ir kiek vėluoja

`Reports` → `Aged Receivables` pateikia neapmokėtas sąskaitas faktūras pagal tai, kiek jos pradelstos. Peržiūrėkite šią ataskaitą kas savaitę. Žr. [Visos ataskaitos](/reports/all-reports/).

## Klientų portalas

Serverio ir debesijos leidimuose galite leisti klientui internetu peržiūrėti savo dokumentus.

### Portalo sukūrimas

Eikite į `Settings` → `Customer Portals`, spustelėkite `New Customer Portal`, pasirinkite klientą ir pažymėkite, ką jis gali matyti: pardavimo pasiūlymus, pardavimų užsakymus, pardavimo sąskaitas faktūras, kreditines sąskaitas, pristatymo aktus.

### Prieigos suteikimas klientui

Nėra nei naudotojo vardo, nei slaptažodžio. Portalas yra interneto adresas, kuriame yra ilgas atsitiktinis identifikatorius, ir jį atidaryti gali kiekvienas, turintis šį adresą.

1. Lange `Settings` → `Customer Portals` prie portalo spustelėkite `View`.
2. Lauke `Customer Portal` rodoma nuoroda `Go to Customer Portal`. Nukopijuokite nuorodos adresą.
3. Nusiųskite adresą klientui.

### Ką mato klientas

- Puslapį `Summary` su savo pavadinimu, sąskaitos faktūros pateikimo adresu, pristatymo adresu ir el. paštu, kokie jie įrašyti pas jus.
- Kiekvienos pažymėtos rūšies dokumentų sąrašą. Sąskaitų faktūrų sąraše rodoma kiekvienos sąskaitos faktūros bendra suma, mokėtinas likutis ir ar ji apmokėta.
- Kiekvieną dokumentą galima atidaryti ir išspausdinti.

Portalas skirtas tik peržiūrai. Klientas nieko negali pakeisti ir nemato įplaukų, klientų ataskaitų ar kitų ataskaitų. Portalas rodo jūsų tikruosius duomenis, todėl naują ar pakeistą sąskaitą faktūrą klientas pamatys kitą kartą atsidaręs portalą.

### Ką verta žinoti

- Kliento naršyklė turi galėti pasiekti jūsų Manager. Debesijos leidime tai visada įmanoma. Serverio leidime jūsų serveris turi būti pasiekiamas iš interneto. Darbalaukio leidime nuoroda atsidaro tik jūsų kompiuteryje.
- Norėdami pakeisti, ką mato klientas, redaguokite portalą ir pažymėkite arba atžymėkite dokumentų rūšis.
- Norėdami portalą uždaryti, redaguokite jį ir spustelėkite `Delete`. Adresas iš karto nustoja veikti.

::: warning Saugokite nuorodą kaip raktą
Kiekvienas, kam pateks šis adresas, matys tuos pačius dokumentus su jūsų kainomis. Adreso atspėti neįmanoma, bet jį galima persiųsti. Pažymėkite tik tas dokumentų rūšis, kurių klientui reikia, o jei adresas pateko ne į tas rankas, portalą ištrinkite.
:::

## Tiekėjas, kuris kartu yra ir klientas

Sukurkite jį po vieną kartą kiekviename skirtuke. Kliento lange `View` komanda `Copy to` → `New Supplier` nukopijuoja jo duomenis. Abu jo likučiai tvarkomi atskirai. Kaip vieną likutį užskaityti kitu, žr. [Mokėjimai tiekėjams](/purchases/paying-suppliers/).
