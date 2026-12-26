---
title: "Izvēlieties cilnes"
description: "Jaunā uzņēmumā ir četras cilnes. Pārējās ieslēdziet, kad tās kļūst vajadzīgas. Kuras izvēlēties izplatītākajiem uzņēmumu veidiem."
sourceHash: "6e2cf40a48ff"
---
Manager spēj daudz, taču lielākajai daļai uzņēmumu vajadzīga tikai daļa no tā. Tāpēc jaunā uzņēmumā ir redzamas četras cilnes, kas ir vienmēr:

- `Summary`: jūsu finansiālais stāvoklis un peļņa vienā acu uzmetienā.
- `Journal Entries`: grāmatvedības korekcijām.
- `Reports`: visi pārskati.
- `Settings`: kā uzņēmums ir iestatīts.

Viss pārējais tiek ieslēgts ar `Customize`.

## Ciļņu ieslēgšana un izslēgšana

1. Noklikšķiniet uz `Customize` zem cilnēm kreisajā malā.
2. Atzīmējiet vajadzīgās cilnes.
3. Noklikšķiniet uz `Update`.

Dažas cilnes sarakstā parādās tikai pēc tam, kad esat atzīmējis cilni, no kuras tās ir atkarīgas. Cilnēm `Receipts` un `Payments` ir vajadzīga cilne `Bank and Cash Accounts`. Cilnei `Sales Invoices` ir vajadzīga cilne `Customers`. Cilnei `Credit Notes` ir vajadzīga cilne `Sales Invoices`.

Cilnes izslēgšana nekad neko neizdzēš. Cilne, kurā ir ieraksti, paliek redzama arī tad, ja noņemat tās atzīmi.

## Ieteikumi pēc uzņēmuma veida

| Jūs esat | Sāciet ar šīm cilnēm |
|---|---|
| Pašnodarbinātais vai konsultants | `Bank and Cash Accounts`, `Receipts`, `Payments`, `Customers`, `Sales Invoices`. Skatiet [Viena cilvēka pakalpojumu uzņēmums](/start/service-business/) |
| Veikals, kas pārdod par tūlītēju samaksu | `Bank and Cash Accounts`, `Receipts`, `Payments`, `Inventory Items`, `Suppliers`, `Purchase Invoices` |
| Tirdzniecības vai vairumtirdzniecības uzņēmums | Iepriekš minētās un vēl `Customers`, `Sales Invoices`, `Sales Orders`, `Purchase Orders`, `Delivery Notes`, `Goods Receipts` |
| Uzņēmums ar darbiniekiem | Pievienojiet `Employees` un `Payslips` |
| Uzņēmums ar iekārtām vai transportlīdzekļiem | Pievienojiet `Fixed Assets` un `Depreciation Entries` |
| Personālsabiedrība vai vienīgais īpašnieks, kurš iegulda un izņem naudu | Pievienojiet `Capital Accounts` |

Sāciet ar mazumiņu. Cilni var pievienot jebkurā laikā, un agrākie ieraksti netiek ietekmēti.

Mazāk ciļņu nozīmē arī vienkāršāku programmu visur citur. Konti, pārskati, iestatījumi un formu lauki, kas pieder pie kādas cilnes, parādās tikai tad, kad šī cilne ir ieslēgta.

## Cilnes, kas jums var nebūt vajadzīgas

| Cilne | Bez tās var iztikt, ja |
|---|---|
| `Customers`, `Sales Invoices` | Visi jums maksā uzreiz. Reģistrējiet kvīti (cilne „Ieņēmumi”) un ierakstiet pircēja vārdu |
| `Suppliers`, `Purchase Invoices` | Par visu maksājat pirkuma brīdī, pat ja pārdevējs jums izsniedz rēķinu. Reģistrējiet maksājumu |
| `Sales Quotes`, `Sales Orders`, `Purchase Quotes`, `Purchase Orders` | Šie dokumenti jums nav vajadzīgi. Neviens no tiem nemaina jūsu kontus |
| `Inter Account Transfers` | Jums ir tikai viens bankas vai skaidras naudas konts |
| `Inventory Transfers` | Visi krājumi atrodas vienā vietā |
| `Production Orders` | Visu, ko pārdodat, jūs pērkat gatavu |
| `Employees`, `Payslips` | Algas aprēķina kāds cits, un jūs reģistrējat tikai kopsummas |
| `Capital Accounts` | Uzņēmums ir kapitālsabiedrība ar akcionāriem vai dalībniekiem. Skatiet [Kapitāla konti](/assets/capital-accounts/) |

## Visas cilnes

| Cilne | Kam tā paredzēta | Kas vajadzīgs |
|---|---|---|
| `Summary` | Bilance un peļņas vai zaudējumu aprēķins vienā ekrānā | Vienmēr ieslēgta |
| `Bank and Cash Accounts` | Jūsu bankas konti, kases, kredītkartes | |
| `Receipts` | Saņemtā nauda | `Bank and Cash Accounts` |
| `Payments` | Samaksātā nauda | `Bank and Cash Accounts` |
| `Inter Account Transfers` | Nauda, kas pārvietota starp jūsu pašu kontiem | `Bank and Cash Accounts` |
| `Bank Reconciliations` | Jūsu ierakstu saskaņošana ar bankas izrakstiem | `Bank and Cash Accounts` |
| `Expense Claims` | Uzņēmuma izdevumi, ko kāds apmaksājis no savas kabatas | |
| `Customers` | Personas un uzņēmumi, kam pārdodat ar pēcapmaksu | |
| `Sales Quotes` | Piedāvājumi, ko sūtāt klientiem | `Customers` |
| `Sales Orders` | Klientu veiktie pasūtījumi | `Customers` |
| `Sales Invoices` | Rēķini, ko sūtāt klientiem | `Customers` |
| `Credit Notes` | Klienta parāda samazinājumi | `Sales Invoices` |
| `Late Payment Fees` | Maksa par kavētiem rēķiniem | `Sales Invoices` |
| `Delivery Notes` | Klientiem nodotās preces | `Customers` |
| `Billable Time` | Klientu labā nostrādātās stundas, par kurām rēķins tiks izrakstīts vēlāk | `Sales Invoices` |
| `Withholding Tax Receipts` | Apliecinājumi par nodokli, ko klienti ieturējuši no maksājumiem | `Sales Invoices` |
| `Suppliers` | Personas un uzņēmumi, no kuriem pērkat ar pēcapmaksu | |
| `Purchase Quotes` | Piedāvājumi, ko saņemat vai pieprasāt no piegādātājiem | `Suppliers` |
| `Purchase Orders` | Pasūtījumi, ko veicat piegādātājiem | `Suppliers` |
| `Purchase Invoices` | Rēķini, ko saņemat no piegādātājiem | `Suppliers` |
| `Debit Notes` | Jūsu parāda piegādātājam samazinājumi | `Purchase Invoices` |
| `Goods Receipts` | No piegādātājiem saņemtās preces | `Suppliers` |
| `Inventory Items` | Preces, ko pērkat, ražojat un pārdodat | |
| `Inventory Transfers` | Krājumi, kas pārvietoti starp atrašanās vietām | `Inventory Items` |
| `Inventory Write-offs` | Zuduši, bojāti vai izlietoti krājumi | `Inventory Items` |
| `Production Orders` | Materiālu pārvēršana gatavās precēs | `Inventory Items` |
| `Projects` | Atsevišķu darbu ieņēmumi un izmaksas | |
| `Employees` | Cilvēki, kam maksājat algu | |
| `Payslips` | Ko katrs darbinieks nopelnījis algas periodā | `Employees` |
| `Investments` | Uzņēmumam piederošās akcijas un citi vērtspapīri | |
| `Fixed Assets` | Iekārtas, transportlīdzekļi, ēkas | |
| `Depreciation Entries` | Pamatlīdzekļu (ekrānā „Ilgtermiņa aktīvi”) ikgadējais nolietojums | `Fixed Assets` |
| `Intangible Assets` | Programmatūra, licences, patenti | |
| `Amortization Entries` | Nemateriālo aktīvu ikgadējā amortizācija | `Intangible Assets` |
| `Capital Accounts` | Katra īpašnieka daļa uzņēmumā | |
| `Special Accounts` | Aizdevumi, depozīti un citi konti, kādu jums vajag daudz | |
| `Journal Entries` | Manuāli debeta un kredīta ieraksti | Vienmēr ieslēgta |
| `Folders` | Saistītu ierakstu grupēšana | |
| `Reports` | Visi pārskati | Vienmēr ieslēgta |
| `Settings` | Iestatīšana | Vienmēr ieslēgta |

Katra cilne ir izskaidrota savā ceļvedī. Saites skatiet lapā [Visas cilnes](/reference/tabs/).
