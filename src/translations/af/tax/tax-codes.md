---
title: "Belastingkodes"
description: "Stel verkoopsbelasting, BTW of GST op. Koerse, saamgestelde belastings, omgekeerde heffing, en die rekening waarin belasting versamel."
sourceHash: "c373a0837853"
---
As jy verkoopsbelasting, BTW of GST hef, of die belasting op wat jy koop kan terugeis, vertel jy Manager daarvan met belastingkodes. 'n Belastingkode is 'n koers met 'n naam wat jy op 'n lyn van 'n transaksie plaas. Manager bereken dan die belasting en hou 'n lopende totaal van wat jy die belastingowerheid skuld.

As jy nie vir enige sodanige belasting geregistreer is nie, slaan hierdie afdeling oor. Sonder belastingkodes verskyn die belastingvelde nie.

::: tip Kyk eers of daar 'n klaargemaakte opstelling is
Maak `Extensions` op die boonste balk oop. Baie lande het 'n pakket wat die regte belastingkodes, en soms verslae vir belastingopgawes, vir jou skep. Sien [Uitbreidings](/customize/extensions/).
:::

## Hoe belasting in jou boeke werk

Belasting wat jy van kliënte hef, is nie jou inkomste nie. Jy vorder dit vir die regering in. Belasting wat jy aan verskaffers betaal, is nie jou uitgawe nie, as jy dit kan terugeis. Albei gaan na een balansstaatrekening, `Tax payable`:

- Belasting op verkope verhoog wat jy skuld.
- Belasting op aankope verlaag dit.
- Die saldo is wat jy aan die belastingowerheid moet betaal, of wat hulle aan jou moet terugbetaal.

## Skep 'n belastingkode

Gaan na `Settings` → `Tax Codes` en klik `New Tax Code`.

| Veld | Wat om in te voer |
|---|---|
| `Name` | Wat jy sal sien wanneer jy dit kies, byvoorbeeld “GST 10%” of “BTW 20% standaard” |
| `Label` | Opsioneel. Wat op dokumente gedruk word in plaas van die naam |
| Belastingkoers | `Zero (0%)`, `Pass-through (100%)` of `Custom %` |
| `Rate` | Vir `Custom %`: die persentasie |
| `Account` | Waarheen die belasting gaan. Los dit as `Tax payable` tensy jy afsonderlike rekeninge nodig het |
| `Reverse charged` | Sien hieronder |
| `Custom sales invoice title`, `Custom credit note title` | As fakture wat hierdie kode gebruik byvoorbeeld die opskrif “Belastingfaktuur” moet hê |
| `Inactive` | Versteek 'n kode wat jy nie meer gebruik nie |

### Watter kodes het ek nodig?

Skep een vir elke hantering wat jou belastingopgawe afsonderlik wil hê. 'n Tipiese stel:

| Kode | Koers | Vir |
|---|---|---|
| Standaardkoers | Jou land se koers | Die meeste verkope en aankope |
| Verlaagde koers | 'n Laer koers | Goedere en dienste wat teen 'n verlaagde koers belas word |
| Nulkoers | `Zero (0%)` | Belasbaar teen 0%, soos uitvoere. Word steeds gerapporteer |
| Vrygestel | `Zero (0%)` | Vrygestelde lewerings, as jou opgawe hul totaal vra |

'n Nulkoerskode bereken geen belasting nie, maar die transaksie verskyn in belastingverslae. 'n Lyn sonder enige belastingkode word uit belastingverslae weggelaat. Dit is die verskil tussen “belasbaar teen 0%” en “het niks met belasting te doen nie”.

## Meervoudige koerse in een kode

Op party plekke word twee belastings op dieselfde verkoop gehef, soos 'n federale en 'n staatsbelasting. Kies `Custom %`, dan `Multiple rates`, en voeg vir elke komponent 'n lyn by met sy `Name`, `Rate` en `Account`. Die koerse word bymekaargetel, en verslae wys elke komponent.

Elke komponent word afsonderlik op die lynbedrag bereken. As een belasting bo-op 'n ander gehef word, voer die effektiewe koers vir daardie komponent in.

As die komponente aan verskillende owerhede, of op verskillende datums, betaal word, gee elke komponent sy eie lasterekening. `Summary` wys dan wat jy elke owerheid skuld, en jy betaal elkeen met 'n betaling na sy eie rekening.

::: example Staats-, distriks- en vervoerbelasting
'n Verkoop word 4% deur die staat, 1.5% deur die distrik en 0.75% deur 'n vervoerdistrik belas. Een kode, “Verkoopsbelasting 6.25%”, het drie komponente, wat na “Staatsverkoopsbelasting betaalbaar”, “Distriksverkoopsbelasting betaalbaar” en “Vervoerbelasting betaalbaar” boek.

Verkope wat buite die distrik afgelewer word, dra nie die distriksbelasting nie. Skep vir hulle 'n tweede kode, “Verkoopsbelasting 4.75%”, met slegs die staats- en vervoerkomponent, wat na dieselfde twee rekeninge boek.
:::

Skep een kode vir elke kombinasie van komponente wat van toepassing kan wees. Wanneer die koers van een komponent verander, skep nuwe kodes met die nuwe koers en behou dieselfde rekeninge.

## Deurgang (100%)

Met `Pass-through (100%)` is die hele lynbedrag belasting. Gebruik dit wanneer jy belasting op sy eie betaal, sonder 'n netto bedrag, soos invoer-BTW wat aan die doeane of aan 'n vragagent betaal word.

## Omgekeerde heffing

Onder 'n omgekeerde heffing koop jy iets sonder dat belasting van jou gehef word, en moet jy self vir die belasting verantwoording doen, asof jy sowel verkoper as koper is. Dit is algemeen by dienste wat uit die buiteland gekoop word.

Merk `Reverse charged` op 'n `Custom %`-kode. Manager bereken dan die belasting en boek dit twee keer, een keer as belasting verskuldig en een keer as belasting terugeisbaar. Die twee kanselleer mekaar in `Tax payable`, die bedrag wat jy die verskaffer betaal bly onveranderd, en albei syfers verskyn in jou belastingverslae.

::: example Sagteware uit die buiteland gekoop vir 1,000, met 'n omgekeerde heffing van 5%
| Rekening | Debiet | Krediet |
|---|--:|--:|
| Rekenaaruitgawes | 1,000.00 | |
| Belasting betaalbaar | 50.00 | |
| Belasting betaalbaar | | 50.00 |
| Rekeninge betaalbaar | | 1,000.00 |

Jy betaal die verskaffer 1,000. Die 50 word vir hierdie kode as belasting op verkope sowel as belasting op aankope gerapporteer.
:::

'n Nulkoerskode sou dieselfde saldo laat, maar belastingopgawes vra gewoonlik albei syfers. Dit is waarvoor 'n kode met omgekeerde heffing dien.

## Vastekoersskemas

Onder 'n vastekoersskema hef jy die standaardkoers van kliënte, maar betaal jy die belastingowerheid 'n laer persentasie, en eis jy nie belasting op aankope terug nie. Die verskil mag jy as inkomste hou.

Stel dit op as 'n `Multiple rates`-kode met twee komponente:

| Komponent | `Name` | `Rate` | `Account` |
|---|---|--:|---|
| Die belasting wat die kliënt sien | Byvoorbeeld “GST” | 10 | Jou belastingrekening |
| Die deel wat jy hou | Los leeg | -3 | Dieselfde belastingrekening |

Die kliënt word 10% gehef. Slegs 7% bly in die belastingrekening. Die ander 3% word by die inkomsterekening op die lyn gevoeg.

::: example 'n Verkoop van 100 onder hierdie kode
| Rekening | Debiet | Krediet |
|---|--:|--:|
| Rekeninge ontvangbaar | 110.00 | |
| Verkope | | 103.00 |
| Belasting betaalbaar | | 7.00 |
:::

Albei komponente word op die bedrag voor belasting bereken. As jou skema sy persentasie as 'n deel van die totaal met belasting ingesluit stel, skakel dit eers om. Moenie onder so 'n skema 'n belastingkode op aankope gebruik nie: voer hulle in met die belasting by die koste ingesluit.

## Afsonderlike belastingrekeninge

By verstek boek elke kode na `Tax payable`. As jy afsonderlike saldo's nodig het, byvoorbeeld vir twee verskillende belastings wat aan twee owerhede betaal word, skep lasterekeninge in jou [tabel van rekeninge](/accountants/chart-of-accounts/) en kies hulle in `Account` op die belastingkode.

## Laat belastingkodes hulself invul

Jy wil selde 'n belastingkode met die hand op elke lyn kies.

| Stel die verstek op | Waar | Effek |
|---|---|---|
| 'n Rekening | `Settings` → `Chart of Accounts` → die rekening → `Autofill` → `Tax Code` | As jy die rekening op 'n lyn kies, word die kode ingevul |
| 'n Voorraaditem of nie-voorraaditem | Die item → `Autofill` → `Tax Code` | As jy die item kies, word die kode ingevul |

## 'n Koers verander

Wanneer die regering 'n koers verander, **skep 'n nuwe belastingkode** vir die nuwe koers en merk die oue as `Inactive`. Moenie die koers op die bestaande kode wysig nie: dit sou die belasting op elke vorige transaksie wat dit gebruik het, herbereken.

'n Onaktiewe kode word nie meer aangebied wanneer jy 'n belastingkode op 'n lyn kies nie. Vorige transaksies behou dit, en jy kan `Inactive` ontmerk as die kode weer in gebruik kom. 'n Kode wat al gebruik is, kan nie geskrap word nie. As jy die ou kode hernoem, byvoorbeeld na “GST 10% (tot 2025)”, lees ou verslae makliker.

## Volgende

- [Belasting op transaksies](/tax/tax-on-transactions/): bedrae met en sonder belasting ingesluit.
- [Belastingverslae](/tax/tax-reports/): die syfers vir jou opgawe, en hoe om die belasting te betaal.
