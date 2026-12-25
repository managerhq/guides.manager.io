---
title: "Listat dhe mjetet për veprime në grup"
description: "Zgjidhni kolonat, caktoni vlera të parazgjedhura për regjistrimet e reja, eksportoni në një tabelë llogaritëse dhe krijoni, ndryshoni ose fshini shumë regjistrime njëherësh."
sourceHash: "38eaa623057d"
---
Katër butona të vegjël poshtë djathtas në çdo listë bëjnë shumë punë: `Edit columns`, `Form Defaults`, `Batch Operations` dhe `Copy to clipboard`.

## Ndryshimi i kolonave

Çdo listë mund të shfaqë shumë më tepër kolona sesa shfaq në fillim.

1. Klikoni `Edit columns`.
2. Shënoni kolonat që doni të shfaqen. Tërhiqini për t'ua ndryshuar radhën.
3. Klikoni `Update`.

Fushat e përshtatura ofrohen si kolona. Po ashtu edhe kolona `Timestamp`, që tregon kur është ndryshuar për herë të fundit secili regjistrim.

Zgjedhja ruhet për atë skedë.

## Kërkimi

Kutia `Search` i fsheh rreshtat që nuk përmbajnë atë që shkruani. Ajo kërkon në tekstin e çdo kolone të shfaqur: emra, referenca, përshkrime, shuma. Një rresht nën listë ju tregon sa rreshta janë fshehur, me një lidhje për ta pastruar kërkimin.

Si bëhet përputhja:

- Shkruani disa fjalë për ta ngushtuar rezultatin. Rreshti duhet t'i përmbajë të gjitha, në çfarëdo radhe: „bob ware“ dhe „ware bob“ e gjejnë të dyja „Bob's Hardware“.
- Përputhen edhe pjesë fjalësh, kurse shkronjat e mëdha dhe të vogla nuk bëjnë dallim.
- Numrat dhe datat përputhen si tekst. „55“ e gjen faturën 55, por edhe një gjendje prej 1,550.00.
- Thonjëzat nuk kanë kuptim të veçantë. Mos i shkruani.
- Kërkohet në të gjithë listën, jo vetëm në faqen ku ndodheni.
- Kërkohet vetëm në kolonat që shfaqen. Për të kërkuar sipas diçkaje tjetër, shtojeni më parë kolonën përkatëse me `Edit columns`.
- Totalet e kolonave në fund ndryshojnë dhe tregojnë totalin e rreshtave të gjetur.

::: example
Një klient pyet për diçka që ka blerë në fillim të vitit 2015. Te `Sales Invoices`, kërkoni emrin e tij së bashku me „2015“ për të parë vetëm ato fatura.
:::

## Renditja

Klikoni titullin e një kolone për ta renditur listën sipas asaj kolone. Klikojeni përsëri për ta kthyer radhën mbrapsht.

Renditja dhe kërkimi punojnë së bashku: renditni më parë dhe pastaj kërkoni, ose anasjelltas, dhe të dyja mbeten në fuqi. `Copy to clipboard` dhe veprimet në grup e përdorin listën ashtu siç e keni ngushtuar.

## Kalimi nga një regjistrim te tjetri

Kur hapni një regjistrim me `View` nga një listë, shigjetat lart djathtas në ekranin e shikimit ju çojnë te regjistrimi i parë, i mëparshëm, i radhës dhe i fundit i asaj liste, pa u kthyer tek ajo. Midis shigjetave shihni se ku ndodheni, për shembull 5 / 51.

Shigjetat ndjekin listën ashtu siç ishte kur e latë, bashkë me kërkimin dhe renditjen tuaj. Kërkoni një klient te `Sales Invoices`, hapni faturën e parë dhe kaloni vetëm nëpër faturat e atij klienti.

Për filtra më të saktë, përdorni një [pyetje të avancuar](/reports/custom-reports/).

## Vlerat e parazgjedhura të formularit

`Form Defaults` cakton me çfarë fillon një regjistrim i ri në atë skedë. Klikojeni, plotësojeni formularin ashtu siç duhet të duket një regjistrim i ri dhe klikoni `Update`. `Reset` i heq vlerat e parazgjedhura.

Vlerat e parazgjedhura më të dobishme:

| Skeda | Vlera e parazgjedhur |
|---|---|
| `Sales Invoices` | `Automatic reference` e shënuar; kushtet tuaja të zakonshme te `Due date`; një fund faqeje me të dhënat e pagesës; `Also acts as delivery note` nëse nuk përdorni fletëdërgesa |
| `Purchase Invoices` | `Also acts as goods receipt` nëse nuk përdorni fletëhyrje |
| `Sales Quotes` | `Automatic reference`; ditët te `Valid for` |
| `Receipts`, `Payments` | Llogaria juaj bankare kryesore |
| Çdo dokument | Një `Custom theme`; vlera për fushat e përshtatura |

Vlerat e parazgjedhura ndikojnë vetëm në regjistrimet e reja. Për t'i ndryshuar ato ekzistuese, përdorni `Batch Update`.

Gjëra që duhen ditur:

- `Form Defaults` gjendet në listat e regjistrimeve, ashtu si edhe te dokumentet: `Customers`, `Suppliers`, `Inventory Items` e kështu me radhë.
- Një datë nuk mund të jetë vlerë e parazgjedhur. Regjistrimet e reja fillojnë me datën e sotme.
- `Clone` dhe `Copy to` e bartin përmbajtjen e dokumentit origjinal, e cila pastaj zë vendin e vlerave të parazgjedhura.

### Numrat e referencës

Fusha `Reference` në një dokument pranon çfarëdo teksti: numrin tuaj, numrin e një çeku, numrin e faturës së furnitorit. Në vend të kësaj, shënoni `Automatic reference` dhe Manager e plotëson numrin kur klikoni `Create`.

Numri automatik është një më shumë se numri më i lartë i përdorur deri atëherë në atë lloj dokumenti. Për ta gjetur më të lartin, Manager shikon vetëm shifrat në secilën referencë ekzistuese dhe i shpërfill shkronjat dhe shenjat e pikësimit.

::: warning Prefikset dhe numrat automatikë nuk shkojnë bashkë
Nëse fatura juaj e fundit është shkruar si „INV2018-45“, Manager e lexon si 201845 dhe numri automatik i radhës është 201846. Përdorni vetëm numra të thjeshtë në çdo lloj dokumenti që e numërtoni automatikisht.
:::

Çdo lloj dokumenti ka vargun e vet të numrave. Faturat e shitjeve mund t'i numërtoni automatikisht dhe prapëseprapë të shkruani numrat e vetë furnitorëve në faturat e blerjeve.

Për ta filluar një varg nga një numër i caktuar, shkruajeni atë numër në dokumentin e parë dhe shënoni `Automatic reference` nga i dyti e tutje.

## Kopjimi në clipboard

`Copy to clipboard` e kopjon listën ashtu siç shfaqet, me kolonat, kërkimin dhe renditjen tuaj, që ta ngjitni në një tabelë llogaritëse. Kështu eksportohet nga Manager. Funksionon në çdo listë dhe në çdo raport.

## Veprimet në grup

Lista rënëse `Batch Operations` ofron:

| Veprimi | Çfarë bën |
|---|---|
| `Batch Create` | Krijon shumë regjistrime nga rreshtat e një tabele llogaritëse |
| `Batch Update` | Ndryshon shumë regjistrime ekzistuese nga rreshtat e një tabele llogaritëse |
| `Batch Recode` | E ndryshon një fushë në të njëjtën vlerë në shumë regjistrime. Për kalimin e rreshtave të arkëtimeve dhe pagesave në një llogari tjetër, shihni `Find & recode` te [Arkëtimet dhe pagesat](/banking/receipts-and-payments/) |
| `Batch Delete` | Fshin regjistrimet që shënoni |
| `Batch View` | Shfaq shumë dokumente në një faqe, për printim |

::: warning Bëni më parë një kopje rezervë
Veprimet në grup ndryshojnë shumë gjëra njëherësh dhe nuk ka një zhbërje të vetme për to. Bëni një [kopje rezervë](/admin/backup/) para një veprimi të madh në grup.
:::

### Krijimi në grup

Përdoreni për të importuar klientë, furnitorë, artikuj stoku, fatura fillestare ose çdo gjë tjetër që e keni në një tabelë llogaritëse.

1. Në skedë, zgjidhni `Batch Operations` → `Batch Create`.
2. Klikoni `Copy to clipboard`. Kështu kopjohen **titujt e kolonave** që pret Manager.
3. Ngjitini në një tabelë llogaritëse. Merrni nga një titull për çdo fushë.
4. Plotësoni një rresht për çdo regjistrim. Kolonat që nuk ju duhen lërini bosh.
5. Përzgjidhni titujt dhe rreshtat tuaj, kopjojini dhe ngjitini në kutinë në Manager.
6. Klikoni `Next`. Manager tregon çfarë ka kuptuar.
7. Kontrollojeni, pastaj klikoni `Batch Create`.

Këshilla:

- Aty ku një kolonë i referohet një regjistrimi tjetër, si klienti në një faturë, mund të shkruani **emrin ose kodin** e atij regjistrimi.
- Nuk jeni të sigurt se çfarë pret një kolonë? Krijoni me dorë një regjistrim me të gjitha fushat e plotësuara, pastaj hapni `Batch Update` dhe kopjojeni. Ai rresht është modeli juaj.
- Mbajeni rreshtin e titujve pikërisht ashtu siç e ka dhënë Manager.
- Provoni më parë me tre rreshta.
- Datat dhe numrat duhet të jenë në formatin e caktuar te `Settings` → `Date & Number Format`.

### Përditësimi në grup

E njëjta rrugë vajtje-ardhje, por duke u nisur nga të dhënat ekzistuese.

1. Zgjidhni `Batch Update`. Nëse doni vetëm disa regjistrime, ngushtojeni më parë listën me `Search` ose me një pyetje të avancuar.
2. `Copy to clipboard` i kopjon regjistrimet me të gjitha fushat e tyre, bashkë me një kolonë çelës që e identifikon secilin regjistrim.
3. Ngjitini në një tabelë llogaritëse dhe ndryshoni çfarë ju duhet. **Mos e ndryshoni dhe mos e fshini kolonën çelës**, dhe mbajini të gjitha kolonat e tjera, edhe ato që nuk i ndryshoni. Rreshtat që nuk doni t'i ndryshoni mund t'i fshini.
4. Kopjoni gjithçka mbrapsht, `Next`, rishikojeni, `Batch Update`.

Përdorime tipike: çmime të reja shitjeje për të gjithë artikujt; një llogari kontrolli për shumë klientë; shënimi i `Also acts as delivery note` në çdo faturë të kaluar.

`Batch Update` nuk mund të shtojë regjistrime, sepse një rresht i ri nuk ka çelës. Për to përdorni `Batch Create`.

### Rikodimi në grup

E vendos një fushë në një vlerë të vetme në çdo regjistrim që përzgjidhni. Përdorim tipik: kalimi i transaksioneve nga një llogari në një tjetër kur bashkoni dy llogari.

### Fshirja në grup

Shënoni regjistrimet dhe konfirmoni. Regjistrimet e mbrojtura nga [data e mbylljes](/accountants/lock-date/) dhe regjistrimet nga të cilat varen regjistrime të tjera nuk mund të fshihen.

Përdorime tipike: heqja e një pasqyre bankare që është importuar dy herë ose në llogarinë e gabuar, dhe pastrimi i regjistrimeve shembull. Përdorni më parë `Search`, që në listë të jenë vetëm rreshtat që doni t'i fshini.

### Shikimi në grup

I shfaq dokumentet e përzgjedhura njëri pas tjetrit në një faqe të vetme. Printojeni faqen për t'i printuar të gjitha: faturat e një muaji, listëpagesat e një periudhe pagash, fletëdërgesat e ditës. Për t'i marrë të gjitha në një PDF të vetëm, printoni dhe zgjidhni printerin „Ruaj si PDF“ të kompjuterit tuaj.

::: example
Një klient ka pushuar së paguari. Te `Sales Invoices`, kërkoni emrin e tij, zgjidhni `Batch View`, shënoni faturat e vonuara dhe printoni një komplet kopjesh për t'ia dërguar bashkë me kujtesën tuaj.
:::

## Klonimi dhe kopjimi në një dokument tjetër

Në ekranin e shikimit të një dokumenti:

- `Clone` fillon një dokument të ri të të njëjtit lloj, me të njëjtën përmbajtje.
- `Copy to` fillon prej tij një dokument të një lloji tjetër: nga oferta në porosi, nga porosia në faturë, nga fatura në notë kreditimi, nga fatura në arkëtim, nga çdo dokument në një transaksion të përsëritur.

Asnjëri nuk ruan asgjë derisa të klikoni `Create`, kështu që dokumentin e ri mund ta ndryshoni më parë.

Kloni kopjon gjithçka përveç referencës. Referenca fillon bosh, ose si `Automatic reference` nëse kjo është vlera e parazgjedhur e formularit tuaj, kështu që një klon nuk e përsërit kurrë numrin e origjinalit. Kontrolloni datën para se ta ruani.

`Copy to` liston vetëm llojet e dokumenteve që e kanë skedën të aktivizuar. Kur artikujt kopjohen nga një dokument shitjeje në një dokument blerjeje, ose anasjelltas, kontrolloni çmimet dhe llogaritë në dokumentin e ri.

Edhe raportet kanë `Clone`. Ai kopjon konfigurimet e raportit, jo shifrat e tij: klonojeni raportin e periudhës së kaluar dhe ndryshoni datat.

## Llogaritjet në fushat numerike

Fushat numerike në formularë, si `Qty`, `Unit price` dhe `Amount`, pranojnë një llogaritje në vend të një numri. Shkruani `3*12.5`, `1200/12` ose `(40+25)*2` dhe Manager përdor rezultatin. Përdorni `+`, `-`, `*`, `/` dhe kllapa, pa shenjën e barazimit.

Totalet në formular përditësohen ndërsa shkruani. Nëse llogaritja nuk është e plotë ose nuk është e vlefshme, fusha shënohet si gabim derisa ta rregulloni. Ruhet vetëm rezultati: kur e ndryshoni regjistrimin më vonë, shihni numrin, jo llogaritjen.

## Bashkëngjitjet

Në ekranin e shikimit të një dokumenti, si dhe të regjistrimeve si klientët, furnitorët dhe artikujt e stokut, mund të bashkëngjitni skedarë: një faturë të skanuar, një kontratë të nënshkruar, një fotografi të një dëftese.

- Për të shtuar një skedar, klikoni `New Attachment` në fund të ekranit të shikimit dhe zgjidhni skedarin, ose tërhiqeni skedarin mbi atë zonë.
- Klikoni emrin e një bashkëngjitjeje për ta hapur. Heqja e saj nga regjistrimi nuk e prek skedarin origjinal në kompjuterin tuaj.
- `Attachments` lart djathtas në biznes liston çdo skedar të bashkëngjitur, me regjistrimin të cilit i përket. Përdorni `Edit` atje për ta riemërtuar një skedar.
- Kur e [dërgoni me email](/customize/email/) një dokument, mund të dërgoni bashkë me të edhe bashkëngjitjet e tij.

Skedarët e bashkëngjitur ruhen veçmas nga pjesa tjetër e të dhënave të biznesit tuaj. Shënoni `Attachments` kur bëni një [kopje rezervë](/admin/backup/), përndryshe ato mbeten jashtë.

## Folderat

Disa skedarë nuk i përkasin asnjë transaksioni të vetëm: deklarata tatimore e vitit, një kontratë qiraje, një policë sigurimi. Një folder është një vend ku t'i bashkëngjitni.

Aktivizoni skedën `Folders` me `Customize`, klikoni `New Folder` dhe jepini një `Description`, si për shembull „Dokumentet tatimore 2025“. Pastaj hapeni folderin me `View` dhe bashkëngjitni skedarë si në çdo regjistrim tjetër.

Një folder nuk ka asnjë ndikim në llogaritë tuaja. Për të regjistruar më shumë të dhëna për secilin folder, shtoni një [fushë të përshtatur](/customize/custom-fields/) të vendosur te folderat dhe shfaqeni si kolonë.
