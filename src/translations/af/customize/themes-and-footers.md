---
title: "Temas en voetskrifte"
description: "Verander hoe fakture en ander dokumente lyk, en voeg teks soos bankbesonderhede en voorwaardes onderaan by."
sourceHash: "6bffc3093548"
---
Drie dinge bepaal hoe 'n gedrukte dokument lyk:

| Wat | Bepaal | Moeite |
|---|---|---|
| Besigheidsbesonderhede | Jou naam, adres en logo bo-aan | 'n Minuut |
| Voetskrifte | Teks onderaan: betalingsbesonderhede, voorwaardes, notas | 'n Paar minute |
| Temas | Die hele uitleg | Meer. Vereis HTML, of hulp |

Die meeste besighede het net die eerste twee nodig.

## Besigheidsbesonderhede

`Settings` → `Business Details`. Voer jou naam en adres in, en voeg jou logo by in `Image`. Hulle verskyn op elke dokument.

## Voetskrifte

'n Voetskrif is 'n blok teks wat onderaan 'n dokument gedruk word. Tipiese voetskrifte:

- Bankrekeningbesonderhede vir betaling
- Betalingsvoorwaardes en die beleid oor boetes vir laat betaling
- 'n Dankie-boodskap
- Regsteks wat jou land op fakture vereis

### Skep 'n voetskrif

1. Gaan na `Settings` → `Footers`.
2. Kies die soort dokument: verkoopsfakture, verkoopskwotasies, aankoopsbestellings, betaalstrokies ensovoorts. Elke soort het sy eie lys.
3. Klik `New Footer`.
4. Voer 'n `Name` vir jou eie verwysing in, en die `Content`.

`Content` kan gewone teks of HTML wees. Die vorm lys samevoegingsetikette wat jy kan invoeg: plekhouers wat met waardes uit die dokument vervang word wanneer dit gedruk word.

Gewone teks behou sy reëlbreuke. HTML gee jou beheer oor die voorkoms:

| Jy wil hê | Inhoud |
|---|---|
| Voorwaardes in klein grys druk | `<span style="font-size: 8px; color: #999999">Payment is due upon presentation of invoice.</span>` |
| 'n Leë blokkie vir 'n handtekening | `<div style="border: 1px solid #000; width: 200px; height: 40px"></div>` |

Gebruik 'n voetskrif vir teks wat op elke dokument dieselfde is, soos bankbesonderhede en voorwaardes. Gebruik 'n [pasgemaakte veld](/customize/custom-fields/) vir iets wat van een dokument na die volgende verander. Sit geformateerde teks in 'n voetskrif, nie in 'n beskrywing of 'n pasgemaakte teksveld nie: dié word gedruk soos dit getik is, sodat HTML daar as kode verskyn.

### Gebruik 'n voetskrif

Kies dit op 'n dokument in die `Footers`-veld. Jy kan meer as een kies: hulle word een na die ander gedruk.


Om 'n voetskrif op elke nuwe dokument van daardie soort te hê, stel dit in `Form Defaults` op die oortjie: maak `Sales Invoices` oop, klik `Form Defaults`, kies die voetskrif, klik `Update`.

### Prente in voetskrifte

Om 'n prent in te sluit, soos 'n handtekening of 'n QR-kode vir betaling, moet dit as 'n Base64-`<img>`-etiket in die voetskrif se HTML ingebed word.

## Titels

Elke dokumentsoort het 'n `Custom title`-merkblokkie. Merk dit om die verstekopskrif te vervang: “Belastingfaktuur” in plaas van “Faktuur”, “Pro forma” vir 'n kwotasie.

## Temas

'n Tema vervang die standaarduitleg van dokumente met jou eie ontwerp.

### Kry 'n klaargemaakte tema

Maak `Extensions` op die boonste balk oop en soek die tema-uitbreiding. Dit bied ontwerpe wat jy kan installeer sonder om enigiets te skryf. Sien [Uitbreidings](/customize/extensions/).

### Skep jou eie

1. Gaan na `Settings` → `Themes` en klik `New Theme`.
2. Gee dit 'n `Name`.
3. `Template` bevat die ontwerp. 'n Nuwe tema begin met 'n werkende raamwerk.

'n Tema is 'n volledige HTML-bladsy met sy eie style en skrip. Wanneer 'n dokument gewys word, laai die bladsy die dokument se data en lê dit uit. Die raamwerk se kommentaar beskryf die data en stel voor dat jy die raamwerk aan 'n KI-assistent gee, saam met 'n beskrywing van die ontwerp wat jy wil hê. Dit is 'n praktiese manier om 'n tema te kry sonder om HTML te leer.

Temas uit ouer weergawes, geskryf in die Liquid-sjabloontaal (herkenbaar aan etikette soos `{{ business.name }}`), werk steeds, maar nuwe temas behoort die huidige formaat te gebruik.

### Pas 'n tema toe

- Op een dokument: merk `Custom theme` en kies dit.
- Op elke nuwe dokument van 'n soort: stel dit in `Form Defaults` op daardie oortjie.

'n Tema het nie sy eie voorskou nie. Hou 'n dokument wat die tema gebruik in 'n tweede blaaieroortjie oop en herlaai dit ná elke verandering.

## Wat op die dokument verskyn

Baie dinge op 'n gedrukte dokument word deur merkblokkies op die dokument self beheer, nie deur die tema nie:

| Merkblokkie | Effek |
|---|---|
| `Column` → `Line number`, `Description`, `Discount` | Wys daardie kolomme |
| `Show tax amount column` | Wys die belasting per lyn |
| `Show item images` | Wys die item se prent op elke lyn |
| `Hide` → `Due date`, `Balance due` | Laat dié weg |
| `Total amount in base currency` | Voeg 'n totaal in jou eie geldeenheid by op fakture in buitelandse valuta |
| `Hide item name on printed documents` (op die item) | Druk slegs die itemkode |

Stel dié wat jy altyd wil hê in `Form Defaults`.

Datum- en getalformate kom van `Settings` → `Date & Number Format`.
