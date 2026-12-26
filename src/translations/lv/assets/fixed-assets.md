---
title: "Pamatlīdzekļi un nolietojums"
description: "Reģistrējiet iekārtas, transportlīdzekļus un ēkas, sadaliet to izmaksas pa lietošanas gadiem un noformējiet to pārdošanu vai norakstīšanu."
sourceHash: "60f9b8881bfa"
---
Pamatlīdzeklis ir kaut kas, ko uzņēmums nopērk, lai izmantotu vairākus gadus: transportlīdzeklis, iekārta, dators, mēbeles, ēka. Manager ekrānā pamatlīdzekļus sauc „Ilgtermiņa aktīvi”. Pamatlīdzekļa izmaksas nav tā gada izdevumi, kurā to nopērkat. Tās tiek sadalītas pa lietderīgās lietošanas laiku. Daļu, ko attiecina uz katru gadu, sauc par **nolietojumu**.

::: owner
Jūs nopērkat furgonu par 20,000 un plānojat to izmantot piecus gadus. Ja visi 20,000 samazinātu šī gada peļņu, šis gads izskatītos briesmīgi, bet nākamie četri pārāk labi, lai gan furgons katrā gadā strādāja vienlīdz daudz. Nolietojums katram gadam attiecina savu daļu.
:::

## Trīs konti

| Konts | Veids | Kas tajā ir |
|---|---|---|
| `Fixed assets, at cost` | Aktīvs | Cik samaksājāt par pamatlīdzekļiem |
| `Fixed assets, accumulated depreciation` | Aktīvs (negatīvs) | Viss līdz šim aprēķinātais nolietojums |
| `Fixed assets - depreciation` | Izdevumi | Periodā aprēķinātais nolietojums |

**Grāmatvedības vērtība** = iegādes izmaksas − uzkrātais nolietojums. Tā ir vērtība, kādā pamatlīdzeklis uzrādīts bilancē.

## 1. Izveidojiet pamatlīdzekli

Ieslēdziet cilni `Fixed Assets`, noklikšķinot uz `Customize`. Noklikšķiniet uz `New Fixed Asset`.

| Lauks | Kas jāievada |
|---|---|
| `Item code` | Nav obligāts: pamatlīdzekļa numurs |
| `Item name` | Piemēram, „Piegādes furgons, ABC-123” |
| `Description` | Nav obligāts: sērijas numurs, atrašanās vieta |
| `Depreciation rate` | Procenti gadā. To izmanto nolietojuma aprēķina darblapa |
| `Division` | Ja izmantojat nodaļas |
| Kontroles konti | Ja esat izveidojuši pielāgotus: iegādes izmaksām un uzkrātajam nolietojumam |
| `Custom depreciation expense account` | Lai šī pamatlīdzekļa nolietojumu attiecinātu uz citu izdevumu kontu |

Iegādes izmaksu lauka nav. Izmaksas rodas no darījuma, ar kuru pamatlīdzekli nopirkāt.

## 2. Reģistrējiet pirkumu

Pamatlīdzekļa maksājumā vai pirkuma rēķinā:

1. Rindā izvēlieties kontu `Fixed assets, at cost`.
2. Laukā `Fixed asset`, kas parādās, izvēlieties pamatlīdzekli.
3. Ievadiet summu.

| Konts | Debits | Kredīts |
|---|--:|--:|
| Ilgtermiņa aktīvi, par iegādes izmaksām (Piegādes furgons) | 20,000.00 | |
| Skaidra nauda un tās ekvivalenti | | 20,000.00 |

Pamatlīdzekļa `Acquisition cost` tagad ir redzamas cilnē `Fixed Assets`.

Pamatlīdzekļa izveide jūsu kontos neko nereģistrē. Kamēr neesat ievadījuši pirkumu, tas atrodas cilnē `Fixed Assets` bez izmaksām. Kuru dokumentu izmantot, ir atkarīgs no tā, kā maksājāt:

| Kā nopirkāt | Ko reģistrēt |
|---|---|
| Samaksājāt uzreiz no bankas vai kases konta | Maksājums |
| Ar pēcapmaksu no piegādātāja | [Pirkuma rēķins](/purchases/purchase-invoices/) |
| Kāds samaksāja no savas kabatas | [Izdevumu prasība](/purchases/expense-claims/) |
| Ar aizdevumu, no kura samaksāts tieši pārdevējam | [Žurnāla ieraksts](/accountants/journal-entries/): debetējiet `Fixed assets, at cost` → pamatlīdzeklis, kreditējiet aizdevuma kontu |

::: note Aizdevuma atmaksa nav pamatlīdzekļa daļa
Ja par pamatlīdzekli maksā aizdevums, vispirms izveidojiet aizdevumam saistību kontu. Atmaksas grāmato uz šo aizdevuma kontu, bet procentus uz izdevumu kontu. Tās nemaina pamatlīdzekļa iegādes izmaksas, nolietojumu vai grāmatvedības vērtību.
:::

Vēlākas izmaksas, kas pamatlīdzekli uzlabo, piemēram, jauns dzinējs, pieskaita tāpat. Remonts un apkope ir parasti izdevumi.

Ja pamatlīdzeklis jums piederēja jau pirms darba sākšanas ar programmu Manager, ievadiet tā iegādes izmaksas un līdzšinējo nolietojumu sadaļā `Settings` → `Starting Balances` → `Fixed Assets`.

## 3. Reģistrējiet nolietojumu

Manager nolietojumu automātiski neaprēķina. Nolietojumu ievadāt jūs, parasti reizi gadā vai reizi mēnesī.

Ieslēdziet cilni `Depreciation Entries`. Noklikšķiniet uz `New Depreciation Entry`.

| Lauks | Kas jāievada |
|---|---|
| `Date` | Perioda pēdējā diena |
| `Reference`, `Description` | Nav obligāti |
| Rindas | `Fixed asset` un `Amount` katram pamatlīdzeklim |

| Konts | Debits | Kredīts |
|---|--:|--:|
| Ilgtermiņa aktīvi - nolietojums | 4,000.00 | |
| Ilgtermiņa aktīvi, uzkrātā nolietojuma summa (Piegādes furgons) | | 4,000.00 |

Manager saskaita to, ko ievadāt. Cilnē `Fixed Assets` noklikšķiniet uz pamatlīdzekļa skaitļa kolonnā `Depreciation`, lai redzētu visus tam veiktos ierakstus.

::: example Lineārā metode, pa mēnešiem
Iepakošanas iekārta maksā 10,500, un tai jākalpo 10 gadus, tas ir, 120 mēnešus. Katru mēnesi jūs ievadāt 10,500 ÷ 120 = 87.50.
:::

### Ļaujiet to aprēķināt programmai Manager

`Reports` → `Depreciation Calculation Worksheet` aprēķina summas jūsu vietā.

1. Noklikšķiniet uz `New Report` un ievadiet periodu.
2. Katram pamatlīdzeklim tā rāda aprēķināto nolietojumu, nolietojumu, ko par šo periodu jau esat ievadījuši, un starpību.
3. Pārskatā noklikšķiniet uz `New Depreciation Entry`. Manager aizpilda nolietojuma ierakstu ar starpībām, datētu ar perioda pēdējo dienu. Pārbaudiet skaitļus, mainiet tos, kurus vajag, un noklikšķiniet uz `Create`.

Darblapa izmanto **dilstošā atlikuma** metodi: katrā periodā tā piemēro pamatlīdzekļa `Depreciation rate` grāmatvedības vērtībai perioda sākumā, proporcionāli dienu skaitam. Periodā nopirktajiem pamatlīdzekļiem nolietojumu rēķina no pirkuma dienas.

Divas lietas, kas jāzina:

- **Strādājiet datumu secībā.** Darblapa sāk no katra pamatlīdzekļa grāmatvedības vērtības perioda pirmajā dienā. Ja nolietojums par agrāku periodu vēl nav ievadīts, šī grāmatvedības vērtība ir par lielu, un par lielu ir arī rezultāts. Vispirms ievadiet agrākos periodus.
- **Likme ir par 365 dienām.** Vienas dienas nolietojums ir gada likme ÷ 365, tāpēc garajā gadā tas iznāk pavisam nedaudz lielāks nekā parastā gadā.

### Abu metožu salīdzinājums

| Metode | Katra gada nolietojums | Raksturs |
|---|---|---|
| Lineārā | Iegādes izmaksas × likme | Katru gadu vienāds, līdz nullei |
| Dilstošā atlikuma | Grāmatvedības vērtība × likme | Sākumā lielāks, vēlāk mazāks, nulli nekad īsti nesasniedz |

<div data-widget="depreciation"></div>

Ja izmantojat lineāro metodi vai jebkuru metodi, ko nosaka jūsu nodokļu noteikumi, aprēķiniet summas paši un ierakstiet tās nolietojuma ierakstā. Darblapa ir ērtība, nevis prasība.

## Cilnes „Ilgtermiņa aktīvi” lasīšana

| Kolonna | Nozīme |
|---|---|
| `Acquisition cost` | Kopsumma, ko samaksājāt |
| `Depreciation` | Uzkrātais nolietojums |
| `Book value` | Iegādes izmaksas mīnus nolietojums |
| `Status` | `Active` vai `Disposed` |

`Reports` → `Fixed Asset Summary` rāda iegādes izmaksas, nolietojumu un grāmatvedības vērtību periodā: tas ir pamatlīdzekļu reģistrs.

## 4. Pārdodiet vai norakstiet pamatlīdzekli

Kad pamatlīdzeklis ir pārdots, norakstīts, pazudis vai atdots, izslēdziet to no bilances. Citādi iegādes izmaksas un uzkrātais nolietojums turpina augt ar pamatlīdzekļiem, kuru jums vairs nav.

Dariet to šādā secībā:

1. **Aprēķiniet nolietojumu** līdz izslēgšanas datumam, ja tāda ir jūsu grāmatvedības politika.
2. **Ja pamatlīdzekli pārdevāt, vispirms reģistrējiet pārdošanu.** Ievadiet kvīti (cilne „Ieņēmumi”; vai pārdošanas rēķinu, ja pircējs maksā vēlāk), kas datēts izslēgšanas datumā vai pirms tā. Rindā izvēlieties kontu `Fixed assets, at cost` un pēc tam pamatlīdzekli un ievadiet pārdošanas cenu. Tas samazina vērtību, kādā pamatlīdzeklis uzrādīts jūsu grāmatvedībā.
3. **Atzīmējiet to kā izslēgtu.** Labojiet pamatlīdzekli, atzīmējiet `Disposed fixed asset`, ievadiet `Date of disposal` un noklikšķiniet uz `Update`.

Izslēgšanas datumā Manager noņem visu, kas par šo pamatlīdzekli palicis kontos `Fixed assets, at cost` un `Fixed assets, accumulated depreciation`, un starpību ieraksta izdevumu kontā `Fixed assets - loss on disposal`. Lai izmantotu citu kontu, izvēlieties to laukā `Account`, kas parādās blakus datumam.

Tā kā pārdošanas cena no pamatlīdzekļa jau ir atskaitīta, summa, kas nonāk kontā `Fixed assets - loss on disposal`, ir grāmatvedības vērtība mīnus pārdošanas cena: jūsu zaudējumi no pārdošanas. Ja pārdevāt dārgāk par grāmatvedības vērtību, tie ir negatīvi izdevumi, tātad peļņa. Ja pamatlīdzekli norakstījāt un neko nesaņēmāt, tā ir visa grāmatvedības vērtība.

::: example
Furgons maksāja 20,000, un tam ir 12,000 uzkrātā nolietojuma, tātad tā grāmatvedības vērtība ir 8,000. Jūs to pārdodat par 9,500.

Kvīts:

| Konts | Debits | Kredīts |
|---|--:|--:|
| Skaidra nauda un tās ekvivalenti | 9,500.00 | |
| Ilgtermiņa aktīvi, par iegādes izmaksām (Piegādes furgons) | | 9,500.00 |

Izslēgšana, ko veic Manager:

| Konts | Debits | Kredīts |
|---|--:|--:|
| Ilgtermiņa aktīvi, uzkrātā nolietojuma summa (Piegādes furgons) | 12,000.00 | |
| Ilgtermiņa aktīvi, par iegādes izmaksām (Piegādes furgons) | | 10,500.00 |
| Ilgtermiņa aktīvi - zaudējums no iznīcināšanas | | 1,500.00 |

Kredīts 1,500 izdevumu kontā: peļņa no pārdošanas 1,500.
:::

::: warning Reģistrējiet pārdošanu, pirms atzīmējat rūtiņu
Izslēgtu pamatlīdzekli jaunos darījumos vairs nevar izvēlēties, un izslēgšanā tiek iekļautas tikai summas, kas datētas izslēgšanas datumā vai pirms tā. Ja pamatlīdzekli jau esat izslēguši, vai nu noņemiet atzīmi, ievadiet pārdošanu un atzīmējiet rūtiņu vēlreiz, vai reģistrējiet kvīti tieši uz kontu `Fixed assets - loss on disposal`. Peļņas skaitlis abos gadījumos ir vienāds.
:::

`Reports` → `Fixed Asset Summary` rāda visu perioda ainu. Katram pamatlīdzeklim pirkumi ir redzami kolonnā `Acquisition cost`, pārdošana, kas reģistrēta, kā aprakstīts iepriekš, kolonnā `Consideration received`, bet izslēgšanā noņemtās summas kolonnā `Profit (loss)`. Pārdošana, kas reģistrēta tieši uz kontu `Fixed assets - loss on disposal`, šajā pārskatā neparādās, jo tā nav grāmatota uz pamatlīdzekli.

Izslēgts pamatlīdzeklis paliek cilnē `Fixed Assets` ar statusu `Disposed`, un tā vēsture tiek saglabāta.

## Visu izmaksu norakstīšana pirmajā gadā

Daži nodokļu noteikumi ļauj visas pamatlīdzekļa izmaksas atskaitīt gadā, kurā to nopērkat. Tik un tā izveidojiet pamatlīdzekli un reģistrējiet pirkumu, kā aprakstīts iepriekš. Pēc tam ievadiet nolietojuma ierakstu par visām izmaksām. Pamatlīdzeklis paliek jūsu reģistrā ar nulles grāmatvedības vērtību, un tieši tas ir vajadzīgs: tas joprojām pieder jums, un, ja vēlāk to pārdosiet, pārdošanas cena būs peļņa.

Ja šādi noteikumi prasa, lai pamatlīdzeklis noteiktu gadu skaitu paliktu lietošanā, sekojiet tam ar pamatlīdzekļu [pielāgotajiem laukiem](/customize/custom-fields/), piemēram, ekspluatācijā nodošanas datumu, izmantoto metodi un perioda beigu datumu. Parādīti kā kolonnas, tie cilni `Fixed Assets` pārvērš par reģistru, ko varat pārbaudīt, pirms kaut ko izslēdzat.

## Mazvērtīgi priekšmeti

Lielākā daļa uzņēmumu nosaka slieksni, zem kura pirkums ir vienkārši izdevumi, pat ja tas kalpo gadiem: skavotājs, krēsls. Šo slieksni var noteikt arī jūsu nodokļu noteikumi.
