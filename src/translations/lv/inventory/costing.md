---
title: "Krājumu izmaksu noteikšana"
description: "Kā Manager aprēķina, cik jums izmaksāja pārdotās preces. Vidējās izmaksas, vienības izmaksas un inventāra izmaksu korekcija, kas jums jāpalaiž."
sourceHash: "88594c6d35e8"
---
Kad jūs pārdodat preci, Manager ir jāzina, cik šī prece jums izmaksāja, lai varētu parādīt peļņu. Ja vienu un to pašu preci laika gaitā esat pircis par dažādām cenām, kura cena ir spēkā?

## Vidējās izmaksas

Manager izmanto **slīdošo vidējo svērto cenu**. Visas preces vienības tiek uzskatītas par vienu kopumu. Katrs pirkums kopumam pievieno savu daudzumu un savas izmaksas. Vienas vienības izmaksas ir kopuma kopējās izmaksas, dalītas ar tā daudzumu. Katra pārdošana izņem vienības par šo vidējo cenu.

::: example
Jūs nopērkat 10 par 5.00 un pēc tam 10 par 7.00. Jums ir 20 vienības, kas izmaksāja 120.00, tātad vidējā cena ir 6.00. Jūs pārdodat 8: to izmaksas ir 48.00. Jums joprojām ir 12 vienības par 6.00, kuru vērtība ir 72.00.
:::

Izmēģiniet. Pērciet par dažādām cenām, pārdodiet un vērojiet vidējo cenu.

<div data-widget="average-cost"></div>

Ievērojiet:

- Pirkums par jaunu cenu maina vidējo cenu visam, kas ir krājumā.
- Pārdošana vidējo cenu nemaina.
- Pārdošanas cenai nav nekāda sakara ar izmaksām.

## Kur Manager glabā izmaksas: vienības izmaksas

Manager glabā katras preces vienas vienības izmaksas kā datētu sarakstu sadaļā `Settings` → `Inventory Unit Costs`. Katram ierakstam ir `Date`, `Inventory Item` un `Unit cost` jūsu pamatvalūtā.

Kad jūs preci pārdodat, norakstāt vai izmantojat ražošanā, Manager atrod preces vienības izmaksas **darījuma datumā vai pirms tā** un izmanto jaunākās. Ieraksts ir spēkā, līdz to aizstāj ieraksts ar vēlāku datumu.

| Ja | Tad |
|---|---|
| Precei ir vienības izmaksas pārdošanas datumā vai pirms tā | Pārdošanas pašizmaksa = daudzums × šīs vienības izmaksas |
| Precei vispār nav vienības izmaksu | Pārdošanas pašizmaksa = nulle. Daudzumi tomēr mainās. Jūsu peļņa ir uzrādīta par lielu, līdz to izlabojat |

## Inventāra izmaksu korekcija

Vienības izmaksas **netiek** automātiski atjauninātas katru reizi, kad pērkat. Jūs tās atjaunināt, palaižot `Inventory Cost Correction`.

Tā datumu secībā izskata katru katras preces pirkumu, pārdošanu, norakstīšanu un ražošanas pasūtījumu, katrā brīdī aprēķina slīdošo vidējo cenu un salīdzina rezultātu ar jūsu esošajām vienības izmaksām. Pēc tam tā parāda, ko piedāvā mainīt.

### Kā to palaist

1. Atveriet `Settings` → `Inventory Unit Costs` un noklikšķiniet uz `Inventory Cost Correction`. Vai arī cilnē `Inventory Items` noklikšķiniet uz `Recalculate` virs kolonnas `Total cost`.
2. Manager pa precēm uzskaita vienības izmaksas, kuras tas izveidotu, atjauninātu vai dzēstu.
3. Tās, kurām piekrītat, atstājiet atzīmētas un noklikšķiniet uz `Apply Changes`.

Jūsu pārskati mainās uzreiz: pārdošanas pašizmaksa, peļņa un krājumu vērtība izmanto jaunās vienības izmaksas.

### Kad to palaist

- Pirms skatāt perioda peļņu: vismaz reizi mēnesī.
- Pēc tam, kad esat ievadījis vai labojis pirkumus ar pagātnes datumu.
- Pēc ražošanas pasūtījumu ievadīšanas.
- Gada beigās, pirms perioda bloķēšanas.

### Kāpēc tā nav automātiska

Izmaiņas vienā pirkumā var mainīt katras vēlākas šīs preces pārdošanas pašizmaksu, kā arī visa, kas no tās saražots, izmaksas. Ja tas notiktu nemanāmi katru reizi, kad saglabājat dokumentu, pagātnes skaitļi mainītos bez brīdinājuma. Palaižot korekciju pats, jūs kontrolējat, kad skaitļi mainās.

Tā ievēro [bloķēšanas datumu](/accountants/lock-date/): vienības izmaksas bloķētā periodā netiek aiztiktas.

### Vienības izmaksas varat norādīt arī ar roku

`Settings` → `Inventory Unit Costs` → `New Inventory Unit Cost`. Tas noder standarta izmaksu uzskaitei vai lai precei piešķirtu pirmās izmaksas dienā, kad sākat darbu.

## Tas pats piemērs ar datumiem

| Datums | Dokuments | Daudzums | Vērtība | Pieder | Kopējās izmaksas | Vidējās |
|---|---|--:|--:|--:|--:|--:|
| 1. marts | Pirkuma rēķins, 10 par 5.00 | +10 | +50.00 | 10 | 50.00 | 5.00 |
| 8. marts | Pirkuma rēķins, 10 par 7.00 | +10 | +70.00 | 20 | 120.00 | 6.00 |
| 15. marts | Pārdošanas rēķins, 8 par 12.00 | −8 | −48.00 | 12 | 72.00 | 6.00 |

`Inventory Cost Correction` precei izveido vienu vienības izmaksu ierakstu: 15. marts, 6.00. Tad 15. marta pārdošana tiek iegrāmatota šādi:

| Konts | Debits | Kredīts |
|---|--:|--:|
| Pieprasījumi | 96.00 | |
| Inventarizācija - pārdošana | | 96.00 |
| Inventārs - izmaksas | 48.00 | |
| Rokas inventarizācija | | 48.00 |

Kamēr korekcija nav palaista, precei nav vienības izmaksu un pēdējās divas rindas ir nulle.

## Kas ietilpst izmaksās

| Dokuments | Ietekme uz izmaksām |
|---|---|
| Pirkuma rēķins, maksājums vai izdevumu prasība ar šo preci | Pievieno kontam `Inventory on hand` rindas summu, kas pārrēķināta pamatvalūtā pēc dokumenta valūtas kursa |
| `Freight-in` pirkuma rēķinā | Pievieno transporta, muitas un līdzīgas izmaksas šī rēķina inventāra vienībām, sadalot tās proporcionāli katras rindas vērtībai |
| Pirkuma rinda ar preci un tukšu lauku `Qty` | Pievieno summu preces vērtībai, nemainot daudzumu. Skatiet [Transports, par kuru rēķinu izraksta kāds cits](#freight-billed-by-someone-else) |
| Debeta piezīme | Atņem atgriezto summu |
| Ražošanas pasūtījums | Gatavā izstrādājuma izmaksas ir izlietotie materiāli un visas citas izmaksas, ko pievienojat. Skatiet [Komplekti un ražošanas pasūtījumi](/inventory/kits-and-production/) |
| Sākuma atlikums | Piederošais daudzums × vidējās izmaksas, ko ievadāt |

Nodoklis, ko varat atgūt, nav izmaksu daļa.

### Piegādes izmaksu piemērs

Pirkuma rēķinā ir divas rindas: prece A par 600 un prece B par 400. Transports maksā 100. Atzīmējiet `Freight-in` un pievienojiet rindu par 100.

- Preces A izmaksas kļūst 600 + 60 = 660.
- Preces B izmaksas kļūst 400 + 40 = 440.

### Transports, par kuru rēķinu izraksta kāds cits

`Freight-in` darbojas tikai tad, ja transports ir tajā pašā pirkuma rēķinā, kurā preces. Bieži tā nav: pārvadātājs, muitas brokeris vai muitas iestāde izraksta jums atsevišķu rēķinu, vai arī jūs samaksājat viņiem uzreiz.

Pievienojiet šīs izmaksas precēm pats. Pirkuma rēķinā vai maksājumā par transportu:

1. Pievienojiet rindu un izvēlieties inventāra vienību, uz kuru izmaksas attiecas.
2. Izdzēsiet lauka `Qty` saturu, lai tas būtu tukšs.
3. Ievadiet izmaksas kā summu un aprakstā norādiet, kas tās ir.

Summa tiek pievienota preces vērtībai kontā `Inventory on hand`. Daudzums nemainās, tāpēc preces vidējās izmaksas pieaug. Pievienojiet pa vienai rindai katrai precei, uz kuru šīs izmaksas attiecas.

::: example
Jūs no piegādātāja nopērkat 100 vienības par 4.00. Kurjers par to piegādi izraksta jums rēķinu par 20.00. Kurjera rēķinā pievienojiet rindu ar preci, bez daudzuma un ar summu 20.00. Tagad precei ir 100 vienības, kas izmaksāja 420.00: vidēji 4.20.
:::

Tāda pati rinda der arī paša piegādātāja rēķinā `Freight-in` vietā, ja izmaksas nav jāsadala proporcionāli vērtībai. Smagai, lētai precei var pienākties lielāka transporta izmaksu daļa nekā vieglai, dārgai. Sadalījumu nosakāt jūs.

Abiem dokumentiem var būt atšķirīgi datumi. Papildu izmaksas tiek ņemtas vērā no transporta dokumenta datuma. Pēc tam palaidiet `Inventory Cost Correction`.

## Kad izmaksas tiek atzītas

Pārdošanas pašizmaksa tiek reģistrēta **rēķina datumā** (vai kvīts datumā, ja pārdodat par tūlītēju samaksu; kvītis atrodas cilnē „Ieņēmumi”), nevis piegādes datumā. Ieņēmumi un to pašizmaksa nonāk vienā periodā.

## Arī sākuma atlikumam vajadzīgas vienības izmaksas

Sākuma atlikums nosaka daudzumu un vērtību, ar ko sākat. Tas neizveido vienības izmaksas. Pēc sākuma atlikumu ievadīšanas vai nu palaidiet `Inventory Cost Correction`, kad jums jau ir kādi darījumi, vai arī katrai precei pievienojiet vienības izmaksas ar jūsu sākuma datumu, kas vienādas ar tās sākuma vidējām izmaksām.

## Lauks „Novērtēšanas metode”

Katrai precei ir lauks `Valuation method` ar izvēlēm `First in, first out`, `Weighted average cost` un `Manual`. Tas fiksē, kuru metodi šai precei izmantojat, un to var parādīt kā kolonnu. `Inventory Cost Correction` aprēķina slīdošo vidējo svērto cenu.

Pārskats `Inventory Costing Calculation Worksheet` var novērtēt jūsu krājumu beigu atlikumu noteiktā datumā vai nu pēc metodes „pirmais iekšā, pirmais ārā”, vai pēc vidējās svērtās cenas. Tas ir aprēķinu palīglīdzeklis un jūsu kontus nemaina.

## Grāmatvežiem

::: accountant
- Sistēma izmanto nepārtrauktās inventarizācijas metodi. Pirkumi tiek kapitalizēti krājumu kontroles kontā; pārdošanas pašizmaksa tiek norakstīta pārdošanas datumā pēc datētajām vienības izmaksām.
- Vienības izmaksas ir pamatdatu laikrinda, nevis darījumu līmeņa slānis. Vienības izmaksu ieraksta maiņa vai dzēšana pārrēķina katras izejošās kustības pašizmaksu tā darbības periodā.
- Korekcija izskata katru preci hronoloģiski, uztur tekošo daudzumu un vērtību, katrā dienā ar izejošām kustībām nosaka vienības izmaksas kā vērtība ÷ daudzums un apvieno secīgas vienādas izmaksas. Tā veic iterācijas, līdz ražošanas pasūtījumu ķēdes konverģē.
- Izejošās kustības, kuru dēļ daudzums kļūtu mazāks par nulli, tiek izcenotas tad, kad vēlākas ienākošās kustības atjauno nenegatīvu daudzumu.
- Pārskata sagatavošanas brīdī jebkurai precei, kuras piederošais daudzums ir nulle vai negatīvs un kurai ir atlikusī vērtība, šī vērtība tiek pārcelta uz kontu `Negative inventory clearing`. Skatiet [Krājumu problēmas](/inventory/troubleshooting/).
- Pārskatam `Inventory Value Summary` jāsakrīt ar krājumu kontroles kontiem bilancē.
:::
