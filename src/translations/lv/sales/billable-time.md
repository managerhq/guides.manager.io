---
title: "Apmaksājamais laiks un pārrēķināmie izdevumi"
navTitle: "Apmaksājamais laiks un izdevumi"
description: "Reģistrējiet nostrādātās stundas un klienta vārdā segtās izmaksas uzreiz, kad tās rodas, un vēlāk vienā solī izrakstiet par tām rēķinu."
sourceHash: "ae06c467bf8b"
---
Ja prasāt samaksu par stundām vai sedzat izmaksas klienta vietā un pēc tam tās pārrēķināt klientam, jums vajadzīga vieta, kur šīs summas krāt, līdz izrakstāt rēķinu. Manager ir pa vienai katram gadījumam.

## Apmaksājamais laiks

### Iestatīšana

Ieslēdziet cilni `Billable Time`, izmantojot `Customize`. Ja klientam ir ierasta stundas likme, ievadiet to klienta kartītē: `Autofill` → `Billable Time` → `Hourly rate`.

### Laika reģistrēšana

Atveriet cilni `Billable Time` un noklikšķiniet uz `New Billable Time`.

| Lauks | Kas jāievada |
|---|---|
| `Date` | Diena, kad darbs paveikts |
| `Customer` | Kam darbs veikts |
| `Description` | Kas paveikts. Tas kļūst par rēķina rindas tekstu |
| `Hourly rate` | Tiek aizpildīta no klienta kartītes |
| `Hours`, `Minutes` | Patērētais laiks |
| `Status` | Sākumā ir `Uninvoiced`. Nemainiet to: rēķina izrakstīšana to nomaina jūsu vietā |

Apmaksājamais laiks ir uzskaite par darbu, par kuru prasīsiet samaksu. Tas nav darba laika reģistrators: tajā nav sākuma un beigu laika, un tas neietekmē algas lapas.

Lai reģistrētu, kurš darbu veica vai kāda veida darbs tas bija, apmaksājamajam laikam pievienojiet [pielāgotus laukus](/customize/custom-fields/), piemēram, darbinieka vārdu vai pakalpojumu veidu sarakstu. Tos var rādīt kā kolonnas cilnē, kur pēc tiem var meklēt un kārtot.

### Rēķina izrakstīšana

1. Atveriet cilni `Customers`. Kolonna `Uninvoiced` katram klientam rāda tā laika vērtību, par kuru rēķins vēl nav izrakstīts.
2. Noklikšķiniet uz summas. Manager parāda ierakstus.
3. Atzīmējiet tos, par kuriem jāizraksta rēķins, un noklikšķiniet uz `New Sales Invoice`.

Manager izveido rēķinu ar vienu rindu katram ierakstam un nomaina šo ierakstu statusu uz `Invoiced`. Katrā ierakstā tagad redzams rēķins, kurā tas iekļauts.

Šis rēķins ir parasts rēķins. Pirms nosūtīšanas atveriet to ar `Edit`, lai pievienotu citas rindas, mainītu cenu vai piešķirtu atlaidi. Sāciet no saraksta `Uninvoiced` un pārējās rindas pievienojiet pēc tam: rēķinā nav pogas, ar ko tajā ievilkt laiku.

### Ja prasāt mazāk, nekā reģistrējāt

| Kad | Kā rīkoties |
|---|---|
| Pirms rēķina izrakstīšanas, un rēķinu par to neizrakstīsiet nekad | Rediģējiet ierakstu un laukā `Status` iestatiet `Written-off` |
| Pirms rēķina izrakstīšanas, un rēķinu izrakstīsiet par daļu | Rediģējiet ierakstu un samaziniet laiku vai likmi |
| Izrakstot rēķinu | Rediģējiet jauno rēķinu un samaziniet cenu vai rindā ievadiet `Discount` |
| Pēc rēķina izrakstīšanas | [Kredītrēķins](/sales/credit-notes/) (ekrānā „Kredīta piezīme”) ar rindu uz kontu `Billable time - invoiced`, izvēloties rēķinu. Ja klients vienkārši nespēj samaksāt, tā vietā norakstiet parādu: skatiet [Žurnāla ieraksti](/accountants/journal-entries/) |

### Statusi

| Statuss | Nozīme |
|---|---|
| `Uninvoiced` | Reģistrēts un gaida rēķina izrakstīšanu |
| `Invoiced` | Iekļauts pārdošanas rēķinā |
| `Written-off` | Rēķins par to netiks izrakstīts. Rediģējiet ierakstu, iestatiet statusu un datumu, kurā no tā atteicāties |

### Kā tas ietekmē jūsu kontus

::: accountant
Apmaksājamo laiku atzīst par ieņēmumiem tad, kad darbs ir paveikts, nevis tad, kad par to izrakstīts rēķins.

Kad reģistrēts ieraksts par 300:

| Konts | Debits | Kredīts |
|---|--:|--:|
| Apmaksātais laiks (aktīvs) | 300.00 | |
| Apmaksātais laiks - kustība (ieņēmumi) | | 300.00 |

Kad par to izraksta rēķinu, šis grāmatojums rēķina datumā tiek stornēts, un rēķina rinda kreditē kontu `Billable time - invoiced`:

| Konts | Debits | Kredīts |
|---|--:|--:|
| Pieprasījumi | 300.00 | |
| Apmaksājamais laiks - izrakstīts rēķins (ieņēmumi) | | 300.00 |
| Apmaksātais laiks - kustība (ieņēmumi) | 300.00 | |
| Apmaksātais laiks (aktīvs) | | 300.00 |

Neto ieņēmumi abos soļos kopā ir 300, un tie atzīti tad, kad darbs tika paveikts. Konts `Billable time` bilancē ir jūsu nepabeigtie darbi, par kuriem rēķins vēl nav izrakstīts. Norakstīšana stornē pirmo grāmatojumu norakstīšanas datumā.

Ja rēķinā maināt cenu, mainās tikai rinda `Billable time - invoiced`. Stornējums vienmēr ir par reģistrētajiem 300. Ja par laiku izrakstāt rēķinu par 250, ieņēmumi galā ir 250: agrāk atzītie 300, mīnus stornētie 300, plus rēķinā iekļautie 250.
:::

Vienkāršiem vārdiem: laiks, par kuru rēķins vēl nav izrakstīts, cilnē `Summary` ir redzams kā aktīvs un jau skaitās ieņēmumos.

`Reports` → `Billable Time Summary` rāda kopsummas pa klientiem.

## Pārrēķināmie izdevumi

Pārrēķināmais izdevums ir izmaksas, ko sedzat klienta vietā un pēc tam pieprasīsiet no viņa: kurjers, valsts nodeva, materiāli viņa darbam. Manager ekrānos tos sauc par „Apskaitāmie izdevumi”.

### Iestatīšana

Atveriet `Settings` → `Billable Expenses` un atzīmējiet `Enabled`. Manager pievieno kontu `Billable expenses`.

### Izdevuma reģistrēšana

Reģistrējot maksājumu, pirkuma rēķinu vai izdevumu prasību par šīm izmaksām, rindā kā kontu izvēlieties `Billable expenses` un pēc tam izvēlieties `Customer`.

Šajā brīdī izmaksas nav jūsu izdevumi. Tās atrodas bilancē kā atgūstama summa.

To pašu var izdarīt žurnāla ieraksta rindā. Arī piegādātāja [debeta piezīme](/purchases/debit-notes/) par izmaksām, ko bijāt atzīmējis kā pārrēķināmas, jāgrāmato uz `Billable expenses` un to pašu klientu. Tā parādās kā negatīva summa, kas jānodod tālāk klientam.

::: note Nodoklis izmaksām
- **Nodoklis, ko varat atgūt** (PVN vai GST par jūsu pirkumiem): pirkuma rindā izmantojiet nodokļu kodu kā parasti. Nodoklis aiziet uz jūsu nodokļu kontu, un pārrēķināmas kļūst tikai neto izmaksas.
- **Nodoklis, ko nevarat atgūt**: neizmantojiet nodokļu kodu un ievadiet pilnu cenu. Nodoklis ir daļa no izmaksām, ko nododat tālāk.
:::

### Rēķina izrakstīšana

Izdevums parādās tajā pašā kolonnā `Uninvoiced` cilnē `Customers` līdzās apmaksājamajam laikam. Noklikšķiniet uz summas, atzīmējiet izdevumus un noklikšķiniet uz `New Sales Invoice`.

::: accountant
Izrakstot rēķinu, rēķina rinda kreditē kontu `Billable expenses - invoiced` (ieņēmumi), un sākotnējās izmaksas no aktīva `Billable expenses` tiek pārnestas uz `Billable expenses - cost` (izdevumi). Peļņas vai zaudējumu aprēķins tad rāda pārrēķināto summu un tās izmaksas atsevišķās rindās.
:::

Ja sarakstā ir negatīva summa no debeta piezīmes, atzīmējiet to kopā ar izmaksām, uz kurām tā attiecas. Citādi klientam izrakstīsiet rēķinu par pilnām izmaksām, bet piegādātāja kredīts paliks jums.

### Uzcenojums un cenas samazinājums

Rēķina rindā sākumā ir izmaksu summa. Mainiet cenu rēķinā, ja pieskaitāt uzcenojumu vai nolemjat daļu izmaksu segt pats. Mainās tikai summa, kas aiziet uz `Billable expenses - invoiced`. Summa, kas pārnesta uz `Billable expenses - cost`, vienmēr ir tā, ko samaksājāt, tāpēc starpība starp abiem kontiem ir jūsu peļņa vai zaudējumi no pārrēķinātajiem izdevumiem.

::: example
Jūs samaksājāt 350 par materiāliem klientam un izrakstāt par tiem rēķinu par 400. `Billable expenses - invoiced` rāda 400, `Billable expenses - cost` rāda 350, un peļņa ir 50.
:::

### Izmaksas, ko neatgūsiet

| Kad | Kā rīkoties |
|---|---|
| Pirms rēķina izrakstīšanas | Rediģējiet maksājumu vai pirkuma rēķinu un rindā nomainiet kontu no `Billable expenses` uz parastu izdevumu kontu. Tās kļūst par jūsu pašu izdevumiem |
| Izrakstot rēķinu | Samaziniet cenu vai rēķina rindā ievadiet `Discount`. Ar 100% atlaidi izmaksas klientam uzdāvināt |
| Pēc rēķina izrakstīšanas | [Kredītrēķins](/sales/credit-notes/) ar rindu uz kontu `Billable expenses - invoiced`. Tas samazina klienta parādu un izmaksas atstāj, kā bija. Pašu kontu `Billable expenses` kredītrēķinā izvēlēties nevar |

### Izmaksu iekļaušana rēķinā ar roku

Saraksts `Uninvoiced` ir drošais ceļš. Ja pārrēķināmo summu rēķinā ierakstāt pats, rindā kā kontu izvēlieties `Billable expenses - invoiced`. Pēc tam norādiet programmai Manager, uz kurām izmaksām tā attiecas:

- **Izmaksas jau ir reģistrētas.** Rediģējiet maksājumu vai pirkuma rēķinu. Rindā `Billable expenses` laukā `Invoice` nomainiet `Uninvoiced` uz šo pārdošanas rēķinu.
- **Izmaksas radīsies vēlāk.** Reģistrējot tās, izvēlieties `Billable expenses`, klientu un laukā `Invoice` šo pārdošanas rēķinu.

::: warning
Ja šo soli izlaižat, izmaksas paliek kontā `Billable expenses`, it kā par tām rēķins vēl būtu jāizraksta. Gan jūsu aktīvi, gan peļņa ir uzrādīti par lielu, līdz izveidojat šo sasaisti.
:::
