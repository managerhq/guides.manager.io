---
title: "Jūsu pirmie darījumi"
description: "Pusstundas ilgs izmēģinājums soli pa solim. Pievienojiet bankas kontu, reģistrējiet maksājumu un kvīti, izrakstiet klientam rēķinu, saņemiet samaksu un izlasiet rezultātu cilnē „Kopsavilkums”."
sourceHash: "a1d2e2c4a81c"
---
Šajā izmēģinājumā jauns, tukšs uzņēmums soli pa solim veic to, ko vairums uzņēmumu dara katru nedēļu. Ja vēlaties, izmantojiet testa uzņēmumu: ekrānā `Businesses` izveidojiet uzņēmumu ar nosaukumu „Izmēģinājums” un pēc tam to noņemiet. Skatiet [Vingrinieties testa uzņēmumā](/start/practice-business/).

## 1. Ieslēdziet cilnes

Noklikšķiniet uz `Customize` un atzīmējiet `Bank and Cash Accounts`, `Receipts`, `Payments`, `Customers` un `Sales Invoices`. Noklikšķiniet uz `Update`.

## 2. Pievienojiet bankas kontu

1. Atveriet cilni `Bank and Cash Accounts` un noklikšķiniet uz `New Bank or Cash Account`.
2. Laukā `Name` ierakstiet, kā jūs šo kontu saucat, piemēram, „Uzņēmuma norēķinu konts”.
3. Noklikšķiniet uz `Create`.

Konta sākuma atlikums ir nulle. Ja jūsu īstajā kontā jau ir nauda, to programmai Manager norādāt sadaļā `Settings` → `Starting Balances`. Skatiet [Sākuma atlikumi](/accountants/starting-balances/). Šajā izmēģinājumā atstājiet nulli.

Tagad apskatiet cilni `Summary`. Zem virsraksta `Assets` ir parādījusies jauna rinda: `Cash & cash equivalents`. Šo kontu Manager pievienoja jūsu vietā.

## 3. Reģistrējiet īpašnieka ieguldīto naudu

No tukša konta neko nevar iztērēt, tāpēc vispirms reģistrējiet īpašnieka naudu.

1. Ar `Customize` ieslēdziet cilni `Capital Accounts`, atveriet to, noklikšķiniet uz `New Capital Account`, ievadiet īpašnieka vārdu un noklikšķiniet uz `Create`.
2. Atveriet cilni `Receipts` un noklikšķiniet uz `New Receipt`.
3. Iestatiet lauku `Date`. Laukā `Received in` izvēlieties savu bankas kontu.
4. Pirmajā rindā laukā `Account` izvēlieties `Capital Accounts` un pēc tam izvēlieties īpašnieku.
5. Kā summu ievadiet 5,000. Noklikšķiniet uz `Create`.

Cilnē `Summary` rindā `Cash & cash equivalents` ir 5,000.00, un tikpat ir rindā `Capital Accounts` zem virsraksta `Equity`. Peļņa joprojām ir nulle: īpašnieka nauda nav ieņēmumi.

## 4. Izveidojiet izdevumu kontu un apmaksājiet rēķinu

Programmā Manager nav gatava ieņēmumu un izdevumu kontu saraksta. Jūs pats izveidojat tos kontus, kas vajadzīgi jūsu uzņēmumam.

1. Atveriet `Settings` → `Chart of Accounts`.
2. Pusē `Profit and Loss Statement` noklikšķiniet uz `New Account`.
3. Nosauciet kontu „Ire” un noklikšķiniet uz `Create`. Tāpat izveidojiet kontus „Pārdošana” un „Biroja preces”.

Tagad samaksājiet īri:

1. Atveriet cilni `Payments` un noklikšķiniet uz `New Payment`.
2. Iestatiet lauku `Date` un laukā `Paid from` izvēlieties bankas kontu.
3. Laukā `Payee` (tas ir maksājuma saņēmējs) izvēlieties `Other` un ierakstiet izīrētāja vārdu.
4. Rindā laukā `Account` izvēlieties `Rent` un ievadiet 800.
5. Noklikšķiniet uz `Create`.

Cilne `Summary` tagad rāda kontu `Rent` ar 800.00 pie izdevumiem, tīros zaudējumus 800.00 un 4,200.00 bankā.

## 5. Izrakstiet klientam rēķinu

1. Atveriet cilni `Customers`, noklikšķiniet uz `New Customer`, ievadiet vārdu vai nosaukumu un noklikšķiniet uz `Create`.
2. Atveriet cilni `Sales Invoices` un noklikšķiniet uz `New Sales Invoice`.
3. Iestatiet lauku `Issue date` un izvēlieties klientu laukā `Customer`.
4. Rindā aizpildiet lauku `Description`, laukā `Account` izvēlieties `Sales`, laukā `Qty` ievadiet 1 un laukā `Unit price` ievadiet 1,500.
5. Noklikšķiniet uz `Create`.

Tagad jūs redzat rēķinu tādu, kādu to redzēs klients. Lai to nosūtītu, izmantojiet `Print`, `PDF` vai `Email`.

Pārbaudiet cilni `Summary`: rindā `Accounts receivable` ir 1,500.00 un rindā `Sales` ir 1,500.00. Jūsu peļņa ir 700.00, bet bankas konta atlikums nav mainījies. Pārdošana tiek uzskaitīta no rēķina datuma neatkarīgi no tā, vai jums jau ir samaksāts.

Sarakstā `Sales Invoices` rēķinam kolonnā `Balance due` ir 1,500.00.

## 6. Saņemiet samaksu

1. Atveriet rēķinu ar `View`.
2. Noklikšķiniet uz `Copy to` un pēc tam uz `New Receipt`.
3. Manager aizpilda klientu, kontu `Accounts receivable`, rēķinu un vēl nesamaksāto summu. Laukā `Received in` izvēlieties bankas kontu un iestatiet lauku `Date`.
4. Noklikšķiniet uz `Create`.

Rēķina statuss tagad ir `Paid in full`. Cilnē `Summary` rinda `Accounts receivable` atkal ir nulle, un bankā ir 5,700.00. Peļņa joprojām ir 700.00, jo samaksa tikai pārvērta vienu aktīvu (parādu, ko jums bija parādā) citā (naudā).

## 7. Izlasiet rezultātu

Jūsu cilnei `Summary` jāizskatās šādi:

| Bilance | | Peļņas vai zaudējumu aprēķins | |
|---|--:|---|--:|
| Skaidra nauda un tās ekvivalenti | 5,700.00 | Pārdošana | 1,500.00 |
| Kapitāla Konti | 5,000.00 | Ire | 800.00 |
| Nerealizētais peļņa | 700.00 | Tīrā peļņa (zaudējums) | 700.00 |

Ar nosaukumu `Retained earnings` Manager apzīmē nesadalīto peļņu, tas ir, peļņu, ko uzņēmums ir paturējis. Tā vienmēr ir vienāda ar visu līdz šim gūto peļņu, tāpēc bilance sakrīt: aktīvi 5,700, no īpašnieka 5,000 un vēl 700 nopelnīti.

Noklikšķiniet uz jebkura skaitļa. Katrs no tiem atver darījumus, kas to veido.

## Ko esat iemācījies

- Ienākošā nauda ir **kvīts** (cilne „Ieņēmumi”). Izejošā nauda ir **maksājums**. Katram vajadzīgs bankas vai skaidras naudas konts un konts, kas parāda, par ko nauda saņemta vai samaksāta.
- **Pārdošanas rēķins** rēķina izrakstīšanas dienā reģistrē ieņēmumus un klienta parādu. **Kvīts**, kas attiecināta uz kontu `Accounts receivable`, šo parādu dzēš.
- Dažus kontus izveido Manager. Ieņēmumu un izdevumu kontus izveidojat jūs.
- Cilne `Summary` vienmēr rāda pašreizējo stāvokli. Nekas nav jāiegrāmato atsevišķi vai jāslēdz.

## Ko darīt tālāk

- [Iestatiet īstu uzņēmumu](/start/setup-checklist/)
- [Bankas un skaidras naudas konti](/banking/bank-accounts/)
- [Pārdošanas rēķini](/sales/sales-invoices/)
- [Grāmatvedība desmit minūtēs](/concepts/the-big-picture/), ja iepriekš lietotie vārdi jums bija sveši
