---
title: "Klienti"
description: "Pievienojiet personas un uzņēmumus, kam pārdodat ar pēcapmaksu, noskaidrojiet, cik katrs ir parādā, un sūtiet izrakstus."
sourceHash: "810b109ce1fd"
---
Klients programmā Manager ir tas, kam jūs izrakstāt rēķinus un kas maksā vēlāk. Pircējam, kurš samaksā uzreiz, klienta kartīte nav vajadzīga: reģistrējiet [kvīti](/banking/receipts-and-payments/) un ierakstiet viņa vārdu.

Ieslēdziet cilni `Customers`, izmantojot `Customize`.

## Klienta pievienošana

Atveriet cilni `Customers`, noklikšķiniet uz `New Customer`, aizpildiet veidlapu un noklikšķiniet uz `Create`.

| Lauks | Kam tas paredzēts |
|---|---|
| `Name` | Klienta vārds vai nosaukums, ko drukā uz dokumentiem |
| `Code` | Nav obligāts. Izvēloties klientu, vārda vietā varat ierakstīt kodu |
| `Credit limit` | Lielākā summa, kādu esat gatavs ļaut klientam būt parādā. Manager rāda, cik liels kredīts vēl atlicis. Tas neliedz izrakstīt rēķinus virs limita |
| `Currency` | Redzams, ja izmantojat ārvalstu valūtas. Visi šī klienta piedāvājumi, pasūtījumi, rēķini un kredītrēķini (ekrānā „Kredīta Piezīmes”) tad ir šajā valūtā |
| `Billing address` | Tiek automātiski ierakstīta piedāvājumos, pasūtījumos, rēķinos un kredītrēķinos |
| `Delivery address` | Tiek ierakstīta piegādes pavadzīmēs (ekrānā „Piegādes piezīme”). Redzama, ja izmantojat cilni `Delivery Notes` |
| `Email` | Tiek izmantots, kad dokumentu klientam nosūtāt pa e-pastu |
| `Division` | Redzams, ja izmantojat nodaļas |
| `Control account` | Redzams, ja klientiem esat izveidojis pielāgotus kontroles kontus |
| `Autofill` → `Sales Invoice` → `Due date` | Jūsu apmaksas nosacījumi šim klientam, piemēram, `Net` 30 `Days`. Jauni šī klienta rēķini sākumā tiek izveidoti ar šiem nosacījumiem |
| `Autofill` → `Billable Time` → `Hourly rate` | Redzams, ja izmantojat apmaksājamo laiku |
| `Inactive` | Paslēpj klientu no sarakstiem. Vēsture saglabājas |

::: tip Kam noder kodi
Lauks `Code` ļauj atšķirt divus klientus ar vienādu vārdu. Ar to arī katru liela klienta nodaļu vai filiāli var izveidot kā atsevišķu klientu ar saviem rēķiniem un savu atlikumu.
:::

Visam pārējam, ko vēlaties glabāt par klientu, piemēram, piegādes maršrutam vai pārdošanas reģionam, pievienojiet [pielāgotu lauku](/customize/custom-fields/).

Jauns klients nav parādā neko. Ja klients jums jau bija parādā, kad sākāt lietot Manager, ievadiet viņa neapmaksātos rēķinus: skatiet [Sākuma atlikumi](/accountants/starting-balances/).

## Klienta noņemšana

Klientu var dzēst tikai, kamēr uz viņu nekas neatsaucas: `Edit`, pēc tam `Delete`. Ja klientam jau ir rēķini vai citi darījumi, Manager atsakās to dzēst un parāda, kas uz klientu atsaucas. Tā vietā atzīmējiet `Inactive`. Ja klients atgriežas, noņemiet atzīmi.

## Kā lasīt sarakstu

Kolonnas izvēlieties ar `Edit columns`. Noderīgākās:

| Kolonna | Nozīme |
|---|---|
| `Accounts receivable` | Cik klients jums pašlaik ir parādā, viņa valūtā. Noklikšķiniet, lai redzētu darījumus, no kuriem šī summa veidojas |
| `Status` | `Paid`, ja atlikums ir nulle; `Unpaid`, ja klients ir parādā jums; `Overpaid`, ja jūs esat parādā klientam |
| `Available credit` | `Credit limit` mīnus `Accounts receivable`. Tukšs, ja limits nav noteikts |
| `Uninvoiced` | Klienta apmaksājamais laiks un pārrēķināmie izdevumi, par kuriem vēl neesat izrakstījis rēķinu. Noklikšķiniet, lai izrakstītu rēķinu |
| `Qty to deliver` | Preces, par kurām klientam rēķins ir izrakstīts, bet kuras vēl nav piegādātas |
| `Qty to invoice` | Preces, kas klientam ir piegādātas, bet par kurām rēķins vēl nav izrakstīts |
| `Withholding tax receivable` | Nodoklis, ko klients ieturējis no maksājumiem un par ko vēl gaidāt izziņu |
| `Sales Invoices`, `Sales Orders`, `Sales Quotes`, `Credit Notes`, `Delivery Notes`, `Receipts` | Cik katra veida dokumentu klientam ir. Noklikšķiniet uz skaitļa, lai tos redzētu |

Kolonnas `Accounts receivable` kopsumma ir rinda `Accounts receivable` jūsu bilancē. Grāmatvedībā šo posteni sauc par debitoru parādiem.

## Klients ar kredīta atlikumu

Statuss `Overpaid` un negatīva summa kolonnā `Accounts receivable` nozīmē, ka jūs esat parādā klientam. Tā notiek, ja:

- klients samaksāja avansu, pirms izrakstījāt rēķinu,
- klients samaksāja divreiz vai par daudz, vai
- jūs izrakstījāt kredītrēķinu pēc tam, kad klients jau bija samaksājis.

Šo pārmaksu automātiski izlieto klienta nākamais rēķins. Ja vēlaties naudu atdot, skatiet [Kredītrēķini un naudas atmaksa](/sales/credit-notes/).

## Izraksti

Izraksts ir kopsavilkums, ko nosūtāt klientam, lai atgādinātu, cik viņš ir parādā. Ir divu veidu izraksti, abi atrodami cilnē `Reports`:

| Pārskats | Ko rāda | Kad izmantot |
|---|---|---|
| `Customer Statements (Unpaid Invoices)` | Katru neapmaksāto rēķinu ar tā apmaksas termiņu un atlikumu | Lai atgādinātu par maksājumu |
| `Customer Statements (Transactions)` | Visus perioda rēķinus, kredītrēķinus un maksājumus ar tekošo atlikumu | Kad klients vēlas salīdzināt savu uzskaiti ar jūsējo |

Noklikšķiniet uz pārskata, pēc tam uz `New Report`, izvēlieties klientu un datumus un noklikšķiniet uz `Create`. Izrakstu varat izdrukāt ar `Print`, saglabāt kā `PDF` vai nosūtīt ar `Email`.

Izraksts jūsu kontus neietekmē. Darījumu izrakstā rēķini ir debets (klienta parāds pieaug), bet maksājumi ir kredīts (klienta parāds samazinās).

::: note Pārdošana par tūlītēju samaksu izrakstos neparādās
Izraksts rāda to, kas ir gājis caur klienta atlikumu `Accounts receivable`. Pārdošana, kas reģistrēta tikai ar kvīti (cilne „Ieņēmumi”) uz ieņēmumu kontu, šo atlikumu nav skārusi, tāpēc izrakstā tās nav pat tad, ja laukā `Paid by` izvēlējāties klientu.
:::

## Kas jums ir parādā un cik ilgi kavē

`Reports` → `Aged Receivables` sarindo neapmaksātos rēķinus pēc tā, cik ilgi tie ir kavēti. Ieskatieties tajā katru nedēļu. Skatiet [Visi pārskati](/reports/all-reports/).

## Klientu portāls

Servera un mākoņa izdevumā varat ļaut klientam tiešsaistē apskatīt savus dokumentus.

### Portāla izveide

Atveriet `Settings` → `Customer Portals`, noklikšķiniet uz `New Customer Portal`, izvēlieties klientu un atzīmējiet, ko viņš drīkst redzēt: pārdošanas piedāvājumus, pārdošanas pasūtījumus, pārdošanas rēķinus, kredītrēķinus, piegādes pavadzīmes.

### Piekļuves piešķiršana klientam

Lietotājvārda un paroles nav. Portāls ir tīmekļa adrese, kurā ietverts garš nejaušs identifikators, un portālu var atvērt ikviens, kam šī adrese ir zināma.

1. Sadaļā `Settings` → `Customer Portals` pie portāla noklikšķiniet uz `View`.
2. Laukā `Customer Portal` ir saite `Go to Customer Portal`. Nokopējiet saites adresi.
3. Nosūtiet adresi klientam.

### Ko redz klients

- Lapu `Summary` ar viņa vārdu, norēķinu adresi, piegādes adresi un e-pastu, kā tie ierakstīti pie jums.
- Sarakstu katram dokumentu veidam, ko atzīmējāt. Rēķinu sarakstā redzama katra rēķina kopsumma, neapmaksātais atlikums un tas, vai rēķins ir apmaksāts.
- Katru dokumentu var atvērt un izdrukāt.

Portāls ir paredzēts tikai skatīšanai. Klients neko nevar mainīt un neredz kvītis, izrakstus un pārskatus. Portāls nolasa jūsu aktuālos datus, tāpēc jauns vai labots rēķins parādās nākamajā reizē, kad klients tajā ieskatās.

### Kas jāzina

- Klienta pārlūkprogrammai jāspēj sasniegt jūsu Manager. Mākoņa izdevumā tas ir iespējams vienmēr. Servera izdevumā jūsu serverim jābūt sasniedzamam no interneta. Darbvirsmas izdevumā saite atveras tikai jūsu paša datorā.
- Lai mainītu, ko klients redz, rediģējiet portālu un atzīmējiet dokumentu veidus vai noņemiet to atzīmes.
- Lai portālu slēgtu, rediģējiet to un noklikšķiniet uz `Delete`. Adrese uzreiz pārstāj darboties.

::: warning Izturieties pret saiti kā pret atslēgu
Ikviens, kura rokās nonāk adrese, redz tos pašus dokumentus ar jūsu cenām. Adresi nevar uzminēt, taču to var pārsūtīt. Atzīmējiet tikai tos dokumentu veidus, kas klientam vajadzīgi, un dzēsiet portālu, ja adrese nonāk nepareizās rokās.
:::

## Piegādātājs, kas ir arī klients

Izveidojiet viņu pa vienai reizei katrā cilnē. Klienta skatīšanas ekrānā, ko atver ar `View`, `Copy to` → `New Supplier` pārkopē datus. Abi atlikumi tiek uzskaitīti atsevišķi. Kā vienu ieskaitīt pret otru, skatiet [Maksājumi piegādātājiem](/purchases/paying-suppliers/).
