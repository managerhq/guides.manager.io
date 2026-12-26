---
title: "Nodoklis darījumos"
description: "Nodokļu koda piešķiršana rindai, summas ar nodokli un bez nodokļa un tas, kā izvēles rūtiņa atšķiras dažādos dokumentos."
sourceHash: "faf4d62d41a2"
---
Tiklīdz jums ir vismaz viens [nodokļu kods](/tax/tax-codes/), darījumu rindās parādās kolonna `Tax Code`. Izvēlieties rindā kodu, un Manager aprēķinās šīs rindas nodokli.

## Ar nodokli vai bez nodokļa

Cenu var norādīt **pirms** nodokļa („100 plus nodoklis”) vai **ar** nodokli („110, ieskaitot nodokli”). Jūs norādāt programmai Manager, kādu skaitli ievadāt.

<div data-widget="tax"></div>

Aprēķins summai 110 ar 10% likmi:

| Jūs ievadāt | Nozīme | Nodoklis | Neto | Kopā |
|---|---|--:|--:|--:|
| 110, bez nodokļa | 110 pirms nodokļa | 110 × 10% = 11.00 | 110.00 | 121.00 |
| 110, ar nodokli | 110, ieskaitot nodokli | 110 ÷ 110 × 10 = 10.00 | 100.00 | 110.00 |

Nodoklis tiek aprēķināts un noapaļots katrā rindā.

## Izvēles rūtiņa dažādos dokumentos ir atšķirīga

Te daudzi kļūdās.

| Dokuments | Summas tiek uzskatītas par | Lai to mainītu, atzīmējiet |
|---|---|---|
| Pārdošanas piedāvājumi, pasūtījumi un rēķini; kredītrēķini (ekrānā „Kredīta Piezīmes”) | Summām **bez** nodokļa | `Amounts are tax inclusive` |
| Pirkuma piedāvājumi, pasūtījumi un rēķini; debeta piezīmes | Summām **bez** nodokļa | `Amounts are tax inclusive` |
| Izdevumu prasības | Summām **bez** nodokļa | `Amounts are tax inclusive` |
| Kvītis (cilne „Ieņēmumi”) un maksājumi | Summām **ar** nodokli | `Amounts are tax exclusive` |
| Žurnāla ieraksti | Summām **ar** nodokli, vienmēr | – |

Pamatojums: rēķinu parasti veido no cenām pirms nodokļa. Kvīts vai maksājums sākas ar summu, kas faktiski izgājusi caur banku, un tajā nodoklis ir iekļauts.

Ja vienmēr strādājat vienādi, iestatiet izvēles rūtiņu šīs cilnes iespējā `Form Defaults`.

::: warning Vienību cenas netiek pārrēķinātas
Pārdošanas cena vai iepirkuma cena, kas saglabāta inventāra vienībai vai precei, kas nav noliktavā, tiek ierakstīta tāda, kāda tā ir. Izvēles rūtiņas atzīmēšana vai notīrīšana to nepārrēķina. Izlemiet, vai jūsu vienību cenās nodoklis ir iekļauts, un iestatiet izvēles rūtiņu atbilstoši.
:::

## Kas tiek iegrāmatots

Neto summa nonāk rindā norādītajā kontā. Nodoklis nonāk nodokļu koda kontā, parasti `Tax payable`.

Pārdošana par 100 plus 10% nodoklis:

| Konts | Debits | Kredīts |
|---|--:|--:|
| Pieprasījumi | 110.00 | |
| Pārdošana | | 100.00 |
| Apmaksājamais nodoklis | | 10.00 |

Pirkums par 100 plus 10% nodoklis:

| Konts | Debits | Kredīts |
|---|--:|--:|
| Remonts | 100.00 | |
| Apmaksājamais nodoklis | 10.00 | |
| Apmaksājami konti | | 110.00 |

Pēc abiem darījumiem konta `Tax payable` atlikums ir nulle: jūs iekasējāt 10 un samaksājāt 10.

## Rindas, kurās nodokļu kodu nevajag izmantot

- **Rēķina apmaksa.** Kvīts vai maksājuma rindai uz kontu `Accounts receivable` vai `Accounts payable` nodokļu koda nav. Nodoklis jau ir uzskaitīts rēķinā.
- **Nauda, kas nav pārdošana vai pirkums:** pārskaitījumi, aizdevumi, īpašnieka nauda, algas.
- **Maksājums nodokļu administrācijai.** Tas ir maksājums uz kontu `Tax payable` bez nodokļu koda.
- **Pirkumi, par kuriem nodokli nevarat atgūt.** Ievadiet pilnu summu bez nodokļu koda, lai nodoklis kļūtu par izmaksu daļu.

## Daļēji privāti izdevumi

Ja daļa pirkuma ir īpašnieka privātai lietošanai, nodokli par šo daļu parasti nevar atgūt. Sadaliet pirkumu divās rindās: uzņēmuma daļa ar nodokļu kodu un privātā daļa kopā ar tās nodokli bez nodokļu koda, attiecinot to uz īpašnieku.

::: example Degviela par 110, ieskaitot 10% nodokli, puse no tās privātām vajadzībām
Ievadīts maksājumā, kur summās nodoklis ir iekļauts:

| Rinda | Konts | Summa | Nodokļu kods |
|---|---|--:|---|
| Uzņēmuma daļa | Motora transportlīdzekļu izdevumi | 55.00 | GST 10% |
| Privātā daļa | Īpašnieka kapitāla konts, kā īpašnieka izņēmumi | 55.00 | Nav |

| Konts | Debits | Kredīts |
|---|--:|--:|
| Motora transportlīdzekļu izdevumi | 50.00 | |
| Apmaksājamais nodoklis | 5.00 | |
| Kapitāla Konti (īpašnieks) | 55.00 | |
| Skaidra nauda un tās ekvivalenti | | 110.00 |

No nodokļa 10 tiek atgūti tikai 5, un nodokļu pārskatos ir redzams pirkums par 50.
:::

Tāds pats sadalījums darbojas pirkuma rēķinā vai izdevumu prasībā. Jautājiet savam grāmatvedim, kāda daļa ir atļauta.

## Nodoklis žurnāla ierakstos

Ja žurnāla ieraksta rindai jāparādās nodokļu pārskatos, piešķiriet tai nodokļu kodu. Summa tiek uzskatīta par summu ar nodokli, un Manager nodokli no tās izdala. Ar `For tax purposes, this is` norādiet, vai tā uzskatāma par pārdošanu vai pirkumu.

## Dažādas likmes vienā dokumentā

Katrai rindai ir savs nodokļu kods, tāpēc vienā rēķinā var būt rindas ar standarta likmi, samazināto likmi un 0% likmi.

## Nodokļa kolonna drukātajos dokumentos

Dokumentā atzīmējiet `Show tax amount column`, lai drukātu nodokli katrai rindai. Kopsummas par katru nodokļu kodu tiek drukātas apakšā.

## Nodoklis pēc kases principa

Ja par nodokli atskaitāties tad, kad saņemat samaksu, nevis tad, kad izrakstāt rēķinu, visu tik un tā ievadāt tāpat. Nodokļu pārskatos laukā `Accounting method` izvēlieties `Cash basis`. Skatiet [Nodokļu pārskati](/tax/tax-reports/).
