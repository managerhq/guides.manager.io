---
title: "Pasirinkite skirtukus"
description: "Nauja įmonė turi keturis skirtukus. Kitus įjunkite tada, kai jų prireikia. Kuriuos rinktis dažniausiai pasitaikančių rūšių įmonėms."
sourceHash: "6e2cf40a48ff"
---
Manager gali labai daug, o daugumai įmonių reikia tik dalies to. Todėl naujoje įmonėje rodomi keturi skirtukai, kurie yra visada:

- `Summary`: jūsų finansinė būklė ir pelnas vienu žvilgsniu.
- `Journal Entries`: apskaitos koregavimams.
- `Reports`: visos ataskaitos.
- `Settings`: kaip įmonė nustatyta.

Visa kita įjungiama mygtuku `Customize`.

## Skirtukų įjungimas ir išjungimas

1. Spustelėkite `Customize` po skirtukais kairėje.
2. Pažymėkite norimus skirtukus.
3. Spustelėkite `Update`.

Kai kurie skirtukai sąraše atsiranda tik pažymėjus tą, nuo kurio jie priklauso. Skirtukams `Receipts` ir `Payments` reikia `Bank and Cash Accounts`. Skirtukui `Sales Invoices` reikia `Customers`. Skirtukui `Credit Notes` reikia `Sales Invoices`.

Išjungus skirtuką niekas neištrinama. Skirtukas, kuriame yra įrašų, lieka matomas, net jei nuimate jo žymę.

## Pasiūlymai pagal įmonės rūšį

| Jūs esate | Pradėkite nuo šių skirtukų |
|---|---|
| Laisvai samdomas specialistas arba konsultantas | `Bank and Cash Accounts`, `Receipts`, `Payments`, `Customers`, `Sales Invoices`. Žr. [Vieno žmogaus paslaugų įmonė](/start/service-business/) |
| Parduotuvė, parduodanti už grynuosius | `Bank and Cash Accounts`, `Receipts`, `Payments`, `Inventory Items`, `Suppliers`, `Purchase Invoices` |
| Prekybos arba didmeninės prekybos įmonė | Tie patys ir dar `Customers`, `Sales Invoices`, `Sales Orders`, `Purchase Orders`, `Delivery Notes`, `Goods Receipts` |
| Įmonė su darbuotojais | Pridėkite `Employees` ir `Payslips` |
| Įmonė, turinti įrangos ar transporto priemonių | Pridėkite `Fixed Assets` ir `Depreciation Entries` |
| Partnerystė arba vienintelis savininkas, kuris įneša ir pasiima pinigus | Pridėkite `Capital Accounts` |

Pradėkite nuo mažo. Skirtuką galite pridėti bet kada, ir ankstesniems įrašams tai neturi įtakos.

Kuo mažiau skirtukų, tuo paprastesnė programa ir visur kitur. Skirtukui priklausančios sąskaitos, ataskaitos, nustatymai ir formų laukai atsiranda tik tada, kai skirtukas įjungtas.

## Skirtukai, kurių jums gali nereikėti

| Skirtukas | Galite apsieiti be jo, jei |
|---|---|
| `Customers`, `Sales Invoices` | Visi jums sumoka iš karto. Užregistruokite įplauką ir įrašykite pirkėjo vardą |
| `Suppliers`, `Purchase Invoices` | Už viską sumokate pirkdami, net jei pardavėjas įteikia jums sąskaitą faktūrą. Užregistruokite mokėjimą |
| `Sales Quotes`, `Sales Orders`, `Purchase Quotes`, `Purchase Orders` | Jums nereikia šių dokumentų. Nė vienas iš jų nekeičia jūsų sąskaitų |
| `Inter Account Transfers` | Turite vienintelę banko arba grynųjų pinigų sąskaitą |
| `Inventory Transfers` | Visos atsargos laikomos vienoje vietoje |
| `Production Orders` | Viską, ką parduodate, perkate jau pagamintą |
| `Employees`, `Payslips` | Darbo užmokestį jums skaičiuoja kas nors kitas, o jūs registruojate tik bendras sumas |
| `Capital Accounts` | Įmonė yra bendrovė, turinti akcininkų. Žr. [Kapitalo sąskaitos](/assets/capital-accounts/) |

## Visi skirtukai

| Skirtukas | Kam jis skirtas | Ko jam reikia |
|---|---|---|
| `Summary` | Balansas ir pelno (nuostolių) ataskaita viename ekrane | Visada įjungtas |
| `Bank and Cash Accounts` | Jūsų banko sąskaitos, kasos, kredito kortelės | |
| `Receipts` | Gauti pinigai | `Bank and Cash Accounts` |
| `Payments` | Sumokėti pinigai | `Bank and Cash Accounts` |
| `Inter Account Transfers` | Pinigai, pervesti iš vienos jūsų sąskaitos į kitą | `Bank and Cash Accounts` |
| `Bank Reconciliations` | Jūsų įrašų suderinimas su banko išrašais | `Bank and Cash Accounts` |
| `Expense Claims` | Įmonės išlaidos, kurias kas nors apmokėjo iš savo kišenės | |
| `Customers` | Žmonės ir įmonės, kuriems parduodate skolon | |
| `Sales Quotes` | Pasiūlymai, kuriuos siunčiate klientams | `Customers` |
| `Sales Orders` | Klientų pateikti užsakymai | `Customers` |
| `Sales Invoices` | Sąskaitos faktūros, kurias siunčiate klientams | `Customers` |
| `Credit Notes` | Kliento skolos sumažinimai | `Sales Invoices` |
| `Late Payment Fees` | Mokesčiai už pavėluotai apmokamas sąskaitas faktūras | `Sales Invoices` |
| `Delivery Notes` | Klientams perduotos prekės | `Customers` |
| `Billable Time` | Klientams dirbtos valandos, už kurias sąskaitą faktūrą išrašysite vėliau | `Sales Invoices` |
| `Withholding Tax Receipts` | Pažymos apie mokestį, kurį klientai išskaičiavo iš mokėjimų | `Sales Invoices` |
| `Suppliers` | Žmonės ir įmonės, iš kurių perkate skolon | |
| `Purchase Quotes` | Pasiūlymai, kuriuos gaunate iš tiekėjų arba kurių iš jų prašote | `Suppliers` |
| `Purchase Orders` | Užsakymai, kuriuos pateikiate tiekėjams | `Suppliers` |
| `Purchase Invoices` | Sąskaitos faktūros, kurias gaunate iš tiekėjų | `Suppliers` |
| `Debit Notes` | Jūsų skolos tiekėjui sumažinimai | `Purchase Invoices` |
| `Goods Receipts` | Iš tiekėjų gautos prekės | `Suppliers` |
| `Inventory Items` | Prekės, kurias perkate, gaminate ir parduodate | |
| `Inventory Transfers` | Atsargos, perkeltos iš vienos saugojimo vietos į kitą | `Inventory Items` |
| `Inventory Write-offs` | Prarastos, sugadintos ar sunaudotos atsargos | `Inventory Items` |
| `Production Orders` | Medžiagų pavertimas pagaminta produkcija | `Inventory Items` |
| `Projects` | Atskirų darbų pajamos ir išlaidos | |
| `Employees` | Žmonės, kuriems mokate atlyginimą | |
| `Payslips` | Kiek kiekvienas darbuotojas uždirbo per mokėjimo laikotarpį | `Employees` |
| `Investments` | Akcijos ir kiti vertybiniai popieriai, kuriuos turi įmonė | |
| `Fixed Assets` | Įranga, transporto priemonės, pastatai | |
| `Depreciation Entries` (ilgalaikio turto) | Kasmetinis ilgalaikio turto nusidėvėjimas | `Fixed Assets` |
| `Intangible Assets` | Programinė įranga, licencijos, patentai | |
| `Amortization Entries` (nematerialiojo turto; Manager abu skirtukus vadina vienodai) | Kasmetinė nematerialiojo turto amortizacija | `Intangible Assets` |
| `Capital Accounts` | Kiekvieno savininko dalis įmonėje | |
| `Special Accounts` | Paskolos, užstatai ir kitos sąskaitos, kurių jums reikia daug | |
| `Journal Entries` | Rankiniai debeto ir kredito įrašai | Visada įjungtas |
| `Folders` | Susijusių įrašų grupavimas | |
| `Reports` | Visos ataskaitos | Visada įjungtas |
| `Settings` | Nustatymai | Visada įjungtas |

Kiekvienas skirtukas paaiškintas atskirame vadove. Nuorodas rasite vadove [Visi skirtukai](/reference/tabs/).
