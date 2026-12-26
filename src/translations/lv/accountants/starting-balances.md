---
title: "Sākuma atlikumi"
description: "Kā pārcelt jau strādājošu uzņēmumu uz Manager. Sākuma datuma izvēle un tā ievadīšana, kas jums tajā dienā piederēja un ko bijāt parādā."
sourceHash: "54928ee58f72"
---
Pavisam jaunam uzņēmumam nav ko pārcelt: šo ceļvedi varat izlaist. Uzņēmumam, kas jau darbojas, dienā, kad tas sāk lietot Manager, ir bankas kontu atlikumi, neapmaksāti rēķini, krājumi, iekārtas un parādi. Tie ir tā sākuma atlikumi.

## Izvēlieties sākuma datumu

Izvēlieties dienu, no kuras visi darījumi tiks ievadīti programmā Manager. Visvienkāršāk ir ņemt finanšu gada pirmo dienu, jo tad skaitļus varat paņemt no iepriekšējā gada slēguma bilances. Der arī jebkura mēneša pirmā diena.

Jūsu sākuma atlikumi ir atlikumi **iepriekšējās dienas beigās**.

Programmā Manager nav lauka sākuma datumam. Sākuma atlikumi vienkārši tiek novietoti pirms ikviena datēta darījuma. Sākuma datumu jūs ievērojat, neievadot parastus darījumus ar agrāku datumu.

## Kur ievada sākuma atlikumus

Atveriet `Settings` → `Starting Balances`. Ekrānā ir sadaļa katram kontu veidam, kam var būt sākuma atlikums. Atveriet sadaļu un noklikšķiniet uz `New Starting Balance`.

| Sadaļa | Ko ievadāt |
|---|---|
| `Bank and Cash Accounts` | Kontu un tā `Cleared balance`: atlikumu bankas konta izrakstā sākumā |
| `Sales Invoices` | Rēķinam, kas pirms sākuma bija daļēji apmaksāts: rēķinu un lauku `Partial payment` |
| `Purchase Invoices` | To pašu piegādātāju rēķiniem |
| `Inventory Items` | Daudzumus un `Average cost` katrai vienībai |
| `Fixed Assets` | `Acquisition cost` un `Accumulated depreciation` katram aktīvam |
| `Intangible Assets` | Iegādes izmaksas un uzkrāto amortizāciju |
| `Investments` | Daudzumu un `Market price` |
| `Employees` | Vai atlikums ir `Debit` vai `Credit`, un summu |
| `Capital Accounts` | `Debit` vai `Credit`, un summu |
| `Special Accounts` | `Debit` vai `Credit`, un summu |
| `Balance Sheet Accounts` | Kontiem, ko izveidojāt pats: `Debit` vai `Credit`, un summu |
| `Exchange Rates` | Katras ārvalstu valūtas kursu sākumā |

Ieņēmumu un izdevumu kontiem sākuma atlikumu nav. Tie sākas no nulles.

::: tip Debets vai kredīts?
Aktīvi ir debetā. Saistības un pašu kapitāls ir kredītā. Tātad aizņēmums, ko esat parādā, ir kredīts. Alga, ko esat parādā darbiniekam, ir kredīts. Nauda, ko darbinieks ir parādā jums, ir debets.
:::

## Bankas konti

Laukā `Cleared balance` ievadiet atlikumu, kas bankas konta izrakstā redzams dienas beigās pirms jūsu sākuma datuma.

Ja jūsu izrakstītie čeki vai veiktās iemaksas izrakstā vēl nebija redzamas, ievadiet katru kā parastu maksājumu vai kvīti (cilne „Ieņēmumi”) ar datumu, kad tā veikta, un atstājiet to kā neizpildītu. Skatiet [Bankas konta saskaņošana](/banking/reconciliation/).

Lai pārbaudītu, apskatiet cilni `Bank and Cash Accounts`. Kolonnai `Cleared balance` jāsakrīt ar izrakstu, bet kolonnai `Actual balance` jāsakrīt ar atlikumu jūsu vecajā grāmatvedībā; starpību veido `Pending deposits` un `Pending withdrawals`.

## Klienti un piegādātāji

Klientam nav viena kopīga „sākuma atlikuma”. Programmai Manager jāzina, kuri rēķini nav apmaksāti, lai varētu piesaistīt maksājumus un lai izraksti un parādu termiņstruktūras pārskati būtu pareizi.

1. Katru rēķinu, kas sākumā nebija apmaksāts, izveidojiet cilnē `Sales Invoices` ar tā **sākotnējo** izrakstīšanas datumu, apmaksas termiņu un numuru.
2. Ja rēķins bija daļēji apmaksāts, atveriet `Settings` → `Starting Balances` → `Sales Invoices`, noklikšķiniet uz `New Starting Balance`, izvēlieties rēķinu un laukā `Partial payment` ievadiet jau saņemto summu.

To pašu izdariet piegādātājiem ar `Purchase Invoices`.

Klientu, kurš jums bija samaksājis avansā vai kuram bijāt parādā atmaksu, ievada kā kredītrēķinu (ekrānā „Kredīta piezīme”).

::: warning Vecie rēķini un šī gada peļņa
Rēķins ar datumu pirms jūsu sākuma datuma savus ieņēmumus uzrāda šajā agrākajā datumā. Ja cilne `Summary` rāda visu laiku, šie ieņēmumi ir iekļauti peļņas skaitlī. Lai tos izslēgtu, iestatiet kopsavilkuma periodu uz savu pašreizējo finanšu gadu: cilnē `Summary` noklikšķiniet uz `Edit`, atzīmējiet `Show balances for specified period` un iestatiet datumus. Skatiet [Cilne „Kopsavilkums”](/reports/summary/).
:::

## Krājumi

Katrai vienībai sadaļā `Settings` → `Starting Balances` → `Inventory Items`:

1. Izvēlieties vienību laukā `Inventory Item`.
2. Atzīmējiet `Qty on hand` un ievadiet daudzumu katrā atrašanās vietā.
3. Ja bijāt nopircis preces, kas vēl nebija pienākušas, atzīmējiet `Qty to receive` un ievadiet tās pa piegādātājiem. Ja bijāt pārdevis preces, ko vēl nebijāt nodevis, atzīmējiet `Qty to deliver` un ievadiet tās pa klientiem.
4. Ievadiet vienas vienības `Average cost`. Manager parāda `Qty owned` un `Total cost`.

Pēc tam pievienojiet vienībai vienības izmaksas, lai jūsu pirmajiem pārdošanas darījumiem būtu pašizmaksa: skatiet [Krājumu izmaksu noteikšana](/inventory/costing/).

::: warning Arī vecie rēķini maina krājumus
Neapmaksāts rēķins, ko ievadāt ar tā sākotnējo datumu, joprojām uzskaita savas inventāra vienības. Vecs pārdošanas rēķins izņem savas vienības no krājumiem, bet vecs pirkuma rēķins ieliek savas vienības krājumos papildus sākuma atlikumam. Tāpēc vienības sākuma daudzums ir daudzums **pirms** šiem rēķiniem:

- saskaitītajam daudzumam pieskaitiet vienības no vecajiem neapmaksātajiem pārdošanas rēķiniem un
- neieskaitiet vienības no vecajiem neapmaksātajiem pirkuma rēķiniem.

Ja preces jau bija nodotas vai saņemtas, vecajā rēķinā atzīmējiet `Also acts as delivery note` vai `Also acts as goods receipt`. Pēc tam pārbaudiet, vai `Qty on hand` cilnē `Inventory Items` sakrīt ar to, kas sākuma datumā patiešām bija plauktā.
:::

## Pamatlīdzekļi

Vispirms izveidojiet katru pamatlīdzekli (ekrānā „Ilgtermiņa aktīvi”) cilnē `Fixed Assets`. Pēc tam sadaļā `Starting Balances` → `Fixed Assets` ievadiet tā sākotnējo `Acquisition cost` un `Accumulated depreciation` līdz sākuma datumam. Starpība ir tā bilances vērtība.

## Viss pārējais bilancē

Aizņēmumi, nodokļu parādi, uzkrātie izdevumi, priekšapmaksas: izveidojiet kontu kontu plānā un pēc tam ievadiet tā atlikumu sadaļā `Balance Sheet Accounts`.

Kontam `Tax payable` visvienkāršāk ir to, ko sākumā bijāt parādā nodokļu administrācijai, ievadīt kā kredītu šajā kontā.

## Kā tas līdzsvarojas

Katrs sākuma atlikums savu otru pusi automātiski iegrāmato kontā `Retained earnings`. Jūs nekad neievadāt līdzsvarojošu summu, un, kamēr esat pusceļā, nekas nav „nelīdzsvarots”.

Kad viss ir ievadīts, `Retained earnings` ir vienāds ar aktīviem mīnus saistības mīnus īpašnieku kapitāls sākumā, un tieši tādam tam jābūt.

## Pārbaudiet savu darbu

1. Atveriet `Reports` → `Balance Sheet` un izveidojiet pārskatu ar datumu dienu pirms jūsu sākuma datuma.
2. Salīdziniet to rindu pa rindai ar slēguma bilanci no vecās sistēmas.
3. Salīdziniet konta `Accounts receivable` kopsummu ar savu veco neapmaksāto klientu rēķinu sarakstu un konta `Accounts payable` kopsummu ar neapmaksātajiem piegādātāju rēķiniem.

Ja `Retained earnings` atšķiras no vecās sistēmas, kaut kā trūkst vai kaut kas ievadīts nepareizajā pusē, vai arī vecā bilance nebija līdzsvarā. Atrodiet cēloni un izlabojiet attiecīgo sākuma atlikumu. Negrāmatojiet korekciju kontā `Retained earnings`, lai piespiestu skaitļus sakrist: tas noslēpj kļūdu un atstāj nepareizu citu kontu.

## Ja vecā sistēma var eksportēt apgrozījuma pārskatu

Izmantojiet to kā kontrolsarakstu. Katrai tās bilances rindai jānonāk programmā Manager caur kādu no iepriekš minētajām sadaļām. Peļņas vai zaudējumu aprēķina rindas gada beigu apgrozījuma pārskatā (ekrānā „Izpētes bilance”) jau ir iekļautas nesadalītajā peļņā, un tās neievada.

Ja sākat gada vidū un vēlaties, lai programmā Manager būtu šī gada ieņēmumi un izdevumi līdz šim brīdim, vai nu ievadiet darījumus kopš gada sākuma, vai iegrāmatojiet vienu žurnāla ierakstu ar datumu dienu pirms sākuma datuma, kurā ir katra ieņēmumu un izdevumu konta kopsummas no gada sākuma, līdzsvarotas ar kontu `Retained earnings`.
