---
title: "Maksājumi piegādātājiem"
description: "Reģistrējiet piegādātāju rēķinu apmaksu, daļējus maksājumus, avansa maksājumus un savstarpējo ieskaitu."
sourceHash: "f6985db32757"
---
Kad apmaksājat piegādātāja rēķinu, jūs reģistrējat maksājumu uz kontu `Accounts payable`. Izdevumi tika uzskaitīti, kad ievadījāt pirkuma rēķinu, tāpēc maksājums nedrīkst vēlreiz nonākt izdevumu kontā.

## Ātrais veids

1. Atveriet pirkuma rēķinu ar `View`.
2. Noklikšķiniet uz `Copy to` → `New Payment`.
3. Manager aizpilda piegādātāju, kontu, rēķinu un apmaksājamo atlikumu. Iestatiet lauku `Date` un laukā `Paid from` izvēlieties kontu.
4. Noklikšķiniet uz `Create`.

## Garais veids

Jaunā maksājumā:

1. `Payee` (tas ir maksājuma saņēmējs): `Supplier`, un izvēlieties piegādātāju.
2. Rindā, laukā `Account`: `Accounts payable`. Pēc tam laukā `Supplier` izvēlieties piegādātāju un laukā `Invoice` rēķinu vai atstājiet tajā vērtību `Automatic`.
3. Ievadiet summu.

## Ko tas izdara

| Konts | Debits | Kredīts |
|---|--:|--:|
| Apmaksājami konti (piegādātājs) | 550.00 | |
| Skaidra nauda un tās ekvivalenti (bankas konts) | | 550.00 |

## Vairāki rēķini vienā maksājumā

Pievienojiet pa rindai katram rēķinam vai izmantojiet vienu rindu, kurā laukā `Invoice` ir vērtība `Automatic`. Automātiskā sasaiste darbojas tāpat kā klientiem: nauda tiek attiecināta uz piegādātāja neapmaksātajiem rēķiniem maksājuma termiņu secībā. Noteikumu un piemēru, ko varat izmēģināt, skatiet rakstā [Maksājumu saņemšana](/sales/getting-paid/).

Lai samaksātu visu, ko esat parādā vienam piegādātājam, norādot katru rēķinu: atveriet `Reports` → `Supplier Statements (Unpaid Invoices)`, apskatiet piegādātāja izrakstu un noklikšķiniet uz `Copy to` → `New Payment`. Maksājumā ir pa vienai rindai katram neapmaksātajam rēķinam. Izdzēsiet rindas, kuras nemaksājat, laukā `Paid from` izvēlieties kontu un noklikšķiniet uz `Create`.

## Daļēji maksājumi

Ievadiet summu, ko samaksājāt. Rēķinam paliek `Balance due` par atlikušo daļu.

## Avansa maksājumi

Daži piegādātāji pirms piegādes vēlas saņemt avansu.

1. Reģistrējiet maksājumu uz `Accounts payable` → piegādātājs, bez rēķina.
2. Piegādātāja statuss kļūst `Overpaid`: viņš ir jums parādā preces vai naudu.
3. Kad pienāk piegādātāja rēķins un jūs to ievadāt, avanss tam tiek piemērots automātiski.

Avansa maksājumā:

- Laukā `Item` neko neizvēlieties, pat ja avanss ir par krājumiem. Vēl nekas nav nopirkts. Preces reģistrē pirkuma rēķins.
- Atstājiet lauku `Tax Code` tukšu, ja vien jūsu nodokļu noteikumi pašu avansu neuzskata par apliekamu. Ja neesat pārliecināti, jautājiet savam grāmatvedim.

Tāda pati kārtība der viesnīcas depozītam, priekšapmaksai komunālo pakalpojumu sniedzējam vai nomnieka drošības naudai, kas samaksāta izīrētājam, ja vien piegādātājs vēlāk izrakstīs jums rēķinu. Avansu izlieto tikai pirkuma rēķins. Vienkāršs maksājums uz izdevumu kontu atstāj to neizlietotu.

## Atlaides par priekšlaicīgu apmaksu

Piegādātājs piedāvā 5% atlaidi, ja samaksājat 10 dienu laikā. Jūs to izmantojat. Atlaide ir cenas samazinājums, un programmai Manager par to ir jāpasaka, citādi rēķins paliek neapmaksāts par 5%.

Rēķins par 300.00 plus 10% nodoklis ir 330.00. Jūs samaksājat 313.50. Atlaide ir 16.50.

**Ar debeta piezīmi.** Ievadiet piegādātājam [debeta piezīmi](/purchases/debit-notes/), laukā `Purchase Invoice` izvēloties rēķinu:

- Rinda: tas pats izdevumu konts, kas rēķinā, vai atsevišķs konts, piemēram, „Saņemtās atlaides”, ja vēlaties redzēt, cik ietaupāt. `Unit price` 16.50, tas pats `Tax Code` un atzīmēta izvēles rūtiņa `Amounts are tax inclusive`.

Rēķina atlikums samazinās līdz 313.50. Samaksājiet to.

| Konts | Debits | Kredīts |
|---|--:|--:|
| Apmaksājami konti (piegādātājs) | 16.50 | |
| Izdevumu konts | | 15.00 |
| Apmaksājamais nodoklis | | 1.50 |

**Bez debeta piezīmes.** Ierakstiet atlaidi pašā maksājumā kā otru rindu ar negatīvu summu:

| Rinda | Konts | Nodokļu kods | Summa |
|---|---|---|--:|
| 1 | `Accounts payable` → piegādātājs → rēķins | | 330.00 |
| 2 | Izdevumu konts | 10% | −16.50 |

Maksājuma kopsumma ir 313.50, rēķins ir apmaksāts pilnībā, un grāmatojumi ir tādi paši.

Ja rēķinā bija rindas ar dažādām nodokļa likmēm, katrai likmei izmantojiet savu atlaides rindu.

::: warning Vai atlaide samazina nodokli?
Lielākajā daļā valstu atlaide par priekšlaicīgu apmaksu samazina cenu, tāpēc samazina arī nodokli, ko varat atskaitīt, kā parādīts iepriekš. Dažās valstīs tā nav. Tad atlaides rindā nodokļu kodu nenorādiet. Pārbaudiet savas valsts noteikumus.
:::

## Piegādātājs piešķir jums kredītu

Ja piegādātājs samazina summu, ko esat parādā, ievadiet [debeta piezīmi](/purchases/debit-notes/). Ja viņš atmaksā naudu, reģistrējiet kvīti (cilne „Ieņēmumi”) no piegādātāja uz kontu `Accounts payable`.

## Ieskaits pret klienta atlikumu

Ja viena un tā pati puse ir gan klients, gan piegādātājs un jūs vienojaties abus atlikumus savstarpēji ieskaitīt, izmantojiet žurnāla ierakstu:

| Konts | Debits | Kredīts |
|---|--:|--:|
| Apmaksājami konti → piegādātājs | 300.00 | |
| Pieprasījumi → klients | | 300.00 |

## Maksājumu plānošana

`Reports` → `Aged Payables` rāda neapmaksātos rēķinus pēc to vecuma. Cilnē `Purchase Invoices` kārtojiet pēc kolonnas `Due date` vai `Days overdue`.

## Maksājumi, kas ienāk ar bankas izraksta importu

Ja maksājat internetbankā un importējat izrakstu, maksājums ienāk nekategorizēts. Kategorizējiet to uz `Accounts payable` → piegādātājs. Piegādātājiem, kuriem maksājat regulāri, to var izdarīt [bankas noteikums](/banking/bank-rules/).
