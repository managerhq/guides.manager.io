---
title: "Kaip Manager tvarko apskaitą už jus"
navTitle: "Kaip Manager tvarko apskaitą"
description: "Tai, kas įvyko, užregistruojate kaip įplauką, mokėjimą ar sąskaitą faktūrą. Manager tai paverčia dvejybiniu įrašu. Štai kaip šie du dalykai susiję."
sourceHash: "1e9c951303ec"
---
Senesnės apskaitos sistemos ir dauguma vadovėlių pradeda nuo žurnalo: parašote įrašą, tada perkeliate jį į didžiąją knygą. Manager veikia atvirkščiai. Jūs užregistruojate, **kas įvyko**, naudodami tokį dokumentą, kokį įmonė ir taip turi, o Manager iš jo išveda įrašą.

## Jūs registruojate dokumentus

| Kas įvyko | Ką įvedate programoje Manager | Skirtukas |
|---|---|---|
| Į banko arba grynųjų pinigų sąskaitą atėjo pinigų | Įplauką | `Receipts` |
| Iš banko arba grynųjų pinigų sąskaitos išėjo pinigų | Mokėjimą | `Payments` |
| Pervedėte pinigus iš vienos savo sąskaitos į kitą | Pervedimą tarp sąskaitų | `Inter Account Transfers` |
| Išrašėte sąskaitą faktūrą klientui, kuris sumokės vėliau | Pardavimo sąskaitą faktūrą | `Sales Invoices` |
| Tiekėjas išrašė sąskaitą faktūrą jums, o jūs sumokėsite vėliau | Pirkimo sąskaitą faktūrą | `Purchase Invoices` |
| Grąžinote klientui pinigus arba sumažinote jo skolą | Kreditinę sąskaitą | `Credit Notes` |
| Tiekėjas sumažino jūsų skolą | Debetinį dokumentą | `Debit Notes` |
| Kas nors įmonės išlaidas apmokėjo iš savo kišenės | Avanso apyskaitą | `Expense Claims` |
| Apskaičiavote darbuotojo atlyginimą | Algalapį | `Payslips` |
| Viskas, kas netinka niekur kitur | Žurnalo įrašą | `Journal Entries` |

Kiekvienas skirtukas įjungiamas tik tada, kai jo reikia. Įmonei, kuri parduoda už grynuosius ir neturi atsargų, gali pakakti `Bank and Cash Accounts`, `Receipts` ir `Payments`, ir nieko daugiau. Žr. [Pasirinkite skirtukus](/start/tabs/).

## Manager sukuria įrašus

Kiekvienas dokumentas turi nustatytą šabloną. Keli pavyzdžiai, kiekvienas 100 sumai be mokesčių:

**Nuomos mokėjimas iš banko sąskaitos**

| Sąskaita | Debetas | Kreditas |
|---|--:|--:|
| Nuomos išlaidos | 100.00 | |
| Pinigų ir pinigų ekvivalentai | | 100.00 |

**Pardavimo sąskaita faktūra už konsultacijas**

| Sąskaita | Debetas | Kreditas |
|---|--:|--:|
| Gautinos sumos | 100.00 | |
| Konsultacijų pajamos | | 100.00 |

**Įplauka iš to kliento, apmokančio sąskaitą faktūrą**

| Sąskaita | Debetas | Kreditas |
|---|--:|--:|
| Pinigų ir pinigų ekvivalentai | 100.00 | |
| Gautinos sumos | | 100.00 |

Dokumentuose pasirinkote tik tai, „kuri banko sąskaita“, „kuris klientas“ ir „kuri pajamų ar išlaidų sąskaita“. Kitą pusę nulėmė pati dokumento rūšis.

Visas sąrašas pateiktas vadove [Kokius įrašus sukuria kiekviena operacija](/reference/postings/).

## Didžioji knyga visada atnaujinta

Manager nesaugo didžiosios knygos įrašų. Programa juos apskaičiuoja iš jūsų dokumentų kaskart, kai rodo kurį nors skaičių. Iš to išplaukia trys naudingi dalykai:

- **Nėra „registravimo didžiojoje knygoje“ žingsnio.** Dokumentas paveikia ataskaitas tą pačią akimirką, kai jį išsaugote.
- **Redagavimas viską sutvarko.** Jei senoje sąskaitoje faktūroje pakeičiate sumą, datą ar sąskaitą, pakeitimą atspindi visos ataskaitos. Nieko nereikia stornuoti ir įvesti iš naujo.
- **Ištrynimas tikrai pašalina.** Ištrintas dokumentas sąskaitose nepalieka jokio pėdsako.

Dėl tokios laisvės Manager turi ir [užrakinimo datą](/accountants/lock-date/) (programoje ji vadinama „Fiksuota data“): kai laikotarpis galutinai sutvarkytas, jį užrakinate, kad niekas jo netyčia nepakeistų.

## Pamatykite įrašus, slypinčius už bet kurio skaičiaus

Skirtuke `Summary` kiekvienas likutis yra nuoroda. Spustelėkite skaičių šalia `Accounts receivable`, ir Manager parodys, kas skolingas tuos pinigus. Spustelėkite kliento likutį, ir programa išvardys jį sudarančias sąskaitas faktūras ir įplaukas. Spustelėkite skaičių šalia išlaidų sąskaitos, ir pamatysite visas jos operacijas su stulpeliais `Debit` ir `Credit`.

Kai skaičius atrodo neteisingas, štai kaip sužinoti kodėl: spustelėkite jį ir spauskite toliau, kol pasieksite dokumentą.

## Sąskaitos, kurių jums niekada nereikia kurti

Kai kurios sąskaitos atsiranda pačios, kai pradedate naudoti kurią nors funkciją:

| Kai pridedate | Manager prideda sąskaitą |
|---|---|
| Banko arba grynųjų pinigų sąskaitą | `Cash & cash equivalents` |
| Klientą | `Accounts receivable` |
| Tiekėją | `Accounts payable` |
| Atsargų prekę | `Inventory on hand`, `Inventory - sales`, `Inventory - cost` |
| Darbuotoją | `Employee clearing account` |
| Ilgalaikio turto vienetą | `Fixed assets, at cost`, `Fixed assets, accumulated depreciation` |
| Mokesčio kodą | `Tax payable` |

Kiekviena jų yra viena balanso eilutė, sumuojanti daug mažesnių likučių. `Accounts receivable` yra visų klientų bendra skola; kiekvieno kliento suma rodoma skirtuke `Customers`. Buhalteriai jas vadina **kontrolinėmis sąskaitomis**. Galite jas pervadinti ir galite jas išskaidyti, bet negalite ištrinti, kol funkcija naudojama. Daugiau skaitykite vadove [Suminės sąskaitos](/accountants/control-accounts/).

Pajamų ir išlaidų sąskaitas susikuriate patys. Žr. [Sąskaitų planas](/accountants/chart-of-accounts/).

## Kai Manager nežino, kur ką nors priskirti

Jei eilutę išsaugote nepasirinkę sąskaitos, suma patenka į sąskaitą, pavadintą `Suspense`. Skirtuke `Summary` ji rodoma tik tada, kai joje kas nors yra. Laikykite ją darbų sąrašu: spustelėkite likutį, atidarykite kiekvieną operaciją ir pasirinkite tinkamą sąskaitą. Sutvarkytoje apskaitoje sąskaitos `Suspense` likučio nėra. Žr. [Tranzitinė sąskaita](/accountants/suspense/).
