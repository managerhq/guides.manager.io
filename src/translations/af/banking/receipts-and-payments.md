---
title: "Kwitansies en betalings"
description: "Teken geld aan wat inkom en uitgaan. Elke veld op die vorms, met die algemeenste gevalle stap vir stap uitgewerk."
sourceHash: "1afc8d0c0824"
---
'n **Kwitansie** teken geld aan wat in 'n bank- of kontantrekening aankom. 'n **Betaling** teken geld aan wat so 'n rekening verlaat. Saam dek hulle die meeste van wat 'n klein besigheid aanteken.

Die twee vorms is spieëlbeelde van mekaar, dus beskryf hierdie gids die kwitansie en noem waar die betaling verskil.

## Teken 'n kwitansie aan

Maak `Receipts` oop en klik `New Receipt`.

| Veld | Wat om in te vul |
|---|---|
| `Date` | Die dag waarop die geld ontvang is |
| `Reference` | Opsioneel: 'n kwitansienommer, of die verwysing van die bankstaat |
| `Paid by` | Wie betaal het: `Customer`, `Supplier` of `Other`. Met `Other` kan jy enige naam tik |
| `Received in` | Die bank- of kontantrekening waarin die geld inbetaal is |
| `Cleared` | Net vir rekeninge wat hangende transaksies kan hê. Sien [Bank- en kontantrekeninge](/banking/bank-accounts/) |
| `Description` | Opsionele opsomming van die hele kwitansie |

Dan die lyne. Elke lyn sê waarvoor 'n deel van die geld was.

| Kolom | Wat om in te vul |
|---|---|
| `Item` | Opsioneel. 'n Voorraaditem of nie-voorraaditem. Vul die res van die lyn in |
| `Account` | Waarvoor die geld was |
| `Description` | Opsionele besonderhede |
| `Qty`, `Unit price` | Verskyn as jy daardie kolomme aanskakel. Andersins is daar net een `Amount` |
| `Tax Code` | Verskyn sodra jy belastingkodes het |
| `Project`, `Division` | Verskyn as jy hulle gebruik en die rekening hulle toelaat |

Klik `Add line` om een kwitansie oor verskeie rekeninge te verdeel. Klik `Create` wanneer jy klaar is.

Op 'n **betaling** word `Paid by` `Payee` en `Received in` word `Paid from`. Al die ander is dieselfde.

## Die keuse van die rekening

Die rekening beantwoord die vraag “waarvoor was hierdie geld?”.

| Situasie | Rekening om te kies |
|---|---|
| 'n Kontantverkoop | Jou inkomsterekening vir verkope, of kies die voorraaditem |
| 'n Kliënt wat 'n faktuur betaal | `Accounts receivable`, dan die kliënt, dan die faktuur |
| Die betaling van 'n verskaffer se faktuur | `Accounts payable`, dan die verskaffer, dan die faktuur |
| Die betaling van 'n rekening wat jy nooit as 'n faktuur ingevoer het nie | Die uitgawerekening: huur, elektrisiteit, brandstof |
| Die eienaar wat geld insit of uitneem | `Capital Accounts`, dan die eienaar |
| Die betaling van 'n werknemer se loon | `Employee clearing account`, dan die werknemer |
| Die aankoop van toerusting | `Fixed assets, at cost`, dan die bate |
| Die betaling van belasting aan die staat | `Tax payable` |
| 'n Lening wat ontvang of terugbetaal is | Die leningsrekening |
| Bankrente ontvang, bankkoste betaal | 'n Inkomsterekening, 'n uitgawerekening |

As jy glad nie seker is of iets inkomste of 'n uitgawe is nie, lees [Dinge wat nie inkomste of uitgawes is nie](/concepts/not-income-not-expense/).

As jy `Account` leeg laat, gaan die bedrag na `Suspense` totdat jy terugkom en een kies.

## Belasting op kwitansies en betalings

Bedrae op kwitansies en betalings word as belasting **ingesluit** hanteer, tensy jy anders aandui. As jy 110 ontvang het en die belastingkode is 10%, voer 110 in en Manager bereken dat 100 inkomste en 10 belasting is.

Merk `Amounts are tax exclusive` as die bedrae wat jy tik, voor belasting is.

Dit is die teenoorgestelde van fakture, waar bedrae belasting uitsluit tensy jy `Amounts are tax inclusive` merk. Sien [Belasting op transaksies](/tax/tax-on-transactions/).

## Opsies onder die lyne

| Opsie | Wat dit doen |
|---|---|
| `Column` → `Line number`, `Description`, `Qty`, `Unit price`, `Discount` | Voeg daardie kolomme by die lyne |
| `Amounts are tax exclusive` | Belasting word bo-op die bedrae bygetel |
| `Fixed total` | Jy voer die totaal in wat werklik in die bank beweeg het. As die lyne op iets anders uitkom, gaan die verskil na `Suspense`. Nuttig wanneer jy die totaal ken, maar nog nie die verdeling uitgewerk het nie |
| `Custom title` | Verander die opskrif op die gedrukte dokument |
| `Footers` | Voeg teks onderaan die gedrukte dokument by |

## Uitgewerkte voorbeelde

### 'n Kontantverkoop

'n Kliënt koop goedere vir 55.00, 10% belasting ingesluit, en betaal kontant.

- `Received in`: Winkelkas. `Paid by`: `Other`.
- Lyn: `Account` Verkope, `Tax Code` 10%, bedrag 55.00.

Manager teken 50.00 se verkope en 5.00 se verskuldigde belasting aan.

'n Kontantverkoop hoef nie met note en munte betaal te word nie. Dit is enige verkoop waar die kliënt dadelik betaal, sodat geen faktuur nodig is nie. 'n Winkel met baie klein verkope kan een kwitansie vir die hele dag se ontvangste invoer in plaas van een per verkoop.

::: note Wat 'n kontantverkoop uitlaat
'n Kwitansie wat direk na 'n inkomsterekening of 'n item gaan, raak nooit aan `Accounts receivable` nie. Dit gebruik dus nie 'n krediet op wat die kliënt by jou het nie, en dit verskyn nie op die kliënt se staat nie, selfs al kies jy die kliënt in `Paid by`. As jy een van die twee nodig het, reik 'n verkoopsfaktuur uit en teken die kwitansie daarteen aan. Dieselfde geld wanneer jy met 'n gewone betaling by 'n verskaffer koop.
:::

### 'n Kliënt betaal 'n faktuur

Die vinnige manier: maak die faktuur oop, klik `Copy to` → `New Receipt`, kies die bankrekening, klik `Create`. Sien [Om betaal te word](/sales/getting-paid/).

### Een betaling wat verskeie dinge dek

Jy betaal 1,340 aan 'n hardewarewinkel: 900 se materiaal vir 'n werk, 240 se gereedskap en 200 se skoonmaakmiddels.

- Drie lyne, elk met sy eie rekening en bedrag.

Die bankstaat wys een onttrekking van 1,340 en Manager ook, terwyl jou uitgawes korrek verdeel is.

### 'n Terugbetaling van 'n verskaffer

- `Paid by`: `Supplier`, kies die verskaffer.
- Lyn: dieselfde uitgawerekening waarheen die oorspronklike aankoop gegaan het. Die terugbetaling verminder daardie uitgawe.

As die oorspronklike aankoop 'n aankoopsfaktuur met 'n debietnota was, gebruik eerder `Accounts payable` en die verskaffer. Sien [Debietnotas](/purchases/debit-notes/).

### 'n Betaling wat onbetaal terugkom

'n Kliënt se tjek word onbetaal teruggestuur, of die bank neem 'n deposito terug. Sien [Onbetaalde en teruggeskrewe betalings](/banking/bounced-payments/).

## Die lyste

Die lyste `Receipts` en `Payments` wys die datum, wanneer die transaksie verreken is, die verwysing, wie betaal het of betaal is, die bankrekening, die beskrywing, die rekeninge wat gebruik is en die bedrag. Gebruik `Search` om 'n transaksie volgens bedrag, naam of verwysing te vind.

Tussenrekening-oorplasings is nie in hierdie lyste nie. Hulle het hul eie oortjie. Al drie soorte verskyn saam wanneer jy op die oortjie `Bank and Cash Accounts` op 'n rekening se saldo klik.

## Skuif baie lyne na 'n ander rekening

`Find & recode`, onderaan die oortjies `Receipts` en `Payments`, verander die rekening of die belastingkode op baie lyne tegelyk.

1. Klik `Find & recode`. Manager lys kwitansielyne (of betalingslyne), een ry per lyn, sodat een lyn van 'n verdeelde transaksie verander kan word sonder die ander.
2. Tik in die soekblokkie om die lys te verklein. Dit deursoek die datum, bankrekening, beskrywing, rekening en belastingkode.
3. Merk die lyne wat verander moet word.
4. Kies onderaan die nuwe `Account`, die nuwe belastingkode, of albei. Wat jy leeg laat, bly soos dit is.
5. Klik `Bulk Update`.

Lyne met 'n item word nie gelys nie, want die item bepaal hul rekening.

::: example Verdeel een inkomsterekening in drie
'n Spysenier het elke verkoop teen een rekening, “Verkope”, aangeteken. Nou wil sy troues en private geleenthede afsonderlik sien. Sy hernoem “Verkope” na “Sakespyseniering”, voeg twee inkomsterekeninge by, vind die trou-kwitansies in `Find & recode`, merk hulle en skuif hulle na “Troues”. Dan doen sy dieselfde vir private geleenthede.
:::

Dit is ook die vinnige oplossing wanneer 'n [bankreël](/banking/bank-rules/) ingevoerde lyne na die verkeerde rekening gestuur het, of wanneer jou rekenmeester aan die einde van die jaar besluit dat 'n hele groep betalings in 'n ander uitgawerekening hoort.

## Kwitansies en betalings wat jy nie tik nie

- **Ingevoerde bankstate** skep kwitansies en betalings vir jou. Sien [Voer bankstate in](/banking/import-bank-statements/).
- **Herhalende** kwitansies en betalings, soos huur, kan een keer opgestel word. Sien [Herhalende transaksies](/customize/recurring-transactions/).
- **Kopieer na** vanaf 'n faktuur vul 'n kwitansie of betaling daarvoor in.
