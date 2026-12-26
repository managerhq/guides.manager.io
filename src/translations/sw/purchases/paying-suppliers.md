---
title: "Kuwalipa wasambazaji"
description: "Rekodi malipo ya ankara za wasambazaji, malipo ya sehemu, malipo ya awali na kufidiana kwa salio."
sourceHash: "f6985db32757"
---
Unapolipa ankara ya msambazaji, unarekodi malipo kwenye `Accounts payable`. Gharama ilihesabiwa ulipoingiza ankara ya manunuzi, kwa hiyo malipo hayapaswi kwenda tena kwenye akaunti ya gharama.

## Njia ya haraka

1. Fungua ankara ya manunuzi kwa `View`.
2. Bofya `Copy to` → `New Payment`.
3. Manager inajaza msambazaji, akaunti, ankara na salio linalodaiwa. Weka `Date` na uchague akaunti kwenye `Paid from`.
4. Bofya `Create`.

## Njia ndefu

Kwenye malipo mapya:

1. `Payee`: `Supplier`, kisha chagua msambazaji.
2. Kwenye mstari, `Account`: `Accounts payable`. Kisha chagua `Supplier`, na `Invoice` au iache kwenye `Automatic`.
3. Ingiza kiasi.

## Inafanya nini

| Akaunti | Debiti | Krediti |
|---|--:|--:|
| Wadai (msambazaji) | 550.00 | |
| Fedha taslimu na usawa (akaunti ya benki) | | 550.00 |

## Ankara kadhaa katika malipo mamoja

Ongeza mstari mmoja kwa kila ankara, au tumia mstari mmoja huku `Invoice` ikiwa kwenye `Automatic`. Ulinganishaji wa kiotomatiki unafanya kazi kama kwa wateja: pesa zinakwenda kwenye ankara za msambazaji ambazo hazijalipwa, kwa mpangilio wa tarehe ya kulipwa. Tazama [Kulipwa](/sales/getting-paid/) kwa kanuni na mfano unaoweza kuujaribu.

Ili kulipa kila kitu unachodaiwa na msambazaji mmoja, huku kila ankara ikitajwa: fungua `Reports` → `Supplier Statements (Unpaid Invoices)`, tazama taarifa ya msambazaji na ubofye `Copy to` → `New Payment`. Malipo hayo yana mstari mmoja kwa kila ankara ambayo haijalipwa. Ondoa mistari usiyoilipa, chagua akaunti kwenye `Paid from` na ubofye `Create`.

## Malipo ya sehemu

Ingiza kiasi ulicholipa. Ankara inabaki na `Balance due` kwa kiasi kilichosalia.

## Kulipa mapema

Baadhi ya wasambazaji wanataka malipo ya awali kabla ya kuleta bidhaa.

1. Rekodi malipo kwenye `Accounts payable` → msambazaji, bila ankara.
2. Hali ya msambazaji inakuwa `Overpaid`: anadaiwa na wewe bidhaa au pesa.
3. Ankara yake inapofika na ukaiingiza, malipo ya awali yanatumika kwenye ankara hiyo kiotomatiki.

Kwenye malipo ya awali:

- Usichague `Item`, hata kama malipo hayo ni ya bidhaa za ghalani. Hakuna kilichonunuliwa bado. Bidhaa zinarekodiwa na ankara ya manunuzi.
- Acha `Tax Code` tupu, isipokuwa kanuni zako za kodi zinayahesabu malipo ya awali yenyewe kuwa yanatozwa kodi. Muulize mhasibu wako ikiwa huna uhakika.

Utaratibu huohuo unafaa kwa malipo ya awali ya hoteli, malipo ya kabla kwa kampuni ya huduma kama umeme au maji, au dhamana ya mpangaji inayolipwa kwa mwenye nyumba, mradi msambazaji atakutumia ankara baadaye. Malipo ya awali yanatumika tu kupitia ankara ya manunuzi. Malipo ya kawaida kwenye akaunti ya gharama yanayaacha yakikaa pale pale.

## Punguzo la kulipa mapema

Msambazaji anatoa punguzo la 5% ukilipa ndani ya siku 10. Unalikubali. Punguzo hilo ni kupungua kwa bei, na Manager inahitaji kuambiwa kuhusu hilo, vinginevyo ankara inabaki na 5% isiyolipwa.

Ankara ya 300.00 pamoja na kodi ya 10% ni 330.00. Unalipa 313.50. Punguzo ni 16.50.

**Kwa hati ya debiti.** Ingiza [hati ya debiti](/purchases/debit-notes/) kwa msambazaji, huku ankara ikiwa imechaguliwa kwenye `Purchase Invoice`:

- Mstari: akaunti ileile ya gharama ya ankara, au akaunti yake maalum kama “Punguzo zilizopokelewa” ikiwa unataka kuona unaokoa kiasi gani. `Unit price` 16.50, `Tax Code` ileile, na `Amounts are tax inclusive` ikiwa na tiki.

Salio la ankara linashuka hadi 313.50. Lipa kiasi hicho.

| Akaunti | Debiti | Krediti |
|---|--:|--:|
| Wadai (msambazaji) | 16.50 | |
| Akaunti ya gharama | | 15.00 |
| Kodi inayopaswa kulipwa | | 1.50 |

**Bila hati ya debiti.** Weka punguzo kwenye malipo yenyewe, kama mstari wa pili wenye kiasi hasi:

| Mstari | Akaunti | Kasma ya kodi | Kiasi |
|---|---|---|--:|
| 1 | `Accounts payable` → msambazaji → ankara | | 330.00 |
| 2 | Akaunti ya gharama | 10% | −16.50 |

Jumla ya malipo ni 313.50, ankara imelipwa kikamilifu, na maingizo ni yaleyale.

Ikiwa ankara ilikuwa na mistari yenye viwango tofauti vya kodi, tumia mstari mmoja wa punguzo kwa kila kiwango.

::: warning Je, punguzo linapunguza kodi?
Katika nchi nyingi punguzo la kulipa mapema linashusha bei, kwa hiyo linashusha pia kodi unayoweza kuidai, kama ilivyo hapo juu. Katika baadhi ya nchi halifanyi hivyo. Hapo usiweke kasma ya kodi kwenye mstari wa punguzo. Hakikisha kanuni ya mahali ulipo.
:::

## Msambazaji anakupunguzia deni

Ikiwa msambazaji anapunguza kiasi unachodaiwa, ingiza [hati ya debiti](/purchases/debit-notes/). Ikiwa anarudisha pesa, rekodi stakabadhi kutoka kwa msambazaji kwenye `Accounts payable`.

## Kufidiana na salio la mteja

Pale mhusika mmoja anapokuwa mteja na pia msambazaji, na mkakubaliana kufidiana masalio hayo mawili, tumia ingizo la jono:

| Akaunti | Debiti | Krediti |
|---|--:|--:|
| Wadai → msambazaji | 300.00 | |
| Wadaiwa → mteja | | 300.00 |

## Kupanga cha kulipa

`Reports` → `Aged Payables` inaonyesha ankara ambazo hazijalipwa kulingana na umri wake. Kwenye kichupo cha `Purchase Invoices`, panga kwa `Due date` au `Days overdue`.

## Malipo yanayofika kupitia taarifa ya benki iliyoingizwa

Ikiwa unalipa kupitia benki mtandaoni na kuingiza taarifa ya benki, malipo yanafika bila kuwekwa kwenye kundi lake. Yaweke kwenye `Accounts payable` → msambazaji. [Kanuni ya benki](/banking/bank-rules/) inaweza kufanya hivyo kwa wasambazaji unaowalipa mara kwa mara.
