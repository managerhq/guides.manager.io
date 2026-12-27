---
title: "Pardavimo pasiūlymai ir pardavimų užsakymai"
navTitle: "Pasiūlymai ir užsakymai"
description: "Išsiųskite pasiūlymą, paverskite jį užsakymu, o paskui sąskaita faktūra. Kam skirtas kiekvienas dokumentas ir ką reiškia jo būsena."
sourceHash: "543675053929"
---
Pasiūlymai ir užsakymai eina prieš sąskaitą faktūrą. Nei vieni, nei kiti jūsų apskaitos sąskaitų neveikia: jie fiksuoja ketinimus, o ne pardavimus.

| Dokumentas | Ką sako | Veikia apskaitos sąskaitas | Veikia atsargų kiekius |
|---|---|---|---|
| Pardavimo pasiūlymas | „Tiek tai kainuotų“ | Ne | Ne |
| Pardavimų užsakymas | „Klientas sutiko pirkti“ | Ne | Rezervuoja atsargas |
| Pardavimo sąskaita faktūra | „Klientas mums skolingas“ | Taip | Taip |
| Pristatymo aktas | „Prekės perduotos“ | Ne | Taip |

Naudokite tik tuos, kurių jums reikia. Daugelis įmonių iš karto išrašo sąskaitą faktūrą.

## Grandinė

Kiekvieną dokumentą galima paversti kitu jo peržiūros lange spustelėjus `Copy to`. Manager nukopijuoja klientą bei eilutes ir susieja naują dokumentą su senuoju.

1. Sukurkite pasiūlymą. Išsiųskite jį.
2. Klientas sutinka: atidarykite pasiūlymą, `Copy to` → `New Sales Order`.
3. Esate pasiruošę išrašyti sąskaitą faktūrą: atidarykite užsakymą, `Copy to` → `New Sales Invoice`.
4. Išsiunčiate prekes: atidarykite sąskaitą faktūrą arba užsakymą, `Copy to` → `New Delivery Note`.

Datos ir numeriai nekopijuojami, todėl kiekvienas dokumentas gauna savo. Žingsnius galima ir praleisti: pasiūlymą galima kopijuoti tiesiai į sąskaitą faktūrą.

## Pardavimo pasiūlymai

Įjunkite skirtuką `Sales Quotes`. Spustelėkite `New Sales Quote`.

Forma panaši į sąskaitos faktūros formą, tačiau yra šie skirtumai:

| Laukas | Reikšmė |
|---|---|
| `Valid for` … `Days` | Kiek laiko pasiūlymas galioja. Vėliau pasiūlymas rodomas kaip nebegaliojantis |
| `Cancelled` | Pažymėkite, jei klientas pasiūlymo atsisakė arba jūs jį atšaukėte |
| `Hide total amount` | Pasiūlymams, kuriuose pateikiamos vieneto kainos be bendros sumos |

Kam dar tinka pasiūlymas, be paprasto kainos pasiūlymo:

- **Pasiūlymas tam, kas dar nėra klientas.** Lauką `Customer` palikite tuščią, o pavadinimą ir adresą įrašykite lauke `Billing address`. Jie spausdinami įprastoje vietoje. Jei pasiūlymas virsta sandoriu, tada ir sukurkite klientą. Kol to nepadarysite, kopijuojant pasiūlymą į užsakymą ar sąskaitą faktūrą pavadinimas neperkeliamas.
- **Keli variantai.** Kiekvieną variantą įrašykite atskiroje eilutėje ir pažymėkite `Hide total amount`, kad pasiūlyme nebūtų sudedamos alternatyvos, iš kurių klientas pasirinks tik vieną.
- **Išankstinė sąskaita faktūra, komercinis pasiūlymas ar kainoraštis.** Pažymėkite `Custom title` ir įrašykite pavadinimą, kurį dokumentas turi turėti.
- **Atnaujintos kainos pakartotiniam užsakymui.** Atidarykite ankstesnę sąskaitą faktūrą ir pasirinkite `Copy to` → `New Sales Quote`.

### Pasiūlymo būsena

Būseną nustato Manager. Patys jos nenurodote.

| Būsena | Kada |
|---|---|
| `Active` | Pasiūlymas atviras ir dar galioja |
| `Accepted` | Iš jo sukurtas pardavimų užsakymas arba pardavimo sąskaita faktūra |
| `Expired` | Galiojimo laikas baigėsi, o nei užsakymo, nei sąskaitos faktūros nėra |
| `Cancelled` | Pažymėjote `Cancelled` |

Būseną `Accepted` pasiūlymas įgyja tik per sąsają su užsakymu arba sąskaita faktūra. Sąsają sukuria `Copy to`. Jei užsakymą ar sąskaitą faktūrą įvedate patys, pasirinkite pasiūlymą jų lauke `Sales Quote`.

Pasiūlymai, kurių būsena `Active` arba `Expired`, yra tie, dėl kurių dar laukiama sprendimo. Tegul sąrašas atspindi tikrovę: kai klientas atsisako, pažymėkite `Cancelled`, o ne trinkite pasiūlymą, kad liktų įrašas apie tai, ką siūlėte.

## Pardavimų užsakymai

Įjunkite skirtuką `Sales Orders`. Spustelėkite `New Sales Order` arba kopijuokite iš pasiūlymo.

Pardavimų užsakymas fiksuoja, kad klientas įsipareigojo pirkti. Naudingiausias jis tada, kai tarp užsakymo ir sąskaitos faktūros praeina laiko: prekes reikia pagaminti arba nupirkti, arba pristatoma dalimis.

### Užsakymų stulpeliai

| Stulpelis | Reikšmė |
|---|---|
| `Order Amount` | Užsakymo vertė |
| `Invoice Amount` | Su juo susietų sąskaitų faktūrų bendra suma |
| `Invoice Status` | `Uninvoiced`, `Partially Invoiced` arba `Invoiced` |
| `Qty reserved` | Atsargų prekėms: už ką dar nei išrašyta sąskaita faktūra, nei pristatytos prekės |
| `Status` | `Pending`, `Completed` arba `Cancelled` |

`Status` parodo, ar užsakymui dar reikia dėmesio:

- `Pending`, kol bent vienai jame esančiai atsargų prekei nei išrašyta sąskaita faktūra, nei ji pristatyta.
- `Completed`, kai kiekvienai jame esančiai atsargų prekei arba išrašyta sąskaita faktūra, arba ji pristatyta, žiūrint, kas įvyksta pirmiau.
- `Cancelled`, jei pažymėjote `Cancelled`.

Pakanka bet kurio iš šių dviejų, nes nuo tada Manager prekes seka pagal klientą, o ne pagal užsakymą. Prekės, už kurias sąskaita faktūra išrašyta, bet kurios dar nepristatytos, rodomos stulpelyje `Qty to deliver`. Prekės, kurios pristatytos, bet už kurias sąskaita faktūra dar neišrašyta, rodomos stulpelyje `Qty to invoice`. Abu stulpeliai yra skirtukuose `Customers` ir `Inventory Items`. Taigi užsakymas, kurio būsena `Completed`, dar gali laukti pristatymo arba sąskaitos faktūros, ir to reikia ieškoti būtent ten. Apie to priežastis žr. [Kodėl tai veikia būtent taip](/inventory/quantities/#why-it-works-this-way).

Užsakymo be atsargų prekių būsena tampa `Completed`, kai su juo susietų sąskaitų faktūrų suma pasiekia `Order Amount`. Jei užsakyme yra ir atsargų prekių, ir kitų eilučių, `Status` priklauso tik nuo atsargų prekių, todėl patikrinkite ir `Invoice Status`.

Užsakymo būsenos nieko nesako apie apmokėjimą: jis sekamas sąskaitoje faktūroje.

Užsakyme, kuris nebus vykdomas, pažymėkite `Cancelled`.

### Užsakymai ir atsargos

Pardavimų užsakymas atsargų prekes rezervuoja. Prekės `Qty reserved` padidėja, o `Qty available` sumažėja, todėl matote, kad lentynoje esančios atsargos jau pažadėtos. Kai pagal užsakymą išrašote sąskaitą faktūrą arba pristatote prekes, rezervacija panaikinama, o prekės pereina į `Qty to deliver` arba `Qty to invoice`. Žr. [Kiekiai, kuriuos seka Manager](/inventory/quantities/).

### Sąskaita faktūra už dalį užsakymo

Nukopijuokite užsakymą į sąskaitą faktūrą ir pašalinkite arba sumažinkite eilutes, už kurias sąskaitos faktūros dar neišrašote. Užsakymo būsena bus `Partially Invoiced`. Vėliau tą patį pakartokite likusiai daliai. Kiekviena sąskaita faktūra turi išlaikyti sąsają su užsakymu: tai sąskaitos faktūros laukas `Sales Order`.

`Invoice Status` lygina sumas, o ne eilutes. Užsakymas tampa `Invoiced`, kai su juo susietų sąskaitų faktūrų suma pasiekia bent `Order Amount`. Jei galiausiai sąskaitų faktūrų išrašote mažesnei sumai, nei nurodyta užsakyme, pavyzdžiui, pasikeitus kainai, užsakymas lieka `Partially Invoiced`, kol jo atitinkamai nepakeisite. Sąskaita faktūra, įvesta nuo pradžių ir nesusieta su užsakymu, visai neįskaičiuojama.

### Pristatymas dalimis

Nukopijuokite užsakymą į pristatymo aktą tam, ką išsiunčiate dabar. Vėliau kiekvieną pristatymo aktą nukopijuokite į sąskaitą faktūrą arba pabaigoje išrašykite sąskaitą faktūrą visam užsakymui. Iki tol tai, ką pristatėte, rodoma kliento stulpelyje `Qty to invoice`.

## Patarimai

- Pasiūlymams, užsakymams ir sąskaitoms faktūroms suteikite atskiras numerių sekas. Kiekvieno skirtuko lange `Form Defaults` įjunkite `Automatic reference`.
- Jei pasiūlymą norite pataisyti: spustelėkite `Clone`, pakeiskite kopiją, o pradiniame pasiūlyme pažymėkite `Cancelled`.
- Pasiūlymai ir užsakymai gali kartotis. Žr. [Pasikartojančios operacijos](/customize/recurring-transactions/).
