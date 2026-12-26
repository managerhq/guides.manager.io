---
title: "Barua pepe"
description: "Tuma ankara, taarifa za wateja na hati za mishahara moja kwa moja kutoka Manager. Kuweka seva ya barua na kuandika violezo."
sourceHash: "ade6c2793dca"
---
Barua pepe ikishawekwa tayari, kitufe cha `Email` huonekana kwenye hati na ripoti. Ukikibofya, ujumbe hufunguka ukiwa umeambatishwa hati kama PDF, tayari kutumwa.

## Kuweka mipangilio

Nenda `Settings` → `Email Settings` → `SMTP server`.

Chagua `Protocol`:

### SMTP

Tumia seva ya barua zinazotoka ya mtoa huduma wako wa barua pepe. Ujumbe hutoka kwenye anuani yako mwenyewe.

| Sehemu | Cha kuingiza |
|---|---|
| Seva | Seva ya barua zinazotoka ya mtoa huduma wako, kwa mfano `smtp.gmail.com` |
| `Port` | 465, 587 au 25, kama mtoa huduma wako anavyoelekeza |
| `Username` | Kwa kawaida ni anuani yako kamili ya barua pepe |
| `Password` | Nywila ya barua pepe yako, au nywila ya programu |
| `Email address` | Ni pale tu ambapo jina lako la mtumiaji si anuani ya barua pepe |

Kurasa za msaada za mtoa huduma wako wa barua pepe huorodhesha haya chini ya “SMTP settings”.

Machaguo:

- `Send a copy of every email to this address`: hukupa kumbukumbu kwenye kisanduku chako cha barua.
- `Receive email replies at a different address than you send from`.
- `Do not verify TLS certificate`: ni kwa seva yako mwenyewe ya barua yenye cheti ulichokisaini mwenyewe tu. Usiweke tiki kwa Gmail, Outlook na watoa huduma wengine.

Mtoa huduma wako anaweza kuweka kikomo cha idadi ya ujumbe unaoweza kutuma kwa siku. Ukituma ujumbe mwingi, au ukitaka kutenganisha ankara na barua zako binafsi, tumia kisanduku cha barua tofauti au huduma ya kupitisha barua kwa ajili ya Manager.

::: warning Gmail, Yahoo, Outlook na kuingia kwa hatua mbili
Watoa huduma wanaotumia uthibitishaji wa hatua mbili hawatakubali nywila yako ya kawaida hapa. Unda **nywila ya programu** kwenye mipangilio ya usalama ya akaunti yako ya barua pepe na uitumie hiyo.
:::

### HTTP

Hutuma kupitia huduma ya kupitisha barua mtandaoni badala ya seva yako mwenyewe ya barua. Ingiza anuani ya huduma hiyo, na anuani ya `Reply-to` ili majibu yakufikie. Manager huendesha huduma ya umma isiyo na malipo kwenye `email.manager.io`. Inafaa pale mtandao wako unapozuia SMTP, au pale usipotaka kuweka kisanduku cha barua.

### Ijaribu

Tumia `Test email settings` kabla ya kubofya `Update`. Jaribio likishindwa, ujumbe kwa kawaida hueleza sababu: nywila si sahihi, mlango (port) si sahihi, au mtoa huduma amekataa kuingia.

## Tuma hati

1. Fungua hati au ripoti kwa `View`.
2. Bofya `Email`.
3. Sehemu ya `To` hujazwa kutoka kwenye sehemu ya `Email` ya mteja, msambazaji au mwajiriwa. Ili kutuma kwa watu kadhaa, tenganisha anuani kwa mikato au nukta-mkato.
4. Kagua `Subject` na ujumbe. Unaweza kubadilisha vyote viwili kwa barua pepe hii moja.
5. Bofya `Send`.

Hati huambatishwa kama PDF. Onyesho la awali la PDF huonekana kando ya ujumbe, hivyo unaona kile hasa ambacho mpokeaji atakipata.

Ujumbe hutumwa kama maandishi yaliyopangwa. Mikato ya mistari hubaki, na Markdown rahisi hufanya kazi: `**bold**` hutumwa kama maandishi mazito.

### Tuma mafaili ya viambatanisho pamoja nayo

Mafaili yaliyoambatishwa kwenye rekodi yanaweza kwenda kwenye barua pepe ile ile. Yaambatishe kwanza, kwenye skrini ya kutazama hati: tazama [Orodha na zana za mkupuo](/customize/lists-and-bulk-tools/). Kisha skrini ya barua pepe huorodhesha kila faili likiwa na kisanduku cha kuteua kando ya PDF. Weka tiki kwenye yale ya kujumuishwa.

::: example
Unatuma kwa barua pepe kadirio la ankara ya mauzo la ufungaji wa taa. Mchoro na masharti ya mkataba vimeambatishwa kwenye kadirio hilo, kwa hiyo unaweka tiki kwenye vyote viwili, na mteja anapata mafaili matatu: kadirio, mchoro na masharti.
:::

## Violezo

Ili usiandike ujumbe ule ule kila mara, weka kichwa na ujumbe wa awali kwa kila aina ya hati. Kwenye skrini, Manager huviita violezo hivi “Madodoso ya Barua pepe”.

Nenda `Settings` → `Email Settings` → `Email Templates`. Kuna kiolezo cha makadirio ya ankara za mauzo, maombi ya kuuza bidhaa na ankara za mauzo, hati za krediti, uthibitisho wa kufikisha bidhaa, taarifa za wateja, nukuu za bei za manunuzi, maagizo ya manunuzi na ankara za manunuzi, hati za debiti, stakabadhi, malipo na hati za mishahara. Kila kimoja huorodheshwa mara kichupo chake kinapowashwa.

Kila kiolezo kina `Subject` na `Message body`. Bado unaweza kubadilisha vyote viwili kwenye kila barua pepe kabla ya kuituma.

Kishika nafasi kimoja hubadilishwa barua pepe inapoundwa: `{{reference}}`, yaani namba ya rejea ya hati. Kiandike hivyo hivyo hasa, bila nafasi ndani ya mabano. Hufanya kazi kwenye kichwa na kwenye ujumbe.

::: example Kiolezo cha ankara ya mauzo
**Kichwa:** Ankara {{reference}} kutoka Northwind Traders

**Ujumbe:**
Mpendwa mteja,

Tafadhali pokea ankara yako iliyoambatishwa. Maelezo ya malipo yako chini ya ankara.

Asante kwa kufanya biashara nasi.
:::

Hakuna vishika nafasi vya jina la mteja wala vya kiasi. Tumia maneno ya jumla, au ongeza jina kwa mkono kabla ya kutuma.

Chochote kisicho na kiolezo, kama vile ripoti ya kifedha, huanza na jina lake kama kichwa na ujumbe mtupu.

## Kumbukumbu ya barua pepe zilizotumwa

Kila ujumbe unaotumwa hurekodiwa. Fungua `Emails` upande wa juu kulia wa biashara ili kuona kilichotumwa, kwa nani na lini. Ikiwa watumiaji kadhaa hutuma barua pepe, orodha kunjuzi huchuja orodha kwa mtumiaji. `View` huonyesha ujumbe kama ulivyotumwa. Barua pepe zilizotumwa haziwezi kuhaririwa.

Kumbukumbu huonyesha kwamba Manager ilikabidhi ujumbe kwa seva ya barua. Haikuambii kama mpokeaji aliufungua.

## Kutuma nyingi kwa mara moja

Hakuna kitufe cha “tuma kwa wote” kwa ankara. Ili kutuma taarifa kwa wateja wote, fungua kila taarifa na uitume. Kwa kuchapisha kwa wingi, `Batch View` huonyesha hati nyingi kwenye ukurasa mmoja: tazama [Orodha na zana za mkupuo](/customize/lists-and-bulk-tools/).

## Ikiwa barua pepe hazifiki

| Dalili | Kagua |
|---|---|
| Jaribio linashindwa kwa hitilafu ya kuingia | Jina la mtumiaji, nywila, nywila ya programu |
| Jaribio linashindwa kwa hitilafu ya muunganisho | Jina la seva na mlango. Mtandao wako au mtoa huduma wako wa intaneti anaweza kuwa anazuia mlango huo: jaribu 587 |
| Imetumwa, lakini wateja hawaipokei | Kabrasha lao la barua taka. Kutuma kutoka anuani ya kikoa chako mwenyewe kupitia mtoa huduma wako mwenyewe ndiko kunakofikisha barua vizuri zaidi |
| Hakuna kitufe cha `Email` | Mipangilio ya barua pepe bado haijahifadhiwa |
