---
title: "Stelle en produksiebestellings"
description: "Verkoop verskeie items as een bondel, en omskep materiaal in voltooide goedere."
sourceHash: "874ed90b192b"
---
Twee funksies hanteer items wat uit ander items bestaan. Hulle verskil op een manier: 'n **stel** is nooit self in voorraad nie, en 'n **produksiebestelling** maak 'n nuwe item wat wel in voorraad is.

| | Voorraadstel | Produksiebestelling |
|---|---|---|
| Wat dit is | 'n Bondel wat as een lyn verkoop word | 'n Rekord dat iets gemaak is |
| Het sy eie voorraadhoeveelheid | Nee | Ja: die voltooide item |
| Wanneer komponente die voorraad verlaat | Op die oomblik van verkoop | Op die oomblik van produksie |
| Goed vir | Geskenkstelle, beginnerspakke, bondels wat saamgestel word wanneer hulle verkoop word | Vervaardiging, samestelling vir voorraad, herverpakking |

## Voorraadstelle

### Skep 'n stel

Gaan na `Settings` → `Inventory Kits`, klik `New Inventory Kit`.

| Veld | Wat om in te voer |
|---|---|
| `Item code`, `Item name` | Hoe die stel op dokumente verskyn |
| `Unit Name` | Opsioneel |
| `Bill of materials` | Die voorraaditems in een stel en die hoeveelheid van elk |
| `Autofill`-velde | Verstekbeskrywing, verkoopprys en belastingkode |
| `Custom income account` | As die verkope van stelle na 'n ander rekening as `Inventory - sales` moet gaan |

### Verkoop 'n stel

Kies die stel in `Item` op 'n verkoopsfaktuur, bestelling of kwotasie. Die kliënt sien een lyn met een prys.

Agter die skerms verminder elke komponent se hoeveelheid met sy hoeveelheid per stel maal die aantal stelle wat verkoop is, en elke komponent se koste gaan na koste van verkope.

::: example
'n “Koffie-beginnerstel” bevat 1 meul en 2 sakke bone, en verkoop vir 90. Jy verkoop 3 stelle.

- Inkomste: 270.
- Voorraad: meule 3 minder, sakke bone 6 minder.
- Koste van verkope: 3 × die meul se eenheidskoste + 6 × die bone se eenheidskoste.
:::

Daar is geen samestellingstap nie en niks om vir die stel self te tel nie.

## Produksiebestellings

'n Produksiebestelling sê: “op hierdie datum het ons hierdie materiaal gebruik en soveel van daardie item gemaak”.

### Opstelling

1. Skep voorraaditems vir die materiaal en vir die voltooide produk.
2. Skakel `Production Orders` aan met `Customize`.

### Teken produksie aan

Klik `New Production Order`.

| Veld | Wat om in te voer |
|---|---|
| `Date` | Wanneer produksie voltooi is |
| `Reference` | Opsioneel |
| `Inventory Location` | Waar dit gebeur het. Materiaal word uit hierdie ligging geneem, en die voltooide goedere word daarin geplaas |
| `Description` | Opsioneel |
| `Finished item`, `Qty` | Wat jy gemaak het en hoeveel |
| `Bill of materials` | Elke materiaal en die **totale** hoeveelheid wat vir die hele lot gebruik is, nie per eenheid nie |
| `Add non-inventory cost into production` | Merk dit om koste by te voeg wat nie materiaal is nie. Elke lyn het 'n `Account` en 'n `Amount` |

### Wat dit doen

- Elke materiaal se hoeveelheid verminder.
- Die voltooide item se hoeveelheid vermeerder.
- Die koste van die materiaal, teen hul eenheidskoste op daardie datum, plus enige koste wat jy bygevoeg het, word die koste van die voltooide goedere.

::: example
Jy maak 100 flesse konfyt van 40 kg vrugte (eenheidskoste 2.00), 30 kg suiker (eenheidskoste 1.00) en 100 flesse (eenheidskoste 0.50). Jy voeg 60 se arbeid by.

| | Hoeveelheid | Eenheidskoste | Koste |
|---|--:|--:|--:|
| Vrugte | 40 | 2.00 | 80.00 |
| Suiker | 30 | 1.00 | 30.00 |
| Flesse | 100 | 0.50 | 50.00 |
| Arbeid (bygevoegde koste) | | | 60.00 |
| **100 flesse konfyt** | | | **220.00** |

Elke fles konfyt kos 2.20.
:::

### Arbeid en bokoste byvoeg

`Add non-inventory cost into production` skuif 'n bedrag uit 'n ander rekening na die koste van die voltooide goedere. In die voorbeeld word 60 gekrediteer teen die rekening wat jy kies, gewoonlik jou uitgawerekening vir lone, en dit word deel van `Inventory on hand`. Daardie loonkoste bereik dan die inkomstestaat as koste van verkope wanneer die konfyt verkoop word, nie as lone toe dit betaal is nie.

### Laat Koste Korreksie vir Voorraad daarna loop

Die koste van 'n voltooide item hang af van die eenheidskoste van sy materiaal, en die eenheidskoste van die voltooide item self word deur `Inventory Cost Correction` gestel. Laat dit loop nadat jy produksiebestellings ingevoer het. Dit hanteer kettings, waar een produksiebestelling se uitset 'n ander een se materiaal is. Sien [Voorraadkosteberekening](/inventory/costing/).

### Herstelwerk en verbeterings aan 'n item in voorraad

'n Produksiebestelling kan ook koste byvoeg by 'n item wat jy reeds het, sonder om meer daarvan te maak. Voer die item in as die `Finished item` met 'n `Qty` van 0. Lys die onderdele wat gebruik is in die `Bill of materials` en voeg arbeid by met `Add non-inventory cost into production`.

Die onderdele verlaat die voorraad. Hul koste, en die arbeid, word by die waarde van die voltooide item gevoeg. Sy hoeveelheid bly dieselfde, so sy gemiddelde koste styg.

::: example
'n Motorhandelaar hou elke motor wat te koop is as 'n voorraaditem, en onderdele ook as voorraaditems. Voordat 'n gebruikte motor verkoop word, sit die werkswinkel twee nuwe bande uit voorraad aan en bestee 80 aan arbeid. Die produksiebestelling het die motor as die voltooide item met 'n hoeveelheid van 0, twee bande in die staat van materiaal en 80 se bygevoegde koste. Die bande verlaat die voorraad, en die motor se koste styg met die koste van die bande plus 80. Wanneer die motor verkoop word, word daardie volle koste die koste van verkope.
:::

### Dinge om te weet

- Produksie word in een stap aangeteken. Daar is geen aparte stadium vir “werk in proses” nie: voer die produksiebestelling in wanneer die goedere klaar is.
- As die materiaal wat werklik gebruik is van die resep verskil, voer in wat werklik gebruik is.
- Om te herverpak, byvoorbeeld om 'n sak van 25 kg in sakkies van 1 kg te verdeel, gebruik 'n produksiebestelling: die materiaal is 1 sak en die voltooide item is 25 sakkies.

## Watter een moet ek gebruik?

- Jy hou voltooide goedere op die rak en wil weet hoeveel daar is: produksiebestelling.
- Jy stel die bondel eers saam wanneer dit bestel word: stel.
