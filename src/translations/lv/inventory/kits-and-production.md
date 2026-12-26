---
title: "Komplekti un ražošanas pasūtījumi"
description: "Pārdodiet vairākas preces kā vienu komplektu un pārvērtiet materiālus gatavā produkcijā."
sourceHash: "874ed90b192b"
---
Precēm, kas sastāv no citām precēm, ir paredzētas divas funkcijas. Tās atšķiras ar vienu: **komplekts** pats nekad nav krājumā, bet **ražošanas pasūtījums** izveido jaunu preci, kas ir krājumā.

| | Inventāra komplekts | Ražošanas pasūtījums |
|---|---|---|
| Kas tas ir | Preču kopums, ko pārdod vienā rindā | Ieraksts par to, ka kaut kas izgatavots |
| Vai tam ir savs krājuma daudzums | Nē | Jā: gatavais izstrādājums |
| Kad sastāvdaļas aiziet no krājuma | Pārdošanas brīdī | Ražošanas brīdī |
| Kam der | Dāvanu komplekti, sākuma komplekti, komplekti, ko saliek pārdošanas brīdī | Ražošana, montāža krājumam, pārpakošana |

## Inventāra komplekti

### Komplekta izveide

Atveriet `Settings` → `Inventory Kits` un noklikšķiniet uz `New Inventory Kit`.

| Lauks | Ko ievadīt |
|---|---|
| `Item code`, `Item name` | Kā komplekts izskatās dokumentos |
| `Unit Name` | Nav obligāts |
| `Bill of materials` | Inventāra vienības, kas ietilpst vienā komplektā, un katras daudzums |
| Lauki `Autofill` | Noklusējuma apraksts, pārdošanas cena un nodokļu kods |
| `Custom income account` | Ja komplektu pārdošanai jānonāk citā kontā, nevis `Inventory - sales` |

### Komplekta pārdošana

Pārdošanas rēķinā, pasūtījumā vai piedāvājumā izvēlieties komplektu laukā `Item`. Klients redz vienu rindu ar vienu cenu.

Aizkulisēs katras sastāvdaļas daudzums samazinās par tās daudzumu vienā komplektā, reizinātu ar pārdoto komplektu skaitu, un katras sastāvdaļas izmaksas pāriet uz pārdošanas pašizmaksu.

::: example
„Kafijas sākuma komplektā” ir 1 dzirnaviņas un 2 pupiņu pakas, un tas maksā 90. Jūs pārdodat 3 komplektus.

- Ieņēmumi: 270.
- Krājumi: dzirnaviņu par 3 mazāk, pupiņu paku par 6 mazāk.
- Pārdošanas pašizmaksa: 3 × dzirnaviņu vienības izmaksas + 6 × pupiņu vienības izmaksas.
:::

Nav montāžas soļa, un pašam komplektam nekas nav jāskaita.

## Ražošanas pasūtījumi

Ražošanas pasūtījums pasaka: „šajā datumā mēs izlietojām šos materiālus un izgatavojām tik daudz šīs preces”.

### Sagatavošana

1. Izveidojiet inventāra vienības materiāliem un gatavajam izstrādājumam.
2. Ar `Customize` ieslēdziet `Production Orders`.

### Ražošanas reģistrēšana

Noklikšķiniet uz `New Production Order`.

| Lauks | Ko ievadīt |
|---|---|
| `Date` | Kad ražošana pabeigta |
| `Reference` | Nav obligāts |
| `Inventory Location` | Kur tas notika. Materiāli tiek ņemti no šīs atrašanās vietas, un gatavā produkcija tiek ievietota tajā |
| `Description` | Nav obligāts |
| `Finished item`, `Qty` | Ko izgatavojāt un cik daudz |
| `Bill of materials` | Katrs materiāls un **kopējais** daudzums, kas izlietots visai partijai, nevis vienai vienībai |
| `Add non-inventory cost into production` | Atzīmējiet, lai pievienotu izmaksas, kas nav materiāli. Katrā rindā ir `Account` un `Amount` |

### Ko tas dara

- Katra materiāla daudzums samazinās.
- Gatavā izstrādājuma daudzums palielinās.
- Materiālu izmaksas pēc to vienības izmaksām šajā datumā kopā ar visām izmaksām, ko pievienojāt, kļūst par gatavās produkcijas izmaksām.

::: example
Jūs izgatavojat 100 ievārījuma burciņas no 40 kg augļu (vienības izmaksas 2.00), 30 kg cukura (vienības izmaksas 1.00) un 100 burciņām (vienības izmaksas 0.50). Jūs pievienojat darbaspēka izmaksas 60.

| | Daudzums | Vienības izmaksas | Izmaksas |
|---|--:|--:|--:|
| Augļi | 40 | 2.00 | 80.00 |
| Cukurs | 30 | 1.00 | 30.00 |
| Burciņas | 100 | 0.50 | 50.00 |
| Darbaspēks (pievienotās izmaksas) | | | 60.00 |
| **100 ievārījuma burciņas** | | | **220.00** |

Katra ievārījuma burciņa izmaksā 2.20.
:::

### Darbaspēka un pieskaitāmo izmaksu pievienošana

`Add non-inventory cost into production` pārceļ summu no cita konta uz gatavās produkcijas izmaksām. Piemērā 60 tiek kreditēti jūsu izvēlētajā kontā, parasti algu izdevumu kontā, un kļūst par daļu no konta `Inventory on hand`. Šīs algu izmaksas peļņas vai zaudējumu aprēķinā nonāk kā pārdošanas pašizmaksa tad, kad ievārījums tiek pārdots, nevis kā algas tad, kad tās tika izmaksātas.

### Pēc tam palaidiet inventāra izmaksu korekciju

Gatavā izstrādājuma izmaksas ir atkarīgas no tā materiālu vienības izmaksām, un paša gatavā izstrādājuma vienības izmaksas nosaka `Inventory Cost Correction`. Palaidiet to pēc ražošanas pasūtījumu ievadīšanas. Tā tiek galā arī ar ķēdēm, kur viena ražošanas pasūtījuma produkts ir cita pasūtījuma materiāls. Skatiet [Krājumu izmaksu noteikšana](/inventory/costing/).

### Krājumā esošas preces remonts un uzlabojumi

Ražošanas pasūtījums var arī pievienot izmaksas precei, kas jums jau ir, neizgatavojot to vairāk. Ievadiet preci laukā `Finished item` un laukā `Qty` norādiet 0. Izlietotās detaļas uzskaitiet laukā `Bill of materials` un darbaspēku pievienojiet ar `Add non-inventory cost into production`.

Detaļas aiziet no krājuma. To izmaksas un darbaspēka izmaksas tiek pievienotas gatavā izstrādājuma vērtībai. Tā daudzums nemainās, tāpēc tā vidējās izmaksas pieaug.

::: example
Automašīnu tirgotājs katru pārdodamo automašīnu uzskaita kā inventāra vienību, un arī rezerves daļas ir inventāra vienības. Pirms lietotas automašīnas pārdošanas darbnīca uzliek divas jaunas riepas no krājuma un darbam iztērē 80. Ražošanas pasūtījumā automašīna ir gatavais izstrādājums ar daudzumu 0, materiālu sarakstā ir divas riepas, un pievienotās izmaksas ir 80. Riepas aiziet no krājuma, un automašīnas izmaksas pieaug par riepu izmaksām plus 80. Kad automašīna tiek pārdota, visas šīs izmaksas kļūst par pārdošanas pašizmaksu.
:::

### Kas jāzina

- Ražošana tiek reģistrēta vienā solī. Nav atsevišķa „nepabeigtās ražošanas” posma: ievadiet ražošanas pasūtījumu, kad preces ir gatavas.
- Ja faktiski izlietotie materiāli atšķiras no receptes, ievadiet to, kas faktiski izlietots.
- Lai pārpakotu, piemēram, sadalītu 25 kg maisu 1 kg maisiņos, izmantojiet ražošanas pasūtījumu: materiāls ir 1 maiss, un gatavais izstrādājums ir 25 maisiņi.

## Kuru izmantot?

- Jūs glabājat gatavo produkciju plauktā un vēlaties zināt, cik tās ir: ražošanas pasūtījums.
- Jūs saliekat komplektu tikai tad, kad tas ir pasūtīts: komplekts.
