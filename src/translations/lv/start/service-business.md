---
title: "Iestatiet viena cilvēka pakalpojumu uzņēmumu"
navTitle: "Viena cilvēka pakalpojumu uzņēmums"
description: "Iestatījumi pašnodarbinātajiem, konsultantiem, amatniekiem un citiem, kas strādā paši sev un pārdod savu laiku. Kuras cilnes ieslēgt, kādus kontus izveidot un ko izlaist."
sourceHash: "dbb04d141310"
---
Šie iestatījumi jums der, ja strādājat pats sev un pārdodat pakalpojumus: esat grāmatvedis, jurists, konsultants, santehniķis, galdnieks, remonta meistars, dizainers, programmētājs. Jums nav krājumu, nav darbinieku, par pirkumiem parasti maksājat uzreiz, un jums nav partneru.

Jūs vēlaties sagatavot piedāvājumus, izrakstīt rēķinus, reģistrēt katra darba laiku un izmaksas, aprēķināt nodokli, ja tas jādara, un redzēt, cik esat nopelnījis. Viss tālāk aprakstītais aizņem apmēram pusstundu.

## 1. Izveidojiet uzņēmumu

Izveidojiet to un ievadiet savus datus un logotipu: skatiet [Instalēšana un uzņēmuma izveide](/start/install/).

## 2. Ieslēdziet cilnes

Noklikšķiniet uz `Customize` un atzīmējiet šīs cilnes.

| Cilne | Kāpēc |
|---|---|
| `Bank and Cash Accounts` | Katram uzņēmumam vajadzīga vismaz viena vieta, kur atrodas nauda, pat ja tā ir jūsu paša kabata |
| `Receipts`, `Payments` | Ienākošā un izejošā nauda |
| `Customers`, `Sales Invoices` | Lai izrakstītu klientiem rēķinus un redzētu, kas jums vēl ir parādā |
| `Capital Accounts` | Lai reģistrētu naudu, ko ieguldāt uzņēmumā un izņemat no tā |

Šīs pievienojiet tikai tad, ja tās uz jums attiecas.

| Cilne vai iestatījums | Pievienojiet, ja |
|---|---|
| `Sales Quotes` | Klienti pirms darba sākuma sagaida piedāvājumu, tāmi vai priekšlikumu |
| `Billable Time` | Jūs prasāt samaksu par stundām. Skatiet [Apmaksājamais laiks un pārrēķināmie izdevumi](/sales/billable-time/) |
| `Settings` → `Billable Expenses` | Jūs klienta vārdā maksājat par materiāliem vai citām izmaksām un pēc tam tās iekļaujat klienta rēķinā |
| `Expense Claims` | Jūs bieži maksājat uzņēmuma izdevumus ar personīgo naudu. Skatiet [Izdevumu prasības](/purchases/expense-claims/) |
| `Inter Account Transfers` | Jums ir vairāk nekā viens bankas vai skaidras naudas konts un jūs pārvietojat naudu starp tiem |
| `Fixed Assets` | Jums pieder iekārtas, instrumenti vai transportlīdzeklis, kam aprēķināt nolietojumu. Skatiet [Pamatlīdzekļi](/assets/fixed-assets/) |
| `Suppliers`, `Purchase Invoices` | Jūs pērkat ar pēcapmaksu un piegādātāju rēķinus apmaksājat vēlāk |

Ja par kādu cilni neesat pārliecināts, atstājiet to izslēgtu. To var pievienot dienā, kad tā kļūst vajadzīga.

## 3. Pievienojiet savu bankas kontu

Pievienojiet katru kontu, ko uzņēmums izmanto: skatiet [Bankas un skaidras naudas konti](/banking/bank-accounts/). Uzņēmuma kredītkarti un sīkās kases kārbiņu pievieno tāpat.

## 4. Izveidojiet savus kontus

Atveriet `Settings` → `Chart of Accounts` un izveidojiet vajadzīgos ieņēmumu un izdevumu kontus. Sarakstam jābūt īsam.

| Veids | Piemēri |
|---|---|
| Ieņēmumi | „Atlīdzība par pakalpojumiem” vai „Darbs par stundas likmi” un „Darbs par fiksētu cenu”, ja vēlaties tos redzēt atsevišķi. „Citi ieņēmumi” neregulāriem gadījumiem |
| Izdevumi | „Īre”, „Tālrunis un internets”, „Ceļa izdevumi”, „Instrumenti un iekārtas”, „Apdrošināšana”, „Profesionālie pakalpojumi”, „Bankas komisijas” |

::: tip Pieskaņojiet nodokļu deklarācijai
Apskatiet izdevumu kategorijas nodokļu deklarācijā, ko iesniedzat kā pašnodarbinātais, un nosauciet savus izdevumu kontus tāpat. Gada beigās skaitļus varēsiet uzreiz pārnest uz deklarāciju.
:::

Kontus, kas vajadzīgi cilnēm, Manager pievieno, kad cilni lietojat pirmo reizi: kontu `Accounts receivable` ar pirmo rēķinu, kontu `Billable time` ar pirmo laika ierakstu. Tos var pārdēvēt, bet nevar izdzēst, kamēr tie tiek izmantoti. Vienīgajam īpašniekam `Retained earnings` vienkārši nozīmē peļņu, ko esat atstājis uzņēmumā. Šo kontu varat pārdēvēt, piemēram, par „Īpašnieka kapitālu”. Skatiet [Kontu plāns](/accountants/chart-of-accounts/).

## 5. Pievienojiet sevi kā īpašnieku

Atveriet cilni `Capital Accounts` un pievienojiet vienu kapitāla kontu ar savu vārdu. Nauda, ko ieguldāt, ir kvīts (cilne „Ieņēmumi”) uz šo kontu. Nauda, ko izņemat sev, ir maksājums uz to. Ne viens, ne otrs nav ne ieņēmumi, ne izdevumi. Skatiet [Kapitāla konti](/assets/capital-accounts/).

## 6. Nodoklis, ja to aprēķināt

Ja saviem pakalpojumiem jums jāpiemēro pārdošanas nodoklis, PVN vai GST, pirms pirmā rēķina izveidojiet nodokļu kodus sadaļā `Settings` → `Tax Codes`: skatiet [Nodokļu kodi](/tax/tax-codes/). Vispirms augšējā joslā pārbaudiet `Extensions`: varbūt jūsu valstij jau ir gatavi iestatījumi. Ja jūsu pakalpojumi netiek aplikti ar nodokli, izlaidiet šo soli, un nodokļu lauki jums netraucēs.

## 7. Sakārtojiet rēķinu izskatu

- Iestatiet automātisku rēķinu numerāciju un savus parastos apmaksas noteikumus ar `Form Defaults` cilnē `Sales Invoices`.
- Ierakstiet savus bankas rekvizītus un apmaksas norādījumus kājenē: skatiet [Tēmas un kājenes](/customize/themes-and-footers/).
- Iestatiet [e-pastu](/customize/email/), lai rēķinus varētu sūtīt no Manager.

## Ikdienā

| Kas notiek | Ko jūs reģistrējat |
|---|---|
| Klients jautā cenu | Pārdošanas piedāvājumu. Kad klients to pieņem, ar `Copy to` izveidojiet rēķinu |
| Jūs strādājat par stundas likmi | Apmaksājamo laiku darba gaitā. Iekļaujiet to rēķinā, kad izrakstāt rēķinu klientam |
| Jūs pabeidzat darbu | Pārdošanas rēķinu |
| Klients samaksā | Kvīti, kas attiecināta uz rēķinu. Skatiet [Maksājumu saņemšana](/sales/getting-paid/) |
| Jūs kaut ko pērkat uzņēmumam no uzņēmuma konta | Maksājumu uz izdevumu kontu |
| Jūs kaut ko pērkat uzņēmumam par savu naudu | Izdevumu prasību, laukā `Paid by` norādot sevi |
| Jūs pērkat materiālus viena klienta darbam | Maksājumu uz kontu `Billable expenses`, izvēloties klientu |
| Jūs izņemat naudu sev | Maksājumu uz savu kapitāla kontu |

## Lai viss būtu vienkārši

- Ja visi klienti maksā uzreiz un nevienam nav vajadzīgs rēķins, cilnes `Customers` un `Sales Invoices` varat izlaist un katru pārdošanu reģistrēt kā kvīti.
- Ja sākat gada vidū vai pārejat no citas programmas, ievadiet savu sākuma stāvokli: skatiet [Iestatiet īstu uzņēmumu](/start/setup-checklist/).
- Neesat pārliecināts, kā kaut kas darbosies? Vispirms izmēģiniet to [testa uzņēmumā](/start/practice-business/).
