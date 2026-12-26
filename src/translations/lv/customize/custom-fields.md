---
title: "Pielāgotie lauki"
description: "Pievienojiet formām savus laukus: pasūtījuma numuru rēķinos, nodokļu maksātāja numuru klientiem, sērijas numuru rindās."
sourceHash: "5227818c96b7"
---
Manager formās ir lauki, kas vajadzīgi ikvienam uzņēmumam. Ar pielāgotajiem laukiem varat pievienot tos, kas vajadzīgi tikai jūsu uzņēmumam.

Piemēri:

- „Pasūtījuma numurs” pārdošanas rēķinos
- „Nodokļu maksātāja numurs” klientiem un piegādātājiem
- Nolaižamais saraksts „Pārdevējs” pārdošanas rēķinos, lai veidotu pārskatus par pārdošanu pa darbiniekiem
- „Sērijas numurs” katrā rēķina rindā
- Datums „Garantijas beigas” pamatlīdzekļiem (ekrānā „Ilgtermiņa aktīvi”)
- Preces fotoattēls inventāra vienībām

## Pielāgota lauka izveide

Atveriet `Settings` → `Custom Fields`. Lauki ir sakārtoti pa veidiem:

| Veids | Kas tajā glabājas | Piemērs |
|---|---|---|
| `Text Custom Fields` | Viena rinda, rindkopa vai izvēle no nolaižamā saraksta | Pasūtījuma numurs, piezīmes, pārdevējs |
| `Number Custom Fields` | Skaitlis | Svars, stundas |
| `Date Custom Fields` | Datums | Garantijas beigas |
| `Checkbox Custom Fields` | Jā vai nē | „Parakstīts līgums saņemts” |
| `Multiple Value Custom Fields` | Vairākas izvēles no saraksta | Birkas |
| `Image Custom Fields` | Attēls | Preces fotoattēls, paraksts |

Atveriet vajadzīgo veidu un noklikšķiniet uz `New Custom Field`.

| Iestatījums | Ko tas dara |
|---|---|
| `Name` | Lauka nosaukums formā |
| `Placement` | Kurās formās lauks ir redzams. Vienu lauku var izvietot vairākās formās: lauku „Nodokļu maksātāja numurs” gan klientiem, gan piegādātājiem |
| `Position` | Skaitlis. Lauki ar mazāku skaitli tiek rādīti pirmie |
| `Description` | Palīdzības teksts, kas redzams zem lauka |
| `Show custom field on printed documents` | Lauks tiek drukāts dokumentā |
| `Show at the top of printed documents` | Lauks tiek drukāts dokumenta augšdaļā, nevis apakšā |
| `Exclude from copying or cloning` | Vērtība netiek pārnesta, kad dokumentu klonē vai kopē uz cita veida dokumentu |
| `Inactive` | Paslēpj lauku, nezaudējot jau ievadītās vērtības |

Teksta laukiem varat izvēlēties arī tipu (viena rinda, rindkopa, nolaižamais saraksts), bet nolaižamajam sarakstam arī izvēles iespējas, katru savā rindā.

## Kur laukus var izvietot

Uzņēmuma datos; bankas kontiem, klientiem, piegādātājiem, darbiniekiem, inventāra vienībām, precēm, kas nav noliktavā, pamatlīdzekļiem un nemateriālajiem aktīviem, kapitāla un īpašajiem kontiem, nodokļu kodiem un mapēm; kā arī gandrīz visu veidu dokumentos.

Pārdošanas piedāvājumos, pasūtījumos, rēķinos, kredītrēķinos (ekrānā „Kredīta Piezīmes”), piegādes pavadzīmēs (ekrānā „Piegādes piezīme”), debeta piezīmēs, preču saņemšanas dokumentos un inventāra pārsūtīšanas dokumentos lauku varat izvietot vai nu dokumentā kopumā, vai **katrā rindā**.

## Ko var darīt ar pielāgotu lauku

| Pielietojums | Kā |
|---|---|
| Rādīt to sarakstā kā kolonnu | `Edit columns` cilnē |
| Meklēt pēc tā | Lodziņš `Search` meklē arī šajā laukā |
| Filtrēt un summēt pēc tā | [Izvērstais vaicājums](/reports/custom-reports/) |
| Drukāt to dokumentos | `Show custom field on printed documents`, vai arī ievietojiet to [kājenē vai tēmā](/customize/themes-and-footers/) |
| Piešķirt tam noklusējuma vērtību | `Form Defaults` cilnē |
| Veidot pārskatu par pārdošanu pēc tā | `Reports` → `Sales Invoice Totals by Custom Field` |
| Aizpildīt to daudziem ierakstiem uzreiz | `Batch Update`: skatiet [Saraksti un pakešu rīki](/customize/lists-and-bulk-tools/) |

## Klienta pielāgotie lauki nonāk klienta dokumentos

Klienta lauku, piemēram, nodokļu maksātāja numuru, var drukāt šī klienta rēķinos, izmantojot kājeni vai tēmu, tāpēc tas jāievada tikai vienreiz.

## Skaitļu lauki rindās

Skaitļu pielāgotajam laukam, kas izvietots rindās, drukātajā dokumentā kolonnas apakšā tiek rādīta kopsumma. Ja kopsummai nav jēgas, piemēram, laukam „Platums”, atzīmējiet šim laukam `Hide total amount`.

## Pielāgots lauks, projekts, nodaļa vai konts?

| Jūs vēlaties | Izmantojiet |
|---|---|
| Reģistrēt papildu informāciju un, iespējams, filtrēt pēc tās | Pielāgotu lauku |
| Redzēt viena darba peļņu | [Projektu](/accountants/divisions-and-projects/) |
| Redzēt filiāles peļņas vai zaudējumu aprēķinu un bilanci | [Nodaļu](/accountants/divisions-and-projects/) |
| Redzēt kopsummu finanšu pārskatos | Kontu |

## Senāki uzņēmumi

Sen izveidotiem uzņēmumiem lauki var atrasties sadaļā `Settings` → `Obsolete Features` → `Classic Custom Fields`. Jauni lauki jāveido sadaļā `Custom Fields`.
