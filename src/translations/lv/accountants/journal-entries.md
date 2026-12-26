---
title: "Žurnāla ieraksti"
description: "Kad izmantot žurnāla ierakstu un kad ne, kā aizpildīt veidlapu, un biežākās korekcijas ar piemēriem."
sourceHash: "f523927e0799"
---
Žurnāla ieraksts ir vienīgā vieta programmā Manager, kur debetu un kredītu ievadāt pats. Tas paredzēts korekcijām, ko nesedz neviens cits dokuments.

## Kad to izmantot un kad ne

Ja ir īpaši šim nolūkam paredzēta cilne, vienmēr izmantojiet to. Tā dod numerāciju, statusus, izrakstus un pārskatus, ko žurnāla ieraksts nedod.

| Neizmantojiet žurnāla ierakstu šim | Tā vietā izmantojiet |
|---|---|
| Saņemta vai samaksāta nauda | `Receipts`, `Payments` |
| Naudas pārvietošana starp jūsu kontiem | `Inter Account Transfers` |
| Pārdošana un pirkumi uz kredīta | `Sales Invoices`, `Purchase Invoices` |
| Algas | `Payslips` |
| Nolietojums | `Depreciation Entries` |
| Krājumu zudumi | `Inventory Write-offs` |
| Sākuma atlikumi | `Settings` → `Starting Balances` |

Žurnāla ierakstu izmantojiet šādos gadījumos:

- Uzkrājumi un priekšapmaksas perioda beigās
- Nepareizā kontā ieliktas summas labošana, ja nevarat rediģēt sākotnējo dokumentu
- Peļņas sadale uz biedru kapitāla kontiem
- Dividenžu izsludināšana
- Aizņēmumam pieskaitīto procentu reģistrēšana
- Bezcerīga parāda norakstīšana
- Pārklasificēšana starp bilances kontiem

## Veidlapas aizpildīšana

Atveriet `Journal Entries` un noklikšķiniet uz `New Journal Entry`.

| Lauks | Ko ievadīt |
|---|---|
| `Date` | Datumu, uz kuru korekcija attiecas |
| `Reference` | Numuru. Atzīmējiet `Automatic reference`, lai Manager ierakstus numurētu jūsu vietā |
| `Narration` | Kāpēc ieraksts tiek veikts. Rakstiet to cilvēkam, kurš to lasīs pēc diviem gadiem |
| `Currency` | Tikai tad, ja ieraksts ir ārvalstu valūtā |

Katrā rindā ir:

| Kolonna | Ko ievadīt |
|---|---|
| `Account` | Kontu. Kontroles konti prasa norādīt klientu, piegādātāju, darbinieku, aktīvu un tā tālāk |
| `Description` | Papildu informāciju par rindu, ja vēlaties |
| `Debit` vai `Credit` | Summu, tikai vienā pusē |
| `Tax Code` | Tikai tad, ja rindai jāparādās nodokļu pārskatos. Skatiet [Rindas ar nodokļu kodu](#lines-with-a-tax-code) |
| `Project`, `Division` | Ja tos izmantojat un konts tos pieļauj |

Lai pievienotu vēl rindas, noklikšķiniet uz `Add line`. Ierakstam vajadzīgas vismaz divas.

**Debeta summai jābūt vienādai ar kredīta summu.** Kamēr strādājat, Manager starpību rāda kā `Out of balance`. Sarakstā kolonna `Status` rāda `Balanced` vai `Unbalanced`. Jebkura starpība nelīdzsvarotā ierakstā tiek iegrāmatota kontā `Suspense`, lai grāmatvedība kopumā joprojām būtu līdzsvarā.

Iespējas zem rindām:

- `Column` → `Item`, `Description`, `Qty`: papildu kolonnas ierakstiem, kas pārvieto inventāra vienības, piemēram, [atrasto krājumu pieņemšanai uzskaitē](/inventory/locations-and-write-offs/#stock-you-find-writing-on).
- `For tax purposes, this is`: vai rindas ar nodokļu kodu nodokļu pārskatos tiek uzskatītas par pārdošanu vai par pirkumiem.
- `Cash transaction for cash flow statement purposes`: atzīmējiet, ja ieraksts atspoguļo naudas kustību.

### Rindas ar nodokļu kodu

Žurnāla ierakstā summa ar nodokļu kodu vienmēr ir summa, **ieskaitot** nodokli. Manager to sadala: neto daļa nonāk rindas kontā, bet nodokļa daļa nonāk nodokļa kontā tajā pašā pusē. Rindas bez nodokļu koda tiek iegrāmatotas pilnā apmērā.

Ja kaut vienā rindā ir nodokļu kods, parādās `For tax purposes, this is`. Izvēlieties `sale or sale adjustment` vai `purchase or purchase adjustment`, lai nodoklis nonāktu jūsu nodokļu pārskatu pareizajā pusē.

::: example Ar nodokli aplikta izdevuma pārcelšana uz pamatlīdzekli (ekrānā „Ilgtermiņa aktīvi”)
Statnis jaunai kravas automašīnai maksāja 100.00, ieskaitot 10% nodokli, un tika reģistrēts kā transportlīdzekļu izdevumi, nodokli atskaitot kā priekšnodokli. Jūsu grāmatvedis nolemj, ka visi 100.00 kopā ar nodokli pieder kravas automašīnas iegādes izmaksām un nodokli atskaitīt nevar.

| Konts | Nodokļu kods | Debits | Kredīts |
|---|---|--:|--:|
| Ilgtermiņa aktīvi, par iegādes izmaksām → kravas automašīna | | 100.00 | |
| Motora transportlīdzekļu izdevumi | 10% | | 100.00 |

`For tax purposes, this is` → `purchase or purchase adjustment`. Kravas automašīnas iegādes izmaksas pieaug par 100.00. Izdevumi samazinās par 90.91, kas arī sākotnēji tika tajos iegrāmatots, un atskaitītais nodoklis 9.09 tiek atcelts.
:::

## Piemēri

Summas ir piemēri. Kontu nosaukumi, kas nav Manager iebūvēto kontu nosaukumi, ir konti, ko izveidotu jūs pats.

### Izdevumu uzkrāšana

Decembrī patērētā elektrība, 400, tiks piestādīta rēķinā janvārī.

| Konts | Debits | Kredīts |
|---|--:|--:|
| Elektrība | 400.00 | |
| Uzkrātie izdevumi | | 400.00 |

Datums: 31. decembris. Kad janvārī pienāk rēķins, pirkuma rēķinu ievadiet kontā „Uzkrātie izdevumi”, nevis `Electricity`.

### Priekšapmaksas reģistrēšana

Jūs 1. oktobrī samaksājāt 1,200 par gada apdrošināšanu un maksājumu reģistrējāt kontā „Nākamo periodu izdevumi”. 31. decembrī trīs mēneši ir izlietoti.

| Konts | Debits | Kredīts |
|---|--:|--:|
| Apdrošināšana | 300.00 | |
| Nākamo periodu izdevumi | | 300.00 |

### Bezcerīga parāda norakstīšana

Klients nekad nesamaksās rēķinu 1042 par 950.

| Konts | Debits | Kredīts |
|---|--:|--:|
| Bezcerīgie parādi | 950.00 | |
| Pieprasījumi → klients → rēķins 1042 | | 950.00 |

Pēc tam rēķins tiek rādīts kā apmaksāts. Ieņēmumi paliek tur, kur tie sākotnēji reģistrēti, tāpēc pārdošanas skaitļi joprojām rāda šo pārdošanu, un izdevumi kontā „Bezcerīgie parādi” to dzēš.

Norakstīšana ir paredzēta naudai, ko nevarat piedzīt. Atgrieztas preces, cenas samazinājumi un garantijas atmaksas ir [kredītrēķini](/sales/credit-notes/) (ekrānā „Kredīta Piezīmes”), nevis bezcerīgi parādi.

**Ja rēķinā bija nodoklis**, ieraksts ir atkarīgs no jūsu nodokļu noteikumiem. Jautājiet savam grāmatvedim, kurš variants attiecas uz jums. Ņemsim rēķinu par 350.00 plus 10% nodoklis, kopā 385.00.

*Nodoklis joprojām jāmaksā, lai gan jums nekad netika samaksāts.* Norakstiet visus 385.00 bez nodokļu koda. Nodoklis 35.00 kļūst par daļu no jūsu zaudējumiem.

| Konts | Debits | Kredīts |
|---|--:|--:|
| Bezcerīgie parādi | 385.00 | |
| Pieprasījumi → klients → rēķins | | 385.00 |

*Nodokli var atgūt.* Ievadiet tās pašas summas, rindā „Bezcerīgie parādi” ielieciet rēķina nodokļu kodu un pie `For tax purposes, this is` izvēlieties `sale or sale adjustment`. Manager iegrāmato 350.00 kontā „Bezcerīgie parādi” un samazina `Tax payable` par 35.00.

| Konts | Nodokļu kods | Debits | Kredīts |
|---|---|--:|--:|
| Bezcerīgie parādi | 10% | 385.00 | |
| Pieprasījumi → klients → rēķins | | | 385.00 |

**Ja klients tomēr samaksā**, neizdzēsiet norakstīšanu. Dienā, kad par to uzzināt, veiciet pretēju ierakstu: debetā `Accounts receivable` ar klientu un rēķinu, kredītā „Bezcerīgie parādi”, ar to pašu nodokļu kodu, ja to izmantojāt. Rēķins atkal ir neapmaksāts, un kvīti (cilne „Ieņēmumi”) par to reģistrējat kā parasti.

### Klienta parāda jums ieskaits pret jūsu parādu viņam

Kāds uzņēmums ir gan jūsu klients, gan piegādātājs. Tas jums ir parādā 1,000 pēc pārdošanas rēķina, bet jūs tam esat parādā 200 pēc pirkuma rēķina. Jūs vienojaties par savstarpēju ieskaitu.

| Konts | Debits | Kredīts |
|---|--:|--:|
| Apmaksājami konti → piegādātājs → pirkuma rēķins | 200.00 | |
| Pieprasījumi → klients → pārdošanas rēķins | | 200.00 |

Summa ir mazākais no abiem atlikumiem. Pirkuma rēķins tiek rādīts kā apmaksāts, un pārdošanas rēķinā paliek iekasējami 800.

Ja iesaistīti vairāki rēķini, abās rindās laukā `Invoice` atstājiet `Automatic`. Manager summu vispirms attiecina uz rēķiniem ar agrākajiem apmaksas termiņiem.

Žurnāla ieraksts ir iekšējs dokuments, un otrai pusei nav ko nosūtīt, tāpēc par ieskaitu vienojieties ar to rakstiski. Ja labāk vēlaties apmainīties ar dokumentiem, izrakstiet tam kā klientam [kredītrēķinu](/sales/credit-notes/) un ievadiet par to kā piegādātāju [debeta piezīmi](/purchases/debit-notes/), katru par ieskaitāmo summu.

### Procentu pieskaitīšana aizņēmumam

Banka jūsu aizņēmuma atlikumam pieskaitīja procentus 85.

| Konts | Debits | Kredīts |
|---|--:|--:|
| Procentu izdevumi | 85.00 | |
| Bankas aizņēmums | | 85.00 |

### Peļņas sadale starp biedriem

Gada peļņa 60,000 tiek sadalīta vienādās daļās starp diviem biedriem.

| Konts | Debits | Kredīts |
|---|--:|--:|
| Nerealizētais peļņa | 60,000.00 | |
| Kapitāla Konti → Biedrs A → Peļņas daļa | | 30,000.00 |
| Kapitāla Konti → Biedrs B → Peļņas daļa | | 30,000.00 |

Skatiet [Kapitāla konti](/assets/capital-accounts/).

### Dividenžu izsludināšana

| Konts | Debits | Kredīts |
|---|--:|--:|
| Nerealizētais peļņa | 10,000.00 | |
| Izmaksājamās dividendes | | 10,000.00 |

To vēlāka izmaksa ir maksājums kontā „Izmaksājamās dividendes”.

## Atkārtoti žurnāla ieraksti

Ierakstam, ko veicat katru mēnesi, piemēram, priekšapmaksas pakāpeniskai norakstīšanai izdevumos, iestatiet atkārtotu žurnāla ierakstu sadaļā `Settings` → `Recurring Transactions`. Skatiet [Atkārtotas transakcijas](/customize/recurring-transactions/).

## Ieraksta stornēšana

Programmā Manager nav pogas „stornēt”. Lai nākamajā periodā stornētu uzkrājumu, atveriet ierakstu ar `View`, noklikšķiniet uz `Clone`, nomainiet datumu un apmainiet vietām debeta un kredīta summas.
