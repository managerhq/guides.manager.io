---
title: "Debeta piezīmes"
description: "Reģistrējiet piegādātājam maksājamās summas samazinājumu: preču atgriešanu, pārāk lielu rēķinu un pēcatlaides."
sourceHash: "c7f8e7cf32bd"
---
Debeta piezīme ir kredītrēķina (ekrānā „Kredīta piezīme”) dvīnis pirkumu pusē. Tā samazina summu, ko esat parādā piegādātājam, un samazina reģistrētos izdevumus vai krājumus.

Piegādātāji dokumentu, ko jums atsūta, parasti sauc par „kredītrēķinu”, jo no viņu puses tas arī ir kredītrēķins. Programmā Manager jūs to ievadāt kā debeta piezīmi.

Izmantojiet to, ja:

- atgriežat preces piegādātājam,
- piegādātājs ir izrakstījis pārāk lielu rēķinu un to labo vai
- piegādātājs pēc rēķina izrakstīšanas piešķir jums atlaidi.

Ieslēdziet cilni `Debit Notes`, noklikšķinot uz `Customize`.

## Debeta piezīmes izveide

No pirkuma rēķina: `Copy to` → `New Debit Note`. Izdzēsiet rindas, uz kurām labojums neattiecas, un pielāgojiet pārējās.

Vai arī noklikšķiniet uz `New Debit Note`.

| Lauks | Kas jāievada |
|---|---|
| `Issue date` | Piegādātāja kredīta dokumenta datums |
| `Reference` | Piegādātāja dokumenta numurs |
| `Supplier` | No kā dokuments saņemts |
| `Purchase Invoice` | Rēķins, uz kuru tas attiecas, vai atstājiet vērtību `Automatic` |
| Rindas | Tās pašas vienības vai konti, kas rēķinā, ar atceļamajiem daudzumiem un cenām |
| `Also acts as goods receipt` | Atgrieztām inventāra vienībām: preces ar šo debeta piezīmi tiek izņemtas no jūsu krājumiem |

Ievadiet pozitīvus skaitļus.

Ja izmantojat preču saņemšanas dokumentus un atgrieztās preces bija pieņemtas ar šādu dokumentu, varat rīkoties citādi: atstājiet izvēles rūtiņu `Also acts as goods receipt` neatzīmētu un preču izņemšanu reģistrējiet ar preču saņemšanas dokumentu, kurā ir negatīvs daudzums.

Debeta piezīme ir paredzēta jūsu pašu uzskaitei. Piegādātājam to parasti nesūta.

## Ko tā izdara

Debeta piezīme par 100 plus 10% nodoklis:

| Konts | Debits | Kredīts |
|---|--:|--:|
| Apmaksājami konti (piegādātājs) | 110.00 | |
| Izdevumu konts vai Rokas inventarizācija | | 100.00 |
| Apmaksājamais nodoklis | | 10.00 |

- Ja rēķins nav apmaksāts, tā atlikums samazinās.
- Ja jau bijāt samaksājuši, piegādātājs ir parādā jums. Viņa statuss kļūst `Overpaid`. Šo kredītu izlieto piegādātāja nākamais rēķins.

Ja laukā `Purchase Invoice` izvēlējāties apmaksātu rēķinu, kredīts paliek pie šī rēķina, un pats rēķins rāda statusu `Overpaid`. Ja vēlaties, lai kredīts tiktu attiecināts uz nākamo rēķinu, atstājiet laukā vērtību `Automatic`. Skatiet [Pirkuma rēķini](/purchases/purchase-invoices/).

::: note Ja pirkums nebija noformēts ar rēķinu
Debeta piezīme samazina kontu `Accounts payable`. Ja pirkāt ar vienkāršu maksājumu, caur kontu `Accounts payable` nekas nav gājis, tāpēc debeta piezīmi neizmantojiet. Kad nauda tiek atmaksāta, reģistrējiet kvīti (cilne „Ieņēmumi”) uz to pašu izdevumu kontu vai vienību, uz kuru bija reģistrēts pirkums.
:::

## Naudas atgūšana

Ja piegādātājs kredīta vietā atmaksā jums naudu:

1. `Receipts` → `New Receipt`.
2. `Paid by`: `Supplier`, un izvēlieties piegādātāju.
3. Rinda: `Accounts payable` → piegādātājs. Summa: atmaksātā summa.
