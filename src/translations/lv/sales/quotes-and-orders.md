---
title: "Pārdošanas piedāvājumi un pārdošanas pasūtījumi"
navTitle: "Piedāvājumi un pasūtījumi"
description: "Nosūtiet piedāvājumu, pārvērtiet to pasūtījumā un pēc tam rēķinā. Kam katrs dokuments paredzēts un ko nozīmē tā statuss."
sourceHash: "a3e31f9e1ec4"
---
Piedāvājumi un pasūtījumi ir pirms rēķina. Neviens no tiem neietekmē jūsu kontus: tie reģistrē nodomus, nevis pārdošanu.

| Dokuments | Ko tas pasaka | Ietekmē kontus | Ietekmē krājumu daudzumus |
|---|---|---|---|
| Pārdošanas piedāvājums | „Tik tas maksātu” | Nē | Nē |
| Pārdošanas pasūtījums | „Klients ir piekritis pirkt” | Nē | Rezervē krājumus |
| Pārdošanas rēķins | „Klients ir mums parādā” | Jā | Jā |
| Piegādes pavadzīme (ekrānā „Piegādes piezīme”) | „Preces ir nodotas” | Nē | Jā |

Izmantojiet tikai tos, kas jums vajadzīgi. Daudzi uzņēmumi uzreiz izraksta rēķinu.

## Ķēde

Katru dokumentu var pārvērst nākamajā ar `Copy to` tā skatīšanas ekrānā. Manager pārkopē klientu un rindas un sasaista jauno dokumentu ar iepriekšējo.

1. Izveidojiet piedāvājumu. Nosūtiet to.
2. Klients piekrīt: atveriet piedāvājumu, `Copy to` → `New Sales Order`.
3. Esat gatavs izrakstīt rēķinu: atveriet pasūtījumu, `Copy to` → `New Sales Invoice`.
4. Jūs nosūtāt preces: atveriet rēķinu vai pasūtījumu, `Copy to` → `New Delivery Note`.

Datumi un atsauces numuri netiek kopēti, tāpēc katrs dokuments saņem savus. Soļus var arī izlaist: piedāvājumu var kopēt uzreiz uz rēķinu.

## Pārdošanas piedāvājumi

Ieslēdziet cilni `Sales Quotes`. Noklikšķiniet uz `New Sales Quote`.

Veidlapa ir līdzīga rēķina veidlapai, ar šādām atšķirībām:

| Lauks | Nozīme |
|---|---|
| `Valid for` … `Days` | Cik ilgi piedāvājums ir spēkā. Pēc tam piedāvājums tiek rādīts kā beidzies |
| `Cancelled` | Atzīmējiet piedāvājumam, ko klients noraidīja vai jūs atsaucāt |
| `Hide total amount` | Piedāvājumiem, kuros norādītas vienības cenas bez kopsummas |

Ko vēl var darīt ar piedāvājumu, ne tikai piedāvāt cenu:

- **Piedāvājums kādam, kas vēl nav klients.** Atstājiet lauku `Customer` tukšu un ierakstiet vārdu un adresi laukā `Billing address`. Tie tiek izdrukāti ierastajā vietā. Ja piedāvājums pārtop darījumā, tad izveidojiet klientu. Kamēr tas nav izdarīts, vārds netiek pārnests, kad piedāvājumu kopējat uz pasūtījumu vai rēķinu.
- **Vairāki varianti, no kuriem izvēlēties.** Katru variantu ierakstiet savā rindā un atzīmējiet `Hide total amount`, lai piedāvājums nesaskaitītu kopā alternatīvas, no kurām klients izvēlēsies tikai vienu.
- **Pro forma rēķins, komercpiedāvājums vai cenrādis.** Atzīmējiet `Custom title` un ierakstiet nosaukumu, kādam jābūt uz dokumenta.
- **Atjauninātas cenas atkārtotam pasūtījumam.** Atveriet iepriekšējo rēķinu un izvēlieties `Copy to` → `New Sales Quote`.

### Piedāvājuma statuss

Statusu nosaka Manager. Jūs to neiestatāt.

| Statuss | Kad |
|---|---|
| `Active` | Piedāvājums ir atvērts un vēl ir spēkā |
| `Accepted` | No tā ir izveidots pārdošanas pasūtījums vai pārdošanas rēķins |
| `Expired` | Derīguma termiņš ir pagājis, bet pasūtījuma vai rēķina nav |
| `Cancelled` | Jūs atzīmējāt `Cancelled` |

Piedāvājums iegūst statusu `Accepted` tikai caur saiti ar pasūtījumu vai rēķinu. Saiti izveido `Copy to`. Ja pasūtījumu vai rēķinu ievadāt pats, izvēlieties piedāvājumu tā laukā `Sales Quote`.

Piedāvājumi ar statusu `Active` un `Expired` ir tie, kas gaida lēmumu. Uzturiet sarakstu patiesu: kad klients atsakās, piedāvājumu nedzēsiet, bet atzīmējiet `Cancelled`, lai saglabātos ieraksts par to, ko piedāvājāt.

## Pārdošanas pasūtījumi

Ieslēdziet cilni `Sales Orders`. Noklikšķiniet uz `New Sales Order` vai kopējiet no piedāvājuma.

Pārdošanas pasūtījums reģistrē, ka klients ir apņēmies pirkt. Visnoderīgākais tas ir tad, ja starp pasūtījumu un rēķinu paiet laiks: preces vēl jāizgatavo vai jāiepērk, vai arī piegāde notiek pa daļām.

### Pasūtījumu kolonnas

| Kolonna | Nozīme |
|---|---|
| `Order Amount` | Pasūtījuma vērtība |
| `Invoice Amount` | Ar pasūtījumu saistīto rēķinu kopsumma |
| `Invoice Status` | `Uninvoiced`, `Partially Invoiced` vai `Invoiced` |
| `Delivery Status` | Pasūtījumiem ar inventāra vienībām: `Pending`, līdz par visu ir izrakstīts rēķins vai viss ir piegādāts, pēc tam `Delivered` |

Pasūtījums ir pabeigts, kad tā statusi ir `Invoiced` un `Delivered`. Pasūtījuma statusi neko nepasaka par apmaksu: to uzskaita rēķinā.

Pasūtījumam, kas netiks izpildīts, atzīmējiet `Cancelled`.

### Pasūtījumi un krājumi

Pārdošanas pasūtījums par inventāra vienībām tās rezervē. Preces `Qty reserved` pieaug un `Qty available` samazinās, tāpēc redzat, ka plauktā esošie krājumi jau ir apsolīti. Kad pret pasūtījumu izrakstāt rēķinu vai piegādājat preces, rezervācija tiek atbrīvota. Skatiet [Daudzumi, kurus uzskaita Manager](/inventory/quantities/).

### Rēķins par daļu pasūtījuma

Kopējiet pasūtījumu uz rēķinu un izdzēsiet vai samaziniet rindas, par kurām rēķinu vēl neizrakstāt. Pasūtījuma statuss ir `Partially Invoiced`. Vēlāk atkārtojiet to pašu par pārējo. Katram rēķinam jāsaglabā saite ar pasūtījumu: rēķina lauks `Sales Order`.

`Invoice Status` salīdzina summas, nevis rindas. Pasūtījums kļūst `Invoiced`, tiklīdz ar to saistīto rēķinu kopsumma sasniedz vismaz `Order Amount`. Ja beigās rēķinos iznāk mazāk, nekā bija pasūtījumā, piemēram, pēc cenas maiņas, pasūtījums paliek `Partially Invoiced`, līdz izlabojat pasūtījumu atbilstoši. Rēķins, kas ievadīts no jauna un nav sasaistīts ar pasūtījumu, netiek ņemts vērā vispār.

### Piegāde pa daļām

Kopējiet pasūtījumu uz piegādes pavadzīmi par to, ko nosūtāt tagad. Vēlāk katru piegādes pavadzīmi kopējiet uz rēķinu vai beigās izrakstiet rēķinu par visu pasūtījumu.

## Padomi

- Piedāvājumiem, pasūtījumiem un rēķiniem izmantojiet katram savu numerāciju. Katras cilnes sadaļā `Form Defaults` ieslēdziet `Automatic reference`.
- Piedāvājums, ko vēlaties pārskatīt: izvēlieties `Clone`, izmainiet kopiju un oriģinālā atzīmējiet `Cancelled`.
- Piedāvājumi un pasūtījumi var atkārtoties. Skatiet [Atkārtotas transakcijas](/customize/recurring-transactions/).
