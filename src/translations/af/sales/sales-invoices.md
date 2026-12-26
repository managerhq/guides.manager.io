---
title: "Verkoopsfakture"
description: "Skep 'n faktuur, verstaan elke opsie op die vorm, en lees faktuurstatusse."
sourceHash: "dc61139d94e2"
---
'n Verkoopsfaktuur sê vir 'n kliënt wat hulle jou skuld en teen wanneer. In jou boeke doen dit twee dinge op sy uitreikdatum: dit teken die inkomste aan, en dit teken aan dat die kliënt jou skuld.

::: note Dadelik betaal? Jy het nie 'n faktuur nodig nie
'n Faktuur is vir 'n kliënt wat later betaal. As die kliënt ten tyde van die verkoop betaal, teken eerder 'n kwitansie aan en kies jou verkooprekening of die item op die lyn daarvan: sien ['n Kontantverkoop](/banking/receipts-and-payments/#a-cash-sale). Die uitsondering is 'n verkoop met terughoudingsbelasting, wat 'n faktuur moet wees selfs al word dit dadelik betaal.
:::

Skakel `Customers` en `Sales Invoices` aan met `Customize`.

## Skep 'n faktuur

Maak `Sales Invoices` oop en klik op `New Sales Invoice`.

### Die boonste deel van die vorm

| Veld | Wat om in te vul |
|---|---|
| `Issue date` | Die datum van die faktuur. Inkomste tel vanaf hierdie datum |
| `Due date` | `Immediate`, `Net` 'n aantal dae ná die uitreikdatum, of `By` 'n vaste datum |
| `Reference` | Die faktuurnommer. Merk `Automatic reference` en Manager gebruik die volgende nommer ná die hoogste een wat reeds gebruik is. Net die syfers van bestaande verwysings word gelees, dus vermy voorvoegsels soos INV- by outomatiese nommering: sien [Lyste en grootmaatgereedskap](/customize/lists-and-bulk-tools/#reference-numbers) |
| `Customer` | Wie jy faktureer. Hul betalingsvoorwaardes en faktuuradres word ingevul |
| `Sales Quote`, `Sales Order` | Opsionele skakels na die kwotasie of bestelling waaruit hierdie faktuur ontstaan het. Word gewys nadat jy 'n kliënt gekies het |
| `Billing address` | Vanaf die kliënt. Jy kan dit vir hierdie faktuur verander |
| `Exchange rate` | Net vir kliënte in 'n buitelandse geldeenheid |
| `Description` | Opsionele opskrif vir die hele faktuur |

### Die lyne

| Kolom | Wat om in te vul |
|---|---|
| `Item` | 'n Voorraaditem, nie-voorraaditem of stel. As jy een kies, word die beskrywing, prys, rekening en belastingkode ingevul |
| `Account` | Die inkomsterekening vir die lyn. Word ingevul as jy 'n item gekies het |
| `Description` | Waarvoor jy hef |
| `Qty` | Hoeveelheid |
| `Unit price` | Prys vir een |
| `Discount` | Word gewys as jy die afslagkolom aanskakel. 'n Persentasie of 'n bedrag |
| `Tax Code` | Word gewys sodra jy belastingkodes het |
| `Project`, `Division` | Word gewys as jy hulle gebruik |

Lyntotaal = `Qty` × `Unit price` − `Discount`. Klik op `Add line` vir nog lyne.

'n Afslag wat in die kolom `Discount` ingevoer word, word nie na 'n rekening van sy eie geboek nie. Dit maak die lyn kleiner, sodat minder inkomste aangeteken word, presies asof jy 'n laer prys ingetik het. As jy toegestane afslag as 'n syfer in jou rekeninge wil sien, voeg eerder 'n afsonderlike lyn by: kies 'n rekening soos “Afslag toegestaan”, beskryf die afslag en voer dit as 'n negatiewe `Unit price` in.

Jy het nie items nodig nie. Vir 'n eenvoudige besigheid tik jy 'n beskrywing in, kies jou verkooprekening en voer 'n prys in. Items bespaar tikwerk wanneer jy dieselfde dinge herhaaldelik verkoop: sien [Nie-voorraaditems](#non-inventory-items) hieronder.

### Die opsies

Onder die lyne is 'n lys merkblokkies. Elkeen skakel 'n funksie vir hierdie faktuur aan.

| Opsie | Wat dit doen |
|---|---|
| `Column` → `Line number`, `Description`, `Discount` | Wys daardie kolomme |
| `Amounts are tax inclusive` | Die pryse wat jy ingetik het, sluit reeds belasting in. As dit nie gemerk is nie, word belasting bygetel |
| `Rounding` | Rond die faktuurtotaal af. Die verskil gaan na `Rounding expense` |
| `Withholding tax` | Vir kliënte wat belasting moet terughou wanneer hulle jou betaal. Sien [Terughoudingsbelasting](/tax/withholding-tax/) |
| `Early payment discount` | Bied 'n afslag aan indien binne 'n aantal dae betaal word |
| `Late payment fees` | Hef 'n maandelikse persentasie indien laat betaal word. Sien [Laatbetalingsfooie en afslag vir vroeë betaling](/sales/late-fees-and-discounts/) |
| `Total amount in base currency` | Vir fakture in 'n buitelandse geldeenheid: druk ook die totaal in jou eie geldeenheid |
| `Custom title` | Vervang die woord “Faktuur” bo-aan, byvoorbeeld met “Belastingfaktuur” |
| `Custom theme` | Gebruik 'n ander uitleg. Sien [Temas en voetskrifte](/customize/themes-and-footers/) |
| `Hide` → `Due date`, `Balance due` | Laat dit op die gedrukte faktuur weg |
| `Show item images`, `Show tax amount column` | Voeg dit by die gedrukte faktuur |
| `Also acts as delivery note` | Vir fakture met voorraaditems: die goedere verlaat jou voorraad met hierdie faktuur. Sien [Die hoeveelhede wat Manager byhou](/inventory/quantities/) |
| `Footers` | Teks onderaan, soos bankbesonderhede |
| `Closed invoice` | Op bestaande fakture. Versteek die faktuur in lyste waar jy 'n faktuur kies |

Klik op `Create`. Jy sien die voltooide faktuur.

::: tip Stel dit een keer
As jy dieselfde opsies op elke faktuur merk, stel hulle as verstekwaardes. Klik in die lys `Sales Invoices` op `Form Defaults`, vul die vorm in soos 'n nuwe faktuur moet begin, en klik op `Update`. Outomatiese nommering, betalingsvoorwaardes en voetskrifte is die gebruiklikes. Sien [Lyste en grootmaatgereedskap](/customize/lists-and-bulk-tools/).
:::

## Begin vanaf 'n bestaande dokument

Jy hoef selde 'n faktuur van voor af in te tik.

| Beginpunt | Hoe |
|---|---|
| 'n Vroeëre faktuur vir dieselfde ding | Maak dit oop en klik op `Clone` |
| 'n Kwotasie, bestelling of afleweringsnota | Maak dit oop, `Copy to` → `New Sales Invoice`. Sien [Kwotasies en bestellings](/sales/quotes-and-orders/) |
| 'n Aankoopsfaktuur vir goedere wat jy verder verkoop | Maak dit oop, `Copy to` → `New Sales Invoice`. Die lyne kom oor teen jou verkooppryse. Kies die kliënt |
| Faktureerbare tyd en uitgawes | Vanaf die kolom `Uninvoiced` op die oortjie `Customers`. Sien [Faktureerbare tyd en uitgawes](/sales/billable-time/) |

::: tip Bring 'n ou prys op datum
'n Gekloonde of gekopieerde faktuur dra die pryse van die dokument waaruit dit kom. As jy 'n item se prys sedertdien verander het, maak die veld `Item` op die lyn skoon en kies dieselfde item weer. Manager vul die item se huidige prys in, saam met sy gewone beskrywing, hoeveelheid en belastingkode, dus gaan dit daarna na. Dit werk op elke vorm wat items het.
:::

## Stuur dit

Vanaf die faktuur se aansigskerm:

- `Print` druk dit.
- `PDF` laai dit af.
- `Email` stuur dit as 'n PDF-aanhangsel, sodra [e-pos](/customize/email/) opgestel is.

## Wat die faktuur aan jou rekeninge doen

'n Faktuur van 1,000 plus 10% belasting:

| Rekening | Debiet | Krediet |
|---|--:|--:|
| Rekeninge ontvangbaar (die kliënt) | 1,100.00 | |
| Verkope | | 1,000.00 |
| Belasting betaalbaar | | 100.00 |

As die lyne voorraaditems bevat, skuif die koste van daardie goedere op dieselfde datum van `Inventory on hand` na `Inventory - cost`. Sien [Voorraadkosteberekening](/inventory/costing/).

## Statusse

Die kolom `Status` sê vir jou waar elke faktuur staan.

| Status | Betekenis |
|---|---|
| `Coming due` | Onbetaal, en die vervaldatum het nog nie verbygegaan nie |
| `Overdue` | Onbetaal, en die vervaldatum het verbygegaan |
| `Paid in full` | Niks oor om te betaal nie |
| `Overpaid` | Meer is teen die faktuur ontvang as sy totaal |

`Balance due` wys wat nog onbetaal is. Klik daarop om die betalings en krediete te sien wat op die faktuur toegepas is. `Days to Due Date` en `Days overdue` help jou om volgens dringendheid te sorteer.

Die aanteken van betaling word behandel in [Om betaal te word](/sales/getting-paid/).

## 'n Faktuur verander of kanselleer

- **'n Fout, voordat die kliënt daarop gereageer het:** `Edit` die faktuur en korrigeer dit.
- **Die kliënt het dit reeds:** los die faktuur en reik 'n [kredietnota](/sales/credit-notes/) uit, sodat jou rekords en hulle s'n dieselfde dokumente wys.
- **Per ongeluk geskep:** `Edit`, dan `Delete`. 'n Faktuur met 'n betaling daarteen kan nie geskrap word voordat die betaling verander is nie.

As die faktuur in 'n gesluite tydperk gedateer is, sien [Sluitdatum](/accountants/lock-date/).

## Nie-voorraaditems

As jy dieselfde dienste herhaaldelik faktureer, skep hulle een keer onder `Settings` → `Non-inventory Items`. Elkeen het 'n naam, 'n verstekbeskrywing, 'n verkoopprys, 'n inkomsterekening en 'n belastingkode. As jy die item op 'n lyn kies, word dit alles ingevul.

'n Nie-voorraaditem het geen voorraadhoeveelheid en geen koste nie. Vir goedere wat jy in voorraad hou, gebruik [voorraaditems](/inventory/basics/).

## Fakture wat herhaal

Vir 'n kliënt wat jy elke maand dieselfde bedrag faktureer, stel 'n herhalende verkoopsfaktuur op onder `Settings` → `Recurring Transactions`, of maak 'n bestaande faktuur oop en gebruik `Copy to` → `New Recurring Sales Invoice`. Sien [Herhalende transaksies](/customize/recurring-transactions/).

## Nuttige verslae

| Verslag | Wys |
|---|---|
| `Aged Receivables` | Onbetaalde fakture volgens ouderdom |
| `Sales Invoice Totals by Customer` | Aan wie jy in 'n tydperk die meeste verkoop het |
| `Sales Invoice Totals by Item` | Waarvan jy die meeste verkoop het |
| `Sales Invoice Totals by Custom Field` | Verkope gegroepeer volgens 'n veld van jou eie, soos verkoopspersoon |

Die drie totaleverslae tel net verkoopsfakture. 'n Verkoop wat as 'n kwitansie sonder 'n faktuur aangeteken is, is nie daarin nie, dus kan hul totale laer as jou verkooprekeninge wees.

`Sales Invoice Totals by Custom Field` kan groepeer volgens 'n pasgemaakte veld op die faktuur, op die faktuurlyn, op die kliënt, op die voorraaditem of op die nie-voorraaditem. Dit dek die meeste vrae: verkope per verkoopspersoon ('n veld op die faktuur), per land ('n veld op die kliënt), per handelsmerk ('n veld op die item). Verkope waar die veld leeg is, word uit die verslag weggelaat. Sien [Pasgemaakte velde](/customize/custom-fields/).
