---
title: "Aankoopsfakture"
description: "Voer die fakture in wat verskaffers vir jou stuur, sodat die uitgawe op die regte datum tel en jy weet wat jy skuld."
sourceHash: "508da6b0f6c5"
---
'n Aankoopsfaktuur is 'n faktuur van 'n verskaffer wat jy later sal betaal. Jy skep dit nie: die verskaffer doen dit. Jy voer dit in Manager in sodat jou boeke die uitgawe en die skuld wys.

::: note Dadelik betaal? Jy het nie 'n aankoopsfaktuur nodig nie
As jy betaal wanneer jy koop, is daar geen skuld om aan te teken nie. Voer eerder 'n betaling in en kies die uitgawerekening of die item op die lyn daarvan: sien [Die keuse van die rekening](/banking/receipts-and-payments/#choosing-the-account). Die uitsondering is 'n aankoop met terughoudingsbelasting, wat 'n faktuur moet wees selfs al word dit dadelik betaal.
:::

Skakel `Suppliers` en `Purchase Invoices` aan met `Customize`.

## Voer 'n aankoopsfaktuur in

Maak `Purchase Invoices` oop en klik op `New Purchase Invoice`.

| Veld | Wat om in te voer |
|---|---|
| `Issue date` | Die datum wat op die verskaffer se faktuur gedruk is |
| `Due date` | `Immediate`, `Net` 'n aantal dae, of `By` 'n datum |
| `Reference` | Die verskaffer se faktuurnommer |
| `Supplier` | Van wie dit kom |
| `Purchase Quote`, `Purchase Order` | Opsionele skakels |
| `Description` | Opsioneel |

Die lyne:

| Kolom | Wat om in te voer |
|---|---|
| `Item` | 'n Voorraaditem of nie-voorraaditem, as jy hulle gebruik. Nie-voorraaditems werk ook vir aankope: gee een 'n aankooprekening en prys onder `Settings` → `Non-inventory Items`, vir iets wat jy gereeld koop, en wanneer jy dit kies, word die lyn ingevul |
| `Account` | Wat die aankoop was: 'n uitgawerekening, of 'n bate soos `Fixed assets, at cost` |
| `Description` | Opsionele besonderhede |
| `Qty`, `Unit price` | Hoeveelheid en prys per eenheid |
| `Discount` | As die afslagkolom aangeskakel is |
| `Tax Code` | Die belasting op die lyn, as jy dit kan terugeis |
| `Project`, `Division` | As jy hulle gebruik |

Opsies onder die lyne:

| Opsie | Wat dit doen |
|---|---|
| `Amounts are tax inclusive` | Die pryse wat jy ingetik het, sluit belasting in |
| `Freight-in` | Tel vervoer- en soortgelyke koste by die koste van die voorraaditems op die faktuur. Sien [Voorraadkosteberekening](/inventory/costing/). As die vervoer deur iemand anders as die verskaffer van die goedere gefaktureer word, sien [Vrag wat deur iemand anders gefaktureer word](/inventory/costing/#freight-billed-by-someone-else) |
| `Withholding tax` | As jy belasting moet terughou wanneer jy hierdie verskaffer betaal |
| `Also acts as goods receipt` | Vir voorraaditems: die goedere het saam met hierdie faktuur aangekom. Sien [Die hoeveelhede wat Manager byhou](/inventory/quantities/) |
| `Closed invoice` | Versteek die faktuur uit lyste waar jy 'n faktuur kies |

Klik op `Create`.

::: warning Die verskaffer se nommers of jou eie, nie albei nie
`Reference` kan die verskaffer se faktuurnommer bevat, of jy kan `Automatic reference` merk en Manager die fakture laat nommer. Outomatiese nommering neem die hoogste nommer wat reeds gebruik is en tel een by, dus maak 'n enkele verskaffersfaktuurnommer soos 884213 die volgende outomatiese nommer 884214. Kies een metode en hou daarby.
:::

Vir 'n faktuur wat lyk soos een wat jy voorheen ingevoer het, maak die vroeëre faktuur oop en klik op `Clone`. As jy 'n aankoopsbestelling uitgereik het, maak dit oop en gebruik `Copy to` → `New Purchase Invoice`. Sien [Aankoopkwotasies, bestellings en goedere-ontvangste](/purchases/purchase-orders/).

::: tip Heg die oorspronklike aan
Nadat jy gestoor het, heg 'n skandering of foto van die verskaffer se faktuur aan vanaf die aansigskerm. Jy sal dit altyd kan vind, en jou rekenmeester kan dit sien sonder om te vra.
:::

## Wat dit aan jou rekeninge doen

'n Faktuur vir 500 se herstelwerk plus 10% belasting:

| Rekening | Debiet | Krediet |
|---|--:|--:|
| Herstelwerk en instandhouding | 500.00 | |
| Belasting betaalbaar | 50.00 | |
| Rekeninge betaalbaar (die verskaffer) | | 550.00 |

Die belasting wat jy betaal het, verminder wat jy die belastingowerheid skuld, en daarom is dit 'n debiet teen `Tax payable`.

As 'n lyn 'n voorraaditem het, gaan die bedrag na `Inventory on hand` in plaas van na 'n uitgawe. Dit word 'n uitgawe wanneer die goedere verkoop word.

## Wat om as die rekening te kies

| Die faktuur is vir | Rekening |
|---|---|
| 'n Lopende koste: huur, krag, telefoon, herstelwerk | Die uitgawerekening |
| Goedere vir herverkoop wat jy as voorraad byhou | Kies die voorraaditem op die lyn |
| Toerusting, voertuie, meubels | `Fixed assets, at cost`, en dan die bate. Skep eers die bate op die oortjie `Fixed Assets` |
| Iets wat jy na 'n kliënt gaan deurgee | `Billable expenses`, en dan die kliënt. Sien [Faktureerbare tyd en uitgawes](/sales/billable-time/) |
| 'n Koste wat toekomstige maande dek, soos jaarlikse versekering | 'n Baterekening “Vooruitbetaalde uitgawes”, wat maand vir maand met 'n [joernaalinskrywing](/accountants/journal-entries/) vrygestel word |

## Statusse

Dieselfde as vir verkoopsfakture, van jou kant af gesien:

| Status | Betekenis |
|---|---|
| `Coming due` | Onbetaal, nog nie betaalbaar nie |
| `Overdue` | Onbetaal, ná die vervaldatum |
| `Paid in full` | Niks oor om te betaal nie |
| `Overpaid` | Jy het meer as die faktuurtotaal betaal |

Betaling word behandel in [Betaling van verskaffers](/purchases/paying-suppliers/).

### 'n Faktuur wat Oorbetaal wys

`Overpaid` op 'n faktuur beteken dat meer daarteen toegewys is as die totaal daarvan. Klik op die faktuur se `Balance due` om elke transaksie te sien wat daarop toegepas is. Die oorsaak is gewoonlik een van die volgende:

| Oorsaak | Oplossing |
|---|---|
| Die betaling is met die verkeerde bedrag ingetik | Wysig die betaling |
| Die betaling is op die verkeerde faktuur toegepas | Wysig die betaling en kies die regte faktuur |
| Jy het werklik te veel betaal | Wysig die betaling en verdeel dit in twee lyne: een vir die faktuurtotaal met die faktuur gekies, een vir die oorskot met `Invoice` op `Automatic` gelaat. Die oorskot gaan na die verskaffer se ander onbetaalde fakture, oudste vervaldatum eerste, of wag as 'n krediet vir die volgende een |
| 'n Debietnota het aangekom nadat die faktuur betaal is | Kry óf 'n terugbetaling en teken die kwitansie teen die faktuur aan, óf wysig die debietnota en maak die veld `Purchase Invoice` daarvan leeg sodat die krediet vir die volgende faktuur gehou word |

Sê vir die verskaffer watter een jy wil hê: 'n terugbetaling, of dat die krediet op jou rekening bly.

## Wanneer jou totaal met 'n sent van die verskaffer s'n verskil

Manager bereken afslag en belasting lyn vir lyn en rond elke lyn af. Sommige verskaffers tel eers die lyne op en pas dan die afslag of belasting een keer toe. Die twee metodes kan met 'n sent of twee verskil.

::: example
Twee lyne van 11.55 en 24.59 met 'n afslag van 3%.

- Lyn vir lyn: 11.20 + 23.85 = **35.05**
- Op die totaal: 36.14 × 0.97 = 35.0558, afgerond tot **35.06**
:::

Jou faktuur moet met die verskaffer s'n ooreenstem, anders sal hul staat en jou `Accounts payable` nooit klop nie. Moenie in hierdie geval 'n persentasie-afslag gebruik nie. Doen een van die twee:

- tik die pryse ná afslag in `Unit price` en tel die ontbrekende sent by een van hulle, of
- skakel die kolom `Discount` oor na `Exact amount` en voer afslagbedrae in wat tot die verskaffer se syfer optel.

Dit maak nie saak watter lyn die sent kry nie.

As die verskil van belasting kom, merk `Amounts are tax inclusive` en voer die pryse met belasting ingesluit vanaf die verskaffer se faktuur in.

## Fakture wat herhaal

Huur, intekeninge en huurkontrakte kan as herhalende aankoopsfakture opgestel word onder `Settings` → `Recurring Transactions`. Sien [Herhalende transaksies](/customize/recurring-transactions/).

## Om baie fakture vinnig in te voer

Met `Batch Create` op die oortjie `Purchase Invoices` kan jy rye uit 'n sigblad plak. Sien [Lyste en grootmaatgereedskap](/customize/lists-and-bulk-tools/).
