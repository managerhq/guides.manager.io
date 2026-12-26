---
title: "Bankas un skaidras naudas konti"
description: "Pievienojiet savus bankas kontus, kases un kredītkartes un uzziniet, ko nozīmē atlikumi, kurus Manager rāda katram kontam."
sourceHash: "cf1b30d7cb99"
---
Bankas vai skaidras naudas konts programmā Manager ir jebkura vieta, kur uzņēmums glabā naudu: norēķinu konts, krājkonts, kase, sīko izdevumu kase, maksājumu pakalpojums, piemēram, PayPal, vai kredītkarte. Manager pret tiem visiem izturas vienādi.

Ja vēl neesat to izdarījis, ieslēdziet cilni `Bank and Cash Accounts`, izmantojot `Customize`.

## Konta pievienošana

1. Atveriet cilni `Bank and Cash Accounts` un noklikšķiniet uz `New Bank or Cash Account`.
2. Aizpildiet veidlapu un noklikšķiniet uz `Create`.

| Lauks | Kas jāievada |
|---|---|
| `Name` | Konta nosaukums, kādu lietojat ikdienā, piemēram, „ANZ uzņēmuma konts” vai „Veikala kase” |
| `Code` | Īss kods, nav obligāts |
| `Currency` | Redzams tikai tad, ja jums ir ārvalstu valūtas. Atstājiet tukšu, ja konts ir pamatvalūtā |
| `Division` | Redzams tikai tad, ja izmantojat nodaļas |
| `Control account` | Redzams tikai tad, ja esat izveidojis pielāgotus kontroles kontus bankas kontiem. Ar to kredītkarti var uzrādīt kā saistības: skatiet [Kontroles konti](/accountants/control-accounts/) |
| `International Bank Account Number (IBAN)` | Atzīmējiet, lai norādītu IBAN |
| `Can have pending transactions` | Atzīmējiet kontiem, kuros maksājumu var reģistrēt, pirms banka to ir apstrādājusi. Skaidrojums ir tālāk |
| `Credit limit` | Atzīmējiet, lai norādītu overdrafta vai kartes limitu |
| `Inactive` | Paslēpj slēgtu kontu no sarakstiem |

Jauna konta atlikums ir nulle. Lai ievadītu naudu, kas kontā jau ir, dodieties uz `Settings` → `Starting Balances` → `Bank and Cash Accounts`. Skatiet [Sākuma atlikumi](/accountants/starting-balances/).

::: note Pievienojiet tikai uzņēmumam piederošus kontus
Nepievienojiet personīgo bankas kontu vai personīgo karti, ko uzņēmuma vajadzībām izmantojat tikai reizēm. To, kas ar to nopirkts, reģistrējiet kā [izdevumu prasību](/purchases/expense-claims/).
:::

Pievienojot pirmo kontu, jūsu kontu plānā tiek izveidoti divi konti: `Cash & cash equivalents`, kas bilancē summē visus jūsu bankas un skaidras naudas kontus, un `Inter Account Transfers`, kas izskaidrots sadaļā [Pārskaitījumi starp kontiem](/banking/transfers/).

## Ienākošā un izejošā nauda

Naudas kustību bankas vai skaidras naudas kontā reģistrē trīs cilnēs:

| Cilne | Ko reģistrē |
|---|---|
| `Receipts` | Saņemto naudu |
| `Payments` | Samaksāto naudu |
| `Inter Account Transfers` | Naudu, kas pārvietota no viena jūsu konta uz citu |

Skatiet [Kvītis un maksājumi](/banking/receipts-and-payments/).

## Kolonnas

| Kolonna | Nozīme |
|---|---|
| `Uncategorized Receipts`, `Uncategorized Payments` | Importēti darījumi, kuriem vēl jānorāda konts. Noklikšķiniet uz skaitļa, lai tos sakārtotu |
| `Cleared balance` | Banka apstrādāto darījumu kopsumma. Tai jāsakrīt ar jūsu bankas izrakstu |
| `Pending deposits` | Nauda, ko esat reģistrējis kā saņemtu, bet banka vēl nav apstrādājusi |
| `Pending withdrawals` | Maksājumi, ko esat reģistrējis, bet banka vēl nav apstrādājusi |
| `Actual balance` | `Cleared balance` + `Pending deposits` − `Pending withdrawals`. Tik daudz kontā būs, kad viss būs izpildīts. Tas ir atlikums jūsu grāmatvedībā |
| `Last Bank Reconciliation` | Konta pēdējās saskaņošanas datums |

Ar `Edit columns` izvēlieties, kuras kolonnas rādīt.

## Neizpildīti un izpildīti darījumi

Daži darījumi prasa laiku. Jūs izrakstāt čeku 28. datumā, bet piegādātājs to iesniedz bankā 4. datumā. Piektdienā pieņemat karšu maksājumus, bet nauda jūsu kontā nonāk pirmdienā.

Ja kontam ir atzīmēts `Can have pending transactions`, katrai šī konta kvītij (cilne „Ieņēmumi”), maksājumam un pārskaitījumam ir lauks `Cleared`:

| Izvēle | Nozīme |
|---|---|
| `On the same date` | Banka darījumu apstrādāja darījuma datumā |
| `On a later date` | Ievadiet datumu, kurā darījums parādījās bankas izrakstā. Kamēr vēl gaidāt, atstājiet datumu tukšu: tad darījuma statuss ir `Pending` |

Jūsu grāmatvedībā darījums skaitās no tā paša datuma. Salīdzinot ar bankas izrakstu, tas skaitās no izpildes datuma. Tieši šī atšķirība ļauj veikt [bankas konta saskaņošanu](/banking/reconciliation/).

Kasei atstājiet `Can have pending transactions` neatzīmētu. Skaidra nauda nekad nav neizpildīta. To var atstāt neatzīmētu arī bankas kontam, kuru papildināt tikai ar izrakstu importu: importētie darījumi vienmēr ir izpildīti savā datumā.

### Kad neizpildīts darījums tiek izpildīts

Cilnē `Bank and Cash Accounts` noklikšķiniet uz skaitļa konta kolonnā `Pending deposits` vai `Pending withdrawals`. Manager parāda darījumus, kas vēl gaida. Tam darījumam, kurš ir nonācis bankā, noklikšķiniet uz `Edit` un ievadiet datumu no izraksta.

## Skaidras naudas konti

Izveidojiet skaidras naudas kontu katrai vietai, kur glabājat skaidru naudu: „Veikala kase”, „Sīko izdevumu kase”. Pārdošanu skaidrā naudā reģistrējiet kā kvītis kasē, bet ieņēmumu nodošanu bankā kā pārskaitījumu starp kontiem no kases uz bankas kontu.

Regulāri pārskaitiet skaidro naudu un salīdziniet to ar atlikumu programmā Manager. Ja tie atšķiras, reģistrējiet maksājumu (kases iztrūkums) vai kvīti (kases pārpalikums), norādot kontu, piemēram, „Kases pārpalikums un iztrūkums”.

## Kredītkartes

Uzņēmumam piederoša kredītkarte ir bankas konts ar negatīvu atlikumu. Pirkumi ir maksājumi no kartes, tāpēc atlikums samazinās. Atmaksas un kartes rēķina apmaksa to atkal palielina.

1. Pievienojiet karti kā bankas kontu. Atzīmējiet `Credit limit`, lai norādītu kartes limitu.
2. Katru pirkumu reģistrējiet kā maksājumu no kartes.
3. Kartes rēķina apmaksu reģistrējiet kā pārskaitījumu starp kontiem no sava bankas konta uz karti.

Ja brīdī, kad sākāt lietot Manager, par karti jau bijāt parādā, ievadiet tās sākuma atlikumu kā negatīvu summu.

Karti bilancē var uzrādīt divējādi. Abi veidi ir pareizi.

| Kur karte tiek uzrādīta | Kā | Kam tas noder |
|---|---|---|
| Postenī `Cash & cash equivalents`, to samazinot | Nedariet neko. Tā ir noklusējuma izvēle | Lai uzreiz redzētu, cik naudas jums paliks, kad karte būs apmaksāta |
| Kā saistības | Saistību grupā izveidojiet pielāgotu kontroles kontu bankas kontiem, nosaucot to, piemēram, „Kredītkartes”, un izvēlieties to kartes laukā `Control account`. Skatiet [Kontroles konti](/accountants/control-accounts/) | Lai atsevišķi redzētu, kas jums ir un ko esat parādā. Piemērotāk, ja karti nedzēšat pilnībā katru mēnesi |

Cilnē `Bank and Cash Accounts` kartes atlikums abos gadījumos ir negatīvs. Cilnē `Summary` pie saistībām tas pats atlikums tiek rādīts kā pozitīva parāda summa.

## Izrakstu imports rakstīšanas vietā

Ja jūsu banka ļauj lejupielādēt izrakstus, varat tos importēt un kategorizēt rindas, nevis ievadīt katru kvīti un maksājumu ar roku. Skatiet [Bankas izrakstu imports](/banking/import-bank-statements/).
