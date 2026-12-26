---
title: "Pirmosios operacijos"
description: "Pusvalandžio apžvalga žingsnis po žingsnio. Pridėkite banko sąskaitą, užregistruokite mokėjimą ir įplauką, išrašykite sąskaitą faktūrą klientui, gaukite apmokėjimą ir perskaitykite rezultatą skirtuke „Santrauka“."
sourceHash: "a1d2e2c4a81c"
---
Šioje apžvalgoje su nauja, tuščia įmone atliekami veiksmai, kuriuos dauguma įmonių atlieka kiekvieną savaitę. Jei norite, naudokite bandomąją įmonę: ekrane `Businesses` sukurkite įmonę pavadinimu „Praktika“, o vėliau ją pašalinkite. Žr. [Pasipraktikuokite bandomojoje įmonėje](/start/practice-business/).

## 1. Įjunkite skirtukus

Spustelėkite `Customize` ir pažymėkite `Bank and Cash Accounts`, `Receipts`, `Payments`, `Customers` ir `Sales Invoices`. Spustelėkite `Update`.

## 2. Pridėkite banko sąskaitą

1. Atidarykite `Bank and Cash Accounts` ir spustelėkite `New Bank or Cash Account`.
2. Lauke `Name` įrašykite, kaip šią sąskaitą vadinate, pavyzdžiui, „Įmonės atsiskaitomoji sąskaita“.
3. Spustelėkite `Create`.

Sąskaitos pradinis likutis yra nulis. Jei jūsų tikrojoje sąskaitoje jau yra pinigų, tai programai Manager nurodote per `Settings` → `Starting Balances`. Žr. [Pradiniai likučiai](/accountants/starting-balances/). Šioje apžvalgoje palikite nulį.

Dabar pažvelkite į skirtuką `Summary`. Po antrašte `Assets` atsirado nauja eilutė: `Cash & cash equivalents`. Šią sąskaitą Manager pridėjo už jus.

## 3. Užregistruokite savininko įneštus pinigus

Iš tuščios sąskaitos nieko išleisti negalite, todėl pirmiausia užregistruokite savininko pinigus.

1. Mygtuku `Customize` įjunkite skirtuką `Capital Accounts`, atidarykite jį, spustelėkite `New Capital Account`, įveskite savininko vardą ir spustelėkite `Create`.
2. Atidarykite `Receipts` ir spustelėkite `New Receipt`.
3. Nustatykite lauką `Date`. Lauke `Received in` pasirinkite savo banko sąskaitą.
4. Pirmoje eilutėje lauke `Account` pasirinkite `Capital Accounts`, tada pasirinkite savininką.
5. Kaip sumą įveskite 5,000. Spustelėkite `Create`.

Skirtuke `Summary` eilutėje `Cash & cash equivalents` yra 5,000.00, tiek pat ir eilutėje `Capital Accounts` po antrašte `Equity`. Pelnas vis dar lygus nuliui: savininko pinigai nėra pajamos.

## 4. Sukurkite išlaidų sąskaitą ir apmokėkite sąskaitą faktūrą

Manager neturi iš anksto paruošto pajamų ir išlaidų sąskaitų sąrašo. Susikuriate tas, kurių reikia jūsų įmonei.

1. Eikite į `Settings` → `Chart of Accounts`.
2. Pusėje `Profit and Loss Statement` spustelėkite `New Account`.
3. Pavadinkite ją „Nuomos išlaidos“ ir spustelėkite `Create`. Taip pat sukurkite sąskaitas „Pardavimai“ ir „Biuro reikmenys“.

Dabar sumokėkite nuomą:

1. Atidarykite `Payments` ir spustelėkite `New Payment`.
2. Nustatykite lauką `Date` ir lauke `Paid from` pasirinkite banko sąskaitą.
3. Lauke `Payee` pasirinkite `Other` ir įrašykite nuomotojo vardą.
4. Eilutėje lauke `Account` pasirinkite `Rent` ir įveskite 800.
5. Spustelėkite `Create`.

Dabar `Summary` rodo `Rent` 800.00 tarp išlaidų, 800.00 grynąjį nuostolį ir 4,200.00 banke.

## 5. Išrašykite sąskaitą faktūrą klientui

1. Atidarykite `Customers`, spustelėkite `New Customer`, įveskite vardą ir spustelėkite `Create`.
2. Atidarykite `Sales Invoices` ir spustelėkite `New Sales Invoice`.
3. Nustatykite lauką `Issue date` ir pasirinkite lauko `Customer` reikšmę.
4. Eilutėje užpildykite lauką `Description`, lauke `Account` pasirinkite `Sales`, lauke `Qty` įveskite 1, o lauke `Unit price` įveskite 1,500.
5. Spustelėkite `Create`.

Dabar matote sąskaitą faktūrą tokią, kokią ją matys klientas. Norėdami ją išsiųsti, naudokite `Print`, `PDF` arba `Email`.

Patikrinkite `Summary`: `Accounts receivable` yra 1,500.00 ir `Sales` yra 1,500.00. Turite 700.00 pelno, o banko likutis nepasikeitė. Pardavimas įskaitomas nuo sąskaitos faktūros datos, nesvarbu, ar jums jau sumokėta, ar ne.

Sąraše `Sales Invoices` šios sąskaitos faktūros stulpelyje `Balance due` rodoma 1,500.00.

## 6. Gaukite apmokėjimą

1. Atidarykite sąskaitą faktūrą mygtuku `View`.
2. Spustelėkite `Copy to`, tada `New Receipt`.
3. Manager užpildo klientą, sąskaitą `Accounts receivable`, pardavimo sąskaitą faktūrą ir dar neapmokėtą sumą. Lauke `Received in` pasirinkite banko sąskaitą ir nustatykite lauką `Date`.
4. Spustelėkite `Create`.

Sąskaitos faktūros būsena dabar yra `Paid in full`. Skirtuke `Summary` eilutė `Accounts receivable` vėl lygi nuliui, o banke yra 5,700.00. Pelnas vis dar 700.00, nes apmokėjimas tik pavertė vieną turtą (jums priklausančią skolą) kitu (pinigais).

## 7. Perskaitykite rezultatą

Jūsų skirtukas `Summary` turėtų rodyti:

| Balansas | | Pelnas ir nuostoliai | |
|---|--:|---|--:|
| Pinigų ir pinigų ekvivalentai | 5,700.00 | Pardavimai | 1,500.00 |
| Investuotojų sąskaitos | 5,000.00 | Nuomos išlaidos | 800.00 |
| Nepaskirstytosios pajamos | 700.00 | Grynasis pelnas (nuostolis) | 700.00 |

`Retained earnings` – taip Manager vadina pelną, kurį įmonė pasiliko, tai yra nepaskirstytąjį pelną. Jis visada lygus visam iki šiol uždirbtam pelnui, todėl balansas sutampa: 5,700 turto, 5,000 iš savininko ir 700 uždirbta.

Spustelėkite bet kurį skaičių. Kiekvienas atveria jį sudarančias operacijas.

## Ko išmokote

- Gaunami pinigai yra **įplauka**. Išleidžiami pinigai yra **mokėjimas**. Kiekvienam reikia banko arba grynųjų pinigų sąskaitos ir sąskaitos, kuri pasako, už ką tie pinigai.
- **Pardavimo sąskaita faktūra** užregistruoja pajamas tą dieną, kai ją išrašote, ir kliento skolą. **Įplauka**, priskirta sąskaitai `Accounts receivable`, tą skolą padengia.
- Kai kurias sąskaitas sukuria Manager. Pajamų ir išlaidų sąskaitas kuriate jūs.
- `Summary` visada rodo dabartinę būklę. Nieko nereikia papildomai registruoti ar uždaryti.

## Kur toliau

- [Tikrosios įmonės paruošimas](/start/setup-checklist/)
- [Banko ir grynųjų pinigų sąskaitos](/banking/bank-accounts/)
- [Pardavimo sąskaitos faktūros](/sales/sales-invoices/)
- [Apskaita per dešimt minučių](/concepts/the-big-picture/), jei aukščiau vartoti žodžiai jums buvo nauji
