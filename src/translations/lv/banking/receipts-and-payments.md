---
title: "Kvītis un maksājumi"
description: "Reģistrējiet ienākošo un izejošo naudu. Visi veidlapu lauki un izskaidroti biežākie gadījumi."
sourceHash: "1afc8d0c0824"
---
**Kvīts** reģistrē naudu, kas ienāk bankas vai skaidras naudas kontā; ekrānā kvīšu cilni sauc „Ieņēmumi”. **Maksājums** reģistrē naudu, kas no konta aiziet. Kopā tie aptver lielāko daļu no tā, ko reģistrē mazs uzņēmums.

Abas veidlapas ir viena otras spoguļattēls, tāpēc šajā ceļvedī aprakstīta kvīts un norādīts, kur maksājums atšķiras.

## Kvīts reģistrēšana

Atveriet cilni `Receipts` un noklikšķiniet uz `New Receipt`.

| Lauks | Kas jāievada |
|---|---|
| `Date` | Diena, kurā nauda saņemta |
| `Reference` | Nav obligāts: kvīts numurs vai atsauce no bankas izraksta |
| `Paid by` | Kas maksāja: `Customer`, `Supplier` vai `Other`. Izvēloties `Other`, varat ierakstīt jebkuru vārdu |
| `Received in` | Bankas vai skaidras naudas konts, kurā nauda ienāca |
| `Cleared` | Tikai kontiem, kuros var būt neizpildīti darījumi. Skatiet [Bankas un skaidras naudas konti](/banking/bank-accounts/) |
| `Description` | Nav obligāts: visas kvīts kopsavilkums |

Pēc tam seko rindas. Katra rinda pasaka, par ko bija attiecīgā naudas daļa.

| Kolonna | Kas jāievada |
|---|---|
| `Item` | Nav obligāta. Inventāra vienība vai vienība, kas nav inventārs. Aizpilda pārējo rindu |
| `Account` | Par ko nauda bija |
| `Description` | Nav obligāta: sīkāks apraksts |
| `Qty`, `Unit price` | Redzamas, ja šīs kolonnas ieslēdzat. Citādi ir tikai viena kolonna `Amount` |
| `Tax Code` | Redzama, tiklīdz jums ir nodokļu kodi |
| `Project`, `Division` | Redzamas, ja tos izmantojat un konts tos atļauj |

Noklikšķiniet uz `Add line`, lai vienu kvīti sadalītu pa vairākiem kontiem. Kad esat pabeidzis, noklikšķiniet uz `Create`.

**Maksājumā** lauka `Paid by` vietā ir `Payee` (tas ir maksājuma saņēmējs, lai gan ekrānā lauka nosaukums nozīmē „maksātājs”), bet lauka `Received in` vietā ir `Paid from`. Viss pārējais ir tāpat.

## Konta izvēle

Konts atbild uz jautājumu „par ko šī nauda bija?”.

| Situācija | Kuru kontu izvēlēties |
|---|---|
| Pārdošana skaidrā naudā | Jūsu pārdošanas ieņēmumu konts, vai izvēlieties inventāra vienību |
| Klients apmaksā rēķinu | `Accounts receivable`, tad klients, tad rēķins |
| Piegādātāja rēķina apmaksa | `Accounts payable`, tad piegādātājs, tad rēķins |
| Tāda rēķina apmaksa, kuru neesat ievadījis kā pirkuma rēķinu | Izdevumu konts: īre, elektrība, degviela |
| Īpašnieks iegulda vai izņem naudu | `Capital Accounts`, tad īpašnieks |
| Darbinieka algas izmaksa | `Employee clearing account`, tad darbinieks |
| Aprīkojuma iegāde | `Fixed assets, at cost`, tad aktīvs |
| Nodokļa samaksa valstij | `Tax payable` |
| Saņemts vai atmaksāts aizdevums | Aizdevuma konts |
| Saņemti bankas procenti, samaksātas bankas komisijas | Ieņēmumu konts, izdevumu konts |

Ja neesat pārliecināts, vai kaut kas vispār ir ieņēmumi vai izdevumi, izlasiet [Kas nav ne ieņēmumi, ne izdevumi](/concepts/not-income-not-expense/).

Ja lauku `Account` atstājat tukšu, summa nonāk kontā `Suspense`, līdz atgriežaties un izvēlaties kontu.

## Nodoklis kvītīs un maksājumos

Summas kvītīs un maksājumos tiek uzskatītas par summām **ar** nodokli, ja vien nenorādāt citādi. Ja saņēmāt 110 un nodokļu kods ir 10%, ievadiet 110, un Manager aprēķina, ka 100 ir ieņēmumi un 10 ir nodoklis.

Atzīmējiet `Amounts are tax exclusive`, ja ievadītās summas ir bez nodokļa.

Rēķinos ir otrādi: tur summas ir bez nodokļa, ja vien neatzīmējat `Amounts are tax inclusive`. Skatiet [Nodoklis darījumos](/tax/tax-on-transactions/).

## Iespējas zem rindām

| Iespēja | Ko tā dara |
|---|---|
| `Column` → `Line number`, `Description`, `Qty`, `Unit price`, `Discount` | Pievieno rindām šīs kolonnas |
| `Amounts are tax exclusive` | Nodoklis tiek pieskaitīts summām klāt |
| `Fixed total` | Jūs ievadāt kopsummu, kas bankā patiešām izgāja vai ienāca. Ja rindu summa ir cita, starpība nonāk kontā `Suspense`. Noder, ja zināt kopsummu, bet vēl neesat izdomājis sadalījumu |
| `Custom title` | Maina drukātā dokumenta virsrakstu |
| `Footers` | Pievieno tekstu drukātā dokumenta apakšā |

## Izskaidroti piemēri

### Pārdošana skaidrā naudā

Klients nopērk preces par 55.00, ieskaitot 10% nodokli, un maksā skaidrā naudā.

- `Received in`: Veikala kase. `Paid by`: `Other`.
- Rinda: `Account` Pārdošana, `Tax Code` 10%, summa 55.00.

Manager reģistrē 50.00 kā pārdošanas ieņēmumus un 5.00 kā maksājamo nodokli.

Pārdošanai skaidrā naudā nav obligāti jābūt apmaksātai ar banknotēm un monētām. Tā ir jebkura pārdošana, kurā klients maksā uzreiz, tāpēc rēķins nav vajadzīgs. Veikals ar daudziem sīkiem pirkumiem var ievadīt vienu kvīti par visas dienas ieņēmumiem, nevis pa vienai par katru pārdošanu.

::: note Ko pārdošana skaidrā naudā neaptver
Kvīts, kas uzreiz nonāk ieņēmumu kontā vai pie vienības, nekad neskar kontu `Accounts receivable`. Tāpēc tā neizlieto klienta pārmaksu pie jums un neparādās klienta izrakstā, pat ja laukā `Paid by` izvēlaties šo klientu. Ja jums vajadzīgs viens vai otrs, izrakstiet pārdošanas rēķinu un reģistrējiet kvīti pret to. Tas pats attiecas uz pirkumu no piegādātāja ar vienkāršu maksājumu.
:::

### Klients apmaksā rēķinu

Ātrākais veids: atveriet rēķinu, noklikšķiniet uz `Copy to` → `New Receipt`, izvēlieties bankas kontu, noklikšķiniet uz `Create`. Skatiet [Maksājumu saņemšana](/sales/getting-paid/).

### Viens maksājums par vairākām lietām

Jūs samaksājat 1,340 būvmateriālu veikalam: 900 par materiāliem kādam darbam, 240 par instrumentiem un 200 par tīrīšanas līdzekļiem.

- Trīs rindas, katra ar savu kontu un summu.

Bankas izrakstā ir viena izmaksa 1,340 apmērā, un tāpat ir programmā Manager, bet jūsu izdevumi ir sadalīti pareizi.

### Atmaksa no piegādātāja

- `Paid by`: `Supplier`, izvēlieties piegādātāju.
- Rinda: tas pats izdevumu konts, kurā nonāca sākotnējais pirkums. Atmaksa samazina šos izdevumus.

Ja sākotnējais pirkums bija pirkuma rēķins ar debeta piezīmi, tā vietā izmantojiet `Accounts payable` un piegādātāju. Skatiet [Debeta piezīmes](/purchases/debit-notes/).

### Maksājums, kas tiek atgriezts

Klienta čeks tiek atgriezts neapmaksāts, vai banka atsauc iemaksu. Skatiet [Atgriezti un atcelti maksājumi](/banking/bounced-payments/).

## Saraksti

Sarakstos `Receipts` un `Payments` ir redzams datums, kad darījums izpildīts, atsauce, kas maksāja vai kam samaksāts, bankas konts, apraksts, izmantotie konti un summa. Izmantojiet `Search`, lai atrastu darījumu pēc summas, vārda vai atsauces.

Pārskaitījumu starp kontiem šajos sarakstos nav. Tiem ir sava cilne. Visi trīs veidi ir redzami kopā, kad cilnē `Bank and Cash Accounts` noklikšķināt uz konta atlikuma.

## Daudzu rindu pārcelšana uz citu kontu

`Find & recode` cilņu `Receipts` un `Payments` apakšā maina kontu vai nodokļu kodu daudzām rindām uzreiz.

1. Noklikšķiniet uz `Find & recode`. Manager parāda kvīšu rindas (vai maksājumu rindas), katru savā saraksta rindā, tāpēc sadalīta darījuma vienu rindu var mainīt, neskarot pārējās.
2. Rakstiet meklēšanas lodziņā, lai sašaurinātu sarakstu. Tiek meklēts datumā, bankas kontā, aprakstā, kontā un nodokļu kodā.
3. Atzīmējiet maināmās rindas.
4. Apakšā izvēlieties jauno `Account`, jauno nodokļu kodu vai abus. Tas, ko atstājat tukšu, paliek, kā ir.
5. Noklikšķiniet uz `Bulk Update`.

Rindas ar vienību sarakstā nav, jo to kontu nosaka vienība.

::: example Viena ieņēmumu konta sadalīšana trijos
Ēdinātāja visu pārdošanu ir reģistrējusi vienā kontā „Pārdošana”. Tagad viņa vēlas atsevišķi redzēt kāzas un privātus pasākumus. Viņa pārdēvē „Pārdošana” par „Uzņēmumu ēdināšana”, pievieno divus ieņēmumu kontus, ar `Find & recode` atrod kāzu kvītis, atzīmē tās un pārceļ uz kontu „Kāzas”. Pēc tam to pašu izdara ar privātajiem pasākumiem.
:::

Tas ir arī ātrs risinājums, ja [bankas noteikums](/banking/bank-rules/) importētās rindas nosūtījis uz nepareizo kontu vai ja jūsu grāmatvedis gada beigās nolemj, ka vesela maksājumu grupa pieder citam izdevumu kontam.

## Kvītis un maksājumi, kurus jūs neievadāt paši

- **Importētie bankas izraksti** izveido kvītis un maksājumus jūsu vietā. Skatiet [Bankas izrakstu imports](/banking/import-bank-statements/).
- **Atkārtotas** kvītis un maksājumus, piemēram, īri, var iestatīt vienreiz. Skatiet [Atkārtotas transakcijas](/customize/recurring-transactions/).
- **Kopēt uz** no rēķina aizpilda kvīti vai maksājumu par šo rēķinu.
