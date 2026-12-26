---
title: "Kapitāla konti"
description: "Sekojiet tam, cik katrs īpašnieks ir ieguldījis uzņēmumā, izņēmis no tā un nopelnījis."
sourceHash: "7187821dab87"
---
Kapitāla konts uzskaita viena īpašnieka daļu uzņēmumā. Izmantojiet to individuālajiem komersantiem, personālsabiedrību biedriem un līdzīgu īpašnieku vadītu uzņēmumu dalībniekiem.

::: owner
Uzņēmums un tā īpašnieks grāmatvedībā ir nošķirti, pat ja likums tos uzskata par vienu veselu. Kad pārskaitāt savu naudu uz uzņēmuma bankas kontu, uzņēmums to nav nopelnījis: tas šo naudu ir parādā jums. Kad izņemat naudu sev, uzņēmums to nav iztērējis: tas ir atdevis jums daļu no jūsu ieguldījuma. Kapitāla kontā tiek reģistrēts gan viens, gan otrs.
:::

## Iestatīšana

1. Ieslēdziet cilni `Capital Accounts`, noklikšķinot uz `Customize`.
2. Noklikšķiniet uz `New Capital Account` un ievadiet īpašnieka vārdu. Pievienojiet pa vienam kontam katram īpašniekam.

Visi kapitāla konti kopā veido rindu `Capital Accounts` bilances pašu kapitāla daļā. Katra konta atlikums ir redzams cilnē `Capital Accounts`.

Cik kontu vajadzīgs, ir atkarīgs no uzņēmuma: viens individuālajam komersantam, pa vienam katram biedram personālsabiedrībā, pa vienam katram trasta labuma guvējam, pa vienam katram fonda dalībniekam.

Bilances rindu varat pārdēvēt, piemēram, individuālajam komersantam par „Īpašnieka kapitāls”. Labojiet kontu sadaļā `Settings` → `Chart of Accounts`.

Kad īpašnieks aiziet, viņa kapitāla kontu nevar izdzēst, jo uz to atsaucas darījumi. Labojiet to un atzīmējiet `Inactive`.

## Īpašnieka darījumu reģistrēšana

| Kas notika | Ko reģistrēt | Rinda |
|---|---|---|
| Īpašnieks iegulda naudu uzņēmumā | Kvīts (cilne „Ieņēmumi”) | `Capital Accounts` → īpašnieks |
| Īpašnieks izņem naudu | Maksājums | `Capital Accounts` → īpašnieks |
| Uzņēmums apmaksā īpašnieka privātu rēķinu | Maksājums | `Capital Accounts` → īpašnieks |
| Īpašnieks sedz uzņēmuma izmaksas no savas kabatas | [Izdevumu prasība](/purchases/expense-claims/), kurā laukā `Paid by` norādīts īpašnieks | Izdevumu konts |
| Īpašnieks paņem krājumus sev | [Inventāra norakstīšana](/inventory/locations-and-write-offs/) | Konts: `Capital Accounts` → īpašnieks |
| Maksājums ir daļēji privāts, piemēram, tālruņa rēķins | Maksājums ar divām rindām | Izdevumu konts uzņēmuma daļai, `Capital Accounts` → īpašnieks pārējam |

Nekas no tā nav ne ieņēmumi, ne izdevumi, tāpēc nekas no tā nemaina peļņu.

## Apakškonti: no kā sastāv atlikums

Kapitāla konta atlikums ir viens skaitlis. Lai redzētu, no kā tas sastāv, izmantojiet apakškontus. Atveriet `Settings` → `Capital subaccounts` un izveidojiet, piemēram:

- Ieguldītie līdzekļi
- Izņēmumi
- Peļņas daļa

Vieni un tie paši apakškonti attiecas uz visiem kapitāla kontiem. Grāmatojot uz `Capital Accounts`, jūs tad izvēlaties īpašnieku un apakškontu.

`Reports` → `Capital Accounts Summary` rāda katra īpašnieka sākuma atlikumu, kustību pa apakškontiem un beigu atlikumu.

## Peļņa

Peļņa kapitāla kontiem netiek pieskaitīta automātiski. Tā uzkrājas kontā `Retained earnings`, kas ir nesadalītā peļņa.

- **Individuālais komersants:** varat to tur atstāt. Pašu kapitāls ir `Capital Accounts` plus `Retained earnings`, un abi pieder jums.
- **Personālsabiedrība:** gada beigās sadaliet peļņu starp biedriem ar žurnāla ierakstu. Tā peļņa gadu no gada nekrājas kontā `Retained earnings`, un ir redzams, cik liela tās daļa tagad pieder katram partnerim.

| Konts | Debits | Kredīts |
|---|--:|--:|
| Nerealizētais peļņa | 60,000.00 | |
| Kapitāla Konti → Biedrs A → Peļņas daļa | | 36,000.00 |
| Kapitāla Konti → Biedrs B → Peļņas daļa | | 24,000.00 |

Skatiet [Gada slēgšana](/accountants/year-end/).

## Īpašnieka alga

Daudzās valstīs individuālais komersants vai personālsabiedrības biedrs nevar būt sava uzņēmuma darbinieks, un nauda, ko viņš paņem, ir izņēmumi, nevis alga. Reģistrējiet to uz viņa kapitāla kontu. Sabiedrības valdes loceklis, kas saņem algu, ir [darbinieks](/payroll/employees/). Jautājiet savam grāmatvedim, kas attiecas uz jums.

## Kapitālsabiedrības

Kapitālsabiedrības pašu kapitāls parasti ir pamatkapitāls un nesadalītā peļņa, nevis kapitāla konti. Kontu plānā grupā `Equity` izveidojiet kontu „Pamatkapitāls”. Valdes locekļa vai akcionāra aizdevuma kontam izmantojiet [īpašo kontu](/assets/special-accounts/) vai saistību kontu.
