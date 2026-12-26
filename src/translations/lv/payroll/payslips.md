---
title: "Algas lapas"
description: "Izveidojiet algas lapu posteņus, sagatavojiet algas lapu, samaksājiet darbiniekam un pārskaitiet to, ko ieturējāt. Ar piemēru soli pa solim."
sourceHash: "594e5123bd7a"
---
Algas lapā norādīts, ko darbinieks algas periodā nopelnījis, kas ieturēts un ko viņš saņem. Jūsu grāmatvedībā tā reģistrē algu izmaksas un to, ko esat parādā darbiniekam, nodokļu administrācijai un citiem.

Algas lapa naudu nepārvieto. Samaksa darbiniekam ir atsevišķs solis.

::: note Manager neaprēķina nodokļus
Manager nezina jūsu valsts ienākuma nodokļa tabulas un sociālās apdrošināšanas iemaksu likmes. Jūs pats aprēķināt atskaitījumus vai izmantojat nodokļu administrācijas kalkulatoru un ievadāt summas. Augšējā joslā pārbaudiet `Extensions`: dažām valstīm ir algu aprēķina papildinājums.
:::

## 1. Izveidojiet algas lapu posteņus

Algas lapu posteņi ir sastāvdaļas: izpeļņas, atskaitījumu un iemaksu veidi, kas parādās jūsu algas lapās. Izveidojiet tos vienreiz sadaļā `Settings` → `Payslip Items`.

| Veids | Kas tas ir | Piemēri | Jūs izvēlaties |
|---|---|---|---|
| Izpeļņa (ekrānā „Ieņēmumi”) | Tas, ko darbinieks nopelna | Mēnešalga, stundas alga, virsstundas, prēmija, komisijas nauda | Izdevumu kontu, piemēram, „Algas” |
| Atskaitījumi | Tiek ieturēti no darbinieka algas | Ieturētais ienākuma nodoklis, darbinieka pensiju iemaksa, aizdevuma atmaksa | Parasti saistību kontu, piemēram, „Maksājamie algas nodokļi” |
| Iemaksas (ekrānā „Ieguldījumi”) | Jūs tās maksājat papildus darbinieka algai | Darba devēja pensiju iemaksa, darba devēja sociālās apdrošināšanas iemaksas | Izdevumu kontu un saistību kontu |

Vispirms izveidojiet kontus savā [kontu plānā](/accountants/chart-of-accounts/). Tipiski konti:

- Izdevumi: „Algas”, „Darba devēja pensiju iemaksas”
- Saistības: „Maksājamie algas nodokļi”, „Maksājamās pensiju iemaksas”

Postenis bez konta savas summas nosūta uz kontu `Suspense`.

Daži apsvērumi, kas palīdz, izlemjot par posteņiem un kontiem:

- **Posteņi ir tas, ko redz darbinieks. Konti ir tas, ko redzat jūs.** Vairākiem posteņiem var būt viens kopīgs konts. „Pamatalga”, „Atvaļinājuma nauda” un „Virsstundas” visi var nonākt kontā „Algas” vai katrs savā kontā, ja vēlaties tos peļņas vai zaudējumu aprēķinā redzēt atsevišķi. Pārbaudiet, vai jūsu nodokļu administrācija prasa par dažiem atlīdzības veidiem ziņot atsevišķi.
- **Atskaitījuma kontu izvēlieties, jautājot, kas saņem naudu.** Nodoklis nonāk nodokļu administrācijai un arodbiedrības biedru nauda arodbiedrībai, tāpēc tie ir saistību konti. Atskaitījums, ko patur pats uzņēmums, piemēram, darbiniekam izsniegta aizdevuma atmaksa, nonāk aktīvu kontā, kurā uzskaitīts aizdevums. Skatiet [Avansi un aizdevumi darbiniekiem](/payroll/employees/#advances-and-loans-to-staff).
- **Iemaksa ir gan izmaksas, gan parāds.** Jūs to maksājat papildus darbinieka algai, tāpēc tie ir izdevumi. Jūs to vēl neesat pārskaitījis, tāpēc tās ir arī saistības. Tāpēc iemaksu postenim ir divi konti. Darba devēja un darbinieka pensiju iemaksām var būt viens kopīgs saistību konts, jo abas nonāk vienā fondā.
- **Veci posteņi.** Postenim, kuru vairs neizmantojat, atzīmējiet `Inactive`. Agrākajās algas lapās tas saglabājas.

## 2. Izveidojiet algas lapu

Ar `Customize` ieslēdziet `Payslips`. Noklikšķiniet uz `New Payslip`.

| Lauks | Ko ievadīt |
|---|---|
| `Date` | Algas izmaksas datums vai algas perioda pēdējā diena |
| `Reference` | Nav obligāts |
| `Employee` | Kam tā paredzēta |
| `Description` | Piemēram, „Alga par martu” |
| Rindas `Earnings` | `Item`, neobligāts `Description`, `Units` un likme (piemēram, stundas × stundas likme; mēnešalgai 1 × summa) |
| Rindas `Deductions` | `Item`, `Amount` |
| Rindas `Contributions` | `Item`, `Amount` |
| `Show totals for the period` | Algas lapā drukā kopsummas no gada sākuma. Ievadiet datumu, no kura kopsummas sākas |

Noklikšķiniet uz `Create`. Algas lapā redzams `Gross pay`, `Deduction`, `Net pay` un `Contribution`.

- **Bruto alga** = izpeļņas kopsumma
- **Tīrā alga** = bruto alga − atskaitījumi. To darbinieks saņem.
- **Iemaksas** tīro algu nemaina.

## 3. Piemērs soli pa solim

Maria nopelna 3,000 mēnesī. Jūs ieturat 450 ienākuma nodokli un 150 viņas pensijai. Papildus jūs iemaksājat 240 viņas pensijai.

| | Summa |
|---|--:|
| Izpeļņa: Mēnešalga | 3,000.00 |
| Atskaitījums: Ienākuma nodoklis | 450.00 |
| Atskaitījums: Pensija (darbinieks) | 150.00 |
| **Tīrā alga** | **2,400.00** |
| Iemaksa: Pensija (darba devējs) | 240.00 |

Ko algas lapa izdara ar jūsu kontiem:

| Konts | Debits | Kredīts |
|---|--:|--:|
| Algas | 3,000.00 | |
| Darba devēja pensiju iemaksas | 240.00 | |
| Maksājamie algas nodokļi | | 450.00 |
| Maksājamās pensiju iemaksas | | 390.00 |
| Darbinieka klīringa konts (Maria) | | 2,400.00 |

Jūsu algu izmaksas par mēnesi ir 3,240. Jūs esat parādā Mariai 2,400, nodokļu administrācijai 450 un pensiju fondam 390.

## 4. Samaksājiet darbiniekam

Maksājumu var sākt trīs veidos. Visi beidzas ar vienu un to pašu grāmatojumu.

| Situācija | Ko darīt |
|---|---|
| Viena algas lapa vienam darbiniekam | Atveriet algas lapu un noklikšķiniet uz `Copy to` → `New Payment`. Rinda ir aizpildīta ar `Employee clearing account`, darbinieku un tīro algu. Laukā `Paid from` izvēlieties bankas kontu |
| Visiem uzreiz, algas dienā | Cilnē `Employees` atveriet `Amount to pay` un noklikšķiniet uz `New Payment`. Maksājumā ir pa vienai rindai katram darbiniekam, kuram esat parādā, ar parāda summu. Laukā `Payee` (tas ir maksājuma saņēmējs) ievadiet, piemēram, „Algas” |
| Ar roku | `Payments` → `New Payment`. `Paid from`: jūsu bankas konts. Rinda: `Account` `Employee clearing account`, pēc tam darbinieks. Summa: cik maksājat |

Ja esat darbiniekam parādā par vairāk nekā vienu algas lapu vai arī par izdevumu prasībām, samaksājiet visu viņa atlikumu vienā rindā. Noklikšķiniet uz atlikuma cilnē `Employees`, lai redzētu, no kā tas sastāv.

Maksājuma reģistrēšana naudu nenosūta. Veiciet arī bankas pārskaitījumus, izrakstiet čekus vai piepildiet algu aploksnes.

| Konts | Debits | Kredīts |
|---|--:|--:|
| Darbinieka klīringa konts (Maria) | 2,400.00 | |
| Skaidra nauda un tās ekvivalenti | | 2,400.00 |

Marias atlikums atkal ir nulle.

::: warning Nereģistrējiet izmaksātās algas kā izdevumus
Izdevumus jau reģistrēja algas lapa. Ja arī maksājums nonāk kontā „Algas”, jūsu algu izmaksas dubultojas un `Employee clearing account` turpina augt. Maksājumi darbiniekiem jāattiecina uz `Employee clearing account`.
:::

## 5. Pārskaitiet atskaitījumus

Kad maksājat nodokļu administrācijai, reģistrējiet maksājumu uz kontu „Maksājamie algas nodokļi”. Kad maksājat pensiju fondam, reģistrējiet maksājumu uz kontu „Maksājamās pensiju iemaksas”. Pēc katra maksājuma šiem kontiem jāatgriežas pie nulles.

## Algas lapas, kas atkārtojas

Darbiniekiem ar nemainīgu mēnešalgu, kuru algas lapa katru mēnesi ir vienāda, izveidojiet atkārtotu algas lapu sadaļā `Settings` → `Recurring Transactions`. Skatiet [Atkārtotas transakcijas](/customize/recurring-transactions/).

## Algas lapu nosūtīšana

Algas lapas skata ekrānā izmantojiet `Print`, `PDF` vai `Email`. Lai uzreiz izdrukātu visas vienas algu izmaksas reizes lapas, cilnē `Payslips` izmantojiet `Batch View`.

## Projekti un nodaļas

Izpeļņas rindām var norādīt `Project` un `Division`, lai algu izmaksas varētu attiecināt uz konkrētu darbu vai nodaļu.

## Biežāk uzdotie jautājumi

**Darbiniekam izmaksāta nepareiza summa.** Rediģējiet algas lapu. Viņa atlikums rāda starpību, ko nokārtojat ar nākamo maksājumu.

**Atvaļinājuma nauda, slimības nauda, piemaksas.** Izveidojiet izpeļņas posteni katram veidam, ko vēlaties redzēt atsevišķi algas lapās un pārskatā `Payslip Summary`.

**Labumi, kas tiek aplikti ar nodokli, bet netiek izmaksāti naudā.** Pievienojiet tos kā izpeļņas posteni un to pašu summu atņemiet ar atskaitījuma posteni, lai tīrā alga nemainītos, bet kopsummas nodokļa aprēķinam būtu pareizas.

**Darbuzņēmēji.** Darbuzņēmējs, kas jums izraksta rēķinu, ir piegādātājs, nevis darbinieks.
