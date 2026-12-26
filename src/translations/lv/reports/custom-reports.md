---
title: "Pielāgotie pārskati un izvērstie vaicājumi"
navTitle: "Pielāgotie pārskati"
description: "Izveidojiet savu pārskatu no virsgrāmatas vai savu skatu jebkuram sarakstam, izvēloties kolonnas, filtrus, kārtošanu un grupēšanu."
sourceHash: "1ab2f21e90d6"
---
Ja neviens iebūvētais pārskats neatbild uz jūsu jautājumu, programmā Manager ir divi rīki, ar kuriem varat izveidot savu. Abiem ir vieni un tie paši četri pamatelementi:

| Elements | Ko nosaka |
|---|---|
| `Select` | Kuras kolonnas rādīt |
| `Where` | Kuras rindas iekļaut |
| `Order by` | Kā kārtot |
| `Group by` | Pēc kā summēt |

`Select` ir vienmēr. Pārējie trīs ir izvēles rūtiņas: atzīmējiet kādu no tām, lai pievienotu tās rindas.

| | Pielāgotie pārskati | Izvērstie vaicājumi |
|---|---|---|
| Ar ko strādā | Virsgrāmatas (ekrānā „Galvenā grāmata”) darījumi: visi uzņēmuma grāmatojumi | Vienas cilnes rindas, piemēram, pārdošanas rēķini vai klienti |
| Kur atrodas | `Reports` → `Custom Reports` | Nolaižamais saraksts blakus laukam `Search` jebkurā sarakstā |
| Kam noder | „Izdevumi pa piegādātājiem”, „pārdošana pa projektiem un mēnešiem” | „Neapmaksātie rēķini virs 1,000”, „klienti vienā pilsētā” |

## Izvērstie vaicājumi

Izvērstais vaicājums ir saglabāts saraksta skats.

### Vaicājuma izveide

1. Atveriet cilni, piemēram, `Sales Invoices`.
2. Atveriet nolaižamo sarakstu blakus laukam `Search` un noklikšķiniet uz `New Advanced Query`.
3. Laukā `Name` ievadiet nosaukumu.
4. Sadaļā `Select` izvēlieties kolonnas.
5. Ja vēlaties, pievienojiet nosacījumus, kārtošanu un grupēšanu.
6. Noklikšķiniet uz `Create`.

Vaicājums tiek saglabāts šai cilnei. Kad vien tas vajadzīgs, izvēlieties to tajā pašā nolaižamajā sarakstā.

### Nosacījumi

Katrs nosacījums salīdzina kolonnu ar vērtību: ir vienāds ar, satur, ir lielāks par, ir tukšs un tā tālāk. Lai rinda tiktu parādīta, jāizpildās visiem nosacījumiem.

### Grupēšana

Grupējiet pēc kolonnas, lai katrai vērtībai iegūtu vienu rindu. Skaitliskās kolonnas tiek summētas.

### Piemēri

| Cilne | Vaicājums | Iestatīšana |
|---|---|---|
| `Sales Invoices` | Kavētie rēķini pa klientiem | Nosacījums: `Status` ir `Overdue`. Grupēšana pēc `Customer`. Kolonnas: `Customer`, `Balance due` |
| `Sales Invoices` | Šī mēneša rēķini | Nosacījums: `Issue date` ir šajā mēnesī. Kārtošana pēc `Issue date` |
| `Payments` | Maksājumi vienam saņēmējam | Nosacījums: `Payee` (ekrānā šis lauks apzīmē saņēmēju) satur vārdu vai nosaukumu |
| `Inventory Items` | Vienības, kas jāpasūta | Nosacījums: `Qty to order` ir lielāks par 0. Kolonnas: `Item name`, `Qty to be available`, `Qty desired`, `Qty to order` |
| `Customers` | Klienti, kas pārsnieguši limitu | Nosacījums: `Available credit` ir mazāks par 0 |

Pielāgotos laukus var izmantot kā kolonnas, nosacījumus un grupas. Tas ir galvenais iemesls, kāpēc tos pievienot: skatiet [Pielāgotie lauki](/customize/custom-fields/).

Izmantojiet `Copy to clipboard`, lai rezultātu pārnestu uz izklājlapu.

## Pielāgotie pārskati

Pielāgotais pārskats veido vaicājumu virsgrāmatai: visiem debeta un kredīta ierakstiem, ko Manager atvasina no jūsu dokumentiem.

### Pārskata izveide

1. `Reports` → `Custom Reports` → `New Custom Report`.
2. Laukā `Name` ievadiet nosaukumu un laukos `From` un `To` norādiet periodu.
3. Izvēlieties `Accounting method`.
4. Izveidojiet vaicājumu ar `Select` un, ja vēlaties, pievienojiet nosacījumus, kārtošanu un grupēšanu.
5. Noklikšķiniet uz `Create`.

Katra `Select` rinda kļūst par kolonnu. Ja lauka nosaukums ir garš, laukā `Alias` ierakstiet tai īsāku virsrakstu. Ja atzīmēts `Group by`, varat atzīmēt arī `Groups to collapse`, un tad katra grupa tiek rādīta kā viena kopsummas rinda.

### Ko varat jautāt

Katrs virsgrāmatas grāmatojums zina savu datumu, kontu, summu, dokumentu, no kura tas radies, un attiecīgā gadījumā arī klientu, piegādātāju, inventāra vienību, projektu, nodaļu un nodokļu kodu. Tāpēc varat uzdot, piemēram, šādus jautājumus:

| Jautājums | Grupēt pēc | Nosacījums |
|---|---|---|
| Izdevumi pa piegādātājiem | Piegādātājs | Konts ir kādā no jūsu izdevumu grupām |
| Pārdošana pa projektiem | Projekts | Konts ir jūsu pārdošanas konts |
| Tēriņi pa nodaļām un kontiem | Nodaļa, konts | – |

Sāciet ar nelielu atlasi un īsu periodu, apskatiet rezultātu un tad precizējiet.

Divas lietas, kurās cilvēki bieži kļūdās:

- **Rindas ir grāmatojumi, nevis dokumenti.** Viens pārdošanas rēķins par inventāra vienību tiek grāmatots debitoru parādos, pārdošanā, nodoklī, krājumos un pārdošanas pašizmaksā, tāpēc bez nosacījuma tas parādās vairākas reizes. Pievienojiet `Where` nosacījumu kontam, lai paliktu tikai vajadzīgie grāmatojumi.
- **Nosacījumus savieno „un”.** Grāmatojumam jāatbilst katram no tiem. Savienojuma „vai” nav: lai iegūtu „šis vai tas”, tā vietā izslēdziet visu pārējo.

Lai izveidotu pārskata variantu, atveriet to ar `View`, noklikšķiniet uz `Clone` un mainiet kopiju.

## Kad ko izmantot

| Jums vajag | Izmantojiet |
|---|---|
| Citu kolonnu kopu sarakstā | `Edit columns`: skatiet [Saraksti un pakešu rīki](/customize/lists-and-bulk-tools/) |
| Filtrētu vai summētu dokumentu sarakstu | Izvērsto vaicājumu |
| Kontu apgrozījuma kopsummas kādā griezumā | Pielāgoto pārskatu |
| Standarta pārskatus | [Iebūvētos pārskatus](/reports/all-reports/) |
