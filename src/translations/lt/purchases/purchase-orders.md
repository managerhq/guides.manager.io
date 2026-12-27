---
title: "Pirkimo pasiūlymai, užsakymai ir prekių įplaukos"
navTitle: "Užsakymai ir prekių įplaukos"
description: "Teiraukitės tiekėjų kainų, pateikite užsakymus ir registruokite prekių įplaukas atskirai nuo sąskaitos faktūros."
sourceHash: "5aa6aea78fda"
---
Šie trys dokumentai supa pirkimo sąskaitą faktūrą. Nė vienas iš jų nepaveikia jūsų sąskaitų.

| Dokumentas | Ką sako | Veikia sąskaitas | Veikia atsargų kiekius |
|---|---|---|---|
| Pirkimo pasiūlymas | „Kiek tai kainuotų?“ arba „Štai ką pasiūlė tiekėjas“ | Ne | Ne |
| Pirkimų užsakymas | „Mes tai užsakome“ | Ne | `Qty on order` |
| Pirkimo sąskaita faktūra | „Esame skolingi tiekėjui“ | Taip | Taip |
| Prekių įplauka | „Prekės atvyko“ | Ne | Taip |

Naudokite tik tai, ko jums reikia. Įmonei, kuri perka tiesiog parduotuvėje, nereikia nė vieno iš jų.

## Grandinė

Kiekvieną dokumentą galima nukopijuoti į kitą naudojant `Copy to`:

1. Pirkimo pasiūlymas → `New Purchase Order`
2. Pirkimų užsakymas → `New Goods Receipt`, kai prekės atvyksta
3. Pirkimų užsakymas → `New Purchase Invoice`, kai gaunama sąskaita faktūra

Naujas dokumentas susiejamas su tuo, iš kurio buvo sukurtas.

`Copy to` veikia ir iš pardavimų į pirkimus. Jei prekes perkate tik tada, kai klientas jas užsako, atidarykite pardavimo pasiūlymą, pardavimų užsakymą arba pardavimo sąskaitą faktūrą ir naudokite `Copy to` → `New Purchase Order`. Eilutės perkeliamos, o jūs pasirenkate tiekėją. Kai eilutės yra iš kelių tiekėjų, kopijuokite po kartą kiekvienam ir ištrinkite netinkamas eilutes.

## Pirkimo pasiūlymai

Įjunkite `Purchase Quotes`. Naudokite juos tiekėjų pasiūlymams registruoti arba užklausai išsiųsti.

Pažymėkite `Request for quotation`, kad gautumėte dokumentą, kuriame be kainų išvardyta tai, ko norite, ir galėtumėte jį išsiųsti tiekėjams.

Kai tiekėjas atsako, arba redaguokite užklausą, nuimkite žymėjimą nuo `Request for quotation` ir įrašykite jo kainas, arba palikite užklausą tokią, kokia yra, o jo pasiūlymą įveskite kaip antrą pirkimo pasiūlymą. Antruoju būdu išsaugomi abu dokumentai.

| Būsena | Kada |
|---|---|
| `Active` | Atviras |
| `Accepted` | Iš jo sukurtas pirkimų užsakymas arba pirkimo sąskaita faktūra |
| `Cancelled` | Pažymėjote `Cancelled` |

## Pirkimų užsakymai

Įjunkite `Purchase Orders`. Spustelėkite `New Purchase Order`, įveskite tiekėją bei eilutes ir išsiųskite užsakymą tiekėjui naudodami `Email`, `PDF` arba `Print`.

| Stulpelis | Reikšmė |
|---|---|
| `Order Amount` | Užsakymo vertė |
| `Invoice Amount` | Su juo susietų pirkimo sąskaitų faktūrų bendra suma |
| `Invoice Status` | `Uninvoiced`, `Partially Invoiced` arba `Invoiced` |
| `Qty on order` | Atsargų prekėms: už ką dar nei gauta sąskaita faktūra, nei gautos prekės |
| `Status` | `Pending`, `Completed` arba `Cancelled` |

Pirkimų užsakymas atsargų prekėms padidina tų prekių `Qty on order`, todėl matote, kad atsargos jau pakeliui, ir per klaidą neužsakote dar kartą.

`Status` parodo, ar užsakymui dar reikia dėmesio:

- `Pending`, kol bent vienai jame esančiai atsargų prekei nei gauta sąskaita faktūra, nei gautos prekės.
- `Completed`, kai kiekvienai jame esančiai atsargų prekei arba gauta sąskaita faktūra, arba gautos prekės, žiūrint, kas įvyksta pirmiau.
- `Cancelled`, jei pažymėjote `Cancelled`.

Pakanka bet kurio iš šių dviejų, nes nuo tada Manager prekes seka pagal tiekėją, o ne pagal užsakymą. Prekės, už kurias sąskaita faktūra gauta, bet kurios dar negautos, rodomos stulpelyje `Qty to receive`. Prekės, kurios gautos, bet už kurias sąskaita faktūra dar negauta, rodomos stulpelyje `Qty awaiting invoice`. Abu stulpeliai yra skirtukuose `Suppliers` ir `Inventory Items`. Taigi užsakymas, kurio būsena `Completed`, dar gali laukti prekių arba sąskaitos faktūros, ir to reikia ieškoti būtent ten. Apie to priežastis žr. [Kodėl tai veikia būtent taip](/inventory/quantities/#why-it-works-this-way).

Užsakymo be atsargų prekių būsena tampa `Completed`, kai su juo susietų sąskaitų faktūrų suma pasiekia `Order Amount`. Jei užsakyme yra ir atsargų prekių, ir kitų eilučių, `Status` priklauso tik nuo atsargų prekių, todėl patikrinkite ir `Invoice Status`.

Pirkimų užsakymo eilutėse galima nurodyti `Project`. Skirtukas [Projektai](/accountants/divisions-and-projects/) rodo pirkimų užsakymus, dar neįtrauktus į sąskaitas faktūras, kaip prisiimtas išlaidas.

Užsakyme, kuris nebus įvykdytas, pažymėkite `Cancelled`.

## Prekių įplaukos

Prekių įplauka užregistruoja, kad prekės fiziškai atvyko. Joje yra kiekiai, bet nėra kainų.

### Ar man reikia prekių įplaukų?

| Jūsų situacija | Naudoti prekių įplaukas? |
|---|---|
| Atsargų nelaikote | Ne |
| Prekės ir sąskaita faktūra atvyksta kartu arba beveik kartu | Ne. Pirkimo sąskaitose faktūrose pažymėkite `Also acts as goods receipt` |
| Prekės atvyksta anksčiau arba vėliau nei sąskaita faktūra, ir jums reikia žinoti, kas dar neatvyko | Taip |
| Turite kelias saugojimo vietas ir jums reikia registruoti, kur prekės pateko | Taip |

::: warning Jei perkate atsargų prekes, pasirinkite vieną iš dviejų būdų
Pirkimo sąskaita faktūra už atsargų prekes programoje Manager padaro prekes jūsų, bet nepadeda jų į jūsų lentyną. Jos laukia stulpelyje `Qty to receive`, kol įvedama prekių įplauka arba sąskaitoje faktūroje pažymima `Also acts as goods receipt`.

Jei prekių įplaukų nenorite, pirkimo sąskaitoms faktūroms skirtoje skiltyje `Form Defaults` pažymėkite `Also acts as goods receipt`.
:::

### Prekių įplaukos kūrimas

Įjunkite `Goods Receipts`. Nukopijuokite iš pirkimų užsakymo arba sąskaitos faktūros arba spustelėkite `New Goods Receipt`.

| Laukas | Ką įvesti |
|---|---|
| `Date` | Kada prekės atvyko |
| `Reference` | Jūsų numeris arba tiekėjo važtaraščio numeris |
| `From` | Tiekėjas |
| `To` | Atsargų vieta, į kurią prekės pateko |
| Užsakymo ir sąskaitos faktūros sąsajos | Pirkimų užsakymas ir pirkimo sąskaita faktūra |
| Eilutės | `Item`, `Qty` |

Ji padidina `Qty on hand`. Jei tiekėjas už prekes jau išrašė sąskaitą faktūrą, ji sumažina `Qty to receive`. Jei ne, ji padidina `Qty awaiting invoice`, o šis vėl sumažėja, kai įvedate pirkimo sąskaitą faktūrą. Žr. [Kiekiai, kuriuos seka Manager](/inventory/quantities/).

## Nepilni pristatymai

Tiekėjas atsiunčia 80 iš 100 užsakytų vienetų.

1. Prekių įplauka 80 vienetų. `Qty on hand` padidėja 80, o `Qty awaiting invoice` rodo 80, kol įvedama sąskaita faktūra.
2. Jei jis išrašo sąskaitą faktūrą už visus 100, `Qty to receive` rodo 20, kol atvyksta likusi dalis.
3. Jei jis išrašo sąskaitą faktūrą tik už 80, užsakymas rodo `Partially Invoiced`, o `Qty on order` rodo 20.
