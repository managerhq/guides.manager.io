---
title: "Terughoudingsbelasting"
description: "Wanneer kliënte 'n deel van wat hulle jou skuld moet terughou en aan die regering betaal, of jy dieselfde met verskaffers moet doen."
sourceHash: "342a3184fd9f"
---
In party lande moet die betaler van 'n faktuur 'n persentasie terughou en dit namens die verskaffer aan die belastingowerheid betaal. Die verskaffer ontvang minder kontant en kry 'n sertifikaat om die belasting as 'n krediet te eis.

Dit verskil van verkoopsbelasting, BTW of GST, wat met [belastingkodes](/tax/tax-codes/) hanteer word. As terughoudingsbelasting nie bestaan waar jy is nie, slaan hierdie bladsy oor.

Dit verskil ook van belasting wat van werknemers se besoldiging afgetrek word. Dit is 'n aftrekking op die [betaalstrokie](/payroll/payslips/).

Manager hanteer albei rigtings.

| Rigting | Wie hou terug | Verstelling |
|---|---|---|
| Ontvangbaar | Jou kliënte hou terug van wat hulle jou betaal | `Withholding tax receivable` |
| Betaalbaar | Jy hou terug van wat jy verskaffers betaal | `Withholding tax payable` |

## Skakel dit aan

Gaan na `Settings` → `Withholding tax` en merk een of albei. Elkeen voeg sy balansstaatrekening by, en 'n `Withholding tax`-merkblokkie op fakture.

Terughoudingsbelasting word slegs op fakture aangeteken. 'n Kwitansie of betaling het nie so 'n merkblokkie nie, dus moet 'n verkoop waarby terughouding betrokke is, as 'n verkoopsfaktuur ingevoer word, selfs al word dit onmiddellik betaal.

## Wanneer kliënte van jou terughou

### Op die faktuur

Merk `Withholding tax` op 'n verkoopsfaktuur en voer 'n `Rate` in persent in, of 'n `Amount`.

'n `Rate` word op die faktuurtotaal toegepas, met enige verkoopsbelasting, BTW of GST daarop ingesluit. As jou reël anders is, byvoorbeeld 'n persentasie van die bedrag voor belasting, of verskillende koerse vir verskillende lyne, bereken die syfer self en voer dit as 'n `Amount` in.

Die faktuurtotaal bly onveranderd. Die teruggehoue deel word afgetrek van wat die kliënt jou skuld en na 'n afsonderlike saldo geskuif, ook per kliënt: `Withholding tax receivable`.

::: example
Faktuur vir 1,000. Die kliënt moet 10% terughou.

| Rekening | Debiet | Krediet |
|---|--:|--:|
| Rekeninge ontvangbaar (kliënt) | 900.00 | |
| Terughoudingsbelasting ontvangbaar (kliënt) | 100.00 | |
| Verkope | | 1,000.00 |

Die kliënt betaal jou 900 en die faktuur is ten volle betaal.
:::

Die `Customers`-oortjie het 'n `Withholding tax receivable`-kolom wat wys wat elke kliënt teruggehou en nog nie gesertifiseer het nie.

'n [Kredietnota](/sales/credit-notes/) het dieselfde `Withholding tax`-merkblokkie. Gebruik dit wanneer jy 'n faktuur krediteer waarop belasting teruggehou is, sodat die teruggehoue bedrag ook verminder word.

### Wanneer die sertifikaat aankom

Die kliënt gee jou 'n sertifikaat wat bewys dat hy die 100 aan die belastingowerheid betaal het.

Die vinnigste manier is vanaf die `Customers`-oortjie: klik die kliënt se syfer in die `Withholding tax receivable`-kolom, dan `New Receipt`. Die kliënt is reeds ingevul. Voer die `Date`, die `Amount` en 'n `Description` in, soos die sertifikaatnommer.

Of skakel die `Withholding Tax Receipts`-oortjie aan met `Customize` en klik `New Withholding Tax Receipt`. Die oortjie lys al die sertifikate wat jy aangeteken het.

| Rekening | Debiet | Krediet |
|---|--:|--:|
| Terughoudingsbelasting | 100.00 | |
| Terughoudingsbelasting ontvangbaar (kliënt) | | 100.00 |

`Withholding tax` is 'n bate: belasting wat reeds namens jou betaal is en wat jy teen jou eie belastingrekening kan verreken. Die rekening verskyn sodra jy jou eerste terughoudingsbelastingkwitansie aangeteken het.

### Wanneer jy die krediet op jou belastingopgawe gebruik

Die krediet word op die belastingopgawe geëis, nie in Manager nie. Maak daarna die bedrag wat jy geëis het skoon met 'n [joernaalinskrywing](/accountants/journal-entries/) wat `Withholding tax` krediteer. Wat om te debiteer, hang af van wie se belasting daarmee betaal is:

| Die belasting is | Debiteer |
|---|---|
| 'n Belasting van die besigheid, soos maatskappy-inkomstebelasting | Die belastinguitgawe- of belastinglasterekening wat dit verminder |
| Die eienaar se persoonlike inkomstebelasting, soos by 'n eenmansaak of vennootskap | Die eienaar se kapitaalrekening, as onttrekkings |

| Rekening | Debiet | Krediet |
|---|--:|--:|
| Inkomstebelastinguitgawe | 100.00 | |
| Terughoudingsbelasting | | 100.00 |

Jou rekenmeester sal jou sê watter een geld.

## Wanneer jy van verskaffers terughou

### Op die aankoopsfaktuur

Voer die aankoopsfaktuur teen sy volle koste in, met sy gewone rekeninge en belastingkodes. Merk dan `Withholding tax` en voer die koers of bedrag in. Terughouding is nie 'n uitgawe van jou nie: die uitgawe bly die volle bedrag, en net wat jy die verskaffer skuld, word minder.

::: example
'n Verskaffer se faktuur vir 2,000. Jy moet 5% terughou.

| Rekening | Debiet | Krediet |
|---|--:|--:|
| Konsultasiefooie | 2,000.00 | |
| Rekeninge betaalbaar (verskaffer) | | 1,900.00 |
| Weerhoudingsbelasting betaalbaar (verskaffer) | | 100.00 |

Jy betaal die verskaffer 1,900.
:::

Die `Suppliers`-oortjie het 'n `Withholding tax payable`-kolom.

### Betaal dit aan die belastingowerheid

Klik op die `Suppliers`-oortjie die verskaffer se syfer in die `Withholding tax payable`-kolom, dan `New Payment`. Die betaling maak oop met 'n lyn vir `Withholding tax payable`, en die verskaffer en die verskuldigde bedrag is reeds ingevul. Kies die bankrekening en stoor.

Jy kan ook by `Payments` begin: kies op die lyn die rekening `Withholding tax payable`, en dan die verskaffer.

| Rekening | Debiet | Krediet |
|---|--:|--:|
| Weerhoudingsbelasting betaalbaar (verskaffer) | 100.00 | |
| Kontant en kontantekwivalente | | 100.00 |

Dit verander nie wat jy die verskaffer skuld nie. Betaal hom die oorblywende 1,900 soos gewoonlik.

As jy sertifikate aan verskaffers moet gee, of hulle op 'n opgawe moet lys, lys die skerm agter elke syfer in die `Withholding tax payable`-kolom elke bedrag wat vir daardie verskaffer teruggehou en betaal is.

## Dinge om plaaslik na te gaan

Koerse, watter betalings gedek word, of die persentasie voor of ná verkoopsbelasting geld, en hoe sertifikate lyk, hang alles van jou land af. Vra jou rekenmeester of belastingowerheid, en voer 'n `Amount` in plaas van 'n `Rate` in wanneer die berekening nie 'n eenvoudige persentasie van die faktuur is nie.
