---
title: "Pamjet dhe fundet e faqes"
description: "Ndryshoni pamjen e faturave dhe të dokumenteve të tjera dhe shtoni në fund tekste si të dhënat bankare dhe kushtet."
sourceHash: "6bffc3093548"
---
Tri gjëra përcaktojnë se si duket një dokument i printuar:

| Çfarë | Përcakton | Mundi |
|---|---|---|
| Të dhënat e biznesit | Emrin, adresën dhe logon tuaj në krye | Një minutë |
| Fundet e faqes | Tekstin në fund: të dhënat e pagesës, kushtet, shënimet | Disa minuta |
| Pamjet | Të gjithë paraqitjen e dokumentit | Më shumë. Kërkon HTML, ose ndihmë |

Shumicës së bizneseve u duhen vetëm dy të parat.

## Të dhënat e biznesit

`Settings` → `Business Details`. Shkruani emrin dhe adresën tuaj dhe shtoni logon te `Image`. Ato shfaqen në çdo dokument.

## Fundet e faqes

Një fund faqeje është një bllok teksti që printohet në fund të dokumentit. Funde faqeje tipike:

- Të dhënat e llogarisë bankare për pagesë
- Kushtet e pagesës dhe rregullat për kamatëvonesën
- Një shënim falënderimi
- Teksti ligjor që vendi juaj kërkon në fatura

### Krijimi i një fundi faqeje

1. Shkoni te `Settings` → `Footers`.
2. Zgjidhni llojin e dokumentit: fatura shitjeje, oferta shitjeje, porosi furnizimi, listëpagesa e kështu me radhë. Çdo lloj ka listën e vet.
3. Klikoni `New Footer`.
4. Shkruani një `Name`, për orientimin tuaj, dhe plotësoni fushën `Content`.

`Content` mund të jetë tekst i thjeshtë ose HTML. Formulari liston etiketat e shkrirjes që mund të futni: vendmbajtës që zëvendësohen me vlera nga dokumenti kur ai printohet.

Teksti i thjeshtë i ruan ndërprerjet e rreshtave. HTML-ja ju lejon ta përcaktoni pamjen:

| Dëshironi | Përmbajtja |
|---|---|
| Kushtet me shkronja të vogla gri | `<span style="font-size: 8px; color: #999999">Payment is due upon presentation of invoice.</span>` |
| Një kuti bosh për nënshkrim | `<div style="border: 1px solid #000; width: 200px; height: 40px"></div>` |

Përdorni një fund faqeje për tekstin që është i njëjtë në çdo dokument, si të dhënat bankare dhe kushtet. Përdorni një [fushë të përshtatur](/customize/custom-fields/) për diçka që ndryshon nga një dokument në tjetrin. Tekstin e formatuar vendoseni në një fund faqeje, jo në një përshkrim ose në një fushë të përshtatur teksti: këto printohen ashtu siç janë shkruar, prandaj HTML-ja atje del si kod.

### Përdorimi i një fundi faqeje

Në një dokument, zgjidheni te fusha `Footers`. Mund të zgjidhni më shumë se një: ato printohen njëri pas tjetrit.


Që një fund faqeje të jetë në çdo dokument të ri të atij lloji, caktojeni te `Form Defaults` në skedë: hapni `Sales Invoices`, klikoni `Form Defaults`, zgjidhni fundin e faqes, klikoni `Update`.

### Imazhet në fundet e faqes

Për të përfshirë një imazh, si një nënshkrim ose një kod QR për pagesë, ai duhet të jetë i ngulitur në HTML-në e fundit të faqes si etiketë `<img>` në Base64.

## Titujt

Çdo lloj dokumenti ka një kuti zgjedhjeje `Custom title`. Shënojeni për ta zëvendësuar titullin e parazgjedhur: „Faturë tatimore“ në vend të „Faturë“, „Pro forma“ për një ofertë.

## Pamjet

Një pamje e zëvendëson paraqitjen standarde të dokumenteve me dizajnin tuaj.

### Marrja e një pamjeje të gatshme

Hapni `Extensions` në shiritin e sipërm dhe kërkoni shtesën e pamjeve. Ajo ofron dizajne që mund t'i instaloni pa shkruar asgjë. Shihni [Shtesat](/customize/extensions/).

### Krijimi i një pamjeje tuajën

1. Shkoni te `Settings` → `Themes` dhe klikoni `New Theme`.
2. Jepini një `Name`.
3. Fusha `Template` përmban dizajnin. Një pamje e re fillon me një skelet që funksionon.

Një pamje është një faqe e plotë HTML me stilet dhe skriptin e vet. Kur shfaqet një dokument, faqja i ngarkon të dhënat e dokumentit dhe i rendit në faqe. Komentet e skeletit i përshkruajnë të dhënat dhe sugjerojnë që skeleti t'i jepet një asistenti të inteligjencës artificiale bashkë me një përshkrim të dizajnit që dëshironi, gjë që është një mënyrë praktike për të marrë një pamje pa mësuar HTML.

Pamjet nga versionet më të vjetra, të shkruara në gjuhën e shablloneve Liquid (të dallueshme nga etiketa si `{{ business.name }}`), vazhdojnë të punojnë, por pamjet e reja duhet të përdorin formatin aktual.

### Zbatimi i një pamjeje

- Në një dokument: shënoni `Custom theme` dhe zgjidheni.
- Në çdo dokument të ri të një lloji: caktojeni te `Form Defaults` në atë skedë.

Një pamje nuk ka pamje paraprake të vetën. Mbani të hapur në një skedë të dytë të shfletuesit një dokument që e përdor pamjen dhe rifreskojeni pas çdo ndryshimi.

## Çfarë shfaqet në dokument

Shumë gjëra në një dokument të printuar përcaktohen nga kutitë e zgjedhjes në vetë dokumentin, jo nga pamja:

| Kutia e zgjedhjes | Efekti |
|---|---|
| `Column` → `Line number`, `Description`, `Discount` | I shfaq ato kolona |
| `Show tax amount column` | Shfaq tatimin për çdo rresht |
| `Show item images` | Shfaq figurën e artikullit në çdo rresht |
| `Hide` → `Due date`, `Balance due` | I lë ato jashtë |
| `Total amount in base currency` | Shton një total në valutën tuaj në faturat në valutë të huaj |
| `Hide item name on printed documents` (tek artikulli) | Printon vetëm kodin e artikullit |

Ato që i doni gjithmonë caktojini te `Form Defaults`.

Formatet e datës dhe të numrave merren nga `Settings` → `Date & Number Format`.
