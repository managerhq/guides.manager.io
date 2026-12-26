---
title: "Watumiaji na ruhusa"
description: "Kwenye toleo la seva na toleo la wingu, mpe kila mtu akaunti yake ya kuingia na uamue anachoweza kuona na kufanya."
sourceHash: "51271923cc98"
---
Toleo la mezani lina mtumiaji mmoja, anayeweza kufanya kila kitu, na halina hatua ya kuingia. Kichupo cha `Users` huko kinakueleza tu kwamba matumizi ya watumiaji wengi yanahitaji toleo la seva au la wingu.

Kwenye **toleo la seva na toleo la wingu**, kila mtu ana jina lake la mtumiaji na nywila yake, na wewe unaamua kila mmoja aone nini.

## Wajibu wa aina mbili

| Wajibu | Anaweza |
|---|---|
| `Administrator` | Kuona kila biashara. Kuongeza na kuondoa biashara. Kuongeza, kubadilisha na kuondoa watumiaji |
| `Restricted user` | Kuona biashara unazompangia tu, na ndani ya kila moja kile unachoruhusu tu |

Idadi ya wasimamizi iwe ndogo.

Mtumiaji mwenye jina la mtumiaji “administrator” amejengwa ndani ya programu. Yupo daima na daima ni msimamizi. Wasimamizi wengine, unaowaongeza mwenyewe, wana mamlaka yaleyale.

::: warning Wasimamizi huona kila biashara
Ukitunza vitabu vya wateja kadhaa wasiohusiana kwenye seva moja au akaunti moja ya wingu, usiwafanye wafanyakazi wa mteja kuwa wasimamizi: wangeona wateja wako wengine. Mfanye mtu anayesimamia biashara kuwa `Restricted user`, mpangie biashara hiyo tu, na umpe `Full access` kwake.
:::

## Ongeza mtumiaji

1. Bofya `Users` kwenye upau wa juu.
2. Bofya `New User`.

| Sehemu | Cha kuingiza |
|---|---|
| `Name` | Jina la mtu huyo |
| `Email address` | Inahitajika ili kuweka upya nywila kwa barua pepe |
| `Username` | Anachoandika ili kuingia. Huhifadhiwa kwa herufi ndogo |
| `Password` | Nywila yake ya kwanza. Anaweza kuibadilisha |
| `Role` | `Administrator` au `Restricted user` |
| `Businesses` | Kwa mtumiaji aliyezuiliwa: biashara anazoweza kufungua |
| `Enforce multi-factor authentication` | Hudai msimbo kutoka kwenye programu ya uthibitishaji wakati wa kuingia |

3. Bofya `Create`.

Mtumiaji aliyezuiliwa ambaye amepangiwa biashara anaweza kuifungua, lakini haoni chochote ndani yake hadi utakapoweka ruhusa zake.

Mtumiaji si lazima awe mtu mmoja. Timu inayoshirikiana majukumu inaweza kutumia akaunti moja ya kuingia, lakini hapo `History` haiwezi kukuambia ni nani kati yao aliyefanya badiliko.

## Weka ruhusa

Kwenye skrini ya `Users`, bofya biashara iliyo chini ya jina la mtumiaji. Au, ndani ya biashara, nenda `Settings` → `User Permissions`.

Chagua `Access type`:

| Aina ya ufikiaji | Inatoa |
|---|---|
| `Full access` | Kila kitu katika biashara hiyo, zikiwemo `Backup`, `History`, `Rename` na `Customize` |
| `Custom access` | Kile tu unachowekea tiki |

Kwa `Custom access` unawekea tiki **vichupo** kimoja kimoja, **ripoti** moja moja na **mipangilio** mmoja mmoja. Kwa kila kichupo unachagua kiwango:

| Kiwango | Mtumiaji anaweza |
|---|---|
| `View` | Kutazama |
| `View, Create` | Kutazama na kuongeza |
| `View, Create, Update` | Kutazama, kuongeza na kubadilisha |
| `View, Create, Update, Delete` | Kila kitu kwenye kichupo hicho |

Ukitoa ruhusa ya kufikia `Bank and Cash Accounts`, unaweza pia kumwekea mtumiaji mipaka ya akaunti fulani tu.

### Nani anaweza kuweka ruhusa

Wasimamizi, na mtumiaji yeyote aliyezuiliwa mwenye `Full access` kwenye biashara. Mtumiaji wa namna hiyo anaisimamia biashara kikamilifu, zikiwemo ruhusa za watumiaji wake wengine, chini ya `Settings` → `User Permissions`: bofya `New User Permissions` na uandike `Username` ya mtu huyo sawasawa kabisa. Asichoweza kufanya ni kutengeneza watumiaji au kuwapangia biashara. Ni msimamizi tu anayeweza.

Ruhusa huhifadhiwa ndani ya biashara, zikihusishwa na jina la mtumiaji. Unaweza kuziandaa kabla mtumiaji hajapewa biashara hiyo. Huanza kufanya kazi pale msimamizi anapompangia.

Mtumiaji mwenye `Custom access` hawezi kufungua `User Permissions`. Mtumiaji mwenye ufikiaji kamili akibadilisha ufikiaji wake mwenyewe kuwa `Custom access`, hawezi kuurudisha. Ni lazima msimamizi afanye hivyo.

### Mifano

| Mtu | Ruhusa |
|---|---|
| Msaidizi wa mauzo anayetoa ankara | `Customers`: Tazama, Tengeneza, Sasisha. `Sales Invoices` na `Sales Quotes`: Tazama, Tengeneza, Sasisha. Hakuna kingine |
| Mfanyakazi wa ghala | `Inventory Items`: Tazama. `Delivery Notes`, `Goods Receipts`, `Inventory Transfers`: Tazama, Tengeneza |
| Meneja wa uzalishaji | `Inventory Items`: Tazama. `Production Orders`: Tazama, Tengeneza |
| Mdhibiti wa mikopo anayefuatilia malipo | `Customers` na `Sales Invoices`: Tazama. `Receipts`: Tazama, Tengeneza. `Credit Notes` na `Late Payment Fees`: Tazama, Tengeneza, Sasisha. Ripoti ya “Malimbikizo ya Wadaiwa”. Bila `Summary` |
| Mtu anayeshughulikia kumbukumbu za wafanyakazi | `Employees` pekee |
| Mtunza vitabu | Vichupo vingi kwa Tazama, Tengeneza, Sasisha, Futa. Ripoti. Bila `Settings` → `Lock Date` |
| Mhasibu wako | `Full access` |
| Mmiliki anayetaka kutazama tu | `Summary` na ripoti: Tazama |

`View, Create` bila `Update` inafaa kwa rekodi zisizopaswa kubadilishwa baada ya kuingizwa, kama stakabadhi: mtu huyo anaweza kuongeza moja lakini lazima amwombe mtu mwingine aisahihishe. Vichupo nyeti, kama `Capital Accounts` na `Payslips`, vinaweza kuachiwa wamiliki.

Mtu asiye na ruhusa ya kufikia kichupo hakioni kichupo hicho. Mtu asiye na ruhusa ya kufikia `Summary` na ripoti hawezi kuona faida yako.

## Kagua anachoona mtumiaji

Kwenye skrini ya `Users`, `Impersonate` hukuingiza kama mtumiaji huyo, ili uone hasa anachokiona. Toka ili kurudi kwenye akaunti yako mwenyewe.

## Kuingia

Watumiaji huenda kwenye anuani ya seva yako au ya akaunti yako ya wingu, huingiza jina lao la mtumiaji, hubofya `Next`, kisha huingiza nywila yao na kubofya `Login`.

### Uthibitishaji wa hatua nyingi

`Enforce multi-factor authentication` ikiwa imewekewa tiki, mtumiaji huonyeshwa msimbo wa QR atakapoingia tena. Anauskani kwa programu ya uthibitishaji iliyo kwenye simu yake. Kuanzia hapo, kuingia kunahitaji pia msimbo wa tarakimu sita kutoka kwenye programu hiyo.

Uwashe angalau kwa wasimamizi.

### Nywila

- Watumiaji hubadilisha nywila zao wenyewe kwa kubofya jina lao kwenye upau wa juu.
- Msimamizi anaweza kumwekea yeyote nywila mpya kwenye skrini ya `Users`.
- Kwenye toleo la seva, kiungo cha `Forgot password?` huonekana kwenye skrini ya kuingia ikiwa seva imesanidiwa kutuma barua pepe. Tazama [Toleo la seva](/admin/server-edition/).

## Mtu anapoondoka

Futa mtumiaji wake kwenye skrini ya `Users`, au badilisha nywila yake. Alichoingiza hubaki, na `History` huendelea kuonyesha jina lake kando yake.

## Nani alifanya nini

`History`, juu kulia mwa kila biashara, hurekodi kila utengenezaji, badiliko na ufutaji pamoja na jina la mtumiaji na wakati. Tazama [Historia, masasisho na matengenezo](/admin/history-and-updates/).

## Nembo yako kwenye skrini ya kuingia

Kwenye skrini ya `Users`, kitufe cha picha kilicho kando ya `New User` hukuwezesha kupakia nembo inayoonyeshwa kwenye ukurasa wa kuingia. Faili lazima iwe PNG ndogo kuliko 1 MB.

Kuna nembo moja ya kuingia kwa usakinishaji wote. Kila mtumiaji wa kila biashara huiona, kwa hiyo ofisi ya uhasibu inayowahifadhia wateja wake vitabu inaweza kuonyesha nembo yake hapo. Haihusiani kabisa na nembo inayochapishwa kwenye hati za biashara, ambayo huwekwa chini ya `Settings` → `Business Details`.

## Wateja wanaotazama ankara zao wenyewe

Hicho ni kipengele tofauti: lango la wateja, ambalo Manager huliita “Portal ya Wateja”. Tazama [Wateja](/sales/customers/).
