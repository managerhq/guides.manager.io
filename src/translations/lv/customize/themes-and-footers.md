---
title: "Tēmas un kājenes"
description: "Mainiet rēķinu un citu dokumentu izskatu un pievienojiet apakšā tekstu, piemēram, bankas rekvizītus un noteikumus."
sourceHash: "6bffc3093548"
---
Drukāta dokumenta izskatu nosaka trīs lietas:

| Kas | Ko nosaka | Darba apjoms |
|---|---|---|
| Uzņēmuma dati | Jūsu nosaukums, adrese un logotips augšdaļā | Minūte |
| Kājenes | Teksts apakšā: maksājuma rekvizīti, noteikumi, piezīmes | Dažas minūtes |
| Tēmas | Viss izkārtojums | Vairāk. Vajadzīgas HTML zināšanas vai palīdzība |

Lielākajai daļai uzņēmumu pietiek ar pirmajām divām.

## Uzņēmuma dati

`Settings` → `Business Details`. Ievadiet savu nosaukumu un adresi un laukā `Image` pievienojiet logotipu. Tie parādās katrā dokumentā.

## Kājenes

Kājene ir teksta bloks, kas tiek drukāts dokumenta apakšā. Tipiskas kājenes:

- Bankas konta rekvizīti apmaksai
- Apmaksas noteikumi un nokavējuma naudas noteikumi
- Pateicības vārdi
- Juridisks teksts, kas jūsu valstī obligāti jānorāda rēķinos

### Kājenes izveide

1. Atveriet `Settings` → `Footers`.
2. Izvēlieties dokumenta veidu: pārdošanas rēķini, pārdošanas piedāvājumi, pirkuma pasūtījumi, algas lapas un tā tālāk. Katram veidam ir savs saraksts.
3. Noklikšķiniet uz `New Footer`.
4. Laukā `Name` ierakstiet nosaukumu savām vajadzībām un aizpildiet lauku `Content`.

Laukā `Content` var būt vienkāršs teksts vai HTML. Formā ir uzskaitīti sapludināšanas tagi, ko varat ievietot: vietturi, kas drukāšanas brīdī tiek aizstāti ar dokumenta vērtībām.

Vienkāršā tekstā rindu pārtraukumi saglabājas. HTML ļauj noteikt izskatu:

| Jūs vēlaties | Saturs |
|---|---|
| Noteikumus sīkā pelēkā drukā | `<span style="font-size: 8px; color: #999999">Payment is due upon presentation of invoice.</span>` |
| Tukšu lodziņu parakstam | `<div style="border: 1px solid #000; width: 200px; height: 40px"></div>` |

Kājeni izmantojiet tekstam, kas visos dokumentos ir vienāds, piemēram, bankas rekvizītiem un noteikumiem. [Pielāgotu lauku](/customize/custom-fields/) izmantojiet tam, kas katrā dokumentā ir citāds. Formatētu tekstu lieciet kājenē, nevis aprakstā vai teksta pielāgotajā laukā: tie tiek drukāti tā, kā ierakstīti, tāpēc HTML tur parādīsies kā kods.

### Kājenes izmantošana

Dokumentā izvēlieties to laukā `Footers`. Varat izvēlēties vairākas: tās tiek drukātas cita aiz citas.


Lai kājene būtu katrā jaunā šī veida dokumentā, iestatiet to cilnes iespējā `Form Defaults`: atveriet `Sales Invoices`, noklikšķiniet uz `Form Defaults`, izvēlieties kājeni un noklikšķiniet uz `Update`.

### Attēli kājenēs

Lai iekļautu attēlu, piemēram, parakstu vai maksājuma QR kodu, tas jāiegulst kājenes HTML kodā kā Base64 `<img>` tags.

## Nosaukumi

Katram dokumenta veidam ir izvēles rūtiņa `Custom title`. Atzīmējiet to, lai aizstātu noklusējuma virsrakstu: „Nodokļu rēķins”, nevis „Rēķins”, „Pro forma” piedāvājumam.

## Tēmas

Tēma aizstāj dokumentu standarta izkārtojumu ar jūsu pašu noformējumu.

### Gatavas tēmas iegūšana

Augšējā joslā atveriet `Extensions` un sameklējiet tēmu paplašinājumu. Tas piedāvā noformējumus, ko varat instalēt, neko nerakstot. Skatiet [Paplašinājumi](/customize/extensions/).

### Savas tēmas izveide

1. Atveriet `Settings` → `Themes` un noklikšķiniet uz `New Theme`.
2. Laukā `Name` ierakstiet tās nosaukumu.
3. Laukā `Template` atrodas noformējums. Jauna tēma sākas ar strādājošu karkasu.

Tēma ir pilnīga HTML lapa ar saviem stiliem un skriptu. Kad dokuments tiek parādīts, lapa ielādē dokumenta datus un tos izkārto. Karkasa komentāros ir aprakstīti dati un ieteikts nodot karkasu MI asistentam kopā ar vēlamā noformējuma aprakstu, un tas ir praktisks veids, kā iegūt tēmu, nemācoties HTML.

Tēmas no vecākām versijām, kas rakstītas veidņu valodā Liquid (tās var pazīt pēc tādiem tagiem kā `{{ business.name }}`), joprojām darbojas, taču jaunām tēmām jāizmanto pašreizējais formāts.

### Tēmas lietošana

- Vienā dokumentā: atzīmējiet `Custom theme` un izvēlieties to.
- Katrā jaunā noteikta veida dokumentā: iestatiet to šīs cilnes iespējā `Form Defaults`.

Tēmai nav sava priekšskatījuma. Turiet dokumentu, kurā šī tēma izmantota, atvērtu otrā pārlūka cilnē un pēc katras izmaiņas to atsvaidziniet.

## Kas ir redzams dokumentā

Daudz ko drukātā dokumentā nosaka nevis tēma, bet izvēles rūtiņas pašā dokumentā:

| Izvēles rūtiņa | Ietekme |
|---|---|
| `Column` → `Line number`, `Description`, `Discount` | Rāda šīs kolonnas |
| `Show tax amount column` | Rāda nodokli katrā rindā |
| `Show item images` | Katrā rindā rāda vienības attēlu |
| `Hide` → `Due date`, `Balance due` | Šos laukus nerāda |
| `Total amount in base currency` | Ārvalstu valūtas rēķinos pievieno kopsummu jūsu pašu valūtā |
| `Hide item name on printed documents` (vienībai) | Drukā tikai vienības kodu |

Tās, kuras vēlaties vienmēr, iestatiet iespējā `Form Defaults`.

Datumu un skaitļu formāti tiek ņemti no `Settings` → `Date & Number Format`.
