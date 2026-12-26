---
title: "Bankas izrakstu imports"
description: "Lejupielādējiet izraksta failu no savas bankas, importējiet to un pārvērtiet rindas kategorizētās kvītīs un maksājumos."
sourceHash: "620e975c6a2b"
---
Tā vietā, lai katru kvīti (cilne „Ieņēmumi”) un maksājumu ievadītu ar roku, varat lejupielādēt failu no savas bankas un ļaut programmai Manager tos izveidot. Pēc tam jūs norādāt, par ko katrs no tiem bija.

## 1. Lejupielādējiet failu no savas bankas

Savā internetbankā meklējiet „eksportēt” vai „lejupielādēt darījumus”. Ja tiek piedāvāts, izvēlieties kādu no šiem formātiem:

| Formāts | Faila paplašinājums | Piezīmes |
|---|---|---|
| OFX, QFX, QBO | `.ofx`, `.qfx`, `.qbo` | Uzticams |
| QIF | `.qif` | Uzticams |
| MT940 | `.sta`, `.swi`, `.940` | Uzticams |
| CAMT.052, CAMT.053 | `.camt052`, `.camt053`, `.xml` | Uzticams |
| IIF | `.iif` | Uzticams |
| CSV | `.csv` | Darbojas, ja failā ir virsrakstu rinda. Skatiet tālāk |

PDF izrakstus importēt nevar.

### Ja izmantojat CSV

CSV fails ir vienkārša tabula, un katra banka to veido citādi. Programmai Manager vajadzīga:

- Pirmā rinda ar kolonnu virsrakstiem.
- Datuma kolonna ar virsrakstu, piemēram, ``Date`` vai ``Transaction Date``.
- Summas kolonna ar virsrakstu, piemēram, ``Amount``. Vai divas kolonnas, ``Debit`` un ``Credit``.
- Pēc izvēles ``Description``, ``Payee`` un ``Reference``.

Ja jūsu bankas failā ir citi virsraksti, atveriet to izklājlapu programmā, pārdēvējiet virsrakstus un vēlreiz saglabājiet kā CSV.

CSV fails nepasaka, vai 03/04 ir 3. aprīlis vai 4. marts. Manager to nosaka pēc visiem failā esošajiem datumiem. Fails, kas aptver tikai mēneša pirmās divpadsmit dienas, nedod tam nekādu pavedienu, tāpēc pēc šāda faila importa pārbaudiet datumus. Izmantojiet CSV tikai tad, ja jūsu banka nepiedāvā nevienu citu formātu.

## 2. Importējiet

1. Atveriet cilni `Bank and Cash Accounts`.
2. Noklikšķiniet uz `Import bank statement`.
3. Izvēlieties bankas kontu un failu. Noklikšķiniet uz `Next`.
4. Manager parāda kopsavilkumu: atlikumu pirms un pēc importa, cik darījumu tiks importēts un cik tas atpazinis kā jau importētus.
5. Noklikšķiniet uz `Import`.

Varat sākt arī no paša konta: noklikšķiniet uz tā skaitļa kolonnā `Cleared balance`, pēc tam uz `Import bank statement`. Tad konts jau ir izvēlēts.

Ienākošā nauda kļūst par kvīti. Izejošā nauda kļūst par maksājumu. Katrs no tiem tiek izveidots bez konta, tāpēc ir **nekategorizēts**.

Katram ir datums, apraksts un atsauce no izraksta, un tas ir izpildīts savā datumā. Kas maksāja vai kam tika samaksāts, paliek tukšs, jo izraksts nepasaka, vai vārds ir klients, piegādātājs vai neviens no tiem. Aizpildiet `Paid by` vai `Payee` (tas ir maksājuma saņēmējs) ar bankas noteikumu vai rediģējot darījumu.

### Izraksti, kas pārklājas, nerada problēmas

Ja faila rindai ir tāds pats datums un summa kā izpildītam darījumam, kas šajā bankas kontā jau ir, Manager to uzskata par jau importētu un izlaiž. Tāpēc varat katru nedēļu lejupielādēt „pēdējās 30 dienas”, neradot dublikātus.

Tā pati pārbaude retos gadījumos var izlaist rindu, kas nav dublikāts. Ja divi dažādi darījumi par vienādu summu izpildīti vienā dienā un vienu no tiem jau bijāt ievadījis ar roku, Manager nevar noteikt, kurš no abiem atbilst faila rindām. Pirms noklikšķināt uz `Import`, pārbaudiet, cik darījumu atpazīti kā jau importēti, un pēc tam salīdziniet `Cleared balance` ar izrakstu.

### Bloķēšanas datums

Rindas, kuru datums ir [bloķēšanas datums](/accountants/lock-date/) vai agrāks, tiek izlaistas.

## 3. Kategorizējiet

Pēc importa cilnē `Bank and Cash Accounts` ir redzams darījumu skaits kolonnās `Uncategorized Receipts` un `Uncategorized Payments`. Kamēr neesat tos sakārtojis, to summas atrodas kontā `Suspense`.

Noklikšķiniet uz skaita. Manager parāda šī konta nekategorizētos darījumus.

Katrai rindai ir trīs iespējas:

| Situācija | Kas jādara |
|---|---|
| Atbilst kāds bankas noteikums | Manager parāda kontu, ko iesaka noteikums. Atzīmējiet rindu |
| Neatbilst neviens noteikums, un šāds darījums atkārtosies | Izveidojiet noteikumu no rindas. Tas jau ir aizpildīts ar rindas aprakstu. Skatiet [Bankas noteikumi](/banking/bank-rules/) |
| Vienreizējs darījums | Atveriet darījumu ar `Edit` un izvēlieties kontu |

Kad esat atzīmējis rindas, kuru ieteikumi ir pareizi, noklikšķiniet uz `Batch Update`. Manager piemēro ieteiktos kontus visām rindām uzreiz.

Atkārtojiet to pašu maksājumiem.

## 4. Sakārtojiet īpašās rindas

Dažas rindas nav vienkārši ieņēmumi vai izdevumi.

| Rinda izrakstā | Kā to kategorizēt |
|---|---|
| Klients apmaksā rēķinu | `Accounts receivable` → klients. Rēķina izvēli atstājiet automātisku vai izvēlieties rēķinu pats |
| Jūs apmaksājat piegādātāja rēķinu | `Accounts payable` → piegādātājs |
| Pārskaitījums uz citu jūsu kontu vai no tā | `Inter Account Transfers`. Skatiet [Pārskaitījumi starp kontiem](/banking/transfers/) |
| Izmaksātas algas | `Employee clearing account` → darbinieks |
| Īpašnieka izņēmumi vai ieguldījumi | `Capital Accounts` → īpašnieks |
| Viena iemaksa par vairākiem rēķiniem | Rediģējiet kvīti un pievienojiet rindu katram rēķinam |

::: warning Nereģistrējiet divreiz
Ja par klienta maksājumu jau esat ar roku ievadījis kvīti un pēc tam tas pats maksājums pienāk ar importu, bet ar citu datumu, tas jums būs divreiz. Katram kontam izvēlieties vienu: vai nu ievadiet maksājumus ar roku, vai paļaujieties uz importu. Ja darāt abus, pārliecinieties, ka ar roku ievadītā darījuma izpildes datums un summa sakrīt ar izrakstu, lai Manager atpazītu rindu kā jau importētu.
:::

::: tip Imports aiztaupa rakstīšanu, nevis pārbaudi
Pārlasiet, kas tika importēts un kā tas kategorizēts. Noteikums var atbilst darījumam, par kuru nedomājāt, kad to rakstījāt.
:::

## 5. Pārbaudiet atlikumu

Pēc kategorizēšanas salīdziniet konta `Cleared balance` ar beigu atlikumu savā bankas izrakstā. Tiem jābūt vienādiem. Pēc tam to formāli reģistrējiet ar [bankas konta saskaņošanu](/banking/reconciliation/).

## Importa atsaukšana

Ja importējāt nepareizo failu vai nepareizajā kontā, atveriet `History` uzņēmuma augšējā labajā stūrī un atsauciet importu no turienes. Vai arī cilnēs `Receipts` un `Payments` izmantojiet `Batch Delete`, lai noņemtu importa izveidotos darījumus.
