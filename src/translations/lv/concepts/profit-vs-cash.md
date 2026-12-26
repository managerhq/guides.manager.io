---
title: "Peļņa nav nauda"
description: "Kāpēc rentablam uzņēmumam var pietrūkt naudas, ko nozīmē uzkrāšanas princips un kases princips un kā Manager ļauj redzēt abus."
sourceHash: "eaab2c916b02"
---
Jauni uzņēmēji bieži skatās uz bankas konta atlikumu, lai spriestu, kā uzņēmumam klājas. Šim nolūkam tas ir nepareizais skaitlis. Uzņēmums var būt rentabls, bet tam var trūkt naudas, vai arī tas var strādāt ar zaudējumiem, kaut gan bankas kontā naudas ir pietiekami.

## Kāpēc tie atšķiras

Četras lietas maina naudu, neskarot peļņu, vai peļņu, neskarot naudu:

| Notikums | Nauda | Peļņa |
|---|---|---|
| Jūs izrakstāt rēķinu klientam, kurš maksā nākamajā mēnesī | Pagaidām nemainās | Pieaug tagad |
| Piegādātājs izraksta jums rēķinu, un jūs maksājat nākamajā mēnesī | Pagaidām nemainās | Samazinās tagad |
| Jūs pērkat iekārtas vai krājumus | Samazinās tagad | Pagaidām nemainās (par izdevumiem tas kļūst vēlāk kā nolietojums vai tad, kad krājumi tiek pārdoti) |
| Jūs saņemat aizdevumu, atmaksājat aizdevumu vai īpašnieks iegulda vai izņem naudu | Mainās | Nemainās nekad |

## Divi uzskaites veidi

**Uzkrāšanas princips** ieņēmumus uzskaita tad, kad tos nopelnāt (rēķina datumā), un izdevumus tad, kad tie rodas (piegādātāja rēķina datumā). Tā grāmatveži mēra darbības rezultātus, un tā Manager kārto jūsu grāmatvedību.

**Kases princips** ieņēmumus uzskaita tad, kad nauda ienāk, un izdevumus tad, kad nauda iziet. Dažas nodokļu administrācijas ļauj maziem uzņēmumiem sniegt pārskatus šādi.

Tālāk redzamais piemērs ir viens un tas pats uzņēmums, uzskaitīts abos veidos. Tas sākas ar vienu rēķinu: mainiet mēnesi, kurā tas izrakstīts, un mēnesi, kurā tas apmaksāts. Pēc tam ar pogu „+ Pievienot” augšā pievienojiet daļējus maksājumus un pēc tam piegādātāja rēķinu un īri.

<div data-widget="cash-accrual"></div>

## Tas pats piemērs tabulā

Klientam janvārī izrakstīts rēķins par 4,000, pusi viņš samaksā februārī un pārējo martā. Piegādātāja rēķins par 1,500 ir datēts ar janvāri un apmaksāts februārī. Īre ir 500 mēnesī.

| Mēnesis | Uzkrāšana: ieņēmumi | Uzkrāšana: izdevumi | Uzkrāšana: peļņa | Kase: ieņēmumi | Kase: izdevumi | Kase: peļņa |
|---|--:|--:|--:|--:|--:|--:|
| Janvāris | 4,000 | 2,000 | 2,000 | 0 | 500 | (500) |
| Februāris | 0 | 500 | (500) | 2,000 | 2,000 | 0 |
| Marts | 0 | 500 | (500) | 2,000 | 500 | 1,500 |
| Aprīlis | 0 | 500 | (500) | 0 | 500 | (500) |
| **Kopā** | **4,000** | **3,500** | **500** | **4,000** | **3,500** | **500** |

Kopsummas sakrīt. Atšķiras tikai laiks.

## Programmā Manager jūs izvēlaties katram pārskatam atsevišķi

Jūs nekad nenorādāt programmai Manager, ka „šis uzņēmums strādā pēc kases principa”. Rēķinus vienmēr ievadāt ar datumu, kurā tie izrakstīti, un kvītis (cilne „Ieņēmumi”) ar datumu, kurā nauda saņemta. Pēc tam katrā pārskatā laukā `Accounting method` izvēlaties `Accrual basis` vai `Cash basis`.

- Šī iespēja ir pārskatos `Profit and Loss Statement`, `Balance Sheet`, `Trial Balance` un nodokļu pārskatos.
- Cilnes `Summary` formā `Edit` ir izvēles rūtiņa `Show balances on cash basis`.

Pēc kases principa Manager katru rēķinu uzskaita proporcionāli tam, cik liela tā daļa ir apmaksāta. Rēķins, kas apmaksāts uz pusi, rāda pusi no saviem ieņēmumiem un pusi no sava nodokļa. Neapmaksātie rēķini izkrīt no kontiem `Accounts receivable` un `Accounts payable`.

::: tip Kuru izmantot?
Uzņēmuma vadīšanai izmantojiet uzkrāšanas principu: tas parāda, vai jūs patiešām pelnāt. Kases principu izmantojiet tikai tur, kur to prasa jūsu nodokļu noteikumi. Ja neesat pārliecināts, kurš attiecas uz jums, jautājiet savam grāmatvedim vai nodokļu administrācijai.
:::

## Naudas uzraudzība

Lai redzētu, kur nauda palikusi, izmantojiet šos rīkus:

- Cilne `Bank and Cash Accounts` rāda katra konta atlikumu.
- Pārskats `Cash Flow Statement` izskaidro naudas izmaiņas periodā, sadalot tās pamatdarbības, ieguldīšanas un finansēšanas darbībās.
- Pārskats `Aged Receivables` rāda, kas jums ir parādā naudu un cik ilgi. Neapmaksātie rēķini ir peļņa, ko vēl nevarat tērēt.

Vairāk lasiet ceļvedī [Finanšu pārskati](/reports/financial-statements/).
