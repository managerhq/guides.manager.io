---
title: "Banko taisyklės"
description: "Išmokykite Manager kategorizuoti importuotas banko operacijas už jus pagal žodžius jų aprašymuose."
sourceHash: "aab639849be3"
---
Banko taisyklė sako: „kai importuota operacija atrodo šitaip, kategorizuok ją štai taip“. Kelis mėnesius pakūrus taisykles, didžioji kiekvieno importo dalis kategorizuojama savaime.

Taisyklės taikomos tik importuotoms nekategorizuotoms operacijoms. Jos niekada nepakeičia operacijų, kurias įvedėte ranka arba jau kategorizavote.

## Taisyklės kūrimas

Paprasčiausia tai daryti iš nekategorizuotų operacijų sąrašo: prie operacijos, kuriai nėra tinkančios taisyklės, mygtuku sukurkite taisyklę. Manager pats įrašys aprašymą.

Taip pat galite eiti į `Settings` → `Bank Rules`. Ten yra du sąrašai: `Receipt Rules` gaunamiems pinigams ir `Payment Rules` išleidžiamiems pinigams. Spustelėkite `New Receipt Rule` arba `New Payment Rule`.

### Sąlygos

Kad taisyklė tiktų, turi būti tenkinamos visos sąlygos.

| Sąlyga | Reikšmė |
|---|---|
| `If bank account is:` | Taisyklė taikoma tik šiai sąskaitai. Palikite tuščią, jei ji turi galioti bet kuriai sąskaitai |
| `... and amount is` | `Any amount`, `Exactly`, `More than` arba `Less than` ir skaičius |
| `... and description contains` | Vienas ar keli žodžiai arba frazės. Operacijos aprašyme turi būti kiekvienas iš jų. Didžiosios ir mažosios raidės neskiriamos |

Taisyklėje turi būti bent vienas aprašymo žodis. Taisyklė be jų niekada netinka jokiai operacijai.

### Rezultatas

| Laukas | Reikšmė |
|---|---|
| `Paid by` arba `Payee` | Klientas, tiekėjas arba kitas vardas, kurį reikia įrašyti operacijoje |
| Eilutės | Viena ar kelios eilutės, kiekvienoje nurodoma `Account` arba `Item` ir, jei reikia, `Description`, `Tax Code` bei `Division` |

Jei operaciją norite išskaidyti, pridėkite daugiau nei vieną eilutę. Kiekvienai eilutei nurodoma arba `Exact amount`, arba `Percentage`. Procentai skaičiuojami nuo to, kas lieka atėmus tikslias sumas.

## Pavyzdžiai

**Nuoma patalpų savininkui**

- Aprašyme yra: `ACME PROPERTY`
- Eilutė: sąskaita `Rent`

**Banko mokesčiai, kurie visada būna nedideli**

- Aprašyme yra: `FEE`
- Suma yra: `Less than` 50
- Eilutė: sąskaita `Bank charges`

**Telefono sąskaita faktūra, kurios 30% yra asmeninė dalis**

- Aprašyme yra: `TELCO MOBILE`
- 1 eilutė: sąskaita `Telephone`, `Percentage` 70
- 2 eilutė: sąskaita `Capital Accounts` → savininkas → savininko išėmimai, `Percentage` 30

**Nuolatinis klientas, mokantis pavedimu**

- Aprašyme yra: `BLUE HARBOUR CAFE`
- Mokėjo: klientas Blue Harbour Café
- Eilutė: sąskaita `Accounts receivable` → Blue Harbour Café

Tada Manager šiuos pinigus priskiria seniausiai neapmokėtai to kliento sąskaitai faktūrai. Žr. [Klientų apmokėjimai](/sales/getting-paid/).

## Kai tinka daugiau nei viena taisyklė

Manager taiko konkrečiausią: tą taisyklę, kurios aprašymo žodžiai kartu sudėjus yra ilgiausi. Todėl taisyklė su `FUEL STATION MAIN ST` nugali taisyklę su `FUEL`.

## Taisyklių taikymas

1. Skirtuke `Bank and Cash Accounts` spustelėkite skaičių stulpelyje `Uncategorized Receipts` arba `Uncategorized Payments`.
2. Eilutėse, kurioms tinka kuri nors taisyklė, rodoma siūloma sąskaita.
3. Jei pasiūlymas neteisingas dėl to, kad neteisinga taisyklė, eilutėje spustelėkite `Edit Bank Rule` ir pataisykite taisyklę.
4. Pažymėkite eilutes, su kuriomis sutinkate, arba pažymėkite visas.
5. Spustelėkite `Batch Update`.

Operacijos, kurias kategorizuojate ranka mygtuku `Edit`, iš sąrašo dingsta iš karto, todėl paprastai žymite tik tai, kam tiko taisyklės.

## Patarimai geroms taisyklėms

- **Naudokite trumpiausią tekstą, kuris yra unikalus.** Banko aprašymuose dažnai būna datų ir nuorodos numerių, kurie keičiasi. Ieškokite `NETFLIX`, o ne `NETFLIX.COM 0412 REF 88213`.
- **Sumos sąlyga atskirkite** du skirtingus dalykus iš to paties gavėjo, pavyzdžiui, mėnesinę ir metinę prenumeratą.
- **Įrašykite vardą į taisyklę.** Importuotos operacijos ateina be kliento ar tiekėjo. Taisyklė yra paprasčiausias būdas užpildyti lauką `Paid by` arba `Payee`.
- **Vienkartinėms operacijoms taisyklių nekurkite.** Operaciją, kuri nepasikartos, greičiau kategorizuoti mygtuku `Edit` nei taisykle, kurios antrą kartą niekada nepanaudosite.
- **Prieš taikydami pasiūlymus, juos peržiūrėkite.** Taisyklė, kuri ieško `SHELL`, tiks ir aprašymui „SHELLEY CONSULTING“.
- **Susitvarkykite.** Taisykles tiekėjams, kurių paslaugomis nebesinaudojate, pažymėkite kaip neaktyvias.
