---
title: "Kohandatud aruanded ja detailsed päringud"
navTitle: "Kohandatud aruanded"
description: "Koosta pearaamatu põhjal oma aruanne või mis tahes loendist oma vaade, valides veerud, filtrid, sortimise ja rühmitamise."
sourceHash: "1ab2f21e90d6"
---
Kui ükski sisseehitatud aruanne sinu küsimusele ei vasta, on Manageris kaks tööriista, millega saad koostada oma aruande. Mõlemal on samad neli ehitusplokki:

| Plokk | Määrab |
|---|---|
| `Select` | Milliseid veerge kuvada |
| `Where` | Millised read kaasata |
| `Order by` | Kuidas sortida |
| `Group by` | Mille järgi kokku võtta |

`Select` on alati olemas. Ülejäänud kolm on märkeruudud: märgi ruut, et lisada selle ploki read.

| | Kohandatud aruanded | Detailsed päringud |
|---|---|---|
| Töötavad | Pearaamatu tehingutega: kõik ettevõtte kanded | Ühe vahekaardi ridadega, näiteks müügiarved või kliendid |
| Asuvad | `Reports` → `Custom Reports` | Rippmenüüs välja `Search` kõrval igas loendis |
| Sobivad | „Kulud tarnijate kaupa“, „müük projektide ja kuude kaupa“ | „Tasumata arved üle 1,000“, „ühe linna kliendid“ |

## Detailsed päringud

Detailne päring on loendi salvestatud vaade.

### Päringu loomine

1. Ava vahekaart, näiteks `Sales Invoices`.
2. Ava otsingukasti `Search` kõrval olev rippmenüü ja klõpsa `New Advanced Query`.
3. Anna päringule nimi väljal `Name`.
4. Vali plokis `Select` veerud.
5. Soovi korral lisa tingimused, sortimine ja rühmitamine.
6. Klõpsa `Create`.

Päring salvestatakse selle vahekaardi juurde. Vali see samast rippmenüüst alati, kui seda vajad.

### Tingimused

Iga tingimus võrdleb veergu väärtusega: võrdub, sisaldab, on suurem kui, on tühi ja nii edasi. Rida kuvatakse ainult siis, kui kõik tingimused on täidetud.

### Rühmitamine

Rühmita veeru järgi, et saada iga väärtuse kohta üks rida. Arvulised veerud summeeritakse.

### Näited

| Vahekaart | Päring | Seadistus |
|---|---|---|
| `Sales Invoices` | Tähtaja ületanud arved klientide kaupa | Tingimus: `Status` on `Overdue`. Rühmita välja `Customer` järgi. Vali `Customer`, `Balance due` |
| `Sales Invoices` | Selle kuu arved | Tingimus: `Issue date` jääb selle kuu sisse. Sordi välja `Issue date` järgi |
| `Payments` | Maksed ühele saajale | Tingimus: `Payee` sisaldab nime |
| `Inventory Items` | Artiklid, mida tuleb juurde tellida | Tingimus: `Qty to order` on suurem kui 0. Vali `Item name`, `Qty to be available`, `Qty desired`, `Qty to order` |
| `Customers` | Krediidilimiidi ületanud kliendid | Tingimus: `Available credit` on väiksem kui 0 |

Lisavälju saab kasutada veergude, tingimuste ja rühmadena. See ongi peamine põhjus neid lisada: vaata [Lisaväljad](/customize/custom-fields/).

Tulemuse viimiseks tabelarvutusse kasuta nuppu `Copy to clipboard`.

## Kohandatud aruanded

Kohandatud aruanne teeb päringu pearaamatusse: kõigisse deebet- ja kreeditkannetesse, mille Manager sinu dokumentidest tuletab.

### Aruande loomine

1. `Reports` → `Custom Reports` → `New Custom Report`.
2. Sisesta `Name` ning perioodi algus- ja lõppkuupäev väljadele `From` ja `To`.
3. Vali `Accounting method`.
4. Koosta päring ploki `Select` abil ning lisa soovi korral tingimused, järjestus ja rühmitamine.
5. Klõpsa `Create`.

Igast ploki `Select` reast saab veerg. Kui välja nimi on pikk, kirjuta sellele lühem pealkiri väljale `Alias`. Kui `Group by` on märgitud, saad märkida ka valiku `Groups to collapse`, mis näitab iga rühma ühe kokkuvõtva reana.

### Mida saad küsida

Iga pearaamatu kanne teab oma kuupäeva, kontot, summat, dokumenti, millest see pärineb, ning vajaduse korral klienti, tarnijat, laoartiklit, projekti, osakonda ja käibemaksu koodi. Seega saad küsida näiteks järgmist:

| Küsimus | Rühmita | Tingimus |
|---|---|---|
| Kulud tarnijate kaupa | Tarnija | Konto kuulub sinu kulugruppidesse |
| Müük projektide kaupa | Projekt | Konto on sinu müügitulu konto |
| Kulutused osakondade ja kontode kaupa | Osakond, konto | – |

Alusta väikese valiku ja lühikese perioodiga, vaata tulemust ja täpsusta siis.

Kaks asja, mille otsa sageli komistatakse:

- **Read on kanded, mitte dokumendid.** Üks laoartikliga müügiarve tekitab kanded nõuete, müügitulu, maksu, laovaru ja müüdud kaupade kulu kontodele, nii et ilma tingimuseta ilmub see mitu korda. Lisa plokki `Where` tingimus konto kohta, et alles jääksid ainult soovitud kanded.
- **Tingimused on omavahel seotud sõnaga „ja“.** Kanne peab vastama neile kõigile. Sõna „või“ ei ole: et saada „see või teine“, jäta selle asemel välja kõik muu.

Aruande teisendi tegemiseks ava aruanne nupuga `View`, klõpsa `Clone` ja muuda koopiat.

## Millal mida kasutada

| Soovid | Kasuta |
|---|---|
| Loendisse teistsugust veergude valikut | `Edit columns`: vaata [Loendid ja hulgitööriistad](/customize/lists-and-bulk-tools/) |
| Filtreeritud või summeeritud dokumentide loendit | Detailset päringut |
| Kontode liikumiste kogusummasid mingi tunnuse kaupa | Kohandatud aruannet |
| Standardaruandeid | [Sisseehitatud aruandeid](/reports/all-reports/) |
