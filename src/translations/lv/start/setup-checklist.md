---
title: "Iestatiet īstu uzņēmumu"
navTitle: "Iestatīšanas kontrolsaraksts"
description: "Kontrolsaraksts īsta uzņēmuma iestatīšanai programmā Manager tādā secībā, kas prasa vismazāk pārtaisīšanas."
sourceHash: "f716d3b98d47"
---
Izejiet šo sarakstu cauri vienu reizi. Vairums soļu aizņem minūti. Pie katra ir saite uz ceļvedi, kas to izskaidro.

## Pirms kaut ko ievadāt

| Solis | Kur | Ceļvedis |
|---|---|---|
| Ievadiet uzņēmuma nosaukumu, adresi un logotipu | `Settings` → `Business Details` | [Instalēšana un uzņēmuma izveide](/start/install/) |
| Iestatiet pamatvalūtu | `Settings` → `Currencies` → `Base Currency` | [Valūtu iestatīšana](/currencies/setup/) |
| Iestatiet datumu un skaitļu formātus | `Settings` → `Date & Number Format` | |
| Ieslēdziet vajadzīgās cilnes | `Customize` | [Izvēlieties cilnes](/start/tabs/) |
| Instalējiet savas valsts nodokļu iestatījumus, ja tādi ir | `Extensions` augšējā joslā | [Paplašinājumi](/customize/extensions/) |

## Izveidojiet karkasu

| Solis | Kur | Ceļvedis |
|---|---|---|
| Izveidojiet ieņēmumu un izdevumu kontus | `Settings` → `Chart of Accounts` | [Kontu plāns](/accountants/chart-of-accounts/) |
| Izveidojiet nodokļu kodus, ja aprēķināt vai atskaitāt nodokli | `Settings` → `Tax Codes` | [Nodokļu kodi](/tax/tax-codes/) |
| Pievienojiet bankas un skaidras naudas kontus | `Bank and Cash Accounts` | [Bankas un skaidras naudas konti](/banking/bank-accounts/) |
| Pievienojiet īpašniekus | `Capital Accounts` | [Kapitāla konti](/assets/capital-accounts/) |
| Pievienojiet klientus un piegādātājus | `Customers`, `Suppliers` | [Klienti](/sales/customers/), [Piegādātāji](/purchases/suppliers/) |
| Pievienojiet inventāra vienības, ja jums ir krājumi | `Inventory Items` | [Krājumu uzskaites pamati](/inventory/basics/) |
| Pievienojiet darbiniekus un algas lapas posteņus, ja jums ir darbinieki | `Employees`, `Settings` → `Payslip Items` | [Darbinieki](/payroll/employees/) |
| Pievienojiet pamatlīdzekļus (ekrānā „Ilgtermiņa aktīvi”) | `Fixed Assets` | [Pamatlīdzekļi](/assets/fixed-assets/) |

## Ievadiet sākuma stāvokli

Izlaidiet šo sadaļu, ja uzņēmums ir pavisam jauns.

Izvēlieties sākuma datumu, parasti finanšu gada vai mēneša pirmo dienu. Pēc tam ievadiet, kas uzņēmumam piederēja un ko tas bija parādā iepriekšējā dienā.

| Solis | Kur |
|---|---|
| Bankas kontu atlikumi | `Settings` → `Starting Balances` → `Bank and Cash Accounts` |
| Neapmaksātie klientu rēķini | Ievadiet katru cilnē `Sales Invoices` ar tā sākotnējo datumu |
| Neapmaksātie piegādātāju rēķini | Ievadiet katru cilnē `Purchase Invoices` ar tā sākotnējo datumu |
| Krājumu daudzumi un izmaksas | `Settings` → `Starting Balances` → `Inventory Items` |
| Pamatlīdzekļi: iegādes izmaksas un līdz šim uzkrātais nolietojums | `Settings` → `Starting Balances` → `Fixed Assets` |
| Aizdevumi, īpašnieku atlikumi un citi bilances konti | `Settings` → `Starting Balances` |

Pilni norādījumi ir ceļvedī [Sākuma atlikumi](/accountants/starting-balances/).

## Sakārtojiet dokumentu izskatu

| Solis | Kur | Ceļvedis |
|---|---|---|
| Ieslēdziet automātisku rēķinu numerāciju un noklusējuma apmaksas noteikumus | `Form Defaults` cilnē `Sales Invoices` | [Saraksti un pakešu rīki](/customize/lists-and-bulk-tools/) |
| Pievienojiet rēķiniem apmaksas norādījumus | `Settings` → `Footers` | [Tēmas un kājenes](/customize/themes-and-footers/) |
| Iestatiet e-pastu | `Settings` → `Email Settings` | [E-pasts](/customize/email/) |

## Aizsargājiet savu darbu

| Solis | Ceļvedis |
|---|---|
| Izveidojiet dublējumu un izlemiet, cik bieži to darīsiet | [Dublēšana un atjaunošana](/admin/backup/) |
| Servera vai mākoņa izdevumā pievienojiet lietotājus un nosakiet, ko katrs drīkst darīt | [Lietotāji un atļaujas](/admin/users-and-permissions/) |

## Pārbaudiet

Atveriet cilni `Summary`.

- Vai `Cash & cash equivalents` ir vienāds ar jūsu īsto bankas kontu atlikumu kopsummu sākuma datumā, plus vai mīnus tas, ko esat ievadījis kopš tā laika?
- Vai `Accounts receivable` un `Accounts payable` atbilst tam, ko klienti ir parādā jums un ko jūs esat parādā piegādātājiem?
- Vai ir rinda `Suspense`? Ja ir, noklikšķiniet uz tās un izlabojiet to, kas tajā atrodas. Skatiet [Pagaidu konts „Aizkavēšanās”](/accountants/suspense/).
