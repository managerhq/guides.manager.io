---
title: "Pirkuma rēķini"
description: "Ievadiet rēķinus, ko jums atsūta piegādātāji, lai izdevumi tiktu uzskaitīti pareizajā datumā un jūs zinātu, cik esat parādā."
sourceHash: "508da6b0f6c5"
---
Pirkuma rēķins ir piegādātāja rēķins, ko apmaksāsiet vēlāk. Jūs to neveidojat: to izraksta piegādātājs. Jūs to ievadāt programmā Manager, lai jūsu grāmatvedībā būtu redzami izdevumi un parāds.

::: note Samaksājāt uzreiz? Pirkuma rēķins nav vajadzīgs
Ja maksājat pirkšanas brīdī, nav parāda, ko reģistrēt. Tā vietā ievadiet maksājumu un tā rindā izvēlieties izdevumu kontu vai preci: skatiet [Konta izvēle](/banking/receipts-and-payments/#choosing-the-account). Izņēmums ir pirkums ar ieturēto nodokli: tam jābūt rēķinam pat tad, ja samaksāts uzreiz.
:::

Ieslēdziet cilnes `Suppliers` un `Purchase Invoices`, noklikšķinot uz `Customize`.

## Pirkuma rēķina ievadīšana

Atveriet cilni `Purchase Invoices` un noklikšķiniet uz `New Purchase Invoice`.

| Lauks | Kas jāievada |
|---|---|
| `Issue date` | Datums, kas norādīts piegādātāja rēķinā |
| `Due date` | `Immediate`, `Net` un dienu skaits vai `By` un datums |
| `Reference` | Piegādātāja rēķina numurs |
| `Supplier` | No kā rēķins saņemts |
| `Purchase Quote`, `Purchase Order` | Saites, nav obligātas |
| `Description` | Nav obligāts |

Rindas:

| Kolonna | Kas jāievada |
|---|---|
| `Item` | Inventāra vienība vai bezkrājuma prece, ja tās izmantojat. Bezkrājuma preces der arī pirkumiem: tam, ko pērkat regulāri, sadaļā `Settings` → `Non-inventory Items` norādiet pirkumu kontu un cenu, un rinda aizpildīsies, tiklīdz izvēlēsieties šo preci |
| `Account` | Kas tika nopirkts: izdevumu konts vai aktīvs, piemēram, `Fixed assets, at cost` |
| `Description` | Papildu informācija, nav obligāta |
| `Qty`, `Unit price` | Daudzums un vienas vienības cena |
| `Discount` | Ja atlaides kolonna ir ieslēgta |
| `Tax Code` | Rindas nodoklis, ja varat to atskaitīt |
| `Project`, `Division` | Ja tos izmantojat |

Iespējas zem rindām:

| Iespēja | Ko tā dara |
|---|---|
| `Amounts are tax inclusive` | Ievadītās cenas ietver nodokli |
| `Freight-in` | Pieskaita transporta un līdzīgas izmaksas rēķinā iekļauto inventāra vienību pašizmaksai. Skatiet [Krājumu izmaksu noteikšana](/inventory/costing/). Ja par transportu rēķinu izraksta kāds cits, nevis preču piegādātājs, skatiet [Transports, par kuru rēķinu izraksta kāds cits](/inventory/costing/#freight-billed-by-someone-else) |
| `Withholding tax` | Ja, maksājot šim piegādātājam, jums jāietur nodoklis |
| `Also acts as goods receipt` | Inventāra vienībām: preces pienāca kopā ar šo rēķinu. Skatiet [Daudzumi, kurus uzskaita Manager](/inventory/quantities/) |
| `Closed invoice` | Paslēpj rēķinu sarakstos, kuros izvēlaties rēķinu |

Noklikšķiniet uz `Create`.

::: warning Piegādātāja numuri vai savējie, nevis abi
Laukā `Reference` var ierakstīt piegādātāja rēķina numuru, vai arī varat atzīmēt `Automatic reference` un ļaut rēķinus numurēt programmai Manager. Automātiskā numerācija ņem lielāko jau izmantoto numuru un pieskaita vienu, tāpēc viens vienīgs piegādātāja rēķina numurs, piemēram, 884213, nākamo automātisko numuru padara par 884214. Izvēlieties vienu metodi un pie tās turieties.
:::

Ja rēķins ir līdzīgs kādam iepriekš ievadītam, atveriet agrāko rēķinu un noklikšķiniet uz `Clone`. Ja bijāt noformējuši pirkuma pasūtījumu, atveriet to un izmantojiet `Copy to` → `New Purchase Invoice`. Skatiet [Pirkuma piedāvājumi, pasūtījumi un preču saņemšana](/purchases/purchase-orders/).

::: tip Pievienojiet oriģinālu
Pēc saglabāšanas skatīšanas ekrānā pievienojiet piegādātāja rēķina skenētu kopiju vai fotoattēlu. Jūs vienmēr varēsiet to atrast, un jūsu grāmatvedis to redzēs, jums nejautājot.
:::

## Kā tas ietekmē jūsu kontus

Rēķins par remontu 500 vērtībā plus 10% nodoklis:

| Konts | Debits | Kredīts |
|---|--:|--:|
| Remonts un apkope | 500.00 | |
| Apmaksājamais nodoklis | 50.00 | |
| Apmaksājami konti (piegādātājs) | | 550.00 |

Samaksātais nodoklis samazina summu, ko esat parādā nodokļu administrācijai, tāpēc tas ir debets kontā `Tax payable`.

Ja rindā ir inventāra vienība, summa nonāk kontā `Inventory on hand`, nevis izdevumos. Par izdevumiem tā kļūst, kad preces tiek pārdotas.

## Ko izvēlēties kā kontu

| Rēķins ir par | Konts |
|---|---|
| Kārtējām izmaksām: nomu, elektrību, tālruni, remontu | Izdevumu konts |
| Precēm tālākpārdošanai, ko uzskaitāt kā krājumus | Rindā izvēlieties inventāra vienību |
| Iekārtām, transportlīdzekļiem, mēbelēm | `Fixed assets, at cost`, pēc tam pamatlīdzeklis (ekrānā „Ilgtermiņa aktīvi”). Vispirms izveidojiet pamatlīdzekli cilnē `Fixed Assets` |
| Kaut ko, ko pāradresēsiet klientam | `Billable expenses`, pēc tam klients. Skatiet [Apmaksājamais laiks un izdevumi](/sales/billable-time/) |
| Izmaksām, kas attiecas uz nākamajiem mēnešiem, piemēram, gada apdrošināšanu | Aktīvu konts „Nākamo periodu izdevumi”, ko mēnesi pa mēnesim noraksta ar [žurnāla ierakstu](/accountants/journal-entries/) |

## Statusi

Tie paši, kas pārdošanas rēķiniem, tikai no jūsu puses:

| Statuss | Nozīme |
|---|---|
| `Coming due` | Neapmaksāts, termiņš vēl nav pienācis |
| `Overdue` | Neapmaksāts, maksājuma termiņš ir pagājis |
| `Paid in full` | Nekas vairs nav jāmaksā |
| `Overpaid` | Jūs samaksājāt vairāk par rēķina kopsummu |

Apmaksa ir aprakstīta rakstā [Maksājumi piegādātājiem](/purchases/paying-suppliers/).

### Rēķins ar statusu „Pārmaksāts”

`Overpaid` pie rēķina nozīmē, ka uz to ir attiecināts vairāk nekā tā kopsumma. Noklikšķiniet uz rēķina `Balance due`, lai redzētu visus tam piemērotos darījumus. Cēlonis parasti ir viens no šiem:

| Cēlonis | Risinājums |
|---|---|
| Maksājumā ievadīta nepareiza summa | Labojiet maksājumu |
| Maksājums attiecināts uz nepareizo rēķinu | Labojiet maksājumu un izvēlieties pareizo rēķinu |
| Jūs tiešām samaksājāt par daudz | Labojiet maksājumu un sadaliet to divās rindās: viena par rēķina kopsummu ar izvēlētu rēķinu, otra par pārmaksu, laukā `Invoice` atstājot vērtību `Automatic`. Pārmaksa tiek attiecināta uz citiem piegādātāja neapmaksātajiem rēķiniem, sākot ar vecāko maksājuma termiņu, vai gaida kā kredīts nākamajam rēķinam |
| Debeta piezīme pienāca pēc rēķina apmaksas | Vai nu saņemiet naudas atmaksu un reģistrējiet kvīti (cilne „Ieņēmumi”) pret šo rēķinu, vai labojiet debeta piezīmi un iztukšojiet tās lauku `Purchase Invoice`, lai kredīts tiktu saglabāts nākamajam rēķinam |

Pasakiet piegādātājam, ko vēlaties: naudas atmaksu vai kredīta saglabāšanu jūsu kontā.

## Ja jūsu kopsumma no piegādātāja kopsummas atšķiras par centu

Manager atlaidi un nodokli aprēķina katrai rindai atsevišķi un katru rindu noapaļo. Daži piegādātāji vispirms saskaita rindas un tad vienreiz piemēro atlaidi vai nodokli. Abas metodes var atšķirties par centu vai diviem.

::: example
Divas rindas, 11.55 un 24.59, ar 3% atlaidi.

- Pa rindām: 11.20 + 23.85 = **35.05**
- No kopsummas: 36.14 × 0.97 = 35.0558, noapaļojot **35.06**
:::

Jūsu rēķinam jāsakrīt ar piegādātāja rēķinu, citādi viņa izraksts un jūsu konts `Accounts payable` nekad nesaskanēs. Šādā gadījumā neizmantojiet procentuālu atlaidi. Tā vietā:

- ievadiet laukā `Unit price` cenas ar jau atskaitītu atlaidi un vienai no tām pieskaitiet trūkstošo centu vai
- pārslēdziet kolonnu `Discount` uz `Exact amount` un ievadiet atlaides, kuru summa sakrīt ar piegādātāja skaitli.

Nav svarīgi, kurai rindai centu pieskaitāt.

Ja starpība rodas no nodokļa, atzīmējiet `Amounts are tax inclusive` un ievadiet cenas ar nodokli no piegādātāja rēķina.

## Rēķini, kas atkārtojas

Nomu, abonementus un līzingu var izveidot kā atkārtotus pirkuma rēķinus sadaļā `Settings` → `Recurring Transactions`. Skatiet [Atkārtotas transakcijas](/customize/recurring-transactions/).

## Daudzu rēķinu ātra ievadīšana

`Batch Create` cilnē `Purchase Invoices` ļauj ielīmēt rindas no izklājlapas. Skatiet [Saraksti un pakešu rīki](/customize/lists-and-bulk-tools/).
