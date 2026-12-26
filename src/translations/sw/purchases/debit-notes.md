---
title: "Hati za debiti"
description: "Rekodi punguzo la kiasi unachodaiwa na msambazaji, kwa sababu ya bidhaa zilizorudishwa, kutozwa zaidi au punguzo la baadaye."
sourceHash: "c7f8e7cf32bd"
---
Hati ya debiti ni pacha wa hati ya krediti upande wa manunuzi. Inapunguza kiasi unachodaiwa na msambazaji, na inapunguza gharama au bidhaa za ghalani ulizorekodi.

Wasambazaji kwa kawaida huiita hati wanayokutumia “hati ya krediti”, kwa sababu kwa upande wao ndivyo ilivyo. Kwenye Manager unaiingiza kama hati ya debiti, ambayo kwenye skrini Manager huiita “Hati ya mdaiwa”, na kichupo chake “Hati za wadai”.

Itumie pale:

- unapomrudishia msambazaji bidhaa,
- msambazaji alipokutoza zaidi na anarekebisha kosa hilo, au
- msambazaji anapokupa punguzo baada ya kutoa ankara.

Washa `Debit Notes` kupitia `Customize`.

## Tengeneza hati ya debiti

Kutoka kwenye ankara ya manunuzi: `Copy to` → `New Debit Note`. Ondoa mistari isiyohusika na urekebishe iliyobaki.

Au bofya `New Debit Note`.

| Sehemu | Cha kuingiza |
|---|---|
| `Issue date` | Tarehe iliyo kwenye hati ya krediti ya msambazaji |
| `Reference` | Namba ya hati ya msambazaji |
| `Supplier` | Imetoka kwa nani |
| `Purchase Invoice` | Ankara inayohusika, au iache kwenye `Automatic` |
| Mistari | Bidhaa au akaunti zilezile za ankara, pamoja na idadi na bei zinazobatilishwa |
| `Also acts as goods receipt` | Kwa bidhaa za ghalani zilizorudishwa: bidhaa zinatoka ghalani mwako kwa hati hii ya debiti |

Ingiza namba chanya.

Ikiwa unatumia stakabadhi za kupokelea mizigo na bidhaa zilizorudishwa zilipokelewa kwa stakabadhi kama hiyo, unaweza badala yake kuacha `Also acts as goods receipt` bila tiki na kurekodi kutoka kwa bidhaa kwa stakabadhi ya kupokelea mizigo yenye idadi hasi.

Hati ya debiti ni kwa ajili ya kumbukumbu zako mwenyewe. Kwa kawaida humtumii msambazaji.

## Inafanya nini

Hati ya debiti ya 100 pamoja na kodi ya 10%:

| Akaunti | Debiti | Krediti |
|---|--:|--:|
| Wadai (msambazaji) | 110.00 | |
| Akaunti ya gharama, au Bidhaa ghalani | | 100.00 |
| Kodi inayopaswa kulipwa | | 10.00 |

- Ikiwa ankara haijalipwa, salio lake linapungua.
- Ikiwa ulikuwa umeshalipa, msambazaji ndiye anayedaiwa na wewe. Hali yake inakuwa `Overpaid`. Kiasi hicho kinatumika kwenye ankara yake inayofuata.

Ikiwa ulichagua ankara iliyokwisha kulipwa kwenye `Purchase Invoice`, kiasi hicho kinabaki kwenye ankara hiyo na ankara yenyewe inaonyesha `Overpaid`. Iache sehemu hiyo kwenye `Automatic` ikiwa unataka kiasi hicho kiende kwenye ankara inayofuata. Tazama [Ankara za manunuzi](/purchases/purchase-invoices/).

::: note Ikiwa ununuzi haukuwa wa ankara
Hati ya debiti inapunguza `Accounts payable`. Ikiwa ulinunua kwa malipo ya kawaida, hakuna kilichopita kwenye `Accounts payable`, kwa hiyo usiitumie. Pesa zinaporudi, rekodi stakabadhi kwenye akaunti ileile ya gharama au bidhaa ileile ya ununuzi.
:::

## Kurudishiwa pesa

Ikiwa msambazaji anakurudishia pesa badala ya kukuachia salio la kutumia baadaye:

1. `Receipts` → `New Receipt`.
2. `Paid by`: `Supplier`, kisha mchague.
3. Mstari: `Accounts payable` → msambazaji. Kiasi: pesa zilizorudishwa.
