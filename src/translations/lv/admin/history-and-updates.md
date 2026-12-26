---
title: "Vēsture, atjauninājumi un uzturēšana"
navTitle: "Vēsture un atjauninājumi"
description: "Uzziniet, kas, ko un kad mainījis, uzturiet Manager atjauninātu un izprotiet versiju numurus."
sourceHash: "0a3f02673854"
---
## Vēsture

Manager reģistrē katru uzņēmumā veikto izmaiņu: katru izveidoto, mainīto vai dzēsto ierakstu.

Atveriet uzņēmumu un augšējā labajā stūrī noklikšķiniet uz pogas `History`. Jums vajadzīga pilna piekļuve uzņēmumam.

| Kolonna | Rāda |
|---|---|
| `Timestamp` | Kad |
| `User` | Kurš. Darbvirsmas izdevumā ir viens lietotājs |
| `Description` | Kurš ieraksts |
| `Action` | Izveidots, atjaunināts vai dzēsts |

Filtrējiet pēc lietotāja, ieraksta veida vai darbības. Rindā noklikšķiniet uz pogas `View`, lai redzētu ieraksta vērtības pirms un pēc izmaiņas; vecās vērtības ir pārsvītrotas.

Lai redzētu tikai viena ieraksta vēsturi, atveriet ierakstu ar pogu `View` un ekrāna apakšā noklikšķiniet uz mazās pogas `History`. Tā bez meklēšanas atbild uz jautājumu „kad šis rēķins izveidots un kurš to kopš tā laika mainījis?”.

E-pasta nosūtīšana nav izmaiņa jūsu grāmatvedībā, tāpēc sadaļā `History` tās nav. Nosūtītajiem e-pasta ziņojumiem ir savs saraksts: skatiet tālāk.

Kam tā noder:

- **Kaut kas ir mainījies, un jūs nezināt, kāpēc.** Atrodiet ierakstu sadaļā `History` un noskaidrojiet, kurš to mainījis un kāds tas bija iepriekš.
- **Kaut kas ir izdzēsts.** Sadaļa `History` parāda, kas ierakstā bija, tāpēc varat to ievadīt no jauna.
- **Izmaiņa jāatceļ.** Poga `Undo` vēstures lapas apakšā atjauno tur parādīto izmaiņu iepriekšējās vērtības. Ja viena darbība mainījusi vairākus ierakstus, tie tiek atjaunoti kopā. Pašu atsaukšanu atsaukt nevar, tāpēc vispirms izlasiet, kas lapā uzskaitīts.
- **Pārbaude.** Īpašnieks vai grāmatvedis var pārskatīt, kas ievadīts kopš pēdējās reizes, kad viņš skatījās.

::: warning Pirms atsaucat
- Poga `Undo` neattiecas tikai uz pēdējo izmaiņu. Varat atsaukt jebkuru saraksta ierakstu jebkurā secībā.
- Tā darbojas tikai tad, ja ieraksts joprojām ir tāds, kādu to atstāja attiecīgā izmaiņa. Ja ieraksts kopš tā laika mainīts vēlreiz, nekas nenotiek: vispirms atsauciet vēlāko izmaiņu vai labojiet ierakstu ar roku.
- Ieraksts, ko atsaucat, pazūd no sadaļas `History`.
- Ieraksti atsaucas cits uz citu. Piemēram, pamatlīdzekļa (ekrānā „Ilgtermiņa aktīvi”) izveides atsaukšana ietekmē pirkuma rēķinu, ar kuru tas iegādāts. Ja no ieraksta, ko atjaunojat, ir atkarīgi citi ieraksti, vispirms izveidojiet [dublējumu](/admin/backup/).
:::

Vēsture ir daļa no uzņēmuma faila, tāpēc tā ir iekļauta dublējumos.

## E-pasta ziņojumi un pielikumi

Blakus pogai `History`:

- `Emails` uzskaita katru no uzņēmuma nosūtīto e-pasta ziņojumu un tā statusu.
- `Attachments` uzskaita katru failu, kas pievienots kādam ierakstam, tiklīdz ir vismaz viens tāds fails.

## Manager atjaunināšana

Manager tiek nepārtraukti pilnveidots, un jaunas versijas iznāk bieži. Jums nav vajadzīga katra. Atjauniniet tad, kad laidienā ir kaut kas jums vajadzīgs, vai reizi mēnesī vai divos, lai neatpaliktu.

### Versiju numuri

Versijas numurs ir datums un būvējuma numurs: `26.5.15.3605` ir versija, kas izlaista 2026. gada 15. maijā. Laidienu saraksts ar katra laidiena izmaiņām atrodams vietnē [www.manager.io/releases](https://www.manager.io/releases/).

Versija, ko lietojat, pelēkā krāsā redzama katra ekrāna apakšā. Darbvirsmas izdevumā tā atrodama arī izvēlnē `Help` → `About`. Norādiet to, kad lūdzat palīdzību.

### Darbvirsmas izdevums

1. Izveidojiet katra uzņēmuma [dublējumu](/admin/backup/).
2. Lejupielādējiet jaunāko versiju no [www.manager.io/download](https://www.manager.io/download/).
3. Instalējiet to pāri vecajai. Pirms tam neko neatinstalējiet. Sistēmā macOS ievelciet jauno Manager mapē Applications un ļaujiet tam aizstāt veco kopiju.

Instalēšana jūsu datus neskar. Katrs uzņēmums tiek automātiski atjaunināts, kad to pirmo reizi atverat.

### Servera izdevums

Skatiet [Servera izdevums](/admin/server-edition/).

### Mākoņa izdevums

Tajā vienmēr darbojas jaunākā versija. Jums nekas nav jādara.

::: warning Atpakaļceļa nav
Kad uzņēmumu ir atvērusi jaunāka versija, vecāka versija to vairs neatvērs. Tas ir svarīgi, ja iesaistīti divi datori: ja jūsu grāmatvedis atjaunina programmu un atsūta jūsu uzņēmumu atpakaļ, arī jums jāatjaunina programma, pirms varat to importēt. Mākoņa izdevumā vienmēr ir jaunākā versija, tāpēc atjauniniet savu darbvirsmas izdevumu, pirms importējat no mākoņa iegūtu dublējumu.

Ja jums kādreiz jāatgriežas pie vecākas versijas, vienīgais ceļš ir atjaunot dublējumu, kas izveidots pirms atjaunināšanas.
:::

## Valoda un izskats

- Valodas pārslēdzējs augšējā joslā maina valodu, kurā jūs redzat Manager ekrānus. Tas nemaina jūsu datus un to, kas tiek drukāts jūsu paša vārdiem. Manager ir pieejams aptuveni septiņdesmit valodās.
- Tumšā režīma slēdzis atrodas tam blakus.

### Ko valodas maiņa tulko un ko ne

Manager tulko pats savus vārdus: ciļņu nosaukumus, lauku nosaukumus, pogas, pārskatu virsrakstus un iebūvēto kontu nosaukumus. Tas netulko neko no tā, ko esat ievadījis jūs: jūsu izveidotos kontus un grupas, vienību nosaukumus, aprakstus, pielāgoto lauku nosaukumus, kājenes.

Iebūvētie uzraksti drukātajos dokumentos ir valodā, kurā tobrīd strādājat. Lai vienam klientam sagatavotu rēķinu franču valodā, pārslēdzieties uz franču valodu, atveriet rēķinu un izdrukājiet to vai nosūtiet pa e-pastu, tad pārslēdzieties atpakaļ.

Ja strādājat divās valodās:

- Savus kontus nosauciet abās valodās, piemēram, „Donaciones | Donations”. Iebūvētie konti tiek iztulkoti jūsu vietā.
- Aprakstus, maksājuma noteikumus un kājenes rakstiet tās personas valodā, kura dokumentu lasīs.
- Pirms kaut ko nosūtāt, pārslēdzieties turp un atpakaļ un apskatiet savus dokumentus katrā valodā.

Arābu, divehi, ivrita, kurdu, puštu, persiešu un urdu valodā viss ekrāns un arī jūsu dokumenti ir izkārtoti no labās uz kreiso pusi.

## Diska vietas atbrīvošana

Ekrānā `Businesses` pie katra uzņēmuma redzams tā faila lielums. Noklikšķiniet uz lieluma, lai nokļūtu pie funkcijas `Vacuum`, kas pārbūvē failu un atbrīvo vietu, ko atstājuši dzēstie ieraksti. Tā ir vajadzīga reti.

## Bloķēšanas datums

Kā neļaut mainīt pabeigtus periodus, skatiet [Bloķēšanas datums](/accountants/lock-date/).
