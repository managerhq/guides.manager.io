---
title: "Laoarvestuse alused"
description: "Mis on laoartikkel, kuidas seda luua ning mis juhtub, kui sa seda ostad ja müüd."
sourceHash: "8b1343ea0c40"
---
Laoartikkel on füüsiline kaup, mida sa ostad või valmistad, hoiad laos ja müüd. Manager jälgib selle kohta kahte asja: **kui palju** sul seda on ja **mis see sulle maksma läks**.

Kasuta laoartikleid siis, kui sul on vaja teada koguseid või iga toote kasumit. Kui müüd ainult teenuseid või ostad kaupa ja kasutad selle kohe ära, ei ole laoartikleid vaja. Teenuste ja tasude jaoks, mille eest esitad arveid korduvalt, kasuta teenuste artikleid: vaata [Müügiarved](/sales/sales-invoices/).

## Põhimõte ühes lõigus

Kauba ostmine ei ole kulu. Sa vahetad raha kauba vastu ja kaup seisab sinu bilansis kontol `Inventory on hand`. Kui müüd artikli, juhtub kaks asja: müügihind on tulu (`Inventory - sales`) ja selle artikli omahind liigub kontolt `Inventory on hand` kuluks (`Inventory - cost`). Nende vahe on sinu brutokasum sellelt müügilt.

## Artikli loomine

Lülita `Inventory Items` sisse nupu `Customize` alt. Ava see ja klõpsa `New Inventory Item`.

| Väli | Mida see teeb |
|---|---|
| `Item code` | Valikuline. Laokood või SKU. Kuvatakse kujul „kood - nimi“. Ära kasuta seerianumbreid: iga ühik muutuks siis eraldi artikliks |
| `Item name` | Artikli nimetus dokumentidel |
| `Unit Name` | Valikuline: tk, karp, kg, meeter. Trükitakse koguste järele. Artiklil on üks ühik, seega osta, müü ja loe seda selles ühikus |
| `Valuation method` | Silt, mis näitab, millist meetodit sa kasutad. Kuidas Manager omahinda arvutab, vaata juhendist [Laoartiklite omahind](/inventory/costing/) |
| `Division` | Kui kasutad osakondi |
| `Control account` | Kui oled laoartiklite jaoks loonud kohandatud kontrollkontosid |
| `Reorder point` | Märgi, et määrata `Qty desired`: tase, mida soovid laos hoida. Manager ütleb siis, kui palju tuleb tellida |
| `Custom income account` | Märgi, et suunata selle artikli müük mõnele teisele kontole kui `Inventory - sales` |
| `Custom expense account` | Märgi, et suunata selle artikli müüdud kaupade kulu mõnele teisele kontole kui `Inventory - cost` |
| `Autofill` → `Line description` | Tekst, mis pannakse reale, kui artikkel valitakse |
| `Autofill` → `Purchases` → `Unit price` | Sinu tavaline ostuhind |
| `Autofill` → `Sales` → `Unit price` | Sinu tavaline müügihind |
| `Autofill` → `Tax Code` | Käibemaksu kood, mis pannakse reale |
| `Hide item name on printed documents` | Trükitakse ainult kood |
| `Inactive` | Peidab artikli, mida sa enam ei müü |

Kui muudad hiljem artikli automaatselt täidetavaid hindu või teksti, mõjutab see ainult uusi dokumente. Juba sisestatud dokumentides jäävad arvud samaks.

Uuel artiklil kogust ei ole. Kauba kohta, mis sul juba laos on, sisesta algsaldo: vaata [Algsaldod](/accountants/starting-balances/).

Kui lisad oma esimese artikli, ilmub kontoplaani neli kontot:

| Konto | Liik | Mida see sisaldab |
|---|---|---|
| `Inventory on hand` | Vara | Sulle kuuluva kauba soetusmaksumus |
| `Inventory - sales` | Tulu | Laoartiklite müük |
| `Inventory - cost` | Kulu | Müüdud artiklite omahind |
| `Negative inventory clearing` | Vara | Tavaliselt tühi. Vaata [Laoarvestuse probleemid](/inventory/troubleshooting/) |

## Kauba ostmine

Vali artikkel ostuarve real (või tasumise real, kui maksad kohe). Sisesta kogus ja hind, mille maksid.

Ost: 10 ühikut hinnaga 5.00:

| Konto | Deebet | Kreedit |
|---|--:|--:|
| Müügiks ostetud kaubad | 50.00 | |
| Maksmata ostuarved | | 50.00 |

Kulu veel ei teki.

## Kauba müümine

Vali artikkel müügiarve real (või laekumise real, kui müüd sularaha eest). Sisesta kogus ja müügihind.

Müük: 4 ühikut hinnaga 12.00, mille omahind oli 5.00 ühiku kohta:

| Konto | Deebet | Kreedit |
|---|--:|--:|
| Laekumata müügiarved | 48.00 | |
| Kaubamüügi tulud | | 48.00 |
| Müüdud kaupade kulud | 20.00 | |
| Müügiks ostetud kaubad | | 20.00 |

Brutokasum: 28.00. Teist reapaari ei sisesta sa kunagi ise. Manager lisab need, kasutades artikli ühiku omahinda müügi kuupäeval.

::: warning Kaks asja, mida pead tegema, et see toimiks
**1. Anna Managerile teada, millal kaup füüsiliselt saabub ja lahkub.** Arve muudab seda, kellele kaup kuulub. Sinu riiulile või riiulilt ära liigutab see kauba ainult siis, kui märgid ruudu `Also acts as goods receipt` (ostuarved) või `Also acts as delivery note` (müügiarved) või sisestad eraldi kauba sissetulekud ja saatelehed. Vaata [Kogused, mida Manager jälgib](/inventory/quantities/).

**2. Hoia ühikute omahinnad ajakohased.** Müügi kulu tuleb artikli ühiku omahinnast ja ühikute omahinnad uuenevad siis, kui käivitad toimingu `Inventory Cost Correction`. Kui artiklil ühiku omahinda ei ole, kirjendatakse selle müügid nullkuluga. Vaata [Laoartiklite omahind](/inventory/costing/).
:::

## Tagastused ja vahetused

Kaup, mille tagastab klient, kellele esitasid arve, kirjendatakse [müügi-kreeditarvega](/sales/credit-notes/). Kaup, mille saadad tagasi tarnijale, kes esitas sulle arve, kirjendatakse [ostu-kreeditarvega](/purchases/debit-notes/).

Kui arvet ei ole, sest kauba eest maksti kohe, saad vahetuse kirjendada ühe dokumendiga. Pane iga artikkel eraldi reale ja sisesta tagastatavale artiklile **negatiivne** kogus.

| Kes | Dokument | Positiivne kogus | Negatiivne kogus |
|---|---|---|---|
| Klient vahetab artikli | Laekumine | Artikkel, mille klient kaasa võtab | Artikkel, mille klient tagasi toob |
| Sina vahetad artikli tarnija juures | Tasumine | Artikkel, mille saad | Artikkel, mille tagasi saadad |

Kasuta tagastatava artikli puhul sama hinda ja käibemaksu koodi nagu algsel müügil või ostul. Kogusumma on hinnavahe. Negatiivne kogusumma tähendab, et raha liigub vastupidises suunas: laekumise puhul maksad kliendile raha tagasi.

::: example
Klient, kes maksis lambi eest sularahas 195, toob selle tagasi ja võtab asemele lambikomplekti hinnaga 87. Sisesta kahe reaga laekumine: lambikomplekt, kogus 1, hind 87, ning lamp, kogus −1, hind 195. Kogusumma on −108 ehk summa, mille annad tagasi. Lampe tuleb üks juurde ja lambikomplekte jääb üks vähemaks.
:::

Kasuta kliendi puhul laekumist ja tarnija puhul tasumist, mitte vastupidi. Laekumine käsitleb oma ridu müükidena, seega tagastatud artikkel pöörab tagasi tulu ja müüdud kaupade kulu. Tasumine käsitleb oma ridu ostudena, seega tagastatud artikkel läheb kontolt `Inventory on hand` välja hinnaga, mille sisestad.

## Vahekaardi „Laoartiklid“ lugemine

Loend algab nende veergudega:

| Veerg | Tähendus |
|---|---|
| `Item name` | |
| `Qty owned` | Kui palju sulle kuulub |
| `Average cost` | `Total cost` ÷ `Qty owned` |
| `Total cost` | Mis sulle kuuluv kaup sulle maksma läks. Selle veeru kogusumma on sinu `Inventory on hand` |

Koguseveerge on veel palju. Lisa need nupuga `Edit columns`. Neid kõiki selgitab juhend [Kogused, mida Manager jälgib](/inventory/quantities/).

Klõpsa mis tahes arvul, et näha selle taga olevaid tehinguid.

## Lihtne seadistus, mis toimib

Väikesele poele või kauplejale, kes saatelehti ega kauba sissetulekuid ei vaja:

1. Lülita sisse `Inventory Items`, `Suppliers`, `Purchase Invoices` ning, kui müüd arvega ja maksetähtajaga, ka `Customers` ja `Sales Invoices`.
2. Märgi ostuarvete jaoks `Form Defaults` all ruut `Also acts as goods receipt`. Märgi müügiarvete jaoks `Form Defaults` all ruut `Also acts as delivery note`.
3. Loo oma artiklid koos müügihindadega.
4. Sisesta ostud ja müügid siis, kui need toimuvad.
5. Kord kuus või enne kasumi vaatamist käivita `Inventory Cost Correction`.
6. Loe aeg-ajalt oma kaup üle ja kanna vahe maha. Vaata [Asukohad, ümberkanded ja mahakandmised](/inventory/locations-and-write-offs/).

## Aruanded

| Aruanne | Mida see näitab |
|---|---|
| `Inventory Value Summary` | Iga artikli kohta perioodi jooksul: algväärtus, ostud, tootmine, korrigeerimised, müüdud kaupade kulu, lõppväärtus |
| `Inventory Quantity Summary` | Sama ühikutes |
| `Inventory Profit Margin` | Iga artikli müük, müüdud kaupade kulu, kasum ja marginaal |
| `Inventory Price List` | Sinu müügihinnad |
| `Inventory Quantity by Location` | Laos olev kogus igas asukohas |
