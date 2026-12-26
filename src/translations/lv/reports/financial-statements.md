---
title: "Finanšu pārskati"
description: "Izveidojiet peļņas vai zaudējumu aprēķinu, bilanci, naudas plūsmas pārskatu un pašu kapitāla izmaiņu pārskatu ar salīdzinošajām kolonnām."
sourceHash: "3a6493047119"
---
Finanšu pārskati ir pārskati, ko iesniedzat īpašniekiem, bankām un nodokļu administrācijai. Tie atrodas cilnē `Reports` zem virsraksta `Financial Statements`.

## Kā Manager darbojas pārskati

Pārskati tiek saglabāti tāpat kā dokumenti.

1. Noklikšķiniet uz pārskata nosaukuma. Redzēsiet šāda veida pārskatus, ko esat izveidojis iepriekš.
2. Noklikšķiniet uz `New Report`.
3. Aizpildiet formu un noklikšķiniet uz `Create`.

Pārskats tiek aprēķināts no jauna katru reizi, kad to atverat, tāpēc tas vienmēr atspoguļo jūsu pašreizējos datus. Lai izveidotu šī gada versiju, atveriet pagājušā gada pārskatu, noklikšķiniet uz `Clone` un nomainiet datumus.

Manager saglabā pārskata definīciju: tā datumus, nosaukumu, kolonnas un iespējas. Skaitļus tas nesaglabā. No tā izriet divas lietas:

- Izdzēšot saglabātu pārskatu, nekas netiek zaudēts. Varat to izveidot vēlreiz un iegūt tos pašus skaitļus, jo darījumi paliek neskarti.
- Pārskatu visam gadam varat sagatavot jau gada pirmajā dienā. Katru reizi, kad to atvērsiet, tas rādīs gadu līdz attiecīgajam brīdim.

Uz katra pārskata skaitļa var noklikšķināt, lai redzētu darījumus, kas to veido. Pārskatu varat izdrukāt ar `Print`, izveidot `PDF`, nosūtīt ar `Email` vai izmantot `Copy to clipboard`, lai ielīmētu to izklājlapā.

## Iespējas, kas kopīgas lielākajai daļai pārskatu

| Iespēja | Ko tā dara |
|---|---|
| `Title`, `Description` | Pārskata virsraksts |
| Kolonnas | Viens vai vairāki periodi. Skatiet tālāk |
| `Accounting method` | `Accrual basis` (uzkrāšanas princips) vai `Cash basis` (kases princips). Skatiet [Peļņa nav nauda](/concepts/profit-vs-cash/) |
| `Rounding` | Noapaļo skaitļus, piemēram, līdz veselām vienībām vai tūkstošiem |
| `Groups to collapse` | Rāda kontu grupu kā vienu rindu |
| `Show account codes` | Rāda kodus blakus kontu nosaukumiem |
| `Exclude zero balances` | Izlaiž tukšos kontus |
| `Footer` | Teksts apakšā |

## Salīdzinošās kolonnas

Pārskatā var būt vairākas kolonnas. Katrai kolonnai ir savi datumi un dažos pārskatos arī sava nodaļa.

Lai pievienotu kolonnu, noklikšķiniet uz `Add comparative column`. Lietojumi:

| Jums vajag | Kolonnas |
|---|---|
| Šo gadu salīdzinājumā ar pagājušo | Divas kolonnas ar katra gada datumiem |
| Mēnesi pa mēnesim | Divpadsmit kolonnas, pa vienai katram mēnesim |
| Filiāli pa filiālei | Pa vienai kolonnai katrai [nodaļai](/accountants/divisions-and-projects/), vienādi datumi |
| Faktisko un kumulatīvo | Viena kolonna mēnesim, otra periodam no gada sākuma |

## Peļņas vai zaudējumu aprēķins

Ieņēmumi mīnus izdevumi periodā. Katrai kolonnai ir datumi `From` un `To`, pēc izvēles arī nosaukums un nodaļa.

Tā izkārtojums, ieskaitot starpsummas, piemēram, bruto peļņu, izriet no jūsu [kontu plāna](/accountants/chart-of-accounts/) peļņas vai zaudējumu daļas.

Kā to lasīt:

| Rinda | Uz kādu jautājumu tā atbild |
|---|---|
| Pārdošana mīnus pārdošanas pašizmaksa = bruto peļņa | Vai pārdodat dārgāk, nekā preces jums izmaksā? |
| Bruto peļņa mīnus pamatdarbības izdevumi | Vai šī starpība sedz uzņēmuma darbības izmaksas? |
| `Net profit (loss)` | Kas paliek pāri |

`Profit and Loss Statement by Group` rāda vienas grupas detalizāciju. Tas noder, ja galvenajā pārskatā šī grupa ir sakļauta.

## Bilance

Aktīvi, saistības un pašu kapitāls noteiktā datumā. Katrai kolonnai ir viens `Date`.

`Layout` nosaka izkārtojumu:

- `Assets - Liabilities = Equity`
- `Assets = Liabilities + Equity`
- `Assets = Equity + Liabilities`

`Retained earnings` (nesadalītā peļņa) ietver visu peļņu līdz pārskata datumam. Atsevišķas rindas „kārtējā gada peļņa” nav: šādam sadalījumam izmantojiet pārskatu „Pārskats par izmaiņām paškapitālā”.

`Balance Sheet by Group` rāda vienas grupas detalizāciju.

## Naudas plūsmas pārskats

Izskaidro, kāpēc periodā mainījies bankas atlikums, trijās sadaļās:

| Sadaļa | Tipisks saturs |
|---|---|
| Pamatdarbība (pārskatā „Operacionālās darbības”) | Nauda no klientiem, nauda piegādātājiem un darbiniekiem, nodokļi |
| Ieguldīšanas darbība (pārskatā „Ieguldījumu darbības”) | Iekārtu un ieguldījumu pirkšana un pārdošana |
| Finansēšanas darbība (pārskatā „Finansēšanas darbības”) | Saņemtie un atmaksātie aizdevumi, īpašnieku ieguldījumi un izņēmumi |

Tam ir divas formas: `Direct method`, kurā uzskaitīta saņemtā un samaksātā nauda, un `Indirect method`, kurā sāk ar peļņu un koriģē to par posteņiem, kas nav nauda.

To, kurā sadaļā nonāk konta apgrozījums, iestata pašā kontā, laukā `Cash Flow Statement`. Pārskata grupas veido sadaļā `Settings` → `Cash Flow Statement Groups`.

## Pašu kapitāla izmaiņu pārskats

Katram pašu kapitāla kontam periodā: atlikums sākumā, izmaiņas, atlikums beigās. Kontam `Retained earnings` perioda peļņa vai zaudējumi parādīti atsevišķā rindā. Tieši šeit gada peļņa redzama atsevišķi no iepriekšējo gadu peļņas.

## Apgrozījuma pārskats un virsgrāmata

Zem virsraksta `General Ledger`:

| Pārskats | Ko rāda |
|---|---|
| `Trial Balance` | Visi konti ar to debeta vai kredīta atlikumu. Debeta kopsumma ir vienāda ar kredīta kopsummu |
| `General Ledger Summary` | Katram kontam: sākuma atlikums, debeta apgrozījums, kredīta apgrozījums, beigu atlikums |
| `General Ledger Transactions` | Visi grāmatojumi, visiem kontiem vai vienam |

Tieši tos prasīs grāmatvedis vai revidents.

## Pārskati no skaitļiem, kas jums jau ir

Dažreiz vajadzīgs pārskats par periodu, kas programmā Manager nekad nav ievadīts: banka prasa pagājušā gada peļņas vai zaudējumu aprēķinu, vai arī vēlaties agrākus gadus redzēt kā salīdzinošās kolonnas. Ja zināt kopsummas, piemēram, no izklājlapas, katrs darījums nav jāievada.

1. Izveidojiet vienu žurnāla ierakstu ar perioda pēdējās dienas datumu.
2. Kreditējiet katru ieņēmumu kontu ar tā perioda kopsummu un debetējiet katru izdevumu kontu ar tā kopsummu.
3. Sabalansējiet ierakstu ar kontu `Retained earnings`: debetā, ja periodā gūta peļņa.
4. Izveidojiet šim periodam pārskatu `Profit and Loss Statement`. Atkārtojiet to katram agrākajam periodam un pievienojiet tos kā salīdzinošās kolonnas.

Bilance netiek ietekmēta, jo peļņa tik un tā ietilpst kontā `Retained earnings`. Skatiet [Žurnāla ieraksti](/accountants/journal-entries/).

## Budžeti un prognozes

Cilnē `Reports` zem virsraksta `Forecasts` ir divi pārskati. Tie darbojas atšķirīgi.

### Budžets

Budžets ir plāns vienam periodam, ko salīdzināt ar to, kas notika patiesībā. To ievada pašā pārskatā.

1. Noklikšķiniet uz `Profit and Loss Statement (Actual vs Budget)` un pēc tam uz `New Report`.
2. Ievadiet `From` un `To`, izvēlieties `Accounting method` un, ja budžets paredzēts vienai nodaļai, arī `Division`.
3. Katram ieņēmumu un izdevumu kontam, kuram veidojat budžetu, pievienojiet rindu ar tā perioda summu laukā `Amount`. Ieņēmumus ievadiet kā pozitīvu skaitli, izdevumus – kā negatīvus skaitļus.
4. Ja vēlaties, atzīmējiet `Exclude zero balances` un `Round decimals`. Noklikšķiniet uz `Create`.

Pārskats rāda šī perioda faktiskos un budžeta skaitļus blakus. Vienā pārskatā ir viens budžets. Lai izveidotu budžetu katram mēnesim, izveidojiet pirmo, pēc tam katram nākamajam mēnesim to klonējiet ar `Clone` un nomainiet datumus un summas.

Vispirms izveidojiet savu [kontu plānu](/accountants/chart-of-accounts/): budžetu var veidot tikai esošiem kontiem.

### Prognoze

Prognoze projicē ieņēmumus un izdevumus nākotnē, izmantojot sākuma summu un pieauguma tempu.

1. Atveriet `Settings` → `Forecasts` un noklikšķiniet uz `New Forecast`.
2. Laukā `Date` ievadiet pirmās prognozes summas datumu un laukā `Repeat` izvēlieties, cik bieži tā atkārtojas: no `Every day` līdz `Every year` vai `Never`, ja summa ir vienreizēja.
3. Ja tā atkārtojas, ievadiet `Growth`: procentus, par kādiem katra summa ir lielāka nekā iepriekšējā. Samazinājumam izmantojiet negatīvu skaitli.
4. Katram kontam pievienojiet rindu ar tā sākuma summu laukā `Amount`. Ieņēmumi ir pozitīvi, izdevumi – negatīvi.
5. Atveriet `Reports` → `Forecast Profit & Loss Statement` → `New Report` un pievienojiet kolonnu katram periodam, ko vēlaties redzēt. Šis pārskats parādās, kad jums ir kāda prognoze.

::: example
Prognoze ar datumu 1. aprīlis, `Every month`, `Growth` 5%, ar pārdošanu 10,000 dod 10,000 aprīlī, 10,500 maijā un 11,025 jūnijā.
:::

Kas jāzina:

- **Katra prognoze tiek ieskaitīta katrā prognožu pārskatā.** Nevar izvēlēties, kuras prognozes pārskats izmanto. Lai prognozi izlaistu, atzīmējiet tai `Inactive`.
- To var izmantot savā labā. Izveidojiet vienu prognozi ieņēmumiem, kas pieaug par 5%, un otru izdevumiem, kas pieaug par 2%, un pārskats tās apvienos.
- Saskaņojiet `Repeat` ar kolonnām, kuras plānojat rādīt pārskatā. Mēneša kolonnām ievadiet mēneša summas, kas atkārtojas `Every month`.

Kad esat apmierināts ar prognozi, ierakstiet tās skaitļus budžeta pārskatā, lai sekotu, kā faktiskie rezultāti atšķiras no tās.

## Pārskatu kopīgošana

Dodiet pārskatiem skaidrus nosaukumus un norādiet tajos periodu. Ja katru mēnesi sūtāt vienu un to pašu pārskatu komplektu, glabājiet pa vienam katra veida saglabātam pārskatam un katru mēnesi to klonējiet.
