---
title: "Kliendid"
description: "Lisa inimesed ja ettevõtted, kellele müüd arvega, vaata, kui palju igaüks võlgneb, ja saada väljavõtteid."
sourceHash: "810b109ce1fd"
---
Klient on Manageris keegi, kellele saadad arveid ja kes maksab hiljem. Kohe maksva ostja jaoks pole kliendikirjet vaja: kirjenda [laekumine](/banking/receipts-and-payments/) ja trüki tema nimi.

Lülita vahekaart `Customers` sisse nupuga `Customize`.

## Kliendi lisamine

Ava `Customers`, klõpsa `New Customer`, täida vorm ja klõpsa `Create`.

| Väli | Milleks see on |
|---|---|
| `Name` | Kliendi nimi, mis trükitakse dokumentidele |
| `Code` | Valikuline. Klienti valides võid nime asemel trükkida koodi |
| `Credit limit` | Suurim summa, mille ulatuses oled nõus kliendile võlgu müüma. Manager näitab, kui palju limiidist on vaba. Limiiti ületava arve koostamist ta ei takista |
| `Currency` | Kuvatakse, kui kasutad välisvaluutasid. Selle kliendi kõik hinnapakkumised, tellimused, arved ja kreeditarved on siis selles valuutas |
| `Billing address` | Täidetakse automaatselt hinnapakkumistel, tellimustel, arvetel ja kreeditarvetel |
| `Delivery address` | Täidetakse saatelehtedel. Kuvatakse, kui kasutad vahekaarti `Delivery Notes` |
| `Email` | Kasutatakse siis, kui saadad kliendile dokumendi e-postiga |
| `Division` | Kuvatakse, kui kasutad osakondi |
| `Control account` | Kuvatakse, kui oled klientide jaoks loonud oma kontrollkontod |
| `Autofill` → `Sales Invoice` → `Due date` | Selle kliendi maksetingimused, näiteks `Net` 30 `Days`. Kliendi uued arved algavad nende tingimustega |
| `Autofill` → `Billable Time` → `Hourly rate` | Kuvatakse, kui kasutad tasustatavat aega |
| `Inactive` | Peidab kliendi loenditest. Ajalugu säilib |

::: tip Milleks koodid head on
Väli `Code` aitab eristada kahte samanimelist klienti. Samuti saad selle abil seadistada ühe suure kliendi iga osakonna või filiaali eraldi kliendina, kellel on oma arved ja oma saldo.
:::

Kõige muu jaoks, mida tahad kliendi kohta kirja panna, näiteks tarnemarsruut või müügipiirkond, lisa [lisaväli](/customize/custom-fields/).

Uus klient ei võlgne midagi. Kui klient oli sulle võlgu juba siis, kui Manageri kasutama hakkasid, sisesta tema tasumata arved: vaata [Algsaldod](/accountants/starting-balances/).

## Kliendi eemaldamine

Klienti saab kustutada ainult seni, kuni miski talle ei viita: `Edit`, seejärel `Delete`. Kui kliendil on juba arveid või muid tehinguid, Manager keeldub ja loetleb, mis talle viitab. Märgi selle asemel ruut `Inactive`. Kui klient tuleb tagasi, eemalda märge.

## Loendi lugemine

Veergude valimiseks kasuta nuppu `Edit columns`. Kõige kasulikumad:

| Veerg | Tähendus |
|---|---|
| `Accounts receivable` | Kui palju klient sulle praegu võlgneb, tema valuutas. Klõpsa, et näha selle taga olevaid tehinguid |
| `Status` | `Paid`, kui saldo on null, `Unpaid`, kui klient võlgneb sulle, `Overpaid`, kui sina võlgned kliendile |
| `Available credit` | `Credit limit` miinus `Accounts receivable`. Tühi, kui limiiti pole määratud |
| `Uninvoiced` | Kliendi tasustatav aeg ja hüvitatavad kulud, mille kohta sa pole veel arvet esitanud. Klõpsa, et nende kohta arve koostada |
| `Qty to deliver` | Kaubad, mille kohta oled kliendile arve esitanud, kuid mida pole veel tarnitud |
| `Qty to invoice` | Kaubad, mille oled kliendile tarninud, kuid mille kohta pole veel arvet esitatud |
| `Withholding tax receivable` | Maks, mille klient on maksetelt kinni pidanud ja mille kohta ootad tõendit |
| `Sales Invoices`, `Sales Orders`, `Sales Quotes`, `Credit Notes`, `Delivery Notes`, `Receipts` | Mitu sellist dokumenti kliendil on. Klõpsa arvul, et neid näha |

Veeru `Accounts receivable` kogusumma on sinu bilansi rida `Accounts receivable`.

## Kreeditsaldoga klient

`Overpaid` ja negatiivne `Accounts receivable` tähendavad, et sina võlgned kliendile. See juhtub, kui:

- klient tasus ettemaksu enne, kui sa arve esitasid,
- klient maksis kaks korda või liiga palju või
- sa väljastasid kreeditarve pärast seda, kui klient oli juba maksnud.

Ettemaks kasutatakse automaatselt ära kliendi järgmise arve katteks. Kui tahad raha hoopis tagasi maksta, vaata [Kreeditarved ja tagasimaksed](/sales/credit-notes/).

## Väljavõtted

Kliendi väljavõte (Manageri aruannete nimedes „Klientide aruanded“) on kokkuvõte, mille saadad kliendile, et tuletada meelde, kui palju ta võlgneb. Neid on kahte liiki, mõlemad asuvad vahekaardil `Reports`:

| Aruanne | Mida näitab | Milleks kasutada |
|---|---|---|
| `Customer Statements (Unpaid Invoices)` | Iga tasumata arve koos maksetähtaja ja tasumata summaga | Makse sissenõudmiseks |
| `Customer Statements (Transactions)` | Perioodi kõik arved, kreeditarved ja maksed koos jooksva saldoga | Kui klient tahab oma andmeid sinu omadega võrrelda |

Klõpsa aruandel, seejärel `New Report`, vali klient ja kuupäevad ning klõpsa `Create`. Väljavõtte saad välja trükkida (`Print`), salvestada PDF-ina (`PDF`) või saata e-postiga (`Email`).

Väljavõte ei mõjuta sinu raamatupidamist kuidagi. Tehingute väljavõttel on arved deebetis (klient võlgneb rohkem) ja maksed kreeditis (klient võlgneb vähem).

::: note Sularahamüügid väljavõttel ei kajastu
Väljavõte näitab seda, mis on läbinud kliendi konto `Accounts receivable` saldo. Müük, mis on kirjendatud ainult laekumisena tulukontole, pole seda saldot kunagi puudutanud ega ilmu seetõttu väljavõttele isegi siis, kui valisid kliendi väljal `Paid by`.
:::

## Kes sulle võlgneb ja kui kaua

`Reports` → `Aged Receivables` loetleb tasumata arved selle järgi, kui kaua on nende maksetähtaeg ületatud. Vaata seda kord nädalas. Vaata [Kõik aruanded](/reports/all-reports/).

## Kliendiportaal

Serveri- ja pilveversioonis saad lubada kliendil oma dokumente veebis vaadata.

### Portaali seadistamine

Ava `Settings` → `Customer Portals`, klõpsa `New Customer Portal`, vali klient ja märgi, mida ta näha tohib: hinnapakkumised, müügitellimused, müügiarved, kreeditarved, saatelehed.

### Kliendile juurdepääsu andmine

Kasutajanime ega salasõna ei ole. Portaal on veebiaadress, mis sisaldab pikka juhuslikku tunnust, ja selle saab avada igaüks, kes aadressi teab.

1. Ava `Settings` → `Customer Portals` ja klõpsa portaali real `View`.
2. Väljal `Customer Portal` on link `Go to Customer Portal`. Kopeeri lingi aadress.
3. Saada aadress kliendile.

### Mida klient näeb

- Lehte `Summary`, kus on tema nimi, arveaadress, tarneaadress ja e-posti aadress nii, nagu need on sinu andmetes.
- Loendit iga dokumendiliigi kohta, mille märkisid. Arvete loend näitab iga arve kogusummat, tasumata summat ja seda, kas arve on makstud.
- Iga dokumenti saab avada ja välja trükkida.

Portaal on ainult vaatamiseks. Klient ei saa midagi muuta ega näe laekumisi, väljavõtteid ega aruandeid. Portaal loeb sinu tegelikke andmeid, nii et uus või muudetud arve on näha kohe, kui klient järgmine kord vaatab.

### Mida tasub teada

- Kliendi brauser peab sinu Managerile ligi pääsema. Pilveversioonis on see alati nii. Serveriversiooni puhul peab sinu server olema internetist kättesaadav. Lauaarvuti versioonis avaneb link ainult sinu enda arvutis.
- Selleks et muuta seda, mida klient näeb, muuda portaali ja märgi dokumendiliike või eemalda nende märked.
- Portaali sulgemiseks ava see muutmiseks ja klõpsa `Delete`. Aadress lakkab kohe töötamast.

::: warning Kohtle linki nagu võtit
Igaüks, kes aadressi enda kätte saab, näeb samu dokumente koos sinu hindadega. Aadressi ei saa ära arvata, kuid seda saab edasi saata. Märgi ainult need dokumendiliigid, mida klient vajab, ja kustuta portaal, kui aadress satub valedesse kätesse.
:::

## Tarnija, kes on ühtlasi klient

Loo ta kummalgi vahekaardil üks kord. Kliendi vaates (`View`) kopeerib `Copy to` → `New Supplier` andmed üle. Tema kahte saldot hoitakse eraldi. Nende omavaheliseks tasaarvestamiseks vaata [Tarnijatele maksmine](/purchases/paying-suppliers/).
