---
title: "Ieguldījumi"
description: "Reģistrējiet akcijas un citus vērtspapīrus, kas pieder uzņēmumam, un uzrādiet tos tirgus vērtībā."
sourceHash: "7a347889c95d"
---
Cilne `Investments` ir paredzēta vērtspapīriem, kas pieder uzņēmumam: akcijām, fondu daļām, obligācijām. Manager uzskaita katra ieguldījuma daudzumu un bilancē uzrāda tos tirgus vērtībā.

Tā nav paredzēta termiņnoguldījumiem vai krājkontiem, kas ir [bankas konti](/banking/bank-accounts/), un uzņēmuma paša iekārtām, kas ir [pamatlīdzekļi](/assets/fixed-assets/).

## Iestatīšana

1. Ieslēdziet cilni `Investments`, noklikšķinot uz `Customize`.
2. Noklikšķiniet uz `New Investment`. Aizpildiet lauku `Name` un, ja vēlaties, lauku `Code`, piemēram, ar biržas simbolu.

Parādās divi konti: `Investments` (aktīvs) un `Investment gains (losses)` (ieņēmumi).

## Pirkšana

Reģistrējiet maksājumu.

1. Ieslēdziet daudzuma kolonnu: atzīmējiet `Column` → `Qty`.
2. Rindā izvēlieties kontu `Investments` un pēc tam ieguldījumu.
3. Laukā `Qty` ievadiet nopirkto daudzumu un ievadiet cenu.

## Pārdošana

Tāpat reģistrējiet kvīti (cilne „Ieņēmumi”): konts `Investments`, ieguldījums, laukā `Qty` pārdotais daudzums un cena. Daudzumu ievadiet kā pozitīvu skaitli. Maksājums pievieno vienības jūsu turējumam, bet kvīts tās noņem.

## Brokera komisijas un citas maksas

Maksa par pārdošanu samazina naudu, ko saņemat. Pievienojiet to kvītij kā otru rindu uz izdevumu kontu, piemēram, „Brokera komisijas”, ar **negatīvu** summu.

::: example
Jūs pārdodat 10 akcijas par 75.00, un brokeris patur 15.00. Kvītī ir rinda ar 10 akcijām par 75.00 uz kontu `Investments` un rinda ar −15.00 uz kontu „Brokera komisijas”. Kopsumma 735.00 ir tas, kas nonāk jūsu bankas kontā.
:::

Maksa par pirkumu ir otra, pozitīva rinda maksājumā. Vai tā nonāk izdevumu kontā vai tiek pieskaitīta ieguldījuma iegādes izmaksām, grāmatojot to uz `Investments` → ieguldījums, ir atkarīgs no jūsu nodokļu un grāmatvedības noteikumiem. Jautājiet savam grāmatvedim.

## Tirgus cenas

Atveriet `Settings` → `Investment Market Prices` un noklikšķiniet uz `New Investment Market Price`. Aizpildiet laukus `Date` un `Investment` un ievadiet vienas vienības cenu. Ja cena ir kotēta ārvalstu valūtā, izvēlieties valūtu.

Pievienojiet cenu ikreiz, kad vēlaties atjaunot novērtējumu: piemēram, katra mēneša vai gada beigās.

## Kā ieguldījumi tiek novērtēti

Bilance katru ieguldījumu uzrāda kā **daudzums × jaunākā tirgus cena** pārskata datumā vai pirms tā.

Starpība starp šo vērtību un to, ko samaksājāt, nonāk peļņas vai zaudējumu aprēķina rindā `Investment gains (losses)`. Tāpat kā ar ārvalstu valūtām, Manager to aprēķina ikreiz, kad tiek veidots pārskats. Pārvērtēšanu jūs nekad negrāmatojat.

Cilne `Investments` katram ieguldījumam rāda `Qty`, `Market price` un `Market value`.

::: example
Jūs nopērkat 100 akcijas par 20.00: iegādes izmaksas 2,000. Gada beigās tirgus cena ir 23.00.

- Bilance: `Investments` 2,300.
- Peļņas vai zaudējumu aprēķins: `Investment gains (losses)` 300.

Nākamajā gadā jūs pārdodat visas 100 par 22.00 un saņemat 2,200. Šis gads rāda zaudējumus 100. Divos gados kopā peļņa ir 200, un tieši tik jūs patiešām nopelnījāt.
:::

`Reports` → `Realized investment gains (losses)` rāda to peļņas daļu, kas radusies no faktiskas pārdošanas.

Kamēr ieguldījumam nav tirgus cenas, kas datēta pārskata datumā vai pirms tā, tas tiek uzrādīts par summu, ko par to samaksājāt.

## Dividendes un procenti

Reģistrējiet kvīti uz ieņēmumu kontu, piemēram, „Dividenžu ieņēmumi”. Tas nemaina ieguldījuma daudzumu vai vērtību.
