---
title: "Pārdošanas rēķini"
description: "Izveidojiet rēķinu, izprotiet katru veidlapas iespēju un lasiet rēķinu statusus."
sourceHash: "dc61139d94e2"
---
Pārdošanas rēķins pasaka klientam, cik viņš jums ir parādā un līdz kuram datumam. Jūsu grāmatvedībā tas izdošanas datumā izdara divas lietas: reģistrē ieņēmumus un reģistrē, ka klients ir jums parādā.

::: note Samaksāts uzreiz? Rēķins nav vajadzīgs
Rēķins ir domāts klientam, kas maksā vēlāk. Ja klients maksā pārdošanas brīdī, tā vietā reģistrējiet kvīti un tās rindā izvēlieties pārdošanas kontu vai preci: skatiet [Pārdošana skaidrā naudā](/banking/receipts-and-payments/#a-cash-sale). Izņēmums ir pārdošana ar ieturēto nodokli: tai jābūt rēķinam pat tad, ja samaksāts uzreiz.
:::

Ieslēdziet cilnes `Customers` un `Sales Invoices`, izmantojot `Customize`.

## Rēķina izveide

Atveriet cilni `Sales Invoices` un noklikšķiniet uz `New Sales Invoice`.

### Veidlapas augšdaļa

| Lauks | Kas jāievada |
|---|---|
| `Issue date` | Rēķina datums. Ieņēmumi tiek uzskaitīti no šī datuma |
| `Due date` | `Immediate`, `Net` un dienu skaits pēc izdošanas datuma vai `By` un noteikts datums |
| `Reference` | Rēķina numurs. Atzīmējiet `Automatic reference`, un Manager izmantos nākamo numuru pēc lielākā jau izmantotā. No esošajām atsaucēm tiek nolasīti tikai cipari, tāpēc ar automātisko numerāciju neizmantojiet tādus prefiksus kā INV-: skatiet [Saraksti un pakešu rīki](/customize/lists-and-bulk-tools/#reference-numbers) |
| `Customer` | Kam izrakstāt rēķinu. Tiek aizpildīti klienta apmaksas nosacījumi un norēķinu adrese |
| `Sales Quote`, `Sales Order` | Neobligātas saites uz piedāvājumu vai pasūtījumu, no kura šis rēķins radies. Redzamas pēc klienta izvēles |
| `Billing address` | No klienta kartītes. Šim rēķinam to varat mainīt |
| `Exchange rate` | Tikai klientiem ārvalstu valūtā |
| `Description` | Neobligāts virsraksts visam rēķinam |

### Rindas

| Kolonna | Kas jāievada |
|---|---|
| `Item` | Inventāra vienība, bezkrājuma prece vai komplekts. Izvēloties to, tiek aizpildīts apraksts, cena, konts un nodokļu kods |
| `Account` | Rindas ieņēmumu konts. Aizpildīts, ja izvēlējāties preci |
| `Description` | Par ko prasāt samaksu |
| `Qty` | Daudzums |
| `Unit price` | Vienas vienības cena |
| `Discount` | Redzama, ja ieslēdzat atlaides kolonnu. Procenti vai summa |
| `Tax Code` | Redzams, tiklīdz jums ir nodokļu kodi |
| `Project`, `Division` | Redzami, ja tos izmantojat |

Rindas kopsumma = `Qty` × `Unit price` − `Discount`. Lai pievienotu vēl rindas, noklikšķiniet uz `Add line`.

Atlaide, kas ievadīta kolonnā `Discount`, netiek grāmatota atsevišķā kontā. Tā samazina rindas summu, tāpēc tiek reģistrēts mazāk ieņēmumu, tieši tāpat, kā ja būtu ierakstījis zemāku cenu. Ja vēlaties piešķirtās atlaides redzēt kā atsevišķu skaitli savos kontos, tā vietā pievienojiet atsevišķu rindu: izvēlieties kontu, piemēram, „Piešķirtās atlaides”, aprakstiet atlaidi un ievadiet to kā negatīvu `Unit price`.

Preces nav obligātas. Vienkāršam uzņēmumam pietiek ierakstīt aprakstu, izvēlēties pārdošanas kontu un ievadīt cenu. Preces ietaupa rakstīšanu, ja atkārtoti pārdodat vienu un to pašu: skatiet [Bezkrājuma preces](#non-inventory-items) tālāk.

### Iespējas

Zem rindām ir izvēles rūtiņu saraksts. Katra no tām ieslēdz kādu funkciju šim rēķinam.

| Iespēja | Ko tā dara |
|---|---|
| `Column` → `Line number`, `Description`, `Discount` | Rāda šīs kolonnas |
| `Amounts are tax inclusive` | Ievadītajās cenās nodoklis jau ir iekļauts. Ja nav atzīmēts, nodoklis tiek pieskaitīts klāt |
| `Rounding` | Noapaļo rēķina kopsummu. Starpība aiziet uz kontu `Rounding expense` |
| `Withholding tax` | Klientiem, kam, maksājot jums, jāietur nodoklis. Skatiet [Ieturētais nodoklis](/tax/withholding-tax/) |
| `Early payment discount` | Piedāvā atlaidi, ja samaksā noteiktā dienu skaitā |
| `Late payment fees` | Piemēro mēneša procentu likmi, ja samaksā ar kavēšanos. Skatiet [Kavējuma maksas un atlaides par agrīnu apmaksu](/sales/late-fees-and-discounts/) |
| `Total amount in base currency` | Rēķiniem ārvalstu valūtā papildus izdrukā kopsummu jūsu pašu valūtā |
| `Custom title` | Aizstāj vārdu „Rēķins” augšā, piemēram, ar „Nodokļa rēķins” |
| `Custom theme` | Izmanto citu noformējumu. Skatiet [Tēmas un kājenes](/customize/themes-and-footers/) |
| `Hide` → `Due date`, `Balance due` | Izdrukātajā rēķinā tos nerāda |
| `Show item images`, `Show tax amount column` | Pievieno tos izdrukātajam rēķinam |
| `Also acts as delivery note` | Rēķiniem ar inventāra vienībām: ar šo rēķinu preces tiek izsniegtas no jūsu krājumiem. Skatiet [Daudzumi, kurus uzskaita Manager](/inventory/quantities/) |
| `Footers` | Teksts apakšā, piemēram, bankas rekvizīti |
| `Closed invoice` | Esošiem rēķiniem. Paslēpj rēķinu sarakstos, kuros izvēlaties rēķinu |

Noklikšķiniet uz `Create`. Jūs redzat gatavo rēķinu.

::: tip Iestatiet vienreiz
Ja katrā rēķinā atzīmējat vienas un tās pašas iespējas, iestatiet tās kā noklusējumus. Sarakstā `Sales Invoices` noklikšķiniet uz `Form Defaults`, aizpildiet veidlapu tā, kā jāizskatās jaunam rēķinam sākumā, un noklikšķiniet uz `Update`. Visbiežāk tā iestata automātisko numerāciju, apmaksas nosacījumus un kājenes. Skatiet [Saraksti un pakešu rīki](/customize/lists-and-bulk-tools/).
:::

## Sāciet no esoša dokumenta

Rēķinu reti vajag ievadīt no jauna.

| Sākumpunkts | Kā |
|---|---|
| Agrāks rēķins par to pašu | Atveriet to un noklikšķiniet uz `Clone` |
| Piedāvājums, pasūtījums vai piegādes pavadzīme (ekrānā „Piegādes piezīme”) | Atveriet to, `Copy to` → `New Sales Invoice`. Skatiet [Piedāvājumi un pasūtījumi](/sales/quotes-and-orders/) |
| Pirkuma rēķins par precēm, ko pārdodat tālāk | Atveriet to, `Copy to` → `New Sales Invoice`. Rindas tiek pārnestas ar jūsu pārdošanas cenām. Izvēlieties klientu |
| Apmaksājamais laiks un pārrēķināmie izdevumi | No kolonnas `Uninvoiced` cilnē `Customers`. Skatiet [Apmaksājamais laiks un izdevumi](/sales/billable-time/) |

::: tip Kā atjaunināt vecu cenu
Klonētā vai kopētā rēķinā ir tā dokumenta cenas, no kura tas radies. Ja preces cenu kopš tā laika esat mainījis, rindā notīriet lauku `Item` un izvēlieties to pašu preci vēlreiz. Manager ieraksta preces pašreizējo cenu, kā arī tās parasto aprakstu, daudzumu un nodokļu kodu, tāpēc pēc tam tos pārbaudiet. Tas darbojas katrā veidlapā, kurā ir preces.
:::

## Rēķina nosūtīšana

Rēķina skatīšanas ekrānā:

- `Print` to izdrukā.
- `PDF` to lejupielādē.
- `Email` to nosūta kā PDF pielikumu, kad ir iestatīts [e-pasts](/customize/email/).

## Kā rēķins ietekmē jūsu kontus

Rēķins par 1,000 plus 10% nodoklis:

| Konts | Debits | Kredīts |
|---|--:|--:|
| Pieprasījumi (klients) | 1,100.00 | |
| Pārdošana | | 1,000.00 |
| Apmaksājamais nodoklis | | 100.00 |

Ja rindās ir inventāra vienības, šo preču pašizmaksa tajā pašā datumā pāriet no konta `Inventory on hand` uz kontu `Inventory - cost`. Skatiet [Krājumu izmaksu noteikšana](/inventory/costing/).

## Statusi

Kolonna `Status` rāda, kādā stāvoklī ir katrs rēķins.

| Statuss | Nozīme |
|---|---|
| `Coming due` | Nav apmaksāts, un apmaksas termiņš vēl nav pagājis |
| `Overdue` | Nav apmaksāts, un apmaksas termiņš ir pagājis |
| `Paid in full` | Nekas vairs nav jāmaksā |
| `Overpaid` | Pret rēķinu saņemts vairāk nekā tā kopsumma |

`Balance due` rāda, cik vēl nav apmaksāts. Noklikšķiniet uz tā, lai redzētu rēķinam piemērotos maksājumus un kredītus. `Days to Due Date` un `Days overdue` palīdz sakārtot rēķinus pēc steidzamības.

Maksājuma reģistrēšana ir aprakstīta ceļvedī [Maksājumu saņemšana](/sales/getting-paid/).

## Rēķina labošana vai atcelšana

- **Kļūda, pirms klients uz rēķina pamata ir ko darījis:** atveriet rēķinu ar `Edit` un izlabojiet to.
- **Klients rēķinu jau ir saņēmis:** atstājiet rēķinu, kā ir, un izrakstiet [kredītrēķinu](/sales/credit-notes/) (ekrānā „Kredīta piezīme”), lai jūsu un klienta uzskaitē būtu vieni un tie paši dokumenti.
- **Izveidots kļūdas pēc:** `Edit`, pēc tam `Delete`. Rēķinu, pret kuru ir reģistrēts maksājums, nevar dzēst, kamēr maksājums nav mainīts.

Ja rēķina datums ir slēgtā periodā, skatiet [Bloķēšanas datums](/accountants/lock-date/).

## Bezkrājuma preces

Ja atkārtoti izrakstāt rēķinus par vieniem un tiem pašiem pakalpojumiem, izveidojiet tos vienreiz sadaļā `Settings` → `Non-inventory Items`. Katrai ir nosaukums, noklusējuma apraksts, pārdošanas cena, ieņēmumu konts un nodokļu kods. Izvēloties preci rindā, tie visi tiek aizpildīti.

Bezkrājuma precei nav krājumu daudzuma un pašizmaksas. Precēm, ko turat noliktavā, izmantojiet [inventāra vienības](/inventory/basics/).

## Rēķini, kas atkārtojas

Klientam, kuram katru mēnesi izrakstāt rēķinu par vienu un to pašu summu, izveidojiet atkārtotu pārdošanas rēķinu sadaļā `Settings` → `Recurring Transactions` vai atveriet esošu rēķinu un izmantojiet `Copy to` → `New Recurring Sales Invoice`. Skatiet [Atkārtotas transakcijas](/customize/recurring-transactions/).

## Noderīgi pārskati

| Pārskats | Ko rāda |
|---|---|
| `Aged Receivables` | Neapmaksātos rēķinus pēc vecuma |
| `Sales Invoice Totals by Customer` | Kam periodā pārdevāt visvairāk |
| `Sales Invoice Totals by Item` | Ko pārdevāt visvairāk |
| `Sales Invoice Totals by Custom Field` | Pārdošanu, kas sagrupēta pēc jūsu paša lauka, piemēram, pārdevēja |

Trīs kopsummu pārskati skaita tikai pārdošanas rēķinus. Pārdošana, kas reģistrēta ar kvīti (cilne „Ieņēmumi”) bez rēķina, tajos nav iekļauta, tāpēc to kopsummas var būt mazākas nekā jūsu pārdošanas kontos.

`Sales Invoice Totals by Custom Field` var grupēt pēc pielāgota lauka rēķinā, rēķina rindā, klienta kartītē, inventāra vienībā vai bezkrājuma precē. Ar to pietiek lielākajai daļai jautājumu: pārdošana pa pārdevējiem (lauks rēķinā), pa valstīm (lauks klienta kartītē), pa zīmoliem (lauks precē). Pārdošana, kurai lauks ir tukšs, pārskatā netiek iekļauta. Skatiet [Pielāgotie lauki](/customize/custom-fields/).
