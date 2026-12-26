---
title: "Lyste en grootmaatgereedskap"
description: "Kies kolomme, stel verstekwaardes vir nuwe rekords, voer uit na 'n sigblad, en skep, verander of skrap baie rekords tegelyk."
sourceHash: "38eaa623057d"
---
Vier klein knoppies regs onder elke lys doen baie werk: `Edit columns`, `Form Defaults`, `Batch Operations` en `Copy to clipboard`.

## Wysig kolomme

Elke lys kan baie meer kolomme wys as wat dit aanvanklik doen.

1. Klik `Edit columns`.
2. Merk die kolomme wat gewys moet word. Sleep hulle om die volgorde te verander.
3. Klik `Update`.

Pasgemaakte velde word as kolomme aangebied. So ook 'n `Timestamp`-kolom wat wys wanneer elke rekord laas verander is.

Die keuse word vir daardie oortjie gestoor.

## Soek

Die `Search`-blokkie versteek rye wat nie bevat wat jy tik nie. Dit soek in die teks van elke kolom wat gewys word: name, verwysings, beskrywings, bedrae. 'n Reël onder die lys sê hoeveel rye versteek is, met 'n skakel om die soektog uit te vee.

Hoe dit pas:

- Tik verskeie woorde om die resultaat te verfyn. 'n Ry moet almal bevat, in enige volgorde: “bob ware” en “ware bob” vind albei “Bob's Hardware”.
- Dele van woorde pas ook, en hoof- en kleinletters maak geen verskil nie.
- Getalle en datums word as teks vergelyk. “55” vind faktuur 55, en ook 'n saldo van 1,550.00.
- Aanhalingstekens het geen spesiale betekenis nie. Los hulle uit.
- Die hele lys word deursoek, nie net die bladsy waarop jy is nie.
- Slegs kolomme wat gewys word, word deursoek. Om volgens iets anders te soek, voeg eers sy kolom by met `Edit columns`.
- Kolomtotale onderaan verander na die totaal van die rye wat gevind is.

::: example
'n Kliënt vra oor iets wat hy vroeg in 2015 gekoop het. Soek op `Sales Invoices` na sy naam en “2015” saam om net daardie fakture te sien.
:::

## Sorteer

Klik 'n kolomopskrif om die lys volgens daardie kolom te sorteer. Klik weer daarop om die volgorde om te keer.

Sorteer en soek werk saam: sorteer eers en soek dan, of andersom, en albei bly van krag. `Copy to clipboard` en die bondelbewerkings gebruik die lys soos jy dit verfyn het.

## Stap deur rekords

Wanneer jy 'n rekord met `View` uit 'n lys oopmaak, neem pyltjies regs bo op die aansigskerm jou na die eerste, vorige, volgende en laaste rekord van daardie lys, sonder om daarheen terug te gaan. Tussen die pyltjies sien jy waar jy is, byvoorbeeld 5 / 51.

Die pyltjies volg die lys soos dit was toe jy dit verlaat het, met jou soektog en sorteervolgorde. Soek na 'n kliënt op `Sales Invoices`, maak die eerste faktuur oop, en stap net deur daardie kliënt se fakture.

Vir meer presiese filters, gebruik 'n [gevorderde navraag](/reports/custom-reports/).

## Vorm Standaard

`Form Defaults` bepaal waarmee 'n nuwe rekord op daardie oortjie begin. Klik dit, vul die vorm in soos 'n nuwe rekord moet lyk, en klik `Update`. `Reset` vee die verstekwaardes uit.

Die nuttigste verstekwaardes:

| Oortjie | Verstek |
|---|---|
| `Sales Invoices` | `Automatic reference` gemerk; jou gewone terme by `Due date`; 'n voetskrif met betalingsbesonderhede; `Also acts as delivery note` as jy nie afleweringsnotas gebruik nie |
| `Purchase Invoices` | `Also acts as goods receipt` as jy nie goedere-ontvangste gebruik nie |
| `Sales Quotes` | `Automatic reference`; `Valid for` dae |
| `Receipts`, `Payments` | Jou hoofbankrekening |
| Enige dokument | 'n `Custom theme`; waardes vir pasgemaakte velde |

Verstekwaardes raak slegs nuwe rekords. Om bestaandes te verander, gebruik `Batch Update`.

Dinge om te weet:

- `Form Defaults` is op lyste van rekords sowel as dokumente: `Customers`, `Suppliers`, `Inventory Items` ensovoorts.
- 'n Datum kan nie 'n verstekwaarde wees nie. Nuwe rekords begin met vandag se datum.
- `Clone` en `Copy to` dra die inhoud van die oorspronklike dokument oor, wat dan die plek van die verstekwaardes inneem.

### Verwysingsnommers

Die `Reference`-veld op 'n dokument aanvaar enige teks: jou eie nommer, 'n tjeknommer, die verskaffer se faktuurnommer. Merk eerder `Automatic reference`, en Manager vul die nommer in wanneer jy `Create` klik.

Die outomatiese nommer is een meer as die hoogste nommer wat reeds op daardie soort dokument gebruik is. Om die hoogste te vind, kyk Manager net na die syfers in elke bestaande verwysing en ignoreer letters en leestekens.

::: warning Voorvoegsels en outomatiese nommers meng nie
As jou laaste faktuur as “INV2018-45” ingetik is, lees Manager dit as 201845, en die volgende outomatiese nommer is 201846. Gebruik gewone nommers op enige soort dokument wat jy outomaties nommer.
:::

Elke soort dokument het sy eie reeks. Jy kan verkoopsfakture outomaties nommer en steeds verskaffers se eie nommers op aankoopsfakture intik.

Om 'n reeks by 'n bepaalde nommer te begin, tik daardie nommer op die eerste dokument en merk `Automatic reference` van die tweede een af.

## Kopieer na knipbord

`Copy to clipboard` kopieer die lys soos dit gewys word, met jou kolomme, soektog en sortering, sodat jy dit in 'n sigblad kan plak. Dit is hoe jy uit Manager uitvoer. Dit werk op elke lys en elke verslag.

## Groep Operasies

Die `Batch Operations`-aftreklys bied:

| Bewerking | Doen |
|---|---|
| `Batch Create` | Skep baie rekords uit sigbladrye |
| `Batch Update` | Verander baie bestaande rekords uit sigbladrye |
| `Batch Recode` | Verander een veld na dieselfde waarde op baie rekords. Om lyne van kwitansies en betalings na 'n ander rekening te skuif, sien `Find & recode` in [Kwitansies en betalings](/banking/receipts-and-payments/) |
| `Batch Delete` | Skrap die rekords wat jy merk |
| `Batch View` | Wys baie dokumente op een bladsy, om te druk |

::: warning Maak eers 'n rugsteun
Bondelbewerkings verander baie op een slag en daar is geen enkele ontdoen nie. Maak 'n [rugsteun](/admin/backup/) voor 'n groot bondel.
:::

### Bondel Skep

Gebruik dit om kliënte, verskaffers, voorraaditems, openingsfakture of enigiets anders wat jy in 'n sigblad het, in te voer.

1. Kies `Batch Operations` → `Batch Create` op die oortjie.
2. Klik `Copy to clipboard`. Dit kopieer die **kolomopskrifte** wat Manager verwag.
3. Plak dit in 'n sigblad. Jy kry een opskrif per veld.
4. Vul 'n ry per rekord in. Los kolomme wat jy nie nodig het nie, leeg.
5. Kies die opskrifte en jou rye, kopieer hulle en plak hulle in die blokkie in Manager.
6. Klik `Next`. Manager wys wat dit verstaan het.
7. Gaan dit na en klik dan `Batch Create`.

Wenke:

- Waar 'n kolom na 'n ander rekord verwys, soos die kliënt op 'n faktuur, kan jy die rekord se **naam of kode** tik.
- Nie seker wat 'n kolom verwag nie? Skep een rekord met die hand met alles ingevul, maak dan `Batch Update` oop en kopieer dit uit. Daardie ry is jou model.
- Hou die opskrifry presies soos Manager dit gegee het.
- Probeer eers drie rye.
- Datums en getalle moet in die formaat wees wat onder `Settings` → `Date & Number Format` gestel is.

### Bondel Opdateeer

Dieselfde heen-en-terugreis, maar met bestaande data as beginpunt.

1. Kies `Batch Update`. Verfyn eers die lys met `Search` of 'n gevorderde navraag as jy net sommige rekords wil hê.
2. `Copy to clipboard` kopieer die rekords met al hul velde, insluitend 'n sleutelkolom wat elke rekord identifiseer.
3. Plak dit in 'n sigblad en verander wat jy moet. **Moenie die sleutelkolom verander of skrap nie**, en behou al die ander kolomme, selfs dié wat jy nie verander nie. Jy mag die rye skrap wat jy nie wil verander nie.
4. Kopieer alles terug, `Next`, gaan dit na, `Batch Update`.

Tipiese gebruike: nuwe verkooppryse vir alle items; 'n kontrolerekening vir baie kliënte; om `Also acts as delivery note` op elke vorige faktuur te merk.

`Batch Update` kan nie rekords byvoeg nie, want 'n nuwe ry het geen sleutel nie. Gebruik `Batch Create` daarvoor.

### Grootmaat herkodering

Stel een veld op een waarde vir elke rekord wat jy kies. Tipiese gebruik: om transaksies van een rekening na 'n ander te skuif wanneer jy twee rekeninge saamvoeg.

### Bondel Verwyder

Merk die rekords en bevestig. Rekords wat deur die [sluitdatum](/accountants/lock-date/) beskerm word, en rekords waarvan ander rekords afhang, kan nie geskrap word nie.

Tipiese gebruike: om 'n bankstaat te verwyder wat twee keer of in die verkeerde rekening ingevoer is, en om voorbeeldrekords uit te vee. Gebruik eers `Search` sodat net die rye wat jy wil skrap, gelys word.

### Besigtig Bondel

Wys die gekose dokumente een na die ander op 'n enkele bladsy. Druk die bladsy om hulle almal te druk: 'n maand se fakture, 'n betaallopie se betaalstrokies, die dag se afleweringsnotas. Om een PDF van die hele klomp te kry, druk en kies jou rekenaar se drukker “Stoor as PDF”.

::: example
'n Kliënt het opgehou betaal. Soek op `Sales Invoices` na sy naam, kies `Batch View`, merk die agterstallige fakture, en druk een stel afskrifte om saam met jou herinnering te stuur.
:::

## Kloon en Kopieer na

Op 'n dokument se aansigskerm:

- `Clone` begin 'n nuwe dokument van dieselfde soort met dieselfde inhoud.
- `Copy to` begin 'n dokument van 'n ander soort daaruit: kwotasie na bestelling, bestelling na faktuur, faktuur na kredietnota, faktuur na kwitansie, enige dokument na 'n herhalende transaksie.

Nie een van die twee stoor iets voordat jy `Create` klik nie, dus kan jy eers die nuwe dokument verander.

'n Kloon kopieer alles behalwe die verwysing. Die verwysing begin leeg, of as `Automatic reference` as dit jou vormverstek is, sodat 'n kloon nooit die oorspronklike se nommer herhaal nie. Gaan die datum na voordat jy stoor.

`Copy to` lys slegs soorte dokumente waarvan die oortjie aangeskakel is. Wanneer items van 'n verkoopsdokument na 'n aankoopsdokument gekopieer word, of andersom, gaan die pryse en rekeninge op die nuwe dokument na.

Verslae het ook `Clone`. Dit kopieer die verslag se verstellings, nie sy syfers nie: kloon die vorige tydperk se verslag en verander die datums.

## Berekeninge in getalvelde

Getalvelde op vorms, soos `Qty`, `Unit price` en `Amount`, aanvaar 'n berekening in die plek van 'n getal. Tik `3*12.5`, `1200/12` of `(40+25)*2` en Manager gebruik die resultaat. Gebruik `+`, `-`, `*`, `/` en hakies, en geen gelykaanteken nie.

Totale op die vorm word bygewerk terwyl jy tik. As die berekening nie volledig of nie geldig is nie, word die veld as 'n fout gemerk totdat jy dit regmaak. Slegs die resultaat word gestoor: wanneer jy die rekord later wysig, sien jy die getal, nie die berekening nie.

## Aanhangsels

Op die aansigskerm van 'n dokument, en van rekords soos kliënte, verskaffers en voorraaditems, kan jy lêers aanheg: 'n geskandeerde rekening, 'n getekende kontrak, 'n foto van 'n kwitansie.

- Om een by te voeg, klik `New Attachment` onderaan die aansigskerm en kies die lêer, of sleep die lêer na daardie area.
- Klik 'n aanhangsel se naam om dit oop te maak. As jy dit van die rekord verwyder, raak dit nie die oorspronklike lêer op jou rekenaar nie.
- `Attachments` regs bo in die besigheid lys elke aangehegte lêer met die rekord waaraan dit behoort. Gebruik `Edit` daar om een te hernoem.
- Wanneer jy 'n dokument [e-pos](/customize/email/), kan jy sy aanhangsels saamstuur.

Aangehegte lêers word apart van die res van jou besigheidsdata gestoor. Merk `Attachments` wanneer jy 'n [rugsteun](/admin/backup/) maak, anders word hulle uitgelaat.

## Vouers

Party lêers behoort nie by enige enkele transaksie nie: die jaar se belastingopgawe, 'n huurkontrak, 'n versekeringspolis. 'n Vouer is 'n plek om hulle aan te heg.

Skakel die `Folders`-oortjie aan met `Customize`, klik `New Folder` en gee dit 'n `Description`, soos “Belastingdokumente 2025”. Maak dan die vouer oop met `View` en heg lêers aan soos by enige ander rekord.

'n Vouer het geen uitwerking op jou rekeninge nie. Om meer oor elke vouer aan te teken, voeg 'n [pasgemaakte veld](/customize/custom-fields/) by wat op vouers geplaas is en wys dit as 'n kolom.
