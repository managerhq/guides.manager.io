---
title: "Wasambazaji"
description: "Ongeza biashara unazonunua kwao kwa mkopo na ufuatilie unadaiwa kiasi gani na kila moja."
sourceHash: "d66bb6988759"
---
Msambazaji kwenye Manager ni mtu anayekutumia ankara ambazo unazilipa baadaye. Huhitaji rekodi ya msambazaji kwa vitu unavyolipia papo hapo: rekodi [malipo](/banking/receipts-and-payments/) na uandike jina.

Washa kichupo cha `Suppliers` kupitia `Customize`.

## Ongeza msambazaji

Fungua `Suppliers`, bofya `New Supplier`, jaza fomu na ubofye `Create`.

| Sehemu | Inafanya nini |
|---|---|
| `Name` | Jina la msambazaji |
| `Code` | Si lazima. Unaweza kuiandika badala ya jina |
| `Credit limit` | Kiwango cha juu ambacho msambazaji anakuruhusu kudaiwa. Manager inaonyesha kiasi kilichobaki |
| `Currency` | Inaonekana ikiwa una sarafu za kigeni. Maagizo, ankara na hati za debiti za msambazaji huyo zinakuwa katika sarafu hiyo |
| `Address` | Inachapishwa kwenye maagizo ya manunuzi |
| `Email` | Inatumika unapotuma agizo la manunuzi kwa barua pepe |
| `Division` | Inaonekana ikiwa unatumia idara |
| `Control account` | Inaonekana ikiwa ulitengeneza akaunti zako maalum za udhibiti kwa wasambazaji |
| `Inactive` | Inamficha msambazaji kwenye orodha |

Msambazaji mwenye miamala hawezi kufutwa, kwa sababu miamala hiyo ingepoteza msambazaji wake. Badala yake weka tiki kwenye `Inactive`. Wasambazaji wasiotumika wanabaki chini kabisa ya orodha ya `Suppliers`, wakiwa wamefifia, ambapo unaweza kuwahariri na kuondoa tiki hiyo tena.

`Code` inafaa kwa zaidi ya kuingiza kwa haraka: inatofautisha wasambazaji wawili wenye jina moja, au idara mbili za kampuni moja zinazopokea maagizo ambazo umeziweka kama wasambazaji tofauti. Ili kurekodi jambo lingine lolote kuhusu msambazaji, kama mtu wa kuwasiliana naye, ongeza [sehemu maalum](/customize/custom-fields/).

## Soma orodha

| Safu | Maana |
|---|---|
| `Accounts payable` | Unachodaiwa na msambazaji sasa, katika sarafu yake. Bofya ili kuona miamala |
| `Status` | `Paid` salio likiwa sifuri, `Unpaid` unapodaiwa naye, `Overpaid` anapodaiwa na wewe |
| `Available credit` | `Credit limit` ukitoa `Accounts payable` |
| `Qty to receive` | Bidhaa ambazo msambazaji amezitolea ankara lakini hazijafika |
| `Qty awaiting invoice` | Bidhaa zilizofika lakini msambazaji hajazitolea ankara |
| `Withholding tax payable` | Kodi uliyoizuia kwenye malipo kwa msambazaji na ambayo bado unadaiwa na mamlaka ya kodi |
| `Purchase Invoices`, `Purchase Orders`, `Purchase Quotes`, `Debit Notes`, `Goods Receipts`, `Payments` | Idadi ya kila moja. Bofya ili kuziona |

Jumla ya safu ya `Accounts payable` ndiyo mstari wa `Accounts payable` kwenye taarifa yako ya hali ya kifedha.

## Taarifa na umri wa madeni

| Ripoti | Inaonyesha |
|---|---|
| `Aged Payables` | Ankara za wasambazaji ambazo hazijalipwa, kulingana na muda ziliochelewa. Itumie kupanga malipo |
| `Supplier Summary` | Salio la mwanzo, kiasi kilichotolewa ankara, kilicholipwa na salio la mwisho kwa kila msambazaji katika kipindi |
| `Supplier Statements (Unpaid Invoices)` | Ankara za msambazaji mmoja ambazo hazijalipwa |
| `Supplier Statements (Transactions)` | Kila kitu kilichofanyika na msambazaji mmoja katika kipindi, ili kulinganisha na taarifa aliyokutumia |

Taarifa za wasambazaji ni kwa matumizi yako mwenyewe. Ni nadra kutumwa kwa msambazaji.

Kwenye `Supplier Statements (Transactions)`, debiti na krediti zinaonyeshwa kwa mtazamo wa kile unachodaiwa: ankara ni krediti, kwa sababu inaongeza deni, na malipo ni debiti.

Ni kile tu kilichopita kwenye `Accounts payable` ndicho kinachoonekana kwenye taarifa. Ankara uliyoilipa kwa malipo ya kawaida kwenye akaunti ya gharama haionekani, hata kama ulimchagua msambazaji kama `Payee`.

## Pale ambapo huhitaji wasambazaji kabisa

Ikiwa unalipa kila ankara inapofika, unaweza kuruka `Suppliers` na `Purchase Invoices` na kurekodi kila ankara kama malipo kwenye akaunti ya gharama. Unapoteza uwezo wa kuona unachodaiwa, kwa sababu hudaiwi chochote kwa muda mrefu.

Unaweza kuchanganya njia hizi mbili: ankara kwa wasambazaji wanaokupa mkopo, malipo ya kawaida kwa duka, huduma kama umeme na maji, na chochote kinachonunuliwa kwa kadi. Kumbuka kwamba malipo ya kawaida hayatumii malipo ya awali wala salio ulilonalo kwa msambazaji, na hayawi sehemu ya historia ya msambazaji huyo. Kwa hilo, ingiza ankara ya manunuzi na uilipe.

Tumia wasambazaji na ankara za manunuzi pale:

- unapolipa ankara muda fulani baada ya kuzipokea,
- unapotaka gharama zihesabiwe katika mwezi zinaohusika nao, si mwezi unaolipa,
- unaponunua bidhaa za ghalani kwa mkopo, au
- unapohitaji orodha ya unachodaiwa.
