---
title: "Piegādātāji"
description: "Pievienojiet uzņēmumus, no kuriem pērkat ar pēcapmaksu, un sekojiet tam, cik katram esat parādā."
sourceHash: "d66bb6988759"
---
Piegādātājs programmā Manager ir tas, kurš jums sūta rēķinus, ko apmaksājat vēlāk. Par to, ko apmaksājat uzreiz, piegādātāja ieraksts nav vajadzīgs: reģistrējiet [maksājumu](/banking/receipts-and-payments/) un ierakstiet nosaukumu.

Ieslēdziet cilni `Suppliers`, noklikšķinot uz `Customize`.

## Piegādātāja pievienošana

Atveriet cilni `Suppliers`, noklikšķiniet uz `New Supplier`, aizpildiet veidlapu un noklikšķiniet uz `Create`.

| Lauks | Ko tas dara |
|---|---|
| `Name` | Piegādātāja nosaukums |
| `Code` | Nav obligāts. To var ierakstīt nosaukuma vietā |
| `Credit limit` | Lielākā summa, ko piegādātājs ļauj jums būt parādā. Manager rāda, cik vēl atlicis |
| `Currency` | Redzams, ja jums ir ārvalstu valūtas. Pasūtījumi, rēķini un debeta piezīmes šim piegādātājam tad ir šajā valūtā |
| `Address` | Tiek drukāta pirkuma pasūtījumos |
| `Email` | Tiek izmantots, kad sūtāt pirkuma pasūtījumu pa e-pastu |
| `Division` | Redzams, ja izmantojat nodaļas |
| `Control account` | Redzams, ja esat izveidojuši pielāgotus kontroles kontus piegādātājiem |
| `Inactive` | Paslēpj piegādātāju sarakstos |

Piegādātāju, kuram ir darījumi, nevar izdzēst, jo darījumi zaudētu savu piegādātāju. Tā vietā atzīmējiet `Inactive`. Neaktīvie piegādātāji paliek saraksta `Suppliers` apakšā, izbalināti, un tur jūs varat tos labot un atzīmi atkal noņemt.

`Code` noder ne tikai ātrai ievadei: tas ļauj atšķirt divus piegādātājus ar vienādu nosaukumu vai divas viena uzņēmuma pasūtījumu nodaļas, ko esat izveidojuši kā atsevišķus piegādātājus. Lai par piegādātāju reģistrētu vēl kaut ko, piemēram, kontaktpersonu, pievienojiet [pielāgotu lauku](/customize/custom-fields/).

## Saraksta lasīšana

| Kolonna | Nozīme |
|---|---|
| `Accounts payable` | Cik pašlaik esat parādā piegādātājam, viņa valūtā. Noklikšķiniet, lai redzētu darījumus |
| `Status` | `Paid`, ja atlikums ir nulle, `Unpaid`, ja esat parādā viņam, `Overpaid`, ja viņš ir parādā jums |
| `Available credit` | `Credit limit` mīnus `Accounts payable` |
| `Qty to receive` | Preces, par kurām piegādātājs ir izrakstījis rēķinu, bet kuras vēl nav pienākušas |
| `Qty awaiting invoice` | Preces, kas ir pienākušas, bet par kurām piegādātājs vēl nav izrakstījis rēķinu |
| `Withholding tax payable` | Nodoklis, ko ieturējāt no maksājumiem piegādātājam un vēl esat parādā nodokļu administrācijai |
| `Purchase Invoices`, `Purchase Orders`, `Purchase Quotes`, `Debit Notes`, `Goods Receipts`, `Payments` | Cik ir katra veida dokumentu. Noklikšķiniet, lai tos redzētu |

Kolonnas `Accounts payable` kopsumma ir rinda `Accounts payable` jūsu bilancē.

## Izraksti un parādu vecuma analīze

| Pārskats | Ko rāda |
|---|---|
| `Aged Payables` | Neapmaksātos piegādātāju rēķinus pēc tā, cik ilgi tie ir kavēti. Izmantojiet to maksājumu plānošanai |
| `Supplier Summary` | Katra piegādātāja sākuma atlikumu, rēķinos izrakstīto, samaksāto un beigu atlikumu periodā |
| `Supplier Statements (Unpaid Invoices)` | Viena piegādātāja neapmaksātos rēķinus |
| `Supplier Statements (Transactions)` | Visu, kas periodā noticis ar vienu piegādātāju, lai salīdzinātu ar izrakstu, ko viņš jums atsūtīja |

Piegādātāju izraksti ir paredzēti jūsu pašu vajadzībām. Piegādātājam tos sūta reti.

Pārskatā `Supplier Statements (Transactions)` debets un kredīts ir no tā viedokļa, cik jūs esat parādā: rēķins ir kredīts, jo tas palielina parādu, bet maksājums ir debets.

Izrakstā ir tikai tas, kas gājis caur kontu `Accounts payable`. Rēķina, ko apmaksājāt ar vienkāršu maksājumu uz izdevumu kontu, tajā nav, pat ja laukā `Payee` (tas ir maksājuma saņēmējs) izvēlējāties piegādātāju.

## Kad piegādātāji nav vajadzīgi vispār

Ja katru rēķinu apmaksājat, tiklīdz tas pienāk, varat iztikt bez cilnēm `Suppliers` un `Purchase Invoices` un katru rēķinu reģistrēt kā maksājumu uz izdevumu kontu. Jūs zaudējat iespēju redzēt, cik esat parādā, jo nekad neesat ilgi neko parādā.

Abus veidus var apvienot: rēķini piegādātājiem, kas pārdod jums ar pēcapmaksu, un vienkārši maksājumi veikalam, komunālajiem pakalpojumiem un visam, kas pirkts ar karti. Ņemiet vērā, ka vienkāršs maksājums neizlieto avansu vai kredītu, kas jums ir pie piegādātāja, un neietilpst šī piegādātāja vēsturē. Šim nolūkam ievadiet pirkuma rēķinu un apmaksājiet to.

Izmantojiet piegādātājus un pirkuma rēķinus, ja:

- rēķinus apmaksājat kādu laiku pēc to saņemšanas,
- vēlaties, lai izdevumi tiktu uzskaitīti mēnesī, uz kuru tie attiecas, nevis mēnesī, kurā maksājat,
- pērkat krājumus ar pēcapmaksu vai
- jums vajadzīgs saraksts ar to, cik esat parādā.
