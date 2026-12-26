---
title: "Grondbeginsels van voorraad"
description: "Wat 'n voorraaditem is, hoe om een te skep, en wat gebeur wanneer jy dit koop en verkoop."
sourceHash: "8b1343ea0c40"
---
'n Voorraaditem is iets fisies wat jy koop of maak, aanhou en verkoop. Manager hou twee dinge daarvan by: **hoeveel** jy het, en **wat dit jou gekos het**.

Gebruik voorraaditems wanneer jy hoeveelhede of die wins op elke produk moet ken. As jy net dienste verkoop, of goedere koop en dit dadelik gebruik, het jy dit nie nodig nie. Vir dienste en fooie wat jy herhaaldelik faktureer, gebruik nie-voorraaditems: sien [Verkoopsfakture](/sales/sales-invoices/).

## Die idee in een paragraaf

Om voorraad te koop is nie 'n uitgawe nie. Jy ruil geld vir goedere, en die goedere staan op jou balansstaat in `Inventory on hand`. Wanneer jy 'n item verkoop, gebeur twee dinge: die verkoopprys is inkomste (`Inventory - sales`), en die koste van daardie item skuif van `Inventory on hand` na 'n uitgawe (`Inventory - cost`). Die verskil is jou bruto wins op die verkoop.

## Skep 'n item

Skakel `Inventory Items` aan met `Customize`. Maak dit oop en klik `New Inventory Item`.

| Veld | Wat dit doen |
|---|---|
| `Item code` | Opsioneel. 'n Voorraadkode of SKU. Word gewys as “kode - naam”. Moenie reeksnommers gebruik nie: elke eenheid sou 'n aparte item word |
| `Item name` | Wat die item op dokumente genoem word |
| `Unit Name` | Opsioneel: stuk, boks, kg, meter. Word ná hoeveelhede gedruk. 'n Item het een eenheid, so koop, verkoop en tel dit in daardie eenheid |
| `Valuation method` | 'n Etiket wat aanteken watter metode jy gebruik. Sien [Voorraadkosteberekening](/inventory/costing/) vir hoe Manager koste bereken |
| `Division` | As jy afdelings gebruik |
| `Control account` | As jy pasgemaakte kontrolerekeninge vir voorraad geskep het |
| `Reorder point` | Merk dit om `Qty desired` te stel: die vlak wat jy wil handhaaf. Manager sê dan vir jou hoeveel om te bestel |
| `Custom income account` | Merk dit om verkope van hierdie item na 'n ander rekening as `Inventory - sales` te stuur |
| `Custom expense account` | Merk dit om die koste van verkope daarvan na 'n ander rekening as `Inventory - cost` te stuur |
| `Autofill` → `Line description` | Teks wat op 'n lyn geplaas word wanneer die item gekies word |
| `Autofill` → `Purchases` → `Unit price` | Jou gewone aankoopprys |
| `Autofill` → `Sales` → `Unit price` | Jou gewone verkoopprys |
| `Autofill` → `Tax Code` | Die belastingkode wat op die lyn geplaas word |
| `Hide item name on printed documents` | Druk net die kode |
| `Inactive` | Versteek 'n item wat jy nie meer verkoop nie |

As jy 'n item se outovul-pryse of -teks later verander, raak dit net nuwe dokumente. Dokumente wat jy reeds ingevoer het, behou hul syfers.

'n Nuwe item het geen hoeveelheid nie. Vir voorraad wat jy reeds het, voer 'n beginsaldo in: sien [Beginsaldo's](/accountants/starting-balances/).

Wanneer jy jou eerste item byvoeg, verskyn vier rekeninge in jou tabel van rekeninge:

| Rekening | Soort | Bevat |
|---|---|---|
| `Inventory on hand` | Bate | Die koste van voorraad wat jy besit |
| `Inventory - sales` | Inkomste | Verkope van voorraaditems |
| `Inventory - cost` | Uitgawe | Die koste van die items wat jy verkoop het |
| `Negative inventory clearing` | Bate | Gewoonlik leeg. Sien [Voorraadprobleme](/inventory/troubleshooting/) |

## Koop voorraad

Kies die item op die lyn van 'n aankoopsfaktuur (of 'n betaling, as jy op die plek betaal). Voer die hoeveelheid in en die prys wat jy betaal het.

'n Aankoop van 10 eenhede teen 5.00:

| Rekening | Debiet | Krediet |
|---|--:|--:|
| Voorraad op hande | 50.00 | |
| Rekeninge betaalbaar | | 50.00 |

Nog geen uitgawe nie.

## Verkoop voorraad

Kies die item op die lyn van 'n verkoopsfaktuur (of 'n kwitansie, vir 'n kontantverkoop). Voer die hoeveelheid en die verkoopprys in.

'n Verkoop van 4 eenhede teen 12.00, wat elk 5.00 gekos het:

| Rekening | Debiet | Krediet |
|---|--:|--:|
| Rekeninge ontvangbaar | 48.00 | |
| Voorraad - verkope | | 48.00 |
| Voorraad - Koste | 20.00 | |
| Voorraad op hande | | 20.00 |

Bruto wins: 28.00. Jy tik nooit die tweede paar lyne self in nie. Manager voeg hulle by, met die item se eenheidskoste op die datum van die verkoop.

::: warning Twee dinge wat jy moet doen sodat dit werk
**1. Sê vir Manager wanneer goedere fisies aankom en vertrek.** 'n Faktuur verander wie die goedere besit. Dit skuif hulle nie op of van jou rak af nie, tensy jy `Also acts as goods receipt` (aankoopsfakture) of `Also acts as delivery note` (verkoopsfakture) merk, of aparte goedere-ontvangste en afleweringsnotas invoer. Sien [Die hoeveelhede wat Manager byhou](/inventory/quantities/).

**2. Hou eenheidskoste op datum.** Die koste van 'n verkoop kom van die item se eenheidskoste, en eenheidskoste word bygewerk wanneer jy `Inventory Cost Correction` laat loop. As 'n item geen eenheidskoste het nie, word sy verkope met 'n koste van nul aangeteken. Sien [Voorraadkosteberekening](/inventory/costing/).
:::

## Terugsendings en omruilings

Goedere wat terugkom van 'n kliënt wat jy gefaktureer het, word met 'n [kredietnota](/sales/credit-notes/) aangeteken. Goedere wat jy terugstuur na 'n verskaffer wat jou gefaktureer het, word met 'n [debietnota](/purchases/debit-notes/) aangeteken.

Wanneer daar geen faktuur betrokke is nie, omdat die goedere op die plek betaal is, kan jy 'n omruiling in een dokument aanteken. Gee elke item sy eie lyn, en voer 'n **negatiewe** hoeveelheid in vir die item wat teruggebring word.

| Wie | Dokument | Positiewe hoeveelheid | Negatiewe hoeveelheid |
|---|---|---|---|
| 'n Kliënt ruil 'n item om | Kwitansie | Die item wat die kliënt neem | Die item wat die kliënt terugbring |
| Jy ruil 'n item by 'n verskaffer om | Betaling | Die item wat jy kry | Die item wat jy terugstuur |

Gebruik dieselfde prys en belastingkode op die teruggestuurde item as op die oorspronklike verkoop of aankoop. Die totaal is die prysverskil. 'n Negatiewe totaal beteken die geld gaan die ander kant toe: op 'n kwitansie betaal jy die kliënt terug.

::: example
'n Kliënt wat 195 kontant vir 'n lamp betaal het, bring dit terug en neem eerder 'n lampstel wat 87 kos. Voer 'n kwitansie met twee lyne in: lampstel, hoeveelheid 1, prys 87, en lamp, hoeveelheid −1, prys 195. Die totaal is −108, die bedrag wat jy teruggee. Lampe vermeerder met een en lampstelle verminder met een.
:::

Gebruik 'n kwitansie vir 'n kliënt en 'n betaling vir 'n verskaffer, nie andersom nie. 'n Kwitansie hanteer sy lyne as verkope, so die teruggestuurde item keer inkomste en koste van verkope om. 'n Betaling hanteer sy lyne as aankope, so die teruggestuurde item kom uit `Inventory on hand` teen die prys wat jy invoer.

## Lees die oortjie Voorraaditems

Die lys begin met hierdie kolomme:

| Kolom | Betekenis |
|---|---|
| `Item name` | |
| `Qty owned` | Hoeveel jy besit |
| `Average cost` | `Total cost` ÷ `Qty owned` |
| `Total cost` | Wat die voorraad wat jy besit jou gekos het. Die totaal van hierdie kolom is jou `Inventory on hand` |

Daar is nog baie meer hoeveelheidskolomme. Voeg hulle by met `Edit columns`. Hulle word almal verduidelik in [Die hoeveelhede wat Manager byhou](/inventory/quantities/).

Klik op enige syfer om die transaksies daaragter te sien.

## 'n Eenvoudige opstelling wat werk

Vir 'n klein winkel of handelaar wat nie afleweringsnotas of goedere-ontvangste nodig het nie:

1. Skakel `Inventory Items`, `Suppliers`, `Purchase Invoices` aan, en ook `Customers` en `Sales Invoices` as jy op krediet verkoop.
2. Merk `Also acts as goods receipt` in `Form Defaults` vir aankoopsfakture. Merk `Also acts as delivery note` in `Form Defaults` vir verkoopsfakture.
3. Skep jou items met verkooppryse.
4. Voer aankope en verkope in soos hulle gebeur.
5. Laat `Inventory Cost Correction` een keer per maand loop, of voordat jy na wins kyk.
6. Tel jou voorraad so nou en dan, en skryf die verskil af. Sien [Liggings, oorplasings en afskrywings](/inventory/locations-and-write-offs/).

## Verslae

| Verslag | Wys |
|---|---|
| `Inventory Value Summary` | Vir elke item oor 'n tydperk: openingswaarde, aankope, produksie, aanpassings, koste van verkope, sluitingswaarde |
| `Inventory Quantity Summary` | Dieselfde in eenhede |
| `Inventory Profit Margin` | Verkope, koste van verkope, wins en marge vir elke item |
| `Inventory Price List` | Jou verkooppryse |
| `Inventory Quantity by Location` | Hoeveelheid voorhande by elke ligging |
