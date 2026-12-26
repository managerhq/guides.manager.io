---
title: "Nodaļas un projekti"
description: "Divi veidi, kā redzēt uzņēmuma daļas peļņu. Nodaļas pastāvīgām daļām, piemēram, filiālēm, projekti darbiem, kam ir sākums un beigas."
sourceHash: "bb71ad9292a0"
---
Arī viena grāmatvedība var atbildēt uz jautājumiem „kā klājas Sidnejas filiālei?” vai „vai nopelnījām ar Smitu remontu?”. Programmā Manager tam ir divi rīki.

| | Nodaļas | Projekti |
|---|---|---|
| Kam | Pastāvīgām uzņēmuma daļām: filiālēm, struktūrvienībām, fondiem, produktu līnijām | Darbiem ar sākumu un beigām: būvniecības līgumam, pasākumam, klienta pasūtījumam |
| Ko uzskaita | Ieņēmumus, izdevumus, kā arī aktīvus un saistības | Tikai ieņēmumus un izdevumus |
| Kur izveido | `Settings` → `Divisions` | Cilnē `Projects` |
| Ko iegūstat | Peļņas vai zaudējumu aprēķinu un bilanci par katru nodaļu, blakus citu citai | Peļņas skaitli par katru projektu |

Varat izmantot abus reizē.

## Nodaļas

### Izveide

`Settings` → `Divisions` → `New Division`. Ievadiet lauku `Name` un, ja vēlaties, `Code`.

Kad nodaļa tiek slēgta, rediģējiet to un atzīmējiet `Inactive`. Jaunos darījumos tā vairs netiek piedāvāta, bet iepriekšējo periodu pārskatos paliek.

### Darījumu iezīmēšana

Tiklīdz ir kāda nodaļa, lauks `Division` parādās divu veidu vietās.

**Darījumu rindās**, ja rindas konts ir ieņēmumu vai izdevumu konts, jūsu izveidots bilances konts vai `Retained earnings`. Nodaļu jūs izvēlaties šai rindai.

**Ierakstos**, ja kaut kas pilnībā pieder vienai nodaļai. Nodaļu ierakstā iestatāt vienreiz, un tai seko visi šī ieraksta darījumi:

- bankas un skaidras naudas konti
- klienti un piegādātāji
- darbinieki
- ilgtermiņa un nemateriālie aktīvi
- inventāra vienības
- kapitāla konti un īpašie konti
- izdevumu prasību maksātāji

Ieraksts bez nodaļas pieder uzņēmumam kopumā. Tā atlikums ir redzams visa uzņēmuma pārskatos, bet nav nevienas nodaļas kolonnā.

Lai vienas izmaksas sadalītu starp nodaļām, ievadiet tās vairākās rindās, pa vienai katrai nodaļai, katrā norādot tās summas daļu.

::: tip Nodaļu pievienošana esošam uzņēmumam
Nav jāsāk no jauna. Izveidojiet nodaļas, pēc tam rediģējiet katru bankas kontu, klientu, piegādātāju, aktīvu un citu ierakstu un izvēlieties tā nodaļu. Agrākie darījumi tai seko.
:::

### Kad nodaļas veic darījumus savā starpā

Ja vienas nodaļas bankas konts apmaksā citas nodaļas izdevumus, pirmā nodaļa ir aizdevusi naudu otrajai. Manager katru nodaļu notur līdzsvarā, starpību iegrāmatojot kontā ar nosaukumu `Interdivisional loan`. Tas ir redzams nodaļas bilancē, un visā uzņēmumā kopā tā atlikums ir nulle.

### Pārskati pa nodaļām

Pārskatos `Profit and Loss Statement`, `Balance Sheet` un `Trial Balance` katrai kolonnai var iestatīt nodaļu. Pievienojiet kolonnu katrai nodaļai, lai tās salīdzinātu blakus, un vēl vienā kolonnā atstājiet lauku `Division` tukšu, lai parādītu visu uzņēmumu. Skatiet [Finanšu pārskati](/reports/financial-statements/).

Nodaļas kolonnā ir tikai tas, kas iezīmēts ar šo nodaļu. Neiezīmētie ieņēmumi un izdevumi ir redzami tikai visa uzņēmuma kolonnā, tāpēc nodaļu kolonnu summa var ar to nesakrist.

`Reports` → `Division Exception Report` atrod to, ko aizmirsāt iezīmēt. Par izvēlēto periodu tas uzskaita ieņēmumu un izdevumu kontus, kuros ir summas bez nodaļas. Noklikšķiniet uz summas, lai redzētu darījumus, un atveriet katru ar `Edit`, lai pievienotu nodaļu. Pārskats var pateikt tikai to, ka nodaļas trūkst, nevis to, vai izvēlētā nodaļa ir pareizā.

## Projekti

### Izveide

Ieslēdziet cilni `Projects` ar `Customize`. Noklikšķiniet uz `New Project` un ievadiet lauku `Name`.

### Darījumu iezīmēšana

Lauks `Project` parādās kvīšu (cilne „Ieņēmumi”), maksājumu, pārdošanas un pirkuma rēķinu, kredītrēķinu (ekrānā „Kredīta Piezīmes”), debeta piezīmju, žurnāla ierakstu, izdevumu prasību, algas lapu, inventāra norakstīšanas un pirkuma pasūtījumu rindās. Tas tiek piedāvāts, ja rinda ir ieņēmumi vai izdevumi. Rindas, kas tikai pārvieto naudu starp bilances kontiem, piemēram, rēķina apmaksa, netiek iezīmētas. Ieņēmumi vai izdevumi jau tika iezīmēti rēķinā, un, iezīmējot arī maksājumu, tie tiktu ieskaitīti divreiz.

Nepievienojiet kontu plānam kontus projekta dēļ. Projekti beidzas, bet konti jūsu pārskatos paliek uz visiem laikiem.

### Kā lasīt cilni „Projekti”

| Kolonna | Nozīme |
|---|---|
| `Income` | Ar projektu iezīmētie ieņēmumi |
| `Expenses` | Ar projektu iezīmētie izdevumi |
| `Profit` | Ieņēmumi mīnus izdevumi. Noklikšķiniet uz tās, lai redzētu projekta peļņas aprēķinu |
| `Purchase Orders` | Projekta pirkuma pasūtījumi, par kuriem vēl nav saņemts rēķins: izmaksas, ko esat apņēmies segt |
| `Revised profit` | Peļņa mīnus šīs saistības |

Kad projekts ir pabeigts, atzīmējiet tajā `Inactive`. Tas pazūd no sarakstiem un saglabā savu vēsturi.

## Ko man izmantot?

- Ja jums tam kādreiz varētu būt vajadzīga **bilance** vai tas pastāvēs tikpat ilgi kā uzņēmums: nodaļu.
- Ja tas beidzas un vēlaties zināt tikai to, vai tas nesa peļņu: projektu.
- Ja vēlaties tikai kaut ko apzīmēt, piemēram, kurš pārdevējs veica pārdošanu, tā vietā izmantojiet [pielāgotu lauku](/customize/custom-fields/).
