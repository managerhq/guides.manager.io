---
title: "Kasutajad ja õigused"
description: "Anna serveri- ja pilveversioonis igale inimesele oma sisselogimine ning otsusta, mida ta näha ja teha saab."
sourceHash: "51271923cc98"
---
Töölauaversioonis on üks kasutaja, kes saab teha kõike, ja sisselogimist ei ole. Vahekaart `Users` ütleb seal ainult, et mitme kasutaja jaoks on vaja serveri- või pilveversiooni.

**Serveri- ja pilveversioonis** on igal inimesel oma kasutajanimi ja salasõna ning sina otsustad, mida keegi näha tohib.

## Kaks rolli

| Roll | Saab |
|---|---|
| `Administrator` | Näha kõiki ettevõtteid. Lisada ja eemaldada ettevõtteid. Lisada, muuta ja eemaldada kasutajaid |
| `Restricted user` | Näha ainult ettevõtteid, mille talle määrad, ja igaühes neist ainult seda, mida lubad |

Hoia administraatorite arv väike.

Kasutaja kasutajanimega „administrator“ on sisseehitatud. See on alati olemas ja alati administraator. Teistel administraatoritel, kelle lisad ise, on samad volitused.

::: warning Administraatorid näevad kõiki ettevõtteid
Kui pead ühes serveris või ühel pilvekontol mitme omavahel sidumata kliendi raamatupidamist, ära tee kliendi töötajaid administraatoriteks: nad näeksid sinu teisi kliente. Määra ettevõtte eest vastutavale inimesele roll `Restricted user`, määra talle ainult see ettevõte ja anna sellele `Full access`.
:::

## Kasutaja lisamine

1. Klõpsa ülemisel ribal `Users`.
2. Klõpsa `New User`.

| Väli | Mida sisestada |
|---|---|
| `Name` | Inimese nimi |
| `Email address` | Vajalik salasõna lähtestamiseks e-posti teel |
| `Username` | See, mille ta sisselogimisel sisestab. Salvestatakse väiketähtedega |
| `Password` | Tema esimene salasõna. Ta saab seda muuta |
| `Role` | `Administrator` või `Restricted user` |
| `Businesses` | Piiratud kasutaja puhul: millised ettevõtted ta saab avada |
| `Enforce multi-factor authentication` | Nõuab sisselogimisel autentimisrakenduse koodi |

3. Klõpsa `Create`.

Piiratud kasutaja, kellele on ettevõte määratud, saab selle avada, kuid ei näe seal midagi enne, kui oled määranud tema õigused.

Kasutaja ei pea olema üks inimene. Meeskond, kes jagab tööülesandeid, võib jagada ka sisselogimist, kuid siis ei saa `History` öelda, kes neist muudatuse tegi.

## Õiguste määramine

Klõpsa ekraanil `Users` kasutaja nime all ettevõttel. Või mine ettevõtte sees `Settings` → `User Permissions`.

Vali `Access type`:

| Juurdepääsu tüüp | Annab |
|---|---|
| `Full access` | Kõik selles ettevõttes, sealhulgas `Backup`, `History`, `Rename` ja `Customize` |
| `Custom access` | Ainult selle, mille märgid |

Valikuga `Custom access` märgid üksikuid **vahekaarte**, üksikuid **aruandeid** ja üksikuid **seadeid**. Iga vahekaardi jaoks valid taseme:

| Tase | Kasutaja saab |
|---|---|
| `View` | Vaadata |
| `View, Create` | Vaadata ja lisada |
| `View, Create, Update` | Vaadata, lisada ja muuta |
| `View, Create, Update, Delete` | Teha sellel vahekaardil kõike |

Kui annad juurdepääsu vahekaardile `Bank and Cash Accounts`, saad kasutajat piirata ka kindlate kontodega.

### Kes saab õigusi määrata

Administraatorid ja iga piiratud kasutaja, kellel on ettevõttele `Full access`. Selline kasutaja haldab ettevõtet täielikult, sealhulgas selle teiste kasutajate õigusi, jaotises `Settings` → `User Permissions`: klõpsa `New User Permissions` ja sisesta väljale `Username` inimese kasutajanimi täpselt. Mida ta teha ei saa, on kasutajate loomine ja neile ettevõtete määramine. Seda saab teha ainult administraator.

Õigused salvestatakse ettevõtte sisse kasutajanime juurde. Saad need ette valmistada enne, kui kasutajale on ettevõte määratud. Need hakkavad kehtima siis, kui administraator ettevõtte määrab.

Kasutaja, kellel on `Custom access`, ei saa avada jaotist `User Permissions`. Kui täieliku juurdepääsuga kasutaja muudab omaenda juurdepääsu tüübiks `Custom access`, ei saa ta seda ise tagasi muuta. Seda peab tegema administraator.

### Näited

| Inimene | Õigused |
|---|---|
| Müügiassistent, kes koostab arveid | `Customers`: Kuva, Koosta, Värskenda. `Sales Invoices` ja `Sales Quotes`: Kuva, Koosta, Värskenda. Mitte midagi muud |
| Laotöötaja | `Inventory Items`: Kuva. `Delivery Notes`, `Goods Receipts`, `Inventory Transfers`: Kuva, Koosta |
| Tootmisjuht | `Inventory Items`: Kuva. `Production Orders`: Kuva, Koosta |
| Võlahaldur, kes nõuab sisse tasumata arveid | `Customers` ja `Sales Invoices`: Kuva. `Receipts`: Kuva, Koosta. `Credit Notes` ja `Late Payment Fees`: Kuva, Koosta, Värskenda. Aruanne „Maksetähtaja ületanud müügiarved“. `Summary` puudub |
| Keegi, kes hoolitseb töötajate andmete eest | Ainult `Employees` |
| Raamatupidaja, kes teeb igapäevaseid kandeid | Enamik vahekaarte õigustega Kuva, Koosta, Värskenda, Kustuta. Aruanded. `Settings` → `Lock Date` puudub |
| Sinu raamatupidaja | `Full access` |
| Omanik, kes tahab ainult vaadata | `Summary` ja aruanded: Kuva |

`View, Create` ilma õiguseta `Update` sobib kirjetele, mida ei tohiks pärast sisestamist muuta, näiteks laekumistele: inimene saab laekumise lisada, kuid parandamiseks peab ta paluma kedagi teist. Tundlikud vahekaardid, näiteks `Capital Accounts` ja `Payslips`, võib jätta omanikele.

Inimene, kellel ei ole vahekaardile juurdepääsu, seda vahekaarti ei näe. Inimene, kellel ei ole juurdepääsu vaatele `Summary` ega aruannetele, ei näe sinu kasumit.

## Kontrolli, mida kasutaja näeb

Ekraanil `Users` logib nupp `Impersonate` su sisse selle kasutajana, nii et näed täpselt sama, mida tema. Oma kontole naasmiseks logi välja.

## Sisselogimine

Kasutajad lähevad sinu serveri või pilvekonto aadressile, sisestavad kasutajanime, klõpsavad `Next`, sisestavad seejärel salasõna ja klõpsavad `Login`.

### Mitmefaktoriline autentimine

Kui `Enforce multi-factor authentication` on märgitud, näidatakse kasutajale järgmisel sisselogimisel QR-koodi. Ta skannib selle oma telefoni autentimisrakendusega. Sellest alates on sisselogimiseks vaja ka rakenduse kuuekohalist koodi.

Lülita see sisse vähemalt administraatoritel.

### Salasõnad

- Kasutajad muudavad oma salasõna, klõpsates ülemisel ribal oma nimel.
- Administraator saab ekraanil `Users` määrata uue salasõna kellele tahes.
- Serveriversioonis ilmub sisselogimisekraanile link `Forgot password?`, kui server on seadistatud e-kirju saatma. Vaata [Serveriversioon](/admin/server-edition/).

## Kui keegi lahkub

Kustuta tema kasutaja ekraanil `Users` või muuda tema salasõna. See, mida ta sisestas, jääb alles ja `History` näitab selle juures endiselt tema nime.

## Kes mida tegi

`History`, mille leiad iga ettevõtte ülevalt paremalt, salvestab iga loomise, muutmise ja kustutamise koos kasutaja nime ja ajaga. Vaata [Ajalugu, uuendused ja hooldus](/admin/history-and-updates/).

## Sinu logo sisselogimisekraanil

Ekraanil `Users` saad nupu `New User` kõrval oleva pildinupuga laadida üles logo, mida näidatakse sisselogimislehel. Fail peab olema PNG ja väiksem kui 1 MB.

Kogu paigalduse peale on üks sisselogimislogo. Seda näeb iga ettevõtte iga kasutaja, nii et raamatupidamisbüroo, kes majutab oma kliente, saab seal näidata oma logo. Sellel ei ole midagi pistmist ettevõtte dokumentidele trükitava logoga, mis määratakse jaotises `Settings` → `Business Details`.

## Kliendid, kes vaatavad oma arveid

See on teine funktsioon: kliendiportaal. Vaata [Kliendid](/sales/customers/).
