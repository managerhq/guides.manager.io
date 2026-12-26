---
title: "Vieno žmogaus paslaugų įmonės paruošimas"
navTitle: "Vieno žmogaus paslaugų įmonė"
description: "Paruošimas laisvai samdomiems specialistams, konsultantams, amatininkams ir kitiems savarankiškai dirbantiems žmonėms, kurie parduoda savo laiką. Kuriuos skirtukus įjungti, kokias sąskaitas sukurti ir ko atsisakyti."
sourceHash: "dbb04d141310"
---
Toks paruošimas jums tinka, jei dirbate sau ir parduodate paslaugas: esate buhalteris, teisininkas, konsultantas, santechnikas, stalius, remonto meistras, dizaineris, programuotojas. Nelaikote atsargų, neturite darbuotojų, paprastai už pirkinius sumokate iš karto ir neturite partnerių.

Norite teikti pasiūlymus, išrašyti sąskaitas faktūras, registruoti kiekvieno darbo laiką ir išlaidas, skaičiuoti mokestį, jei privalote, ir matyti, kiek uždirbote. Viskas, kas aprašyta toliau, užtrunka apie pusvalandį.

## 1. Sukurkite įmonę

Sukurkite ją ir įveskite savo duomenis bei logotipą: žr. [Diegimas ir įmonės kūrimas](/start/install/).

## 2. Įjunkite skirtukus

Spustelėkite `Customize` ir pažymėkite šiuos.

| Skirtukas | Kodėl |
|---|---|
| `Bank and Cash Accounts` | Kiekvienai įmonei reikia bent vienos vietos, kur laikomi pinigai, net jei tai jūsų pačių kišenė |
| `Receipts`, `Payments` | Gaunami ir išleidžiami pinigai |
| `Customers`, `Sales Invoices` | Kad išrašytumėte sąskaitas faktūras klientams ir matytumėte, kas jums dar skolingas |
| `Capital Accounts` | Kad registruotumėte pinigus, kuriuos įnešate į įmonę ir iš jos pasiimate |

Šiuos pridėkite tik tada, jei jie jums aktualūs.

| Skirtukas arba nustatymas | Pridėkite, jei |
|---|---|
| `Sales Quotes` | Klientai prieš jums pradedant darbą tikisi pasiūlymo ar sąmatos |
| `Billable Time` | Atlygį skaičiuojate valandomis. Žr. [Apmokamas laikas ir klientui perrašomos išlaidos](/sales/billable-time/) |
| `Settings` → `Billable Expenses` | Kliento vardu sumokate už medžiagas ar kitas išlaidas ir perrašote jas klientui |
| `Expense Claims` | Dažnai įmonės išlaidas apmokate asmeniniais pinigais. Žr. [Avanso apyskaitos](/purchases/expense-claims/) |
| `Inter Account Transfers` | Turite daugiau nei vieną banko arba grynųjų pinigų sąskaitą ir pervedate pinigus iš vienos į kitą |
| `Fixed Assets` | Turite įrangos, įrankių ar transporto priemonę, kurių nusidėvėjimą skaičiuojate. Žr. [Ilgalaikis turtas](/assets/fixed-assets/) |
| `Suppliers`, `Purchase Invoices` | Perkate skolon ir tiekėjų sąskaitas faktūras apmokate vėliau |

Jei dėl kurio nors skirtuko nesate tikri, palikite jį išjungtą. Galėsite pridėti tą dieną, kai jo prireiks.

## 3. Pridėkite banko sąskaitą

Pridėkite kiekvieną sąskaitą, kuria įmonė naudojasi: žr. [Banko ir grynųjų pinigų sąskaitos](/banking/bank-accounts/). Įmonės kredito kortelė ir smulkių grynųjų pinigų dėžutė pridedamos taip pat.

## 4. Sukurkite sąskaitas

Eikite į `Settings` → `Chart of Accounts` ir sukurkite reikalingas pajamų ir išlaidų sąskaitas. Sąrašas tebūna trumpas.

| Rūšis | Pavyzdžiai |
|---|---|
| Pajamos | „Atlygis už paslaugas“ arba „Valandinis darbas“ ir „Fiksuotos kainos darbai“, jei norite matyti juos atskirai. „Kitos pajamos“ retiems atvejams |
| Išlaidos | „Nuomos išlaidos“, „Telefonas ir internetas“, „Kelionės“, „Įrankiai ir įranga“, „Draudimas“, „Profesinės paslaugos“, „Banko mokesčiai“ |

::: tip Derinkite su mokesčių deklaracija
Pažiūrėkite, kokios išlaidų kategorijos nurodytos mokesčių deklaracijoje, kurią teikiate kaip savarankiškai dirbantis asmuo, ir pagal jas pavadinkite savo išlaidų sąskaitas. Metų pabaigoje skaičius tereikės perkelti.
:::

Sąskaitas, kurių reikia skirtukams, Manager prideda pats, kai skirtuką panaudojate pirmą kartą: `Accounts receivable` su pirmąja sąskaita faktūra klientui, `Billable time` su pirmuoju laiko įrašu. Galite jas pervadinti, bet negalite ištrinti, kol jos naudojamos. Vieninteliam savininkui `Retained earnings` tiesiog reiškia pelną, kurį palikote įmonėje. Galite pervadinti šią sąskaitą, pavyzdžiui, į „Savininko kapitalas“. Žr. [Sąskaitų planas](/accountants/chart-of-accounts/).

## 5. Pridėkite save kaip savininką

Atidarykite `Capital Accounts` ir pridėkite vieną kapitalo sąskaitą savo vardu. Pinigai, kuriuos įnešate, yra įplauka į šią sąskaitą. Pinigai, kuriuos pasiimate sau, yra mokėjimas iš jos. Nei viena, nei kita nėra pajamos ar išlaidos. Žr. [Kapitalo sąskaitos](/assets/capital-accounts/).

## 6. Mokestis, jei jį skaičiuojate

Jei už savo paslaugas privalote skaičiuoti pardavimo mokestį, PVM ar GST, prieš išrašydami pirmąją sąskaitą faktūrą sukurkite mokesčių kodus per `Settings` → `Tax Codes`: žr. [Mokesčių kodai](/tax/tax-codes/). Pirmiausia patikrinkite `Extensions` viršutinėje juostoje: galbūt jūsų šaliai jau yra paruošti nustatymai. Jei jūsų paslaugos neapmokestinamos, praleiskite šį žingsnį, ir mokesčių laukai jums nesimaišys.

## 7. Sutvarkykite sąskaitų faktūrų išvaizdą

- Nustatykite automatinį sąskaitų faktūrų numeravimą ir įprastus apmokėjimo terminus mygtuku `Form Defaults` skirtuke `Sales Invoices`.
- Banko rekvizitus ir mokėjimo nurodymus įrašykite į poraštę: žr. [Temos ir poraštės](/customize/themes-and-footers/).
- Nustatykite [el. paštą](/customize/email/), kad sąskaitas galėtumėte siųsti tiesiai iš Manager.

## Kasdienis darbas

| Kas nutinka | Ką registruojate |
|---|---|
| Klientas klausia kainos | Pardavimo pasiūlymą. Kai klientas sutinka, mygtuku `Copy to` sukurkite sąskaitą faktūrą |
| Dirbate už valandinį atlygį | Apmokamą laiką, iš karto, kai dirbate. Įtraukite jį į sąskaitą faktūrą, kai ją išrašote klientui |
| Baigiate darbą | Pardavimo sąskaitą faktūrą |
| Klientas sumoka | Įplauką, priskirtą tai sąskaitai faktūrai. Žr. [Klientų apmokėjimai](/sales/getting-paid/) |
| Ką nors perkate įmonei iš įmonės sąskaitos | Mokėjimą, priskirtą išlaidų sąskaitai |
| Ką nors perkate įmonei savo pinigais | Avanso apyskaitą, lauke `Paid by` nurodę save |
| Perkate medžiagas vieno kliento darbui | Mokėjimą, priskirtą sąskaitai `Billable expenses`, pasirinkę klientą |
| Pasiimate pinigų sau | Mokėjimą, priskirtą savo kapitalo sąskaitai |

## Kad viskas būtų paprasta

- Jei kiekvienas klientas sumoka iš karto ir niekam nereikia sąskaitos faktūros, galite apsieiti be `Customers` ir `Sales Invoices` ir kiekvieną pardavimą registruoti kaip įplauką.
- Jei pradedate metų viduryje arba pereinate iš kitos programos, įveskite pradinę būklę: žr. [Tikrosios įmonės paruošimas](/start/setup-checklist/).
- Nesate tikri, kaip kas nors veiks? Pirmiausia išbandykite tai [bandomojoje įmonėje](/start/practice-business/).
