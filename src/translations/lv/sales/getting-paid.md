---
title: "Maksājumu saņemšana"
description: "Reģistrējiet klienta maksājumu pret rēķinu. Daļēji maksājumi, viens maksājums par vairākiem rēķiniem, avansi un tas, kā Manager pats piesaista maksājumus rēķiniem."
sourceHash: "1d26f8855b38"
---
Kad klients apmaksā rēķinu, jūs reģistrējat kvīti (cilne „Ieņēmumi”). Kvīts tiek grāmatota uz kontu `Accounts receivable`, nevis uz pārdošanas kontu: pārdošana jau tika uzskaitīta, kad izrakstījāt rēķinu. Ja to vēlreiz reģistrētu kā pārdošanu, tā tiktu uzskaitīta divreiz.

## Ātrais ceļš

1. Atveriet rēķinu ar `View`.
2. Noklikšķiniet uz `Copy to` → `New Receipt`.
3. Manager aizpilda klientu, kontu, rēķinu un neapmaksāto atlikumu. Iestatiet `Date`, laukā `Received in` izvēlieties kontu un mainiet summu, ja tas ir daļējs maksājums.
4. Noklikšķiniet uz `Create`.

## Garais ceļš

Jaunā kvītī:

1. `Paid by`: `Customer`, un izvēlieties klientu.
2. Rindā `Account`: `Accounts receivable`.
3. Parādās vēl divi lauki. `Customer`: izvēlieties klientu. `Invoice`: izvēlieties rēķinu vai atstājiet vērtību `Automatic`.
4. Ievadiet summu.

## Kā tas ietekmē jūsu kontus

| Konts | Debits | Kredīts |
|---|--:|--:|
| Skaidra nauda un tās ekvivalenti (bankas konts) | 1,100.00 | |
| Pieprasījumi (klients) | | 1,100.00 |

Peļņu tas neietekmē.

## Daļēji maksājumi

Ievadiet faktiski saņemto summu. Rēķina statuss paliek `Coming due` vai `Overdue`, un `Balance due` ir mazāks. Nākamo maksājumu reģistrējiet tāpat.

## Viens maksājums par vairākiem rēķiniem

Vai nu:

- pievienojiet pa rindai katram rēķinam, katrā norādot `Accounts receivable`, klientu, rēķinu un šim rēķinam paredzēto summu; vai
- izmantojiet vienu rindu, laukā `Invoice` atstājiet `Automatic` un ļaujiet Manager sadalīt naudu.

No pārskata `Customer Statements (Unpaid Invoices)` ar `Copy to` → `New Receipt` tiek izveidota kvīts ar vienu rindu katram neapmaksātajam rēķinam.

## Automātiskā piesaiste

Kad nauda tiek ieskaitīta klientam, nenorādot rēķinu, Manager to piesaista jūsu vietā:

1. Tas ņem klienta neapmaksātos rēķinus **apmaksas termiņa** secībā, sākot ar agrāko. Rēķini ar vienādu termiņu tiek ņemti atsauces secībā.
2. Tas nosedz pirmo rēķinu, pēc tam atlikumu pārnes uz nākamo.
3. Viss, kas paliek pāri, kad visi rēķini ir apmaksāti, paliek klienta kontā kā pārmaksa, un to izlieto klienta nākamais rēķins.

Ja rindā norādāt rēķinu, šai summai automātiskā piesaiste netiek piemērota.

Izmēģiniet. Tālāk redzamajam klientam ir trīs neapmaksāti rēķini. Ievadiet saņemto summu un skatieties, kur tā aiziet. Pēc tam ar pogu „+ Pievienot” augšā norādiet rēķinu kvīts rindā.

<div data-widget="allocation"></div>

Tāda pati piesaiste attiecas uz kredītrēķiniem (ekrānā „Kredīta Piezīmes”), kuros rēķins nav izvēlēts, un pirkumu pusē uz maksājumiem, ko veicat piegādātājiem.

::: tip Kad norādīt rēķinu
Atstājiet automātisko piesaisti, ja klients vienkārši maksā to, ko ir parādā, sākot ar vecāko rēķinu. Norādiet rēķinu, ja klients pasaka, kuru rēķinu apmaksā, it īpaši, ja viņš apstrīd kādu vecāku rēķinu.
:::

## Avansi un priekšapmaksa

Klients samaksā, pirms esat izrakstījis rēķinu.

1. Reģistrējiet kvīti uz `Accounts receivable` → klients. Rēķina, ko izvēlēties, nav.
2. Klienta `Status` kļūst `Overpaid`, un viņa atlikums ir negatīvs: jūs esat viņam parādā preces vai naudu.
3. Kad izrakstāt rēķinu, avanss tam tiek piemērots automātiski.

Līdz tam šī nauda nav ieņēmumi. Tā ir jūsu bankas kontā, taču jūs par to esat parādā klientam.

Kam pievērst uzmanību:

- **Avansa rindā neizvēlieties `Item`**, pat ja avanss ir par precēm. Prece reģistrētu pārdošanu. Pārdošanu vēlāk reģistrē rēķins.
- **Nodoklis.** Avansam parasti nav `Tax Code`, jo vēl nekas nav piegādāts. Dažas nodokļu administrācijas tomēr apliek avansus ar nodokli saņemšanas brīdī. Noskaidrojiet, kāds noteikums ir spēkā pie jums.
- **Avansu samaksā kāds cits.** Laukā `Paid by` iestatiet `Other` un ierakstiet maksātāja vārdu. Rindā `Accounts receivable` tad varat izvēlēties jebkuru klientu.
- **Avansu izlieto tikai rēķins.** Ja pārdošanu vēlāk reģistrējat kā vienkāršu kvīti uz ieņēmumu kontu, avanss paliek klienta kontā neskarts. Izrakstiet par pārdošanu rēķinu un pret to reģistrējiet kvīti par daļu, ko avanss nenosedza.
- **Klientam ir vecāki neapmaksāti rēķini.** Šādi reģistrēts avanss vispirms tiek piemērots tiem, sākot ar agrāko apmaksas termiņu, un tas var neatbilst tam, par ko vienojāties. Lai no tā izvairītos, neiegrāmatojiet avansu kontā `Accounts receivable`, kā aprakstīts tālāk.

### Avansa turēšana atsevišķi

Ja avansu nedrīkst izlietot citi rēķini vai vēlaties, lai avansi bilancē būtu redzami kā atsevišķs skaitlis, turiet to [īpašā kontā](/assets/special-accounts/).

1. Izveidojiet īpašu kontu klienta avansam kontroles kontā saistību sadaļā, piemēram, „Saņemtie klientu avansi”.
2. Kvīti reģistrējiet uz šo īpašo kontu, nevis uz `Accounts receivable`. Klienta rēķini paliek neapmaksāti, un īpašais konts rāda, cik naudas jūs turat.
3. Kad izrakstāt rēķinu par darbu, pievienojiet rēķinam rindu uz to pašu īpašo kontu ar avansu kā negatīvu summu. Rēķina kopsumma ir tas, kas klientam vēl jāsamaksā, un īpašais konts atgriežas uz nulli.

::: example
Klients ar diviem neapmaksātiem rēķiniem samaksā 5,000 kā avansu par jaunu pasūtījumu. Ja to reģistrētu uz `Accounts receivable`, šie 5,000 nosegtu abus vecos rēķinus. Ja to reģistrē uz īpašo kontu, vecie rēķini paliek neapmaksāti. Vēlāk par pasūtījumu izraksta rēķinu par 12,000 ar otru rindu −5,000 uz īpašo kontu, tāpēc rēķinā prasīti 7,000.
:::

Tas nav obligāti. Lielākajai daļai uzņēmumu pietiek ar iepriekš aprakstīto vienkāršo veidu.

## Pārmaksas

Ja klients samaksā vairāk, nekā ir parādā, reģistrējiet saņemto summu. Pārpalikums paliek viņa kontā kā pārmaksa. Atstājiet to nākamajam rēķinam vai [atmaksājiet](/sales/credit-notes/).

## Kad piesaiste pārsteidz

### Jauns rēķins jau ir daļēji apmaksāts

Jūs izveidojat rēķinu, un tā `Balance due` uzreiz ir mazāks par kopsummu. Klienta kontā bija pārmaksa, un Manager to izlietoja. Parasti tas ir pareizi: nevajag prasīt klientam naudu, kas jau ir pie jums.

Ja pārmaksu negaidījāt, noskaidrojiet, no kurienes tā radusies:

1. Noklikšķiniet uz rēķina `Balance due`. Sarakstā redzams, kura kvīts vai kredītrēķins ir piemērots.
2. Lai redzētu kopainu, cilnē `Customers` noklikšķiniet uz klienta summas kolonnā `Accounts receivable` vai izveidojiet viņam pārskatu `Customer Statements (Transactions)`.

Biežākie cēloņi:

| Cēlonis | Risinājums |
|---|---|
| Klients tiešām pārmaksāja vai samaksāja avansā | Nekas nav jādara. Tas ir pareizi |
| Kvīts reģistrēta nepareizam klientam | Rediģējiet kvīti un izvēlieties pareizo klientu |
| Kvītī vai kredītrēķinā, kas bija domāts vienam rēķinam, palika `Automatic`, un šis rēķins nebija vecākais | Rediģējiet to un izvēlieties rēķinu |

### Rēķina statuss ir `Overpaid`

Rēķinam piemērots vairāk nekā tā kopsumma, tāpēc tā `Balance due` ir negatīvs. Noklikšķiniet uz `Balance due`, lai redzētu visu, kas tam piemērots, un pēc tam rediģējiet nepareizo darījumu.

| Cēlonis | Risinājums |
|---|---|
| Klients samaksāja vairāk nekā rēķina summu | Rediģējiet kvīti un sadaliet to divās rindās: rēķina summa ar izvēlētu rēķinu un pārējais, laukā `Invoice` atstājot `Automatic`. Pārējais aiziet uz klienta citiem neapmaksātajiem rēķiniem vai paliek kā pārmaksa |
| Kvītī norādīts nepareizs rēķins | Rediģējiet kvīti un izvēlieties pareizo |
| Kredītrēķinā norādīts rēķins, kas jau bija apmaksāts | Klienta atlikums ir pareizs. Lai kredīts varētu pāriet uz citiem rēķiniem, rediģējiet kredītrēķinu un notīriet lauku `Sales Invoice` |
| Vienā kvītī norādījāt vienu rēķinu, bet klients bija domājis citu | Skatiet piemēru |

::: example Norādīts nepareizs rēķins
Klientam ir divi neapmaksāti rēķini: vecāks par 5,000 un jaunāks par 150.

1. Klients samaksā 150, nepasakot, par ko. Jūs to reģistrējat pret vecāko rēķinu, kuram tagad neapmaksāti 4,850.
2. Klients samaksā 5,000 un pasaka, ka tas ir par vecāko rēķinu. Jūs to tā arī reģistrējat.

Vecākais rēķins tagad ir `Overpaid` par 150, bet jaunākajam joprojām ir neapmaksāti 150, lai gan klients nav parādā neko. Kļūda bija pirmā kvīts. Rediģējiet to un notīriet lauku `Invoice`. Manager pārceļ 150 uz rēķinu, kam tie vēl vajadzīgi, un abu statuss kļūst `Paid in full`.
:::

Rēķins ar statusu `Overpaid` nenozīmē, ka klienta kopējais atlikums ir nepareizs. Klienta `Accounts receivable` abos gadījumos ir vienāds. Tas nozīmē, ka nauda ir piesaistīta nepareizajam dokumentam. Sakārtojiet šādus gadījumus, pirms sūtāt izrakstus.

## Samaksa ar ko citu, nevis naudu

| Situācija | Kā reģistrēt |
|---|---|
| Klients atgrieza preces vai jūs vienojāties par samazinājumu | [Kredītrēķins](/sales/credit-notes/) |
| Klients no maksājuma ieturēja nodokli | [Ieturētais nodoklis](/tax/withholding-tax/) |
| Jūs tai pašai personai kā piegādātājam esat parādā naudu un vienojaties par ieskaitu | Žurnāla ieraksts: debets `Accounts payable` → piegādātājs, kredīts `Accounts receivable` → klients |
| Parāds nekad netiks samaksāts | Norakstiet to: skatiet [Žurnāla ieraksti](/accountants/journal-entries/) |
| Banka no maksājuma ieturēja komisijas maksu | Divas rindas kvītī: `Accounts receivable` par pilnu rēķina summu un negatīva rinda uz bankas komisijas izdevumu kontu par komisijas maksu |

## Maksājumi, kas pienāk ar bankas importu

Kad importējat bankas konta izrakstu, klienta maksājums ienāk kā nekategorizēta kvīts. Kategorizējiet to uz `Accounts receivable` → klients. Klientiem, kas maksā regulāri, to var izdarīt [bankas noteikums](/banking/bank-rules/).

## Kā pārbaudīt, kurš ir samaksājis

- Cilne `Sales Invoices`: kārtojiet pēc `Status` vai `Days overdue`.
- Cilne `Customers`: kolonna `Accounts receivable`.
- `Reports` → `Aged Receivables`.
