---
title: "Atrašanās vietas, pārsūtīšana un norakstīšana"
description: "Uzskaitiet krājumus vairāk nekā vienā vietā, pārvietojiet tos starp vietām un reģistrējiet krājumus, kas zuduši, bojāti vai izlietoti."
sourceHash: "83c1ffe0bb75"
---
## Inventāra atrašanās vietas

Ja krājumus glabājat vairāk nekā vienā vietā, piemēram, noliktavā un veikalā, divās noliktavās vai furgonā, Manager var uzskaitīt uz vietas esošo daudzumu katrā no tām.

### Atrašanās vietu izveide

Atveriet `Settings` → `Inventory Locations`. Vienmēr ir viena iebūvēta atrašanās vieta, noklusējuma vieta, kuru varat pārdēvēt. Lai pievienotu citas, noklikšķiniet uz `New Inventory Location`. Katrai ir `Name` un neobligāts `Code`.

Kad pievienojat pirmās atrašanās vietas, viss, kas jums jau ir, atrodas noklusējuma vietā. Saskaitiet, kas kur atrodas, un pēc tam pārvietojiet to ar [inventāra pārsūtīšanu](#inventory-transfers).

Kad kādu atrašanās vietu vairs neizmantojat, rediģējiet to un atzīmējiet `Inactive`. Tā pazūd no sarakstiem, bet tās vēsture saglabājas.

### Kā tās izmantot

Tiklīdz jums ir vairāk nekā viena atrašanās vieta, dokumenti, kas fiziski pārvieto preces, jautā, kur:

| Dokuments | Lauks |
|---|---|
| Preču saņemšanas dokuments | `To` |
| Piegādes pavadzīme (ekrānā „Piegādes piezīme”) | `From` |
| Pārdošanas rēķins ar `Also acts as delivery note` | `Inventory Location` |
| Pirkuma rēķins ar `Also acts as goods receipt` | `Inventory Location` |
| Kvīts (cilne „Ieņēmumi”), maksājums vai izdevumu prasība ar inventāra vienību | `Inventory Location` |
| Inventāra norakstīšana, ražošanas pasūtījums | `Inventory Location` |

Ja atstājat to tukšu, tiek izmantota noklusējuma vieta.

### Daudzumu skatīšana pa atrašanās vietām

- Cilnē `Inventory Items` noklikšķiniet uz preces skaitļa kolonnā `Qty on hand`.
- `Reports` → `Inventory Quantity by Location`.

Atrašanās vietas attiecas tikai uz `Qty on hand`. Piederība un izmaksas tiek uzskaitītas precei kopumā: vidējās izmaksas ir vienādas neatkarīgi no tā, kur prece atrodas.

## Inventāra pārsūtīšana

Pārsūtīšana pārvieto krājumus no vienas atrašanās vietas uz citu. Tā nemaina to, cik daudz jums pieder vai kāda ir tā vērtība, un neskar jūsu kontus.

Ar `Customize` ieslēdziet `Inventory Transfers`. Noklikšķiniet uz `New Inventory Transfer`.

| Lauks | Ko ievadīt |
|---|---|
| `Date` | Kad preces pārvietotas |
| `Reference` | Nav obligāts |
| `From` | Atrašanās vieta, no kuras tās aizgāja |
| `To` | Atrašanās vieta, uz kuru tās nonāca |
| Rindas | `Item`, `Qty` |

`Qty on hand` vienā atrašanās vietā samazinās un otrā palielinās. Kopsumma nemainās.

Pārsūtīšana pārvieto visu, kas fiziski tur atrodas, neatkarīgi no tā, vai tas jums vēl pieder vai par to jau esat izrakstījis rēķinu klientam.

## Inventāra norakstīšana

Norakstīšana izņem no uzskaites krājumus, kas zuduši cita iemesla dēļ, nevis pārdoti:

- bojātas, novecojušas vai nozagtas preces,
- iztrūkums, kas atklāts krājumu inventarizācijā,
- preces, ko izlietojis pats uzņēmums vai kas izdalītas kā paraugi.

Ieslēdziet `Inventory Write-offs`. Noklikšķiniet uz `New Write-off`.

| Lauks | Ko ievadīt |
|---|---|
| `Date` | Kad zudums radās vai tika atklāts |
| `Reference` | Nav obligāts |
| `Inventory Location` | Kur krājumi atradās |
| `Description` | Kāpēc |
| Rindas | `Inventory Item`, `Qty` |
| `Account` | Izdevumu konts, uz kuru attiecina izmaksas. Parastiem zudumiem atstājiet noklusējuma kontu |
| `Tax Code` | Ja jūsu nodokļu noteikumi prasa nodokli par precēm, kas paņemtas pašu vajadzībām |
| `Project`, `Division` | Ja tos izmantojat |

### Ko tā dara

`Qty on hand` un `Qty owned` samazinās. Preču izmaksas pēc to vienības izmaksām šajā datumā tiek izņemtas no konta `Inventory on hand`.

3 vienību norakstīšana, ja vienības izmaksas ir 6.00:

| Konts | Debits | Kredīts |
|---|--:|--:|
| Krājumu Nodokļi | 18.00 | |
| Rokas inventarizācija | | 18.00 |

### Cita konta izvēle

| Situācija | Konts |
|---|---|
| Izdalīti paraugi | Mārketinga izdevumu konts |
| Birojā izlietotas preces | Attiecīgais izdevumu konts |
| Krājumi, kas kļuvuši par uzņēmuma aprīkojumu | `Fixed assets, at cost`, pēc tam aktīvs |
| Preces, ko paņēmis īpašnieks | `Capital Accounts` → īpašnieks, kā izņēmumi |

## Atrastie krājumi: pārpalikuma iegrāmatošana

Dažreiz jums ir vairāk, nekā rāda uzskaite: inventarizācijā atrodas liekas vienības, piegādātājs piegādājis vairāk, nekā norādījis rēķinā, vai atkal uzrodas preces, ko bijāt norakstījis. Pārpalikuma iegrāmatošanai nav savas cilnes. Izmantojiet žurnāla ierakstu.

1. `Journal Entries` → `New Journal Entry`.
2. Atzīmējiet `Column` → `Item` un `Column` → `Qty`.
3. Pirmajā rindā izvēlieties inventāra vienību. Konts kļūst `Inventory on hand`. Ievadiet atrasto daudzumu laukā `Qty` un šo vienību vērtību laukā `Debit`.
4. Otrajā rindā kreditējiet to pašu summu kontā, ko izmantojat krājumu korekcijām. Parasti izvēlas kontu, uz kuru attiecināt norakstīšanu, lai inventarizācijas pārpalikumi un iztrūkumi savstarpēji dzēstos vienuviet.

Manager vērtību jūsu vietā neaprēķina. To izvēlaties jūs:

| Situācija | Kādu vērtību izmantot |
|---|---|
| Inventarizācijā atrastas liekas vienības | Daudzums × preces pašreizējās `Average cost`. Vidējās izmaksas nemainās |
| Uzradušās agrāk norakstītas preces | Sākotnējās norakstīšanas summa, lai tā tiktu precīzi atcelta |
| Prece, kas ilgi nav pirkta | Daudzums × pašreizējā piegādātāja cena, ja jūsu grāmatvedības noteikumi to atļauj |

2 lampu pārpalikuma iegrāmatošana, ja vidējās izmaksas ir 196.06:

| Konts | Debits | Kredīts |
|---|--:|--:|
| Rokas inventarizācija (Galda lampa, Daudzums 2) | 392.12 | |
| Krājumu Nodokļi | | 392.12 |

Ar vienu žurnāla ierakstu var iegrāmatot vairāku preču pārpalikumu: pievienojiet debeta rindu katrai precei un vienu kredīta rindu par kopsummu.

## Krājumu inventarizācija

Regulāri skaitiet krājumus: vismaz gada beigās.

1. Pievienojiet sarakstam `Inventory Items` kolonnu `Qty on hand` un noklikšķiniet uz `Copy to clipboard`, lai to ielīmētu izklājlapā kā skaitīšanas lapu.
2. Saskaitiet.
3. Katrai precei, kurai saskaitītais daudzums ir **mazāks** par Manager skaitli, ievadiet norakstīšanu par starpību.
4. Katrai precei, kurai saskaitītais daudzums ir **lielāks**, vispirms noskaidrojiet, kāpēc. Parasti nav ievadīts pirkums vai preču saņemšanas dokuments vai arī pārdošana ievadīta divreiz. Izlabojiet to. Ja cēloni neatrodat, iegrāmatojiet pārpalikumu. Skatiet [Atrastie krājumi: pārpalikuma iegrāmatošana](#stock-you-find-writing-on).
5. Palaidiet `Inventory Cost Correction`.

Lai vienlaikus ievadītu daudzas norakstīšanas rindas, izmantojiet `Batch Create`. Skatiet [Saraksti un pakešu rīki](/customize/lists-and-bulk-tools/).
