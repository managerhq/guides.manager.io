---
title: "Krājumu uzskaites pamati"
description: "Kas ir inventāra vienība, kā to izveidot un kas notiek, kad jūs to pērkat un pārdodat."
sourceHash: "8b1343ea0c40"
---
Inventāra vienība ir kaut kas fizisks, ko jūs pērkat vai ražojat, glabājat un pārdodat. Manager par to uzskaita divas lietas: **cik daudz** jums ir un **cik tas jums izmaksāja**.

Izmantojiet inventāra vienības, ja jums jāzina daudzumi vai katras preces peļņa. Ja pārdodat tikai pakalpojumus vai pērkat preces un tās uzreiz izlietojat, inventāra vienības jums nav vajadzīgas. Pakalpojumiem un maksām, par kurām rēķinus izrakstāt atkārtoti, izmantojiet preces, kas nav noliktavā: skatiet [Pārdošanas rēķini](/sales/sales-invoices/).

## Doma vienā rindkopā

Krājumu iegāde nav izdevumi. Tā ir naudas apmaiņa pret precēm, un preces atrodas jūsu bilancē kontā `Inventory on hand`. Kad jūs pārdodat preci, notiek divas lietas: pārdošanas cena ir ieņēmumi (`Inventory - sales`), un šīs preces izmaksas no konta `Inventory on hand` pāriet uz izdevumiem (`Inventory - cost`). Starpība ir jūsu bruto peļņa no pārdošanas.

## Vienības izveide

Ar `Customize` ieslēdziet cilni `Inventory Items`. Atveriet to un noklikšķiniet uz `New Inventory Item`.

| Lauks | Ko tas dara |
|---|---|
| `Item code` | Nav obligāts. Noliktavas kods vai SKU. Tiek rādīts kā „kods - nosaukums”. Neizmantojiet sērijas numurus: katrs eksemplārs kļūtu par atsevišķu vienību |
| `Item name` | Kā prece tiek saukta dokumentos |
| `Unit Name` | Nav obligāts: gab., kaste, kg, metrs. Tiek drukāts aiz daudzuma. Precei ir viena mērvienība, tāpēc pērciet, pārdodiet un skaitiet to šajā mērvienībā |
| `Valuation method` | Atzīme par metodi, kuru izmantojat. Kā Manager aprēķina izmaksas, skatiet [Krājumu izmaksu noteikšana](/inventory/costing/) |
| `Division` | Ja izmantojat nodaļas |
| `Control account` | Ja krājumiem esat izveidojis pielāgotus kontroles kontus |
| `Reorder point` | Atzīmējiet, lai norādītu `Qty desired`: līmeni, kuru vēlaties uzturēt. Tad Manager parāda, cik daudz jāpasūta |
| `Custom income account` | Atzīmējiet, lai šīs preces pārdošanu novirzītu uz citu kontu, nevis `Inventory - sales` |
| `Custom expense account` | Atzīmējiet, lai tās pārdošanas pašizmaksu novirzītu uz citu kontu, nevis `Inventory - cost` |
| `Autofill` → `Line description` | Teksts, kas tiek ierakstīts rindā, kad izvēlas šo preci |
| `Autofill` → `Purchases` → `Unit price` | Jūsu parastā iepirkuma cena |
| `Autofill` → `Sales` → `Unit price` | Jūsu parastā pārdošanas cena |
| `Autofill` → `Tax Code` | Nodokļu kods, kas tiek ierakstīts rindā |
| `Hide item name on printed documents` | Drukā tikai kodu |
| `Inactive` | Paslēpj preci, kuru vairs nepārdodat |

Ja preces automātiski aizpildāmās cenas vai tekstu maināt vēlāk, tas ietekmē tikai jaunus dokumentus. Jau ievadītajos dokumentos skaitļi paliek nemainīti.

Jaunai vienībai nav daudzuma. Krājumiem, kas jums jau ir, ievadiet sākuma atlikumu: skatiet [Sākuma atlikumi](/accountants/starting-balances/).

Kad pievienojat pirmo vienību, kontu plānā parādās četri konti:

| Konts | Veids | Kas tajā ir |
|---|---|---|
| `Inventory on hand` | Aktīvs | Jums piederošo krājumu izmaksas |
| `Inventory - sales` | Ieņēmumi | Inventāra vienību pārdošana |
| `Inventory - cost` | Izdevumi | Pārdošanas pašizmaksa |
| `Negative inventory clearing` | Aktīvs | Parasti tukšs. Skatiet [Krājumu problēmas](/inventory/troubleshooting/) |

## Krājumu pirkšana

Izvēlieties preci pirkuma rēķina rindā (vai maksājuma rindā, ja maksājat uzreiz). Ievadiet daudzumu un cenu, ko samaksājāt.

10 vienību pirkums par 5.00:

| Konts | Debits | Kredīts |
|---|--:|--:|
| Rokas inventarizācija | 50.00 | |
| Apmaksājami konti | | 50.00 |

Izdevumu vēl nav.

## Krājumu pārdošana

Izvēlieties preci pārdošanas rēķina rindā (vai kvīts rindā, ja pārdodat par tūlītēju samaksu; kvītis atrodas cilnē „Ieņēmumi”). Ievadiet daudzumu un pārdošanas cenu.

4 vienību pārdošana par 12.00, ja katra izmaksāja 5.00:

| Konts | Debits | Kredīts |
|---|--:|--:|
| Pieprasījumi | 48.00 | |
| Inventarizācija - pārdošana | | 48.00 |
| Inventārs - izmaksas | 20.00 | |
| Rokas inventarizācija | | 20.00 |

Bruto peļņa: 28.00. Otro rindu pāri jūs nekad neievadāt pats. Manager to pievieno, izmantojot preces vienības izmaksas pārdošanas datumā.

::: warning Divas lietas, kas jums jādara, lai tas darbotos
**1. Paziņojiet Manager, kad preces fiziski pienāk un aiziet.** Rēķins maina to, kam preces pieder. Tas neuzliek tās jūsu plauktā un nenoņem no tā, ja vien neatzīmējat `Also acts as goods receipt` (pirkuma rēķinos) vai `Also acts as delivery note` (pārdošanas rēķinos) vai neievadāt atsevišķus preču saņemšanas dokumentus un piegādes pavadzīmes (ekrānā „Piegādes piezīme”). Skatiet [Daudzumi, kurus uzskaita Manager](/inventory/quantities/).

**2. Uzturiet vienības izmaksas aktuālas.** Pārdošanas pašizmaksa rodas no preces vienības izmaksām, un vienības izmaksas tiek atjauninātas, kad palaižat `Inventory Cost Correction`. Ja precei nav vienības izmaksu, tās pārdošana tiek reģistrēta ar nulles pašizmaksu. Skatiet [Krājumu izmaksu noteikšana](/inventory/costing/).
:::

## Atgriešana un apmaiņa

Preces, ko atgriež klients, kuram izrakstījāt rēķinu, reģistrē ar [kredītrēķinu](/sales/credit-notes/) (ekrānā „Kredīta piezīme”). Preces, ko jūs nosūtāt atpakaļ piegādātājam, kurš jums izrakstīja rēķinu, reģistrē ar [debeta piezīmi](/purchases/debit-notes/).

Ja rēķina nav, jo par precēm samaksāts uzreiz, apmaiņu varat reģistrēt vienā dokumentā. Katrai precei atvēliet savu rindu un atgrieztajai precei ievadiet **negatīvu** daudzumu.

| Kas | Dokuments | Pozitīvs daudzums | Negatīvs daudzums |
|---|---|---|---|
| Klients apmaina preci | Kvīts | Prece, ko klients paņem | Prece, ko klients atnes atpakaļ |
| Jūs apmaināt preci pie piegādātāja | Maksājums | Prece, ko saņemat | Prece, ko sūtāt atpakaļ |

Atgrieztajai precei izmantojiet to pašu cenu un nodokļu kodu, kas bija sākotnējā pārdošanā vai pirkumā. Kopsumma ir cenu starpība. Negatīva kopsumma nozīmē, ka nauda plūst pretējā virzienā: kvītī jūs atmaksājat naudu klientam.

::: example
Klients, kurš par lampu skaidrā naudā samaksāja 195, atnes to atpakaļ un tās vietā paņem lampas komplektu, kura cena ir 87. Ievadiet kvīti ar divām rindām: lampas komplekts, daudzums 1, cena 87, un lampa, daudzums −1, cena 195. Kopsumma ir −108, tā ir summa, ko atdodat atpakaļ. Lampu skaits palielinās par vienu, un lampu komplektu skaits samazinās par vienu.
:::

Klientam izmantojiet kvīti un piegādātājam maksājumu, nevis otrādi. Kvīts savas rindas uzskata par pārdošanu, tāpēc atgrieztā prece samazina ieņēmumus un pārdošanas pašizmaksu. Maksājums savas rindas uzskata par pirkumiem, tāpēc atgrieztā prece tiek izņemta no konta `Inventory on hand` par cenu, ko ievadāt.

## Kā lasīt cilni „Inventāra Preces”

Saraksts sākas ar šīm kolonnām:

| Kolonna | Nozīme |
|---|---|
| `Item name` | |
| `Qty owned` | Cik vienību jums pieder |
| `Average cost` | `Total cost` ÷ `Qty owned` |
| `Total cost` | Cik jums izmaksāja krājumi, kas jums pieder. Šīs kolonnas kopsumma ir jūsu `Inventory on hand` |

Daudzumu kolonnu ir daudz vairāk. Pievienojiet tās ar `Edit columns`. Tās visas ir izskaidrotas rakstā [Daudzumi, kurus uzskaita Manager](/inventory/quantities/).

Noklikšķiniet uz jebkura skaitļa, lai redzētu darījumus, kas to veido.

## Vienkāršs iestatījums, kas darbojas

Nelielam veikalam vai tirgotājam, kuram nav vajadzīgas piegādes pavadzīmes vai preču saņemšanas dokumenti:

1. Ieslēdziet `Inventory Items`, `Suppliers`, `Purchase Invoices`, kā arī `Customers` un `Sales Invoices`, ja pārdodat ar pēcapmaksu.
2. Pirkuma rēķinu sadaļā `Form Defaults` atzīmējiet `Also acts as goods receipt`. Pārdošanas rēķinu sadaļā `Form Defaults` atzīmējiet `Also acts as delivery note`.
3. Izveidojiet savas preces ar pārdošanas cenām.
4. Ievadiet pirkumus un pārdošanu tad, kad tie notiek.
5. Reizi mēnesī vai pirms skatāt peļņu palaidiet `Inventory Cost Correction`.
6. Laiku pa laikam saskaitiet krājumus un starpību norakstiet. Skatiet [Atrašanās vietas, pārsūtīšana un norakstīšana](/inventory/locations-and-write-offs/).

## Pārskati

| Pārskats | Ko rāda |
|---|---|
| `Inventory Value Summary` | Katrai precei par periodu: sākuma vērtība, pirkumi, ražošana, korekcijas, pārdošanas pašizmaksa, beigu vērtība |
| `Inventory Quantity Summary` | Tas pats vienībās |
| `Inventory Profit Margin` | Katras preces pārdošana, pārdošanas pašizmaksa, peļņa un marža |
| `Inventory Price List` | Jūsu pārdošanas cenas |
| `Inventory Quantity by Location` | Uz vietas esošais daudzums katrā atrašanās vietā |
