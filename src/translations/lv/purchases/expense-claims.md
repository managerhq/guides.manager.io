---
title: "Izdevumu prasības"
description: "Reģistrējiet uzņēmuma izmaksas, ko kāds samaksājis no savas naudas, un atmaksājiet tās."
sourceHash: "c3de8b983313"
---
Darbinieks ar savu karti nopērk printera papīru. Īpašnieks par darījuma pusdienām samaksā skaidrā naudā no sava maka. Uzņēmums nav maksājis, tāpēc nav maksājuma, ko reģistrēt, taču ir izdevumi, un uzņēmums tagad šai personai ir parādā.

Izdevumu prasība reģistrē abus.

Izmantojiet to arī tad, ja uzņēmuma izmaksas segtas ar personīgo kredītkarti. Personīgo karti neveidojiet kā bankas kontu.

Izdevumu prasības der arī kompensācijām: likmei par kilometru par privātā auto izmantošanu vai dienas naudai ēdināšanai. Nevienam veikalam nav maksāts, taču uzņēmumam ir izmaksas un parāds šai personai. Aprakstiet kompensāciju laukā `Payee` (tas ir maksājuma saņēmējs) vai `Description`, piemēram, „Kompensācija par nobraukumu”, un rindā ievadiet daudzumu un likmi.

Ieslēdziet cilni `Expense Claims`, noklikšķinot uz `Customize`.

## Kas var būt maksātājs

| Maksātājs | Kur izveido | Uzņēmums pēc tam ir viņam parādā caur |
|---|---|---|
| Darbinieks | Cilne `Employees` | `Employee clearing account` |
| Īpašnieks | Cilne `Capital Accounts` | Viņa kapitāla konts |
| Jebkurš cits | `Settings` → `Expense Claim Payers` | `Expense claims` |

Vienu personu var izveidot vairākās no šīm vietām. Personālsabiedrības biedru var pievienot arī kā izdevumu prasību maksātāju, lai ikdienas prasības neietu caur viņa kapitāla kontu. Tad viņš sarakstā `Paid by` parādās divreiz, tāpēc dodiet abiem ierakstiem nosaukumus, ko varat atšķirt.

## Prasības ievadīšana

Atveriet cilni `Expense Claims` un noklikšķiniet uz `New Expense Claim`.

| Lauks | Kas jāievada |
|---|---|
| `Date` | Čeka datums |
| `Reference` | Nav obligāts |
| `Paid by` | Persona, kas samaksāja |
| `Payee` | Veikals vai piegādātājs, kam nauda samaksāta |
| `Description` | Nav obligāts |
| Rindas | `Account` (izdevumi), `Description`, `Qty`, `Unit price`, `Tax Code` |
| `Amounts are tax inclusive` | Atzīmējiet, ja čekā norādītās summas ietver nodokli, kā tas parasti ir |

Pēc saglabāšanas pievienojiet čeka fotoattēlu.

Ja izmaksas tiks pāradresētas klientam, kā kontu izvēlieties `Billable expenses` un pēc tam klientu. Skatiet [Apmaksājamais laiks un izdevumi](/sales/billable-time/).

## Ko tā izdara

Darbinieka prasība par kancelejas precēm 66.00 vērtībā, ieskaitot 10% nodokli:

| Konts | Debits | Kredīts |
|---|--:|--:|
| Kancelejas preces | 60.00 | |
| Apmaksājamais nodoklis | 6.00 | |
| Darbinieka klīringa konts (darbinieks) | | 66.00 |

## Naudas atmaksāšana personai

Reģistrējiet maksājumu uz to pašu kontu, kuru prasība kreditēja:

| Maksātājs bija | Maksājuma rinda |
|---|---|
| Darbinieks | `Employee clearing account` → darbinieks. Vai arī pieskaitiet summu viņa nākamajam algas maksājumam: prasība jau ir iekļauta viņa atlikumā |
| Īpašnieks | Bieži vien nekas. Prasība palielināja summu, ko uzņēmums ir parādā īpašniekam, tāpat kā ieguldījums. Ja tomēr to izmaksājat: `Capital Accounts` → īpašnieks |
| Izdevumu prasību maksātājs | `Expense claims` → maksātājs |

Valdes loceklis vai individuālais komersants, kas izveidots kā izdevumu prasību maksātājs, naudu atpakaļ var arī nevēlēties. Tad dzēsiet prasību ar [žurnāla ierakstu](/accountants/journal-entries/): debetējiet `Expense claims` → maksātājs, kreditējiet valdes locekļa aizdevuma kontu vai īpašnieka pašu kapitāla kontu.

## Izdevumu prasība vai maksājums?

| Kas maksāja | Izmantojiet |
|---|---|
| Uzņēmums no sava bankas konta, kartes vai kases | Maksājumu |
| Persona no savas naudas | Izdevumu prasību |
| Piegādātājs, kas pārdod ar pēcapmaksu | Pirkuma rēķinu |

`Reports` → `Expense Claims Summary` katram izdevumu prasību maksātājam rāda prasības, atmaksas un parāda atlikumu. Tajā nav iekļautas darbinieku prasības, kas ir katra darbinieka atlikumā cilnē `Employees`, un īpašnieku prasības, kas ir viņu kapitāla kontos. Ja vēlaties visu personu prasības redzēt vienā pārskatā, izveidojiet visus kā izdevumu prasību maksātājus.
