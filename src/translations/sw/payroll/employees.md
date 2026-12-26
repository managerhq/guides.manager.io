---
title: "Waajiriwa"
description: "Ongeza watu unaowalipa, na uelewe salio ambalo Manager hutunza kwa kila mmoja."
sourceHash: "8b2e4ff1237c"
---
Kichupo cha `Employees` kinabeba watu walio kwenye orodha yako ya mishahara. Kwa kila mmoja Manager hutunza salio linaloendelea: kile ambacho biashara inadaiwa naye, au kile ambacho yeye anadaiwa na biashara.

Washa `Employees` kwa kutumia `Customize`.

## Je, unahitaji kichupo hiki?

::: note Nani anahesabiwa kuwa mwajiriwa
Sheria za nchi yako ndizo zinazoamua. Mtu anayelipwa mara kwa mara anaweza bado kuwa mbia au mmiliki pekee, ambaye malipo yake ni [fedha zilizochukuliwa](/assets/capital-accounts/), au mkandarasi mdogo, ambaye ni [msambazaji](/purchases/suppliers/). Mwingize mtu kama mwajiriwa pale unachomlipa kinapokuwa mshahara.
:::

Ikiwa huduma ya mishahara au mhasibu wako ndiye anayekokotoa malipo na kutunza rekodi za kila mtu, huenda usihitaji `Employees` wala `Payslips` kabisa. Badala yake rekodi kila mzunguko wa malipo kama viasi vichache vya jumla, kutokana na tarakimu unazopewa na huduma hiyo: mishahara iliyolipwa, na kodi na viasi vingine vilivyowasilishwa. Hili ndilo chaguo rahisi zaidi pale kanuni za mishahara zinapokuwa ngumu au zinapobadilika mara kwa mara.

Tumia vichupo hivi unapotaka Manager itoe hati za mishahara na itunze salio la kila mtu.

## Ongeza mwajiriwa

Fungua `Employees`, bofya `New Employee`, jaza fomu kisha bofya `Create`.

| Sehemu | Inafanya nini |
|---|---|
| `Name` | Huchapishwa kwenye hati za mishahara |
| `Code` | Si lazima: namba ya mwajiriwa |
| `Address` | Huchapishwa kwenye hati za mishahara |
| `Email` | Hutumika unapotuma hati za mishahara kwa barua pepe |
| `Currency` | Ikiwa mwajiriwa analipwa kwa sarafu ya kigeni |
| `Division` | Ikiwa unatumia idara |
| `Control account` | Ikiwa umeunda akaunti zako maalum za udhibiti kwa ajili ya waajiriwa |
| `Inactive` | Humficha mtu aliyeondoka. Historia yake inabaki. Ondoa tiki akirudi |

Ikiwa ulikuwa unadaiwa mshahara na mwajiriwa, au yeye alikuwa anadaiwa fedha na wewe, siku ulipoanza kutumia Manager, ingiza hilo chini ya `Settings` → `Starting Balances` → `Employees`. Tazama [Masalio ya mwanzo](/accountants/starting-balances/).

## Salio la mwajiriwa

Salio la kila mwajiriwa hukaa katika akaunti iitwayo `Employee clearing account`, inayoonekana kwenye taarifa yako ya hali ya kifedha chini ya dhima.

| Kinachotokea | Athari kwenye salio |
|---|---|
| Unatoa hati ya mshahara | Linapanda kwa kiasi cha malipo baada ya makato: unadaiwa naye |
| Unamlipa mshahara wake | Linashuka |
| Anadai matumizi aliyoyalipia mwenyewe | Linapanda |
| Unampa malipo ya awali | Linashuka, pengine hadi chini ya sifuri: anadaiwa nawe |

Orodha huonyesha salio na hali:

| `Status` | Maana |
|---|---|
| `Paid` | Salio ni sifuri |
| `Unpaid` | Unadaiwa na mwajiriwa |
| `Paid in advance` | Mwajiriwa anadaiwa nawe, au amelipwa kabla ya hati ya mshahara |

Bofya salio kuona hati za mishahara na malipo yaliyolizaa.

Kitufe cha `Amount to pay` huorodhesha kila mwajiriwa anayekudai fedha, jambo linalosaidia siku ya malipo.

## Utaratibu wa kawaida

1. **Unda hati ya mshahara** kwa kila mwajiriwa kwa kipindi cha malipo. Hii hurekodi gharama ya mishahara na kile unachodaiwa. Tazama [Hati za mishahara](/payroll/payslips/).
2. **Mlipe** kila mwajiriwa. Rekodi malipo yenye `Employee clearing account` na mwajiriwa kwenye mstari.
3. **Ilipe mamlaka ya kodi** na mifuko ya pensheni viasi ulivyokata.

## Malipo ya awali na mikopo kwa wafanyakazi

Ili kutoa malipo ya awali, rekodi malipo kwenda `Employee clearing account` → mwajiriwa. Hali yake inakuwa `Paid in advance`. Hati ya mshahara inayofuata huyapunguza.

Kwa mkopo wa muda mrefu unaorejeshwa kwa miezi mingi, unaweza kupendelea akaunti maalum ya udhibiti ya waajiriwa iliyo kando, inayoitwa kwa mfano “Mikopo ya wafanyakazi”, ili mikopo isichanganywe na mishahara unayodaiwa. Tazama [Akaunti za udhibiti](/accountants/control-accounts/).

Njia nyingine ni kuuweka mkopo nje ya salio la mwajiriwa na kuchukua marejesho kutoka kwenye malipo yake:

1. Unda akaunti ya rasilimali kwenye jedwali la akaunti, kama vile “Mikopo ya wafanyakazi”.
2. Unapokabidhi mkopo, rekodi malipo kwenda kwenye akaunti hiyo.
3. Unda [kipengele cha hati ya mshahara](/payroll/payslips/) cha makato, kama vile “Marejesho ya mkopo”, chenye “Mikopo ya wafanyakazi” kama akaunti yake.
4. Ongeza makato hayo kwenye kila hati ya mshahara hadi mkopo utakapomalizika kurejeshwa.

Kila hati ya mshahara hupunguza mkopo na malipo baada ya makato ya mwajiriwa kwa kiasi kilekile. Akaunti ya kawaida hubeba jumla moja kwa wafanyakazi wote, kwa hiyo njia hii inaifaa biashara yenye mikopo michache tu ya kufuatilia.

## Ripoti

| Ripoti | Inaonyesha |
|---|---|
| `Employee Summary` | Jumla za hati za mishahara kwa kila mwajiriwa katika kipindi |
| `Employee Statements (Transactions)` | Kila hati ya mshahara na kila malipo ya mwajiriwa |
| `Payslip Summary` | Jumla za kila kipengele cha hati ya mshahara katika kipindi |
| `Payslip Totals per Item and Employee` | Hayohayo yakichanganuliwa kwa kila mwajiriwa |
