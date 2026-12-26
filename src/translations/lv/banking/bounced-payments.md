---
title: "Atgriezti un atcelti maksājumi"
navTitle: "Atgriezti maksājumi"
description: "Kā rīkoties, ja klienta čeks tiek atgriezts neapmaksāts vai banka atsauc iemaksu, kuru jau bijāt reģistrējis."
sourceHash: "15e4fd83a520"
---
Jūs reģistrējāt kvīti (cilne „Ieņēmumi”) par klienta maksājumu. Pēc tam čeks tiek atgriezts neapmaksāts vai banka atceļ iemaksu. Klients jums joprojām ir parādā, un jūsu grāmatvedībai tas jāparāda.

Kuru no trim risinājumiem izmantot, ir atkarīgs no viena jautājuma: **vai nauda jebkad parādījās jūsu bankas izrakstā?**

| Kas notika bankā | Kas jādara programmā Manager |
|---|---|
| Pagaidām nekas. Čeks tiks iesniegts vēlreiz | Atstājiet kvīti neizpildītu |
| Nekas. Čeks ir nederīgs un jūsu izrakstā nekad nav parādījies | Dzēsiet kvīti |
| Iemaksa parādījās izrakstā un pēc tam tika atsaukta | Reģistrējiet atcelšanu kā maksājumu |

## Atstājiet neizpildītu

Izmantojiet šo risinājumu, ja problēma ir īslaicīga un banka čeku pieņems vēlreiz.

Rediģējiet kvīti, laukā `Cleared` izvēlieties `On a later date` un atstājiet datumu tukšu. Tagad kvīts statuss ir `Pending`. Kad čeks beidzot tiek apmaksāts, ievadiet datumu.

Tas darbojas tikai bankas kontam, kuram ir atzīmēts `Can have pending transactions`. Skatiet [Bankas un skaidras naudas konti](/banking/bank-accounts/).

## Dzēsiet kvīti

Čeks, kas nekad nav apmaksāts, ir tas pats, kas maksājuma neesamība. Ja tas nekad nav parādījies jūsu bankas izrakstā, dzēsiet kvīti. Rēķins atkal kļūst neapmaksāts.

::: warning Neder pārdošanai skaidrā naudā
Ja kvīts bija pārdošana skaidrā naudā, bez pārdošanas rēķina, kvīts ir vienīgais ieraksts par pārdošanu un par izsniegtajiem krājumiem. Dzēšot kvīti, tiek dzēsta pārdošana. Tā vietā atceliet to, kā aprakstīts tālāk.
:::

## Reģistrējiet atcelšanu

Ja banka iemaksu reģistrēja un pēc tam atsauca, jūsu izrakstā ir divas rindas: ienākošā nauda un izejošā nauda. Jūsu grāmatvedībā vajadzīgas abas, citādi kontu nevarēs [saskaņot](/banking/reconciliation/).

Sākotnējo kvīti saglabājiet. Par aizgājušo naudu reģistrējiet maksājumu:

| Lauks | Kas jāievada |
|---|---|
| `Date` | Datums, kurā banka atcēla iemaksu |
| `Paid from` | Bankas konts |
| `Payee` (tas ir maksājuma saņēmējs) | `Customer`, un izvēlieties klientu |
| `Account` | `Accounts receivable`, tad klients, tad tas pats rēķins, uz kuru bija attiecināta kvīts |
| Summa | Čeka summa |
| `Description` | Piemēram, „Čeks 1234 atgriezts neapmaksāts” |

| Konts | Debits | Kredīts |
|---|--:|--:|
| Pieprasījumi (klients) | 550.00 | |
| Skaidra nauda un tās ekvivalenti (bankas konts) | | 550.00 |

Rēķins atkal ir neapmaksāts un tiek rādīts kā kavēts, ja tā apmaksas termiņš ir pagājis.

Ja importējat bankas izrakstus, atcelšana pienāk pati kā nekategorizēts maksājums. Kategorizējiet to tāpat.

### Ja rēķina nebija

Pārdošanai skaidrā naudā nav rēķina, ko atvērt no jauna, un, iespējams, nav arī klienta ieraksta. Izveidojiet klientu, pēc tam reģistrējiet maksājumu uz `Accounts receivable` un klientu, bez rēķina. Pārdošana un krājumu kustība paliek, kā bija, un klients tagad jums ir parādā šo naudu.

Kad klients samaksā pienācīgi, reģistrējiet kvīti uz `Accounts receivable` un klientu. Ja klients nesamaksā nekad, norakstiet atlikumu kā bezcerīgu parādu: skatiet [Žurnāla ieraksti](/accountants/journal-entries/#write-off-a-bad-debt).

## Bankas komisija

Komisija, ko banka no jums ietur par atgriezto čeku, ir atsevišķs maksājums: laukā `Payee` banka, konts ir jūsu bankas izdevumu konts.

Ja komisiju pārliekat uz klientu, izrakstiet par to atsevišķu pārdošanas rēķinu. Nepieskaitiet to atcelšanai.
