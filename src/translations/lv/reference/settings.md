---
title: "Visi iestatījumi"
description: "Uzziņa: viss, kas atrodas cilnē „Iestatījumi”, tādā secībā, kā tas redzams, ar skaidrojumu, ko katrs iestatījums dara, un ceļvedi, kurā tas aprakstīts."
sourceHash: "6cd77df801e3"
---
Cilnē `Settings` flīzes ir sakārtotas alfabēta secībā. Tās, kuras tiek izmantotas, atrodas augšā; tās, kuras vēl neesat izmantojis, ir pelēkotas un atrodas zem līnijas. Dažas parādās tikai tad, kad ir ieslēgta cilne, no kuras tās ir atkarīgas.

| Iestatījums | Ko tas dara | Kas vajadzīgs | Ceļvedis |
|---|---|---|---|
| `Access Tokens` | Slepenas atslēgas, kas ļauj citai programmatūrai izmantot API | | [API](/admin/api/) |
| `Bank Rules` | Noteikumi, kas importētiem bankas darījumiem piešķir kategoriju | `Receipts` vai `Payments` | [Bankas noteikumi](/banking/bank-rules/) |
| `Billable Expenses` | Ieslēdz to izmaksu uzskaiti, kas jāpārrēķina klientiem | `Customers` | [Apmaksājamais laiks un pārrēķināmie izdevumi](/sales/billable-time/) |
| `Business Details` | Nosaukums, adrese un logotips, ko drukā uz dokumentiem | | [Instalēšana un uzņēmuma izveide](/start/install/) |
| `Capital subaccounts` | Kategorijas katrā kapitāla kontā, piemēram, īpašnieka izņēmumi | `Capital Accounts` | [Kapitāla konti](/assets/capital-accounts/) |
| `Cash Flow Statement Groups` | Naudas plūsmas pārskata grupas | `Bank and Cash Accounts` | [Finanšu pārskati](/reports/financial-statements/) |
| `Chart of Accounts` | Jūsu konti, grupas un kopsummas | | [Kontu plāns](/accountants/chart-of-accounts/) |
| `Control Accounts` | Papildu kontroles konti, lai bilancē sadalītu analītisko uzskaiti | Attiecīgā cilne | [Kontroles konti](/accountants/control-accounts/) |
| `Currencies` | Pamatvalūta, ārvalstu valūtas, valūtas kursi | | [Valūtu iestatīšana](/currencies/setup/) |
| `Custom Buttons` | Pogas, kas izvēlētajā ekrānā atver paplašinājumu | | [Paplašinājumi](/customize/extensions/) |
| `Custom Fields` | Jūsu pašu lauki formās | | [Pielāgotie lauki](/customize/custom-fields/) |
| `Customer Portals` | Tiešsaistes piekļuve, ar kuru klients redz savus dokumentus | `Customers` | [Klienti](/sales/customers/) |
| `Date & Number Format` | Kā tiek rādīti datumi, laiks un skaitļi; nedēļas pirmā diena | | [Instalēšana un uzņēmuma izveide](/start/install/) |
| `Divisions` | Filiāles vai struktūrvienības, par kurām pārskatus sagatavo atsevišķi | | [Nodaļas un projekti](/accountants/divisions-and-projects/) |
| `Email Settings` | Pasta serveris un e-pasta veidnes | | [E-pasts](/customize/email/) |
| `Expense Claim Payers` | Cilvēki, kas nav ne darbinieki, ne īpašnieki un kas izmaksas sedz no savas naudas | `Expense Claims` | [Izdevumu prasības](/purchases/expense-claims/) |
| `Footers` | Teksta bloki dokumentu apakšdaļai | | [Tēmas un kājenes](/customize/themes-and-footers/) |
| `Forecasts` | Prognozētie ieņēmumi un izdevumi ar atkārtošanās intervālu un pieauguma tempu pārskatam `Forecast Profit & Loss Statement` | | [Finanšu pārskati](/reports/financial-statements/#budgets-and-forecasts) |
| `Inventory Kits` | Vienību kopas, ko pārdod kā vienu rindu | `Inventory Items` | [Komplekti un ražošanas pasūtījumi](/inventory/kits-and-production/) |
| `Inventory Locations` | Vietas, kur glabājas krājumi | | [Atrašanās vietas, pārsūtīšana un norakstīšana](/inventory/locations-and-write-offs/) |
| `Inventory Unit Costs` | Datētas vienības izmaksas, ko izmanto pārdošanas pašizmaksas aprēķinam; `Inventory Cost Correction` | `Inventory Items` | [Krājumu izmaksu noteikšana](/inventory/costing/) |
| `Investment Market Prices` | Datētas cenas, ko izmanto ieguldījumu novērtēšanai | | [Ieguldījumi](/assets/investments/) |
| `Lock Date` | Aizsargā pabeigtos periodus no izmaiņām | | [Bloķēšanas datums](/accountants/lock-date/) |
| `Non-inventory Items` | Atkārtoti izmantojamas rindu pozīcijas pakalpojumiem un maksām | | [Pārdošanas rēķini](/sales/sales-invoices/) |
| `Obsolete Features` | Funkcijas, kas saglabātas tikai tādēļ, lai veci uzņēmumi turpinātu darboties | | – |
| `Payslip Items` | Izpeļņa, atskaitījumi un darba devēja iemaksas | `Payslips` | [Algas lapas](/payroll/payslips/) |
| `Recurring Transactions` | Veidnes dokumentiem, kas atkārtojas | | [Atkārtotas transakcijas](/customize/recurring-transactions/) |
| `Starting Balances` | Sākuma atlikumi, pārejot no citas sistēmas | | [Sākuma atlikumi](/accountants/starting-balances/) |
| `Tax Codes` | Nodokļu likmes, ko piemēro rindām | | [Nodokļu kodi](/tax/tax-codes/) |
| `Themes` | Drukāto dokumentu izkārtojumi | | [Tēmas un kājenes](/customize/themes-and-footers/) |
| `User Permissions` | Ko katrs ierobežotais lietotājs drīkst darīt šajā uzņēmumā | Servera vai mākoņa izdevums | [Lietotāji un atļaujas](/admin/users-and-permissions/) |
| `Web Services` | Valūtas kursu ielāde | | [Valūtu iestatīšana](/currencies/setup/) |
| `Withholding tax` | Ieslēdz saņemamo un maksājamo ieturēto nodokli | | [Ieturētais nodoklis](/tax/withholding-tax/) |

## Iestatījumi, kas atrodas citur

| Ko meklējat | Kur tas ir |
|---|---|
| Kuras cilnes tiek rādītas | `Customize`, zem cilņu saraksta |
| Noklusējuma vērtības jauniem ierakstiem | `Form Defaults`, katra saraksta apakšā |
| Kuras kolonnas rāda saraksts | `Edit columns`, katra saraksta apakšā |
| Periods, kas redzams cilnē `Summary` | `Edit` cilnē `Summary` |
| Lietotāji un paroles | `Users` augšējā joslā |
| Valoda, tumšais režīms | Augšējā josla |
| Datu mape (darbvirsmas izdevumā) | Izvēlne `File` |
| Uzņēmuma pārdēvēšana | `Rename`, blakus uzņēmuma nosaukumam |
| Dublējumi | `Backup`, uzņēmuma ekrāna augšējā labajā stūrī |
