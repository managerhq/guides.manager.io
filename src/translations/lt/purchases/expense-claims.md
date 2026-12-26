---
title: "Avanso apyskaitos"
description: "Užregistruokite verslo išlaidas, kurias kas nors apmokėjo savo pinigais, ir grąžinkite jam tuos pinigus."
sourceHash: "c3de8b983313"
---
Darbuotojas savo kortele nuperka spausdintuvo popieriaus. Savininkas už verslo pietus sumoka grynaisiais iš savo piniginės. Įmonė nemokėjo, todėl mokėjimo registruoti nereikia, tačiau išlaidos yra, ir įmonė dabar skolinga tam žmogui.

Avanso apyskaita užregistruoja ir viena, ir kita.

Naudokite ją ir verslo išlaidoms, apmokėtoms asmenine kredito kortele. Asmeninės kortelės nekurkite kaip banko sąskaitos.

Avanso apyskaitos tinka ir kompensacijoms: įkainiui už kilometrą, kai naudojamas nuosavas automobilis, arba dienos maitinimo išmokai. Jokiai parduotuvei nemokėta, bet įmonė turi išlaidų ir yra skolinga žmogui. Kompensaciją aprašykite lauke `Payee` arba `Description`, pavyzdžiui, „Kompensacija už nuvažiuotus kilometrus“, o eilutėje įveskite kiekį ir įkainį.

Skirtuką `Expense Claims` įjunkite spustelėję `Customize`.

## Kas gali būti mokėtojas

| Mokėtojas | Kur sukuriamas | Per ką įmonė jam lieka skolinga |
|---|---|---|
| Darbuotojas | Skirtukas `Employees` | `Employee clearing account` |
| Savininkas | Skirtukas `Capital Accounts` | Jo kapitalo sąskaita |
| Bet kas kitas | `Settings` → `Expense Claim Payers` | `Expense claims` |

Tas pats asmuo gali būti sukurtas keliose iš šių vietų. Pavyzdžiui, partneris gali būti pridėtas ir kaip išlaidų paraiškų mokėtojas, kad kasdienės apyskaitos nepatektų į jo kapitalo sąskaitą. Tada sąraše `Paid by` jis rodomas du kartus, todėl abiem įrašams suteikite pavadinimus, kuriuos galėtumėte atskirti.

## Apyskaitos įvedimas

Atidarykite `Expense Claims` ir spustelėkite `New Expense Claim`.

| Laukas | Ką įvesti |
|---|---|
| `Date` | Kvito data |
| `Reference` | Neprivaloma |
| `Paid by` | Asmuo, kuris sumokėjo |
| `Payee` | Parduotuvė arba tiekėjas, kuriam sumokėti pinigai |
| `Description` | Neprivaloma |
| Eilutės | `Account` (išlaidų sąskaita), `Description`, `Qty`, `Unit price`, `Tax Code` |
| `Amounts are tax inclusive` | Pažymėkite, jei kvite nurodytos sumos yra su mokesčiu, kaip dažniausiai ir būna |

Išsaugoję pridėkite kvito nuotrauką.

Jei išlaidos bus perrašytos klientui, kaip sąskaitą pasirinkite `Billable expenses`, o tada klientą. Žr. [Apmokamas laikas ir išlaidos](/sales/billable-time/).

## Ką ji padaro

Darbuotojo apyskaita už kanceliarines prekes, 66.00 su 10% mokesčiu:

| Sąskaita | Debetas | Kreditas |
|---|--:|--:|
| Kanceliarinės prekės | 60.00 | |
| Mokėtinas mokestis | 6.00 | |
| Darbuotojo sąskaita (darbuotojas) | | 66.00 |

## Pinigų grąžinimas asmeniui

Užregistruokite mokėjimą į tą pačią sąskaitą, kurią apyskaita kreditavo:

| Mokėtojas buvo | Mokėjimo eilutė |
|---|---|
| Darbuotojas | `Employee clearing account` → darbuotojas. Arba pridėkite sumą prie kito jo darbo užmokesčio mokėjimo: apyskaita jau įtraukta į jo likutį |
| Savininkas | Dažnai nieko. Apyskaita padidino įmonės skolą savininkui, kaip ir įnašas. Jei vis dėlto išmokate: `Capital Accounts` → savininkas |
| Išlaidų paraiškų mokėtojas | `Expense claims` → mokėtojas |

Direktorius arba individualios įmonės savininkas, sukurtas kaip išlaidų paraiškų mokėtojas, gali nenorėti atgauti pinigų. Tada apyskaitą uždarykite [žurnalo įrašu](/accountants/journal-entries/): debetuokite `Expense claims` → mokėtojas, kredituokite direktoriaus paskolos sąskaitą arba savininko kapitalo sąskaitą.

## Avanso apyskaita ar mokėjimas?

| Kas mokėjo | Naudokite |
|---|---|
| Įmonė iš savo banko sąskaitos, kortelės ar kasos | Mokėjimą |
| Asmuo savo pinigais | Avanso apyskaitą |
| Tiekėjas suteikė prekes ar paslaugas skolon | Pirkimo sąskaitą faktūrą |

`Reports` → `Expense Claims Summary` rodo kiekvieno išlaidų paraiškų mokėtojo apyskaitas, grąžintas sumas ir likusią skolą. Į ją neįtraukiamos darbuotojų apyskaitos, kurios matomos kiekvieno darbuotojo likutyje skirtuke `Employees`, ir savininkų apyskaitos, kurios yra jų kapitalo sąskaitose. Jei norite visų asmenų apyskaitas matyti vienoje ataskaitoje, visus sukurkite kaip išlaidų paraiškų mokėtojus.
